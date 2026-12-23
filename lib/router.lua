-- Core routing engine: MIDI Learn, multi-port controller routing,
-- macros, pickup soft-takeover, relative encoders, echo guard, and SysEx sync.
-- Designed to run identically on norns and in standalone Lua unit tests.

local M = {}

local function load_local(rel_path, mod_name)
  local info = debug.getinfo(1, "S")
  local src = info and info.source or ""
  if string.sub(src, 1, 1) == "@" then
    local dir = string.match(src, "^@(.+)/[^/]+%.lua$")
    if dir then
      local chunk, err = loadfile(dir .. "/" .. rel_path .. ".lua")
      if chunk then return chunk() end
      error("greipr: failed loading " .. rel_path .. ": " .. tostring(err))
    end
  end
  return require(mod_name)
end

local feedback_engine = load_local("feedback_engine", "lib.feedback_engine")
local mode_engine = load_local("mode_engine", "lib.mode_engine")
local dt2_sync = load_local("dt2_sync", "lib.dt2_sync")
local meta_engine = load_local("meta_engine", "lib.meta_engine")
local profile_validator = load_local("profile_validator", "lib.profile_validator")
local devices = load_local("devices", "lib.devices")

local PC_SYNC_DEBOUNCE_MS = 120
local PC_ROLLBACK_SYNC_GAP_MS = 40
local MORPH_MIN_INTERVAL_MS = 25
local RECALL_BATCH_INTERVAL_MS = 15
local LEARN_REL_PROBE_MS = 300
local SAMPLE_SELECT_NRPN = (1 << 7) | 3
M.SNAP_TX_BATCH_SIZE = 24
M.MAX_SNAP_PARAMS = 24 -- deprecated; kept only for legacy callers, no longer enforced
M.DT2_PORT = 1

local Router = {}
Router.__index = Router

local function default_track_channels()
  local ch = {}
  for t = 1, 16 do ch[t] = t end
  return ch
end

local function default_config()
  return {
    device = devices.DEFAULT_ID,
    dt2_port = 1,
    armed = true,
    auto_channel = 10,
    fx_channel = 0, -- 0 = off by default (avoid colliding with Track 16)
    dt2_send_mode = "cc", -- "cc" | "hybrid"
    passthrough = "notes", -- "off" | "notes" | "all"
    sync_on_pc = true,
    startup_sync = "needed", -- "needed" | "always" | "off"
    sync_mode = "smart", -- "smart" | "active" | "full"
    rel_fallback = "center", -- "center" | "wait"
    active_track_poll = "off", -- "off" | "1/4" | "1/8" | "1/16"
    active_profile = nil,
    track_channels = default_track_channels(),
  }
end

local function clone_target(t, dt2)
  local step = math.floor(tonumber(t.nudge_step) or 1)
  if step < 1 then step = 1 elseif step > 64 then step = 64 end
  local nudge_values
  if type(t.nudge_values) == "table" and #t.nudge_values > 0 then
    nudge_values = {}
    for i = 1, #t.nudge_values do
      local value = t.nudge_values[i]
      if type(value) ~= "number" or not (value > -math.huge and value < math.huge) then
        nudge_values = nil
        break
      end
      nudge_values[i] = value
    end
  end
  if meta_engine.is_meta_target(t) then
    local slot_nudge = t.parameter_id == "meta.snap_slot" and t.mode == "nudge"
    return meta_engine.normalize_target({
      track = "sys",
      parameter_id = t.parameter_id,
      mode = t.mode,
      mom = t.mom,
      min = slot_nudge and t.min or nil,
      max = slot_nudge and t.max or nil,
      attr_return = slot_nudge and t.attr_return or nil,
      meta_arg = t.meta_arg,
      meta_arg2 = t.meta_arg2,
      curve = t.curve or "linear",
      invert = t.invert == true,
      nudge_step = step,
      nudge_cycle = t.nudge_cycle == true,
      nudge_values = nudge_values,
    })
  end
  local pdef = (dt2 and t.parameter_id) and dt2.BY_ID[t.parameter_id] or nil
  local pmin, pmax = 0, 127
  if pdef and dt2.domain then
    pmin, pmax = dt2.domain(pdef)
  end
  local range_rel = (t.range_rel == true)
  local span = math.max(0, pmax - pmin)
  local lo, hi
  if range_rel then
    lo = math.max(-span, math.min(span, tonumber(t.min) or 0))
    hi = math.max(-span, math.min(span, tonumber(t.max) or 0))
  else
    lo = math.max(pmin, math.min(pmax, tonumber(t.min) or pmin))
    hi = math.max(pmin, math.min(pmax, tonumber(t.max) or pmax))
  end
  local beats = tonumber(t.attr_beats) or 8
  if beats <= 0 then beats = 8 end
  local mode = t.mode
  local mom = (t.mom == true)
  local attr_return = (t.attr_return == true)
  if mode == "momentary" then
    mode = "set"
    if t.mom == nil then mom = true end
  elseif mode == "trigger" then
    mode = "set"
  elseif mode == "attractor" then
    mode = "glide"
  elseif mode == "touch" then
    mode = "scale"
  elseif mode == "aftertouch" then
    mode = "scale"
    if t.attr_return == nil then attr_return = true end
  end
  return {
    track = t.track or (t.parameter_id and 1 or nil),
    parameter_id = t.parameter_id,
    min = lo,
    max = hi,
    range_rel = range_rel,
    curve = t.curve or "linear",
    invert = t.invert == true,
    mode = mode,
    mom = mom,
    enc_scale = tonumber(t.enc_scale) or 1,
    nudge_step = step,
    nudge_cycle = t.nudge_cycle == true,
    nudge_values = nudge_values,
    attr_beats = beats,
    attr_return = attr_return,
  }
end

local function clone_mapping(m, next_id, dt2)
  local src = m.source or {}
  local orig_src_type = src.type or "none"
  local orig_src_mode = src.mode
  local had_touch_mode = (orig_src_mode == "touch")
  local had_aftertouch_mode = (orig_src_mode == "aftertouch")
  local targets = {}
  for i, t in ipairs(m.targets or {}) do
    if t.mode == "touch" then had_touch_mode = true end
    if t.mode == "aftertouch" then had_aftertouch_mode = true end
    targets[i] = clone_target(t, dt2)
  end
  local src_type = (orig_src_type == "touch") and "cc" or orig_src_type
  local has_src = (src_type ~= "none")
  local src_mode = orig_src_mode or (orig_src_type == "touch" and "scale" or "absolute")
  if src_mode == "momentary" or src_mode == "trigger" then
    src_mode = "set"
  elseif src_mode == "attractor" then
    src_mode = "glide"
  elseif src_mode == "touch" or src_mode == "aftertouch" then
    src_mode = "scale"
  end
  local gate_type = has_src and (src.gate_type or "none") or nil
  local gate_ch = has_src and (tonumber(src.gate_channel) or tonumber(src.channel) or 1) or nil
  local gate_num = has_src and (tonumber(src.gate_number) or 0) or nil
  local gate_tmo = has_src and (tonumber(src.gate_timeout_ms) or ((gate_type == "timeout") and (orig_src_type == "touch" and 150 or 300) or 0)) or nil
  if has_src and had_touch_mode and (gate_type == nil or gate_type == "none") then
    gate_type = "timeout"
    gate_tmo = (gate_tmo and gate_tmo > 0) and gate_tmo or 150
  end
  if has_src and had_aftertouch_mode and (gate_type == nil or gate_type == "none") then
    if orig_src_type == "note" then
      src_type = "poly-pressure"
      gate_type = "note"
      gate_ch = tonumber(src.channel) or 1
      gate_num = tonumber(src.number) or 0
    elseif orig_src_type == "cc" then
      src_type = "channel-pressure"
      gate_type = "cc"
      gate_ch = tonumber(src.channel) or 1
      gate_num = tonumber(src.number) or 0
    end
  end
  local is_rel_src = (src_type == "cc") and (src.enc_fmt ~= nil)
  for _, t in ipairs(targets) do
    local tm = t.mode or src_mode
    if tm == "nudge" then
      t.mode = tm
      if t.invert then
        if t.nudge_values then
          -- Legacy List direction flag: bake it into the step order.
          local values, n = {}, #t.nudge_values
          for i = n, 1, -1 do values[#values + 1] = t.nudge_values[i] end
          t.nudge_values = values
        elseif t.min < t.max then
          t.min, t.max = t.max, t.min
        end
        t.invert = false
      end
    elseif not is_rel_src and not meta_engine.is_meta_target(t) and t.invert
      and (tm == "absolute" or tm == "pickup" or tm == "scale" or tm == "glide" or tm == "toggle") then
      if t.min ~= nil and t.max ~= nil and t.min < t.max then
        t.min, t.max = t.max, t.min
        t.invert = false
      end
    end
  end
  return {
    id = next_id or m.id,
    name = m.name or "Mapping",
    enabled = m.enabled ~= false,
    snap_include = m.snap_include ~= false,
    source = {
      port = tonumber(src.port),
      type = src_type,
      enc_fmt = (src_type == "cc") and src.enc_fmt or nil,
      channel = (src.channel and tonumber(src.channel)) or (has_src and 1 or nil),
      number = (src.number and tonumber(src.number)) or (has_src and 0 or nil),
      mode = src_mode,
      note_thru = (src_type == "note" and tonumber(src.port) ~= M.DT2_PORT and src.note_thru == true) or nil,
      gate_type = gate_type,
      gate_port = (has_src and src.gate_port ~= nil) and tonumber(src.gate_port) or nil,
      gate_channel = gate_ch,
      gate_number = gate_num,
      gate_timeout_ms = gate_tmo,
      gate_note_thru = (gate_type == "note" and tonumber(src.gate_port or src.port) ~= M.DT2_PORT
        and src.gate_note_thru == true) or nil,
    },
    targets = targets,
  }
end

local function clone_feedback_dest(d, parent_rule, src_spec, dt2)
  local pr = parent_rule or {}
  local dst = (d and d.dest) or d or {}
  local fb_mode = (d and d.fb_mode) or pr.fb_mode or "value"
  if fb_mode == "k2-led" then fb_mode = "gate" end
  local smin, smax = 0, 127
  if src_spec and dt2 and dt2.domain then
    smin, smax = dt2.domain(src_spec)
  end
  local min_v = tonumber((d and d.min) or pr.min)
  local max_v = tonumber((d and d.max) or pr.max)
  if fb_mode == "range" then
    min_v = math.max(smin, math.min(smax, min_v or smin))
    max_v = math.max(min_v, math.min(smax, max_v or smax))
  else
    min_v = math.max(0, math.min(127, min_v or 0))
    max_v = math.max(0, math.min(127, max_v or 127))
  end
  local thresh_v = tonumber((d and d.threshold) or pr.threshold) or ((smin == 0 and smax == 1) and 1 or math.max(smin, 1))
  if fb_mode == "gate" then
    thresh_v = math.max(smin, math.min(smax, thresh_v))
  end
  return {
    port = dst.port,
    type = dst.type or "cc",
    channel = tonumber(dst.channel) or 1,
    number = tonumber(dst.number) or 0,
    fb_mode = fb_mode,
    min = min_v,
    max = max_v,
    out_val = tonumber((d and d.out_val) or pr.out_val) or 127,
    threshold = thresh_v,
    invert = ((d and d.invert ~= nil) and d.invert or pr.invert) == true,
  }
end

local function clone_feedback_rule(r, next_id, dt2)
  local src = r.source or {}
  local src_spec = meta_engine.resolve_spec(dt2, src)
  local dests = {}
  if type(r.dests) == "table" and #r.dests > 0 then
    for i, d in ipairs(r.dests) do
      dests[i] = clone_feedback_dest(d, r, src_spec, dt2)
    end
  else
    dests[1] = clone_feedback_dest(r.dest or {}, r, src_spec, dt2)
  end
  local d1 = dests[1]
  return {
    id = next_id or r.id,
    name = r.name or "Feedback",
    enabled = r.enabled ~= false,
    source = {
      track = src.track or 1,
      parameter_id = src.parameter_id or "filter.frequency",
    },
    dest = {
      port = d1.port,
      type = d1.type,
      channel = d1.channel,
      number = d1.number,
    },
    dests = dests,
    fb_mode = d1.fb_mode,
    min = d1.min,
    max = d1.max,
    out_val = d1.out_val,
    threshold = d1.threshold,
    invert = d1.invert,
  }
end

function M.new(deps)
  assert(deps and (deps.dt2_params or deps.device) and deps.midi_core and deps.sysex, "missing required modules")
  local dev = (type(deps.device) == "table" and deps.device)
    or (type(deps.device) == "string" and devices.get(deps.device))
    or (deps.dt2_params and deps.dt2_params._device)
    or devices.get(devices.DEFAULT_ID)
  local cfg = default_config()
  cfg.device = dev.id
  local self = setmetatable({
    device = dev,
    dt2 = deps.dt2_params or dev.params,
    mc = deps.midi_core,
    sx = deps.sysex,
    meta = meta_engine,
    SNAP_TX_BATCH_SIZE = M.SNAP_TX_BATCH_SIZE,
    MAX_SNAP_PARAMS = M.MAX_SNAP_PARAMS,
    send_midi = deps.send_midi or function() end,
    now_ms = deps.now_ms or function() return os.clock() * 1000 end,
    get_bpm = deps.get_bpm or function() return 120 end,
    port_name = deps.port_name or function(p) return "Port " .. tostring(p) end,
    unassigned_devices = deps.unassigned_devices or function() return {} end,
    on_change = deps.on_change or function() end,

    config = cfg,
    mappings = {},
    next_mapping_id = 1,
    feedback_rules = {},
    next_feedback_id = 1,
    feedback_lit_notes = {},
    feedback_activity = {},

    decoders = {},
    sysex_parser = nil,
    param_state = {},
    track_machines = {},
    pickup_state = {},
    scale_state = {},
    rel_base = {},
    touch_state = {},
    touch_gate_held = {},
    touch_last_pos = {},
    gate_deadlines = {},
    enc_accum = {},
    button_held = {},
    momentary_prev = {},
    meta_prev = {},
    attractor_state = {},
    last_ctrl_norm = {},
    echo_guard = {},
    forwarded_notes = {},
    nudge_cursors = {},
    nudge_gate_origins = {},
    port_activity = {},
    last_dt2_raw_event = nil,
    last_dt2_midi_at = nil,
    last_activity = nil,
    last_routed_mapping_idx = nil,
    last_routed_event = nil,
    last_meta_seq = 0,
    last_meta_event = nil,
    active_snap_slot = 1,
    current_pattern = nil,
    pending_pattern_rollbacks = {},
    pending_pc_settle_at = nil,
    pending_pc_sync_at = nil,
    PC_ROLLBACK_SYNC_GAP_MS = PC_ROLLBACK_SYNC_GAP_MS,
    mru_slots = {}, -- up to 12 mapping IDs in stable visual rows
    mru_times = {}, -- mapping_id -> timestamp_ms
    mru_seq = {}, -- mapping_id -> monotonic trigger counter
    mru_source_norm = {}, -- mapping_id -> last physical source norm (0..1)
    mru_seq_counter = 0,
    last_snap_recall = nil,
    last_snap_recall_seq = 0,
    snapshots = {}, -- [0]=LSTSNC projected from last_sync_pool, [1..4]=user scene snapshots
    last_sync_pool = {}, -- ephemeral full-dump cache from last sync (key -> 0..127)
    snap_exclude = {}, -- legacy unused (per-snapshot excluded lives in snapshots[slot].excluded)
    recall_queue = nil, -- batched recall TX queue ({ items, idx, last_send_ms, slot })
    morph = {
      active = false,
      pos = 0,
      target_slot = nil,
      base = nil,
      diff_keys = nil,
      cursor = 1,
      last_send_ms = 0,
      pending_pos = nil,
      pending_opts = nil,
      safe_warned = false,
    },
    dirty = false,

    -- Identity / Sync state
    identity = {
      verified = false,
      mismatch = false,
      product_id = nil,
      name = nil,
      supported_ids = {},
      os_version = nil,
      build = nil,
      status = "Not identified",
    },
    pending_api = {},
    pending_sync = nil,
    sync_queue = {},
    sample_selections = {},
    poll_fail_streak = 0,
    sync_drain_until = 0,
    sync_drain_started_at = 0,
    sync_stats = {
      rx_ok = 0,
      rx_corrupt = 0,
      rx_aborted_midi = 0,
      rx_timeout = 0,
      drained = 0,
      last_rtt_ms = nil,
      avg_rtt_ms = nil,
      rtt_samples = 0,
    },
    next_msg_id = 20000,
    last_sync_slot = nil,
    last_sync_kind = nil,
    last_sync_status = "No sync yet",
    dt2_midi_config = nil,
    active_track = nil,
    active_track_syncing = nil,
    next_active_track_poll_at = 0,
    sync_pending_until = 0,
    sync_flash_until = 0,
    sync_flash_ok = nil,
    boot_check_pending = false,
    boot_needs_settings = false,
    boot_no_dt2 = false,
    boot_sync_failed = false,
    boot_sync_error = nil,

    -- MIDI Learn state
    learn = {
      active = false,
      detect_relative = false,
      on_capture = nil,
      on_dt2 = nil,
      audition_target = nil,
      audition_mode = "absolute",
      audition_source = nil,
      rel_samples = {},
      rel_suggestion = nil,
      probe_event = nil,
      probe_deadline = nil,
    },
  }, Router)
  self.sysex_parser = deps.sysex.StreamParser.new({
    lazy = true,
    streaming = true,
    get_stream_spec = function(family, dump_type, slot)
      return self:get_sysex_stream_spec(family, dump_type, slot)
    end,
    on_abort = function(info)
      dt2_sync.on_sysex_abort(self, info)
    end,
  })
  return self
end

function Router:get_decoder(port_id)
  local dec = self.decoders[port_id]
  if not dec then
    dec = self.mc.Decoder.new()
    self.decoders[port_id] = dec
  end
  return dec
end

function Router:resolve_target_channel(target)
  if not target or not target.parameter_id then return nil, nil end
  local param = self.dt2.BY_ID[target.parameter_id]
  if not param then return nil, nil end
  if param.is_fx then
    local ch = tonumber(self.config.fx_channel) or 0
    if ch < 1 or ch > 16 then return nil, param end
    return ch, param
  end
  if target.track == "auto" then
    local ch = tonumber(self.config.auto_channel) or 0
    if ch < 1 or ch > 16 then return nil, param end
    return ch, param
  end
  if target.track == "current" then
    local at = tonumber(self.active_track)
    if at and at >= 1 and at <= 16 then
      local ch = tonumber((self.config.track_channels and self.config.track_channels[at]) or at) or 0
      if ch >= 1 and ch <= 16 then return ch, param end
    end
    local ch = tonumber(self.config.auto_channel) or 0
    if ch < 1 or ch > 16 then return nil, param end
    return ch, param
  end
  local t = tonumber(target.track)
  if not t or t < 1 or t > 16 then return nil, param end
  local ch = tonumber((self.config.track_channels and self.config.track_channels[t]) or t) or 0
  if ch < 1 or ch > 16 then return nil, param end
  return ch, param
end

function Router:tracks_for_channel(ch)
  local tracks = {}
  local tc = self.config.track_channels
  for t = 1, 16 do
    local mapped = tonumber((tc and tc[t]) or t) or 0
    if mapped == ch then
      tracks[#tracks + 1] = t
    end
  end
  return tracks
end

function Router:reset_track_channels()
  self.config.track_channels = default_track_channels()
end

function Router:state_key(target)
  if not target or not target.parameter_id then return nil end
  if meta_engine.is_meta_target(target) then return nil end
  if meta_engine.is_sys_source(target) then
    return meta_engine.sys_state_key(target.parameter_id)
  end
  local param = self.dt2.BY_ID[target.parameter_id]
  if param and param.is_fx then
    return "FX:" .. target.parameter_id
  end
  if target.track == "auto" then
    return "AUTO:" .. target.parameter_id
  end
  if target.track == "current" then
    local at = tonumber(self.active_track)
    if at and at >= 1 and at <= 16 then
      return tostring(at) .. ":" .. target.parameter_id
    end
    return "CUR:" .. target.parameter_id
  end
  return tostring(target.track) .. ":" .. target.parameter_id
end

function Router:format_target(target)
  if not target or not target.parameter_id then return "---" end
  if meta_engine.is_meta_target(target) then
    return meta_engine.format_target(target)
  end
  if meta_engine.is_sys_source(target) then
    return meta_engine.format_sys_source(target)
  end
  local param = self.dt2.BY_ID[target.parameter_id]
  local short = param and param.short or target.parameter_id
  if param and param.is_fx then
    return "FX " .. short
  end
  if target.track == "auto" then
    return "Auto " .. short
  end
  if target.track == "current" then
    return "Cur " .. short
  end
  local tcode
  local n = tonumber(target.track)
  local audio_tracks = (self.device and self.device.audio_tracks) or 16
  if n and n > audio_tracks and self.dt2 and self.dt2.format_track_code then
    tcode = self.dt2.format_track_code(n)
  else
    tcode = "T" .. tostring(target.track)
  end
  return tcode .. " " .. short
end

function Router:build_mapping_name(targets)
  if not targets or #targets == 0 then return "Empty" end
  if #targets == 1 and not targets[1].parameter_id then return "Empty" end
  local first = self:format_target(targets[1])
  if #targets > 1 then
    return first .. " +" .. (#targets - 1)
  end
  return first
end

function Router:record_mru(mapping_id, _norm_val)
  if not mapping_id or mapping_id <= 0 then return end
  local now = self.now_ms()
  self.mru_times[mapping_id] = now
  self.mru_seq_counter = (self.mru_seq_counter or 0) + 1
  self.mru_seq[mapping_id] = self.mru_seq_counter

  for _, id in ipairs(self.mru_slots) do
    if id == mapping_id then return end
  end
  if #self.mru_slots < 12 then
    self.mru_slots[#self.mru_slots + 1] = mapping_id
    return
  end
  -- Evict the oldest slot so existing lines never jump vertically.
  local oldest_idx, oldest_ts = 1, self.mru_times[self.mru_slots[1]] or 0
  for i = 2, #self.mru_slots do
    local ts = self.mru_times[self.mru_slots[i]] or 0
    if ts < oldest_ts then
      oldest_ts = ts
      oldest_idx = i
    end
  end
  self.mru_slots[oldest_idx] = mapping_id
end

function Router:get_mru_entries()
  local by_id = {}
  for idx, m in ipairs(self.mappings) do
    by_id[m.id] = { mapping = m, index = idx }
  end
  local entries = {}
  local kept_slots = {}
  for _, id in ipairs(self.mru_slots) do
    local rec = by_id[id]
    if rec then
      kept_slots[#kept_slots + 1] = id
      entries[#entries + 1] = {
        mapping = rec.mapping,
        index = rec.index,
        last_hit_ms = self.mru_times[id] or 0,
      }
    end
  end
  self.mru_slots = kept_slots
  -- Backfill up to 12 from configured mappings if MRU isn't full yet
  if #entries < 12 then
    local seen = {}
    for _, id in ipairs(kept_slots) do seen[id] = true end
    for idx, m in ipairs(self.mappings) do
      if #entries >= 12 then break end
      if not seen[m.id] then
        entries[#entries + 1] = {
          mapping = m,
          index = idx,
          last_hit_ms = self.mru_times[m.id] or 0,
        }
      end
    end
  end
  return entries
end

-- Returns up to `limit` most recently triggered mappings, newest first.
function Router:get_recent_entries(limit)
  limit = limit or 4
  local list = {}
  for idx, m in ipairs(self.mappings) do
    local ts = self.mru_times[m.id]
    local seq = self.mru_seq[m.id] or 0
    if ts and ts > 0 and seq > 0 then
      list[#list + 1] = {
        mapping = m,
        index = idx,
        last_hit_ms = ts,
        seq = seq,
      }
    end
  end
  table.sort(list, function(a, b)
    if a.last_hit_ms ~= b.last_hit_ms then
      return a.last_hit_ms > b.last_hit_ms
    end
    return a.seq > b.seq
  end)
  if #list > limit then
    local trimmed = {}
    for i = 1, limit do trimmed[i] = list[i] end
    return trimmed
  end
  return list
end

function Router:is_snap_excluded(key)
  if not key then return false end
  return self.snap_exclude ~= nil and self.snap_exclude[key] == true
end

function Router:set_snap_excluded(key, excluded)
  if type(key) ~= "string" or key == "" then return false, "invalid" end
  self.snap_exclude = self.snap_exclude or {}
  local want = (excluded == true)
  local prev = (self.snap_exclude[key] == true)
  if want == prev then return true, "unchanged" end
  self.snap_exclude[key] = want and true or nil
  self.dirty = true
  self.on_change("snap_exclude_changed")
  return true, "ok"
end

function Router:toggle_snap_excluded(key)
  return self:set_snap_excluded(key, not self:is_snap_excluded(key))
end

-- Legacy no-op: global snapshot parameter cap was removed in favor of batched TX (SNAP_TX_BATCH_SIZE).
function Router:enforce_snap_limit_for(_mapping, _mapping_idx)
  return {}
end

function Router:count_snapshot_keys(override_mapping, replace_idx)
  local keys = {}
  local count = 0
  local function add_mapping(m)
    if not m or m.enabled == false then return end
    for _, t in ipairs(m.targets or {}) do
      if t and t.parameter_id and not meta_engine.is_meta_target(t) and not meta_engine.is_sys_source(t) then
        local k = self:state_key(t)
        if k and not keys[k] then
          keys[k] = true
          count = count + 1
        end
      end
    end
  end
  for i, m in ipairs(self.mappings or {}) do
    if replace_idx and i == replace_idx then
      add_mapping(override_mapping)
    else
      add_mapping(m)
    end
  end
  if override_mapping and not replace_idx then
    add_mapping(override_mapping)
  end
  return count
end

-- Projects ephemeral `last_sync_pool` onto current enabled mappings & feedback rules into slot 0 (LS).
-- When `last_sync_pool` is populated, adding/enabling a mapping immediately pulls its value from the
-- cached sync dump (and seeds param_state if missing) without requiring a new full SysEx dump.
function Router:rebuild_lstsnc(silent, update_ts)
  local pool = self.last_sync_pool
  if not pool or next(pool) == nil then
    return self.snapshots and self.snapshots[0] or nil
  end
  local values = {}
  local targets = {}
  local count = 0
  local has_any_targets = false
  local function record_from_pool(t)
    if not t or meta_engine.is_meta_target(t) or meta_engine.is_sys_source(t) then return end
    local k = self:state_key(t)
    if not k then return end
    has_any_targets = true
    local pv = pool[k]
    if pv ~= nil and values[k] == nil then
      values[k] = pv
      targets[k] = clone_target(t)
      count = count + 1
      if self.param_state[k] == nil then
        self:set_param_state(k, pv, true)
      end
    end
  end
  for _, m in ipairs(self.mappings or {}) do
    if m.enabled ~= false then
      for _, t in ipairs(m.targets or {}) do
        record_from_pool(t)
      end
    end
  end
  for _, fb in ipairs(self.feedback_rules or {}) do
    if fb.enabled ~= false then
      record_from_pool(fb.source)
    end
  end
  -- Empty profile fallback: preserve pool entries so LS is usable even before creating mappings
  if not has_any_targets then
    for k, v in pairs(pool) do
      values[k] = v
      count = count + 1
    end
  end
  local prev_ts = self.snapshots and self.snapshots[0] and self.snapshots[0].ts or 0
  if count == 0 and has_any_targets then
    self.snapshots[0] = nil
  else
    self.snapshots[0] = {
      values = values,
      targets = targets,
      excluded = {},
      count = count,
      ts = (update_ts or prev_ts == 0) and self.now_ms() or prev_ts,
    }
  end
  self:broadcast_sys_feedback("sys.lstsnc")
  if self.morph and self.morph.target_slot == 0 then
    self:reset_morph()
  end
  if not silent then
    self.on_change("snapshot_captured")
  end
  return self.snapshots[0]
end

function Router:capture_snapshot(slot_idx, include_all, silent)
  local values = {}
  local targets = {}
  local count = 0
  local function record_target(t)
    if not t or meta_engine.is_meta_target(t) or meta_engine.is_sys_source(t) then return end
    local k = self:state_key(t)
    if k and values[k] == nil and self.param_state[k] ~= nil then
      values[k] = self.param_state[k]
      targets[k] = clone_target(t)
      count = count + 1
    end
  end
  for _, m in ipairs(self.mappings) do
    if m.enabled ~= false then
      for _, t in ipairs(m.targets or {}) do
        record_target(t)
      end
    end
  end
  if slot_idx == 0 then
    for _, fb in ipairs(self.feedback_rules or {}) do
      if fb.enabled ~= false then
        record_target(fb.source)
      end
    end
    -- For full-sync (LSTSNC slot 0) or fallback when no mapped params have cached values yet
    if include_all or count == 0 then
      for k, v in pairs(self.param_state) do
        if values[k] == nil then
          values[k] = v
          count = count + 1
        end
      end
    end
    self.last_sync_pool = self.last_sync_pool or {}
    for k, v in pairs(values) do
      self.last_sync_pool[k] = v
    end
  end
  self.snapshots[slot_idx] = {
    values = values,
    targets = targets,
    excluded = {},
    count = count,
    ts = self.now_ms(),
  }
  if slot_idx >= 1 then
    self.dirty = true
  end
  if slot_idx == 0 then
    self:broadcast_sys_feedback("sys.lstsnc")
  elseif slot_idx >= 1 and slot_idx <= 4 then
    self:broadcast_sys_feedback("sys.snap_" .. tostring(slot_idx))
  end
  if self.morph and self.morph.target_slot == slot_idx then
    self:reset_morph()
  end
  if not silent then
    self.on_change("snapshot_captured")
  end
  return self.snapshots[slot_idx]
end

function Router:is_snapshot_key_excluded(slot_idx, key)
  local snap = self.snapshots and self.snapshots[slot_idx]
  if not snap or not snap.excluded or not key then return false end
  return snap.excluded[key] == true
end

function Router:set_snapshot_key_excluded(slot_idx, key, excluded)
  if type(slot_idx) ~= "number" or slot_idx < 1 or slot_idx > 4 then return false, "invalid_slot" end
  local snap = self.snapshots and self.snapshots[slot_idx]
  if not snap or not snap.values or snap.values[key] == nil then return false, "missing_key" end
  snap.excluded = snap.excluded or {}
  local want = (excluded == true)
  local prev = (snap.excluded[key] == true)
  if want == prev then return true, "unchanged" end
  snap.excluded[key] = want and true or nil
  self.dirty = true
  if self.morph and self.morph.target_slot == slot_idx then
    self:reset_morph()
  end
  self.on_change("snapshot_updated")
  return true, "ok"
end

function Router:toggle_snapshot_key_excluded(slot_idx, key)
  return self:set_snapshot_key_excluded(slot_idx, key, not self:is_snapshot_key_excluded(slot_idx, key))
end

function Router:remove_snapshot_key(slot_idx, key)
  if type(slot_idx) ~= "number" or slot_idx < 1 or slot_idx > 4 then return false end
  local snap = self.snapshots and self.snapshots[slot_idx]
  if not snap or not snap.values or snap.values[key] == nil then return false end
  snap.values[key] = nil
  if snap.targets then snap.targets[key] = nil end
  if snap.excluded then snap.excluded[key] = nil end
  local cnt = 0
  for _ in pairs(snap.values) do cnt = cnt + 1 end
  snap.count = cnt
  if cnt == 0 then
    self:clear_snapshot(slot_idx)
    return true
  end
  self.dirty = true
  if self.morph and self.morph.target_slot == slot_idx then
    self:reset_morph()
  end
  self.on_change("snapshot_updated")
  return true
end

function Router:snapshot_active_count(slot_idx)
  local snap = self.snapshots and self.snapshots[slot_idx]
  if not snap or not snap.values then return 0 end
  local excl = (slot_idx >= 1) and snap.excluded or nil
  local cnt = 0
  for k in pairs(snap.values) do
    if not (excl and excl[k] == true) then
      cnt = cnt + 1
    end
  end
  return cnt
end

local function parse_param_key(key)
  if type(key) ~= "string" then return nil, nil end
  local trk_s, pid = string.match(key, "^([^:]+):(.+)$")
  if not trk_s or not pid then return nil, nil end
  local up = string.upper(trk_s)
  if up == "FX" then return "fx", pid end
  if up == "AUTO" then return "auto", pid end
  if up == "CUR" or up == "CURRENT" then return "current", pid end
  return tonumber(trk_s), pid
end

function Router:send_snapshot_entry(entry)
  if entry.target then
    return self:send_target(entry.target, entry.value, nil) ~= nil
  end
  local trk, pid = parse_param_key(entry.key)
  if trk and pid and self.dt2.BY_ID[pid] then
    return self:send_target({ track = trk, parameter_id = pid }, entry.value, nil) ~= nil
  end
  self:set_param_state(entry.key, entry.value, true)
  return true
end

function Router:recall_snapshot(slot_idx)
  local snap = self.snapshots[slot_idx]
  if not snap or not snap.values then return 0 end
  self:reset_morph()
  self.recall_queue = nil

  local excl = (slot_idx >= 1) and snap.excluded or nil
  local items = {}
  for k, v in pairs(snap.values) do
    if not (excl and excl[k] == true) then
      items[#items + 1] = {
        key = k,
        value = v,
        target = snap.targets and snap.targets[k] or nil,
      }
    end
  end
  if #items == 0 then return 0 end
  table.sort(items, function(a, b) return a.key < b.key end)

  local batch = M.SNAP_TX_BATCH_SIZE or 24
  local first_n = math.min(#items, batch)
  local sent_count = 0
  for i = 1, first_n do
    if self:send_snapshot_entry(items[i]) then
      sent_count = sent_count + 1
    end
  end

  local queued_tail = 0
  if #items > first_n and self.config.armed then
    self.recall_queue = {
      items = items,
      idx = first_n + 1,
      last_send_ms = self.now_ms(),
      slot = slot_idx,
    }
    queued_tail = #items - first_n
  end

  local total = sent_count + queued_tail
  if total > 0 then
    self.last_snap_recall_seq = (self.last_snap_recall_seq or 0) + 1
    self.last_snap_recall = {
      slot = slot_idx,
      label = (slot_idx == 0) and "LS" or ("S" .. tostring(slot_idx)),
      count = total,
      seq = self.last_snap_recall_seq,
    }
  end

  self.on_change("snapshot_recalled")
  return total
end

function Router:flush_pending_recall(now)
  local q = self.recall_queue
  if not q then return false end
  if not self.config.armed then
    self.recall_queue = nil
    return false
  end
  now = now or self.now_ms()
  if (now - (q.last_send_ms or 0)) < RECALL_BATCH_INTERVAL_MS then
    return false
  end
  local batch = M.SNAP_TX_BATCH_SIZE or 24
  local sent = 0
  local items = q.items
  local idx = q.idx or 1
  local n = #items
  while idx <= n and sent < batch do
    self:send_snapshot_entry(items[idx])
    idx = idx + 1
    sent = sent + 1
  end
  q.idx = idx
  q.last_send_ms = now
  if idx > n then
    self.recall_queue = nil
    self.on_change("snapshot_recalled")
  end
  return sent > 0
end

function Router:clear_snapshot(slot_idx)
  if not self.snapshots[slot_idx] then return false end
  self.snapshots[slot_idx] = nil
  if slot_idx == 0 then
    self.last_sync_pool = {}
  elseif slot_idx >= 1 then
    self.dirty = true
  end
  if self.recall_queue and self.recall_queue.slot == slot_idx then
    self.recall_queue = nil
  end
  if slot_idx == 0 then
    self:broadcast_sys_feedback("sys.lstsnc")
  elseif slot_idx >= 1 and slot_idx <= 4 then
    self:broadcast_sys_feedback("sys.snap_" .. tostring(slot_idx))
  end
  if self.morph and self.morph.target_slot == slot_idx then
    self:reset_morph()
  end
  self.on_change("snapshot_cleared")
  return true
end

function Router:set_armed(val)
  local nxt = (val == true)
  if nxt and self.identity and self.identity.mismatch then
    local changed = (self.config.armed ~= false)
    self.config.armed = false
    self:broadcast_sys_feedback("sys.armed")
    if changed then
      self.on_change("armed_changed")
    end
    return false, "wrong_device"
  end
  local changed = (self.config.armed ~= nxt)
  self.config.armed = nxt
  self:broadcast_sys_feedback("sys.armed")
  if changed then
    self.on_change("armed_changed")
  end
  return self.config.armed
end

function Router:set_device(device_id)
  if not devices.exists(device_id) then
    return false, "unknown_device"
  end
  local dev = devices.get(device_id)
  if self.config.device == dev.id and self.device == dev then
    return true
  end
  self:stop_learn()
  self.config.device = dev.id
  self.device = dev
  self.dt2 = dev.params
  self.config.armed = false
  self.param_state = {}
  self.track_machines = {}
  self.snapshots = {}
  self.last_sync_pool = {}
  self.dt2_midi_config = nil
  self.sample_selections = {}
  self.pickup_state = {}
  self.scale_state = {}
  self.rel_base = {}
  self.touch_gate_held = {}
  self.gate_deadlines = {}
  self.enc_accum = {}
  self.button_held = {}
  self.momentary_prev = {}
  self.meta_prev = {}
  self.attractor_state = {}
  self.nudge_cursors = {}
  self.nudge_gate_origins = {}
  self.pending_pattern_rollbacks = {}
  self.pending_pc_settle_at = nil
  self.pending_pc_sync_at = nil
  self.pending_sync = nil
  self.sync_queue = {}
  self.sync_pending_until = 0
  self.active_track = nil
  self.active_track_syncing = nil
  self.current_pattern = nil
  self.last_sync_slot = nil
  self.last_sync_kind = nil
  self.last_sync_status = "No sync yet"
  self.boot_sync_failed = false
  self.boot_sync_error = nil
  if self.sysex_parser and self.sysex_parser.reset then
    self.sysex_parser:reset()
  end
  -- Re-evaluate already-known hardware product ID against the new device
  if self.identity then
    if self.identity.product_id ~= nil then
      self.identity.mismatch = (self.identity.product_id ~= dev.product_id)
      self.identity.verified = (self.identity.product_id == dev.product_id)
    else
      self.identity.mismatch = false
      self.identity.verified = false
    end
  end
  self:reset_morph()
  self:refresh_all_feedback()
  self.on_change("device_changed")
  return true
end

function Router:set_active_snap_slot(slot)
  local s = math.floor(tonumber(slot) or 1)
  if s < 1 then s = 1 elseif s > 4 then s = 4 end
  local changed = (self.active_snap_slot ~= s)
  if changed then self.nudge_cursors["SYS:meta.snap_slot"] = nil end
  self.active_snap_slot = s
  self:broadcast_sys_feedback("sys.snap_slot")
  if changed then
    self.on_change("snap_slot_changed")
  end
  return self.active_snap_slot
end

-- Records a controller-triggered meta-action event (used by UI for toasts & debounced saves).
function Router:emit_meta_event(action_id, toast, ok, need_save)
  self.last_meta_seq = (self.last_meta_seq or 0) + 1
  self.last_meta_event = {
    seq = self.last_meta_seq,
    action = action_id,
    toast = toast,
    ok = ok == true,
    need_save = need_save == true,
    timestamp_ms = self.now_ms(),
  }
  self.on_change("meta_action")
end

-- Clears stuck button holds, active attractors, and pickup/scale states; optionally recalls LSTSNC.
function Router:panic_reset(opts)
  local want_ls = opts and opts.recall_lstsnc == true
  local restored = 0
  if self.config.armed and not want_ls then
    for _, m in ipairs(self.mappings or {}) do
      for idx, t in ipairs(m.targets or {}) do
        if t.parameter_id and not meta_engine.is_meta_target(t) then
          local pkey = (idx == 1) and m.id or (tostring(m.id) .. ":" .. tostring(idx))
          local prev = self.momentary_prev[pkey]
          if prev ~= nil and (self.button_held[pkey] or self.touch_gate_held[m.id]) then
            if self:send_target(t, prev, nil) ~= nil then
              restored = restored + 1
            end
          end
        end
      end
    end
  end
  self.attractor_state = {}
  self.momentary_prev = {}
  self.nudge_gate_origins = {}
  self.meta_prev = {}
  self.button_held = {}
  self.pickup_state = {}
  self.scale_state = {}
  self.rel_base = {}
  self.touch_gate_held = {}
  self.gate_deadlines = {}
  self.enc_accum = {}
  self.recall_queue = nil
  self.pending_pattern_rollbacks = {}
  self.pending_pc_settle_at = nil
  local recalled = 0
  if want_ls and self.config.armed and self.snapshots and self.snapshots[0] then
    recalled = self:recall_snapshot(0)
  end
  self:reset_morph()
  self.on_change("panic_reset")
  return { restored = restored, recalled = recalled }
end

local function is_discrete_morph_param(pdef)
  if not pdef then return false end
  return pdef.kind == "toggle" or pdef.kind == "enum" or pdef.id == "source.sample.slot"
end

function Router:reset_morph()
  local m = self.morph
  if not m then return end
  local was_nonzero = (m.pos or 0) > 0
  m.active = false
  m.pos = 0
  m.target_slot = nil
  m.base = nil
  m.diff_keys = nil
  m.cursor = 1
  m.pending_pos = nil
  m.pending_opts = nil
  m.safe_warned = false
  if was_nonzero then
    self:broadcast_sys_feedback("sys.morph")
  end
end

function Router:apply_morph_now(pos, opts, now)
  local m = self.morph
  if not m or not m.diff_keys then return 0 end
  local curve = (opts and opts.curve) or "linear"
  local disc_mode = (opts and opts.discrete_mode) or "cont"
  local origin_source = opts and opts.origin_source or nil
  local shaped = self.mc.transform_normalized(pos, { curve = curve, invert = false })
  local batch = M.SNAP_TX_BATCH_SIZE or 24
  local diffs = m.diff_keys
  local n = #diffs
  local sent_count = 0
  local any_remaining = false

  if n > 0 then
    local start_idx = m.cursor or 1
    if start_idx < 1 or start_idx > n then start_idx = 1 end
    local next_cursor = start_idx
    for step = 0, n - 1 do
      local idx = ((start_idx - 1 + step) % n) + 1
      local entry = diffs[idx]
      local next_v = nil
      if entry.is_discrete then
        if disc_mode == "all" then
          next_v = (shaped >= 0.5) and entry.target_v or entry.base_v
        end
      else
        local param = self.dt2.BY_ID[entry.target.parameter_id]
        next_v = self:target_output_value(param, entry.base_v + shaped * (entry.target_v - entry.base_v))
      end
      if next_v ~= nil and next_v ~= self.param_state[entry.key] then
        if sent_count < batch then
          if self:send_target(entry.target, next_v, origin_source) ~= nil then
            sent_count = sent_count + 1
          end
          next_cursor = (idx % n) + 1
        else
          any_remaining = true
          break
        end
      end
    end
    m.cursor = next_cursor
  end

  m.last_send_ms = now
  if any_remaining then
    m.pending_pos = pos
    m.pending_opts = opts
  else
    m.pending_pos = nil
    m.pending_opts = nil
  end
  m.pos = pos
  if pos <= 0 and not any_remaining then
    m.active = false
    m.base = nil
    m.diff_keys = nil
    m.cursor = 1
    m.target_slot = nil
  else
    m.active = (pos > 0) or any_remaining
  end
  self:broadcast_sys_feedback("sys.morph")
  if sent_count > 0 then
    self.on_change("morph")
  end
  return sent_count
end

function Router:set_morph(pos, opts)
  opts = opts or {}
  local p = self.mc.clamp(tonumber(pos) or 0, 0, 1)
  local slot = opts.slot
  if slot == "cur" or slot == nil then
    slot = self.active_snap_slot or 1
  end
  local snap = self.snapshots and self.snapshots[slot]
  if not snap or not snap.values then
    return false, "empty"
  end
  if slot >= 1 and self:snapshot_active_count(slot) == 0 then
    return false, "empty"
  end

  if not self.config.armed then
    if not self.morph.safe_warned then
      self.morph.safe_warned = true
      return false, "safe"
    end
    return false, "safe_quiet"
  end
  self.morph.safe_warned = false
  self.recall_queue = nil

  local m = self.morph
  if m.target_slot ~= slot or not m.base or not m.diff_keys then
    local base = {}
    local diffs = {}
    local excl = (slot >= 1) and snap.excluded or nil
    for k, target_v in pairs(snap.values) do
      if not (excl and excl[k] == true) then
        local bv = self.param_state[k]
        if bv ~= nil and bv ~= target_v then
          local t = snap.targets and snap.targets[k]
          if not t then
            local trk, pid = parse_param_key(k)
            if trk and pid and self.dt2.BY_ID[pid] then
              t = { track = trk, parameter_id = pid }
            end
          end
          if t and t.parameter_id then
            local pdef = self.dt2.BY_ID[t.parameter_id]
            base[k] = bv
            diffs[#diffs + 1] = {
              key = k,
              target = t,
              base_v = bv,
              target_v = target_v,
              is_discrete = is_discrete_morph_param(pdef),
            }
          end
        end
      end
    end
    table.sort(diffs, function(a, b) return a.key < b.key end)
    m.target_slot = slot
    m.base = base
    m.diff_keys = diffs
    m.cursor = 1
  end

  local now = self.now_ms()
  local is_edge = (p <= 0 or p >= 1)
  if (not is_edge) and m.last_send_ms > 0 and (now - m.last_send_ms) < MORPH_MIN_INTERVAL_MS then
    m.pending_pos = p
    m.pending_opts = opts
    m.pos = p
    m.active = (p > 0)
    self:broadcast_sys_feedback("sys.morph")
    return true, "coalesced"
  end

  self:apply_morph_now(p, opts, now)
  return true, "sent"
end

function Router:step_morph(delta_steps, slot, opts)
  opts = opts or {}
  opts.slot = slot
  local cur = (self.morph and self.morph.target_slot == slot) and (self.morph.pos or 0) or 0
  local next_p = self.mc.clamp(cur + (tonumber(delta_steps) or 0) / 32, 0, 1)
  return self:set_morph(next_p, opts)
end

function Router:flush_pending_morph(now)
  local m = self.morph
  if not m or m.pending_pos == nil then return false end
  now = now or self.now_ms()
  if (now - (m.last_send_ms or 0)) < MORPH_MIN_INTERVAL_MS then
    return false
  end
  if not self.config.armed then
    m.pending_pos = nil
    m.pending_opts = nil
    return false
  end
  self:apply_morph_now(m.pending_pos, m.pending_opts or {}, now)
  return true
end

function Router:mark_dirty()
  self.dirty = true
end

function Router:clear_dirty()
  self.dirty = false
end

function Router:add_mapping(spec)
  local id = self.next_mapping_id
  self.next_mapping_id = self.next_mapping_id + 1
  local mapping = clone_mapping(spec, id, self.dt2)
  if not spec.name or spec.name == "" then
    mapping.name = self:build_mapping_name(mapping.targets)
  end
  self.mappings[#self.mappings + 1] = mapping
  self.pickup_state[mapping.id] = nil
  self.dirty = true
  self:rebuild_lstsnc(true)
  self.on_change("mapping_added")
  return mapping
end

function Router:clone_mapping_copy(m)
  if not m then return nil end
  return clone_mapping(m, m.id, self.dt2)
end

function Router:replace_mapping(index, spec)
  local existing = self.mappings[index]
  if not existing or not spec then return nil end
  self:clear_mapping_runtime(existing)
  local mapping = clone_mapping(spec, existing.id, self.dt2)
  if not spec.name or spec.name == "" then
    mapping.name = self:build_mapping_name(mapping.targets)
  end
  self.mappings[index] = mapping
  self.dirty = true
  self:rebuild_lstsnc(true)
  self.on_change("mapping_updated")
  return mapping
end

function Router:clear_mapping_runtime(m)
  mode_engine.clear_mapping_runtime(self, m)
end

function Router:clear_feedback_runtime(rule)
  feedback_engine.clear_rule_runtime(self, rule)
end

function Router:delete_mapping(index)
  local m = self.mappings[index]
  if not m then return false end
  self:stop_learn()
  self:clear_mapping_runtime(m)
  self.mru_times[m.id] = nil
  self.mru_seq[m.id] = nil
  table.remove(self.mappings, index)
  self.dirty = true
  self:rebuild_lstsnc(true)
  self.on_change("mapping_deleted")
  return true
end

function Router:toggle_mapping(index)
  local m = self.mappings[index]
  if not m then return false end
  m.enabled = not m.enabled
  if not m.enabled then
    self:clear_mapping_runtime(m)
  end
  self.dirty = true
  self:rebuild_lstsnc(true)
  self.on_change("mapping_toggled")
  return true
end

function Router:build_feedback_name(rule)
  if not rule then return "Feedback" end
  local src_s = self:format_target(rule.source)
  local primary = (rule.dests and rule.dests[1]) or rule.dest
  local dst_s = self.mc.format_source_compact(primary)
  local base = src_s .. ">" .. dst_s
  if rule.dests and #rule.dests > 1 then
    return base .. " +" .. (#rule.dests - 1)
  end
  return base
end

function Router:add_feedback_rule(spec)
  local id = self.next_feedback_id
  self.next_feedback_id = self.next_feedback_id + 1
  local rule = clone_feedback_rule(spec, id, self.dt2)
  if not spec.name or spec.name == "" then
    rule.name = self:build_feedback_name(rule)
  end
  self.feedback_rules[#self.feedback_rules + 1] = rule
  self.dirty = true
  self:rebuild_lstsnc(true)
  self.on_change("feedback_added")
  return rule
end

function Router:clone_feedback_copy(rule)
  if not rule then return nil end
  return clone_feedback_rule(rule, rule.id, self.dt2)
end

function Router:replace_feedback_rule(index, spec)
  local existing = self.feedback_rules[index]
  if not existing or not spec then return nil end
  self:clear_feedback_runtime(existing)
  local rule = clone_feedback_rule(spec, existing.id, self.dt2)
  if not spec.name or spec.name == "" then
    rule.name = self:build_feedback_name(rule)
  end
  self.feedback_rules[index] = rule
  self.dirty = true
  self:rebuild_lstsnc(true)
  self.on_change("feedback_updated")
  return rule
end

function Router:delete_feedback_rule(index)
  local rule = self.feedback_rules[index]
  if not rule then return false end
  self:stop_learn()
  self:clear_feedback_runtime(rule)
  table.remove(self.feedback_rules, index)
  self.dirty = true
  self:rebuild_lstsnc(true)
  self.on_change("feedback_deleted")
  return true
end

function Router:toggle_feedback_rule(index)
  local rule = self.feedback_rules[index]
  if not rule then return false end
  rule.enabled = not rule.enabled
  self.dirty = true
  self:rebuild_lstsnc(true)
  self.on_change("feedback_toggled")
  return true
end

function Router:load_profile_data(data)
  self:stop_learn()
  self.mappings = {}
  self.feedback_rules = {}
  self.snapshots = {}
  self.last_sync_pool = {}
  self.snap_exclude = {}
  self.recall_queue = nil
  self.nudge_cursors = {}
  self.nudge_gate_origins = {}
  self.pickup_state = {}
  self.scale_state = {}
  self.rel_base = {}
  self.touch_gate_held = {}
  self.gate_deadlines = {}
  self.enc_accum = {}
  self.button_held = {}
  self.momentary_prev = {}
  self.meta_prev = {}
  self.attractor_state = {}
  self.pending_pattern_rollbacks = {}
  self.pending_pc_settle_at = nil
  self.last_ctrl_norm = {}
  self.feedback_lit_notes = {}
  self.feedback_activity = {}
  self.mru_slots = {}
  self.mru_times = {}
  self.mru_seq = {}
  self.mru_source_norm = {}
  self.last_snap_recall = nil
  local max_id = 0

  for _, raw in ipairs((data and data.mappings) or {}) do
    if raw.source and raw.targets and #raw.targets > 0 then
      local valid_targets = {}
      for _, t in ipairs(raw.targets) do
        if t.parameter_id == nil or self.dt2.BY_ID[t.parameter_id] or meta_engine.BY_ID[t.parameter_id] then
          valid_targets[#valid_targets + 1] = clone_target(t, self.dt2)
        end
      end
      if #valid_targets > 0 then
        local m = clone_mapping({
          id = raw.id or (max_id + 1),
          name = raw.name,
          enabled = raw.enabled,
          snap_include = raw.snap_include,
          source = raw.source,
          targets = valid_targets,
        }, nil, self.dt2)
        if not m.name or m.name == "" then
          m.name = self:build_mapping_name(m.targets)
        end
        if m.id > max_id then max_id = m.id end
        self.mappings[#self.mappings + 1] = m
      end
    end
  end
  self.next_mapping_id = max_id + 1

  local max_fb_id = 0
  for _, raw_fb in ipairs((data and data.feedback_rules) or {}) do
      local has_dest = (raw_fb.dest ~= nil) or (type(raw_fb.dests) == "table" and #raw_fb.dests > 0)
      local valid_src = raw_fb.source and (self.dt2.BY_ID[raw_fb.source.parameter_id] or meta_engine.SYS_BY_ID[raw_fb.source.parameter_id])
      if valid_src and has_dest then
        local r = clone_feedback_rule({
          id = raw_fb.id or (max_fb_id + 1),
          name = raw_fb.name,
          enabled = raw_fb.enabled,
          source = raw_fb.source,
          dest = raw_fb.dest,
          dests = raw_fb.dests,
          fb_mode = raw_fb.fb_mode,
          min = raw_fb.min,
          max = raw_fb.max,
          out_val = raw_fb.out_val,
          threshold = raw_fb.threshold,
          invert = raw_fb.invert,
        }, nil, self.dt2)
        if not r.name or r.name == "" then
          r.name = self:build_feedback_name(r)
        end
        if r.id > max_fb_id then max_fb_id = r.id end
        self.feedback_rules[#self.feedback_rules + 1] = r
      end
    end
    self.next_feedback_id = max_fb_id + 1

  if data and type(data.snapshots) == "table" then
    for idx, raw_snap in pairs(data.snapshots) do
      local si = tonumber(idx)
      if si and type(raw_snap) == "table" and type(raw_snap.values) == "table" then
        local vals, tgts, excl, cnt = {}, {}, {}, 0
        for k, v in pairs(raw_snap.values) do
          vals[k] = tonumber(v) or 0
          cnt = cnt + 1
        end
        if type(raw_snap.targets) == "table" then
          for k, t in pairs(raw_snap.targets) do
            if self.dt2.BY_ID[t.parameter_id] then
              tgts[k] = clone_target(t)
            end
          end
        end
        if type(raw_snap.excluded) == "table" then
          for k, v in pairs(raw_snap.excluded) do
            if type(k) == "string" and v == true and vals[k] ~= nil then
              excl[k] = true
            end
          end
        end
        self.snapshots[si] = { values = vals, targets = tgts, excluded = excl, count = cnt, ts = raw_snap.ts or 0 }
      end
    end
  end

  if data and type(data.snap_exclude) == "table" then
    for k, v in pairs(data.snap_exclude) do
      if type(k) == "string" and v == true then
        self.snap_exclude[k] = true
      end
    end
  end

  self.dirty = false
  self:reset_morph()
  self:refresh_all_feedback()
  self.on_change("profile_loaded")
end

function Router:validate_profile_data(data)
  return profile_validator.validate(data, {
    dt2_params = self.dt2,
    midi_core = self.mc,
    meta_engine = meta_engine,
    max_snap_params = M.MAX_SNAP_PARAMS,
    expected_device = self.config.device or (self.device and self.device.id) or "dt2",
    p01_source_ccs = self.device and self.device.p01_source_ccs,
  })
end

function Router:export_profile_data()
  local out = {
    schema = 2,
    device = self.config.device or (self.device and self.device.id) or "dt2",
    mappings = {},
    feedback_rules = {},
    snapshots = {},
  }
  for i, m in ipairs(self.mappings) do
    out.mappings[i] = clone_mapping(m)
  end
  for i, r in ipairs(self.feedback_rules) do
    out.feedback_rules[i] = clone_feedback_rule(r)
  end
  for si, snap in pairs(self.snapshots or {}) do
    if type(si) == "number" and si >= 1 then
      local vals, tgts, excl = {}, {}, {}
      for k, v in pairs(snap.values or {}) do vals[k] = v end
      for k, t in pairs(snap.targets or {}) do tgts[k] = clone_target(t) end
      local has_excl = false
      for k, v in pairs(snap.excluded or {}) do
        if v == true and vals[k] ~= nil then
          excl[k] = true
          has_excl = true
        end
      end
      local entry = { values = vals, targets = tgts, count = snap.count or 0, ts = snap.ts or 0 }
      if has_excl then
        entry.excluded = excl
      end
      out.snapshots[si] = entry
    end
  end
  return out
end

function Router:apply_config(cfg)
  if not cfg then return end
  if cfg.device ~= nil and devices.exists(cfg.device) and cfg.device ~= self.config.device then
    self:set_device(cfg.device)
  end
  for k, v in pairs(cfg) do
    if k == "device" then
      -- handled above
    elseif k == "track_channels" and type(v) == "table" then
      local tc = default_track_channels()
      for t = 1, 16 do
        local ch = tonumber(v[t])
        if ch and ch >= 0 and ch <= 16 then
          tc[t] = math.floor(ch)
        end
      end
      self.config.track_channels = tc
    elseif k == "dt2_send_mode" then
      self.config.dt2_send_mode = v == "hybrid" and "hybrid" or "cc"
    elseif k == "dt2_port" or k == "sync_slot" then
      -- Ignore stale saved port indices or legacy manual sync_slot (DT2 reports active slot via 0x54/0x58/0x5A).
    elseif k == "active_profile" or self.config[k] ~= nil then
      self.config[k] = v
    end
  end
  self.config.dt2_port = M.DT2_PORT
  self:ensure_dt2_port()
  self:broadcast_sys_feedback("sys.armed")
end

function Router:export_config()
  local out = {}
  for k, v in pairs(self.config) do
    if k == "track_channels" and type(v) == "table" then
      local tc = {}
      for t = 1, 16 do tc[t] = v[t] end
      out.track_channels = tc
    else
      out[k] = v
    end
  end
  return out
end

function Router:is_echo(port_id, bytes)
  return feedback_engine.is_echo(self, port_id, bytes)
end

function Router:record_echo(port_id, bytes)
  feedback_engine.record_echo(self, port_id, bytes)
end

function Router:disarm_pickups_for(key, except_pkey)
  mode_engine.disarm_pickups_for(self, key, except_pkey)
end

function Router:send_feedback_rule(rule, value, origin_source)
  return feedback_engine.send_rule(self, rule, value, origin_source)
end

function Router:refresh_all_feedback()
  return feedback_engine.refresh_all(self)
end

function Router:broadcast_feedback(key, value, origin_source)
  feedback_engine.broadcast(self, key, value, origin_source)
end

function Router:broadcast_sys_feedback(state_id)
  feedback_engine.broadcast_sys(self, state_id)
end

function Router:normalize_state_value(key, value)
  local _, pid = parse_param_key(key)
  local param = pid and self.dt2.BY_ID[pid]
  if param and param.nrpn_tx_steps then return self.dt2.clamp_value(param, value, true) end
  return self.mc.clamp(self.mc.round(value), 0, 127)
end

function Router:nudge_state_key(key)
  if key:sub(1, 5) == "AUTO:" and self.active_track then
    return tostring(self.active_track) .. key:sub(5)
  end
  return key
end

local function same_nudge_list(a, b)
  if a == b then return true end
  if #a ~= #b then return false end
  for i, value in ipairs(a) do
    if b[i] ~= value then return false end
  end
  return true
end

function Router:nudge_target_key(target)
  if target.track == "sys" then return "SYS:" .. target.parameter_id end
  local key = self:state_key(target)
  return key and self:nudge_state_key(key)
end

function Router:nudge_list_value(target, current, backwards)
  local is_sys = target.track == "sys"
  local key = self:nudge_target_key(target)
  local values = target.nudge_values
  local param = self.dt2.BY_ID[target.parameter_id]
  local steps = self:target_substeps(param)
  local function output_value(value)
    if is_sys then return self.mc.clamp(self.mc.round(value), 1, 4) end
    return self:target_output_value(param, value)
  end
  local cursor = self.nudge_cursors[key]
  local index = cursor and cursor.steps == steps and same_nudge_list(cursor.values, values) and cursor.index or nil
  local anchor = current ~= nil and output_value(current) or nil
  local next_index = self.mc.nudge_list_index(values, index, anchor, backwards, target.nudge_cycle == true, output_value)
  local value = output_value(values[next_index])
  return value, { key = key, values = values, steps = steps, index = next_index, value = value }
end

function Router:invalidate_nudge_cursor(key, value)
  local cursor_key = self:nudge_state_key(key)
  local cursor = self.nudge_cursors[cursor_key]
  if cursor and cursor.value ~= value then self.nudge_cursors[cursor_key] = nil end
end

function Router:set_param_state(key, value, propagate_feedback)
  local v = self:normalize_state_value(key, value)
  self:invalidate_nudge_cursor(key, v)
  if self.param_state[key] == v then return end
  self.param_state[key] = v
  self:disarm_pickups_for(key)
  if propagate_feedback then
    self:broadcast_feedback(key, v, nil)
  end
end

function Router:is_target_track_syncing(target)
  local syncing = tonumber(self.active_track_syncing)
  if not syncing or not target or not target.parameter_id then return false end
  local param = self.dt2.BY_ID[target.parameter_id]
  if param and param.is_fx then return false end
  if target.track == "current" or target.track == "auto" then return true end
  return tonumber(target.track) == syncing
end

function Router:target_substeps(param)
  if self.config.dt2_send_mode == "hybrid" and param and param.nrpn and param.nrpn_tx_steps then
    return param.nrpn_tx_steps
  end
  return 1
end

function Router:mapping_output_range(param, lo, hi)
  if self:target_substeps(param) == 1 then return lo, hi end
  local _, cc_max = self.dt2.domain(param)
  local _, precise_max = self.dt2.domain(param, true)
  -- Keep the configured CC-domain endpoints. Its top endpoint represents the full NRPN ceiling.
  return lo == cc_max and precise_max or lo, hi == cc_max and precise_max or hi
end

function Router:target_output_value(param, value)
  local steps = self:target_substeps(param)
  return self.dt2.clamp_value(param, self.mc.quantize(value, steps), steps > 1)
end

local function is_sample_selector(param)
  return param.id == "source.sample.bank" or param.id == "source.sample.slot"
end

function Router:send_target(target, value, origin_source, owner_pkey)
  if self:is_target_track_syncing(target) then return nil end
  local channel, param = self:resolve_target_channel(target)
  if not channel or not param then return nil end
  local steps = self:target_substeps(param)
  local v = self:target_output_value(param, value)
  if not self.config.armed then
    return v, param
  end
  local key = self:state_key(target)
  self:invalidate_nudge_cursor(key, v)
  if is_sample_selector(param) then
    local track = tonumber(target.track)
    if target.track == "current" then track = tonumber(self.active_track) end
    dt2_sync.invalidate_sample_selection(self, track)
  end
  local prev = self.param_state[key]
  self.param_state[key] = v
  self:disarm_pickups_for(key, owner_pkey)
  if steps > 1 then
    for _, bytes in ipairs(self.mc.nrpn_messages(channel, param.nrpn, self.mc.round(v * steps))) do
      self:record_echo(self.config.dt2_port, bytes)
      self.send_midi(self.config.dt2_port, bytes)
    end
  else
    local bytes = self.mc.cc_message(channel, param.cc, v)
    self:record_echo(self.config.dt2_port, bytes)
    self.send_midi(self.config.dt2_port, bytes)
  end
  if prev ~= v then
    self:broadcast_feedback(key, v, origin_source)
  end
  return v, param
end

function Router:route_mapping(mapping, event)
  if mapping and mapping.id and mapping.id > 0 and event then
    local is_rel = mapping.source and mapping.source.enc_fmt ~= nil
    if not is_rel then
      if event.type == "note_off" then
        self.mru_source_norm[mapping.id] = 0
      elseif event.normalized ~= nil then
        self.mru_source_norm[mapping.id] = event.normalized
      end
    end
  end
  mode_engine.route_mapping(self, mapping, event)
end

function Router:start_learn(on_capture, opts)
  self.learn.active = true
  self.learn.keep_active = false
  self.learn.detect_relative = (opts and opts.detect_relative == true)
  self.learn.gate_learn = (opts and opts.gate_learn == true)
  self.learn.external_only = (opts and opts.external_only == true)
  self.learn.on_capture = on_capture
  self.learn.on_dt2 = nil
  self.learn.dt2_session = nil
  self.learn.audition_target = nil
  self.learn.audition_source = nil
  self.learn.rel_samples = {}
  self.learn.rel_suggestion = nil
  self.learn.probe_event = nil
  self.learn.probe_deadline = nil
  self.last_dt2_raw_event = nil
  self.on_change("learn_started")
end

function Router:start_dt2_learn(on_dt2, opts)
  self.learn.active = true
  self.learn.keep_active = (opts and opts.keep_active == true)
  self.learn.detect_relative = false
  self.learn.gate_learn = false
  self.learn.on_capture = nil
  self.learn.on_dt2 = on_dt2
  self.learn.dt2_session = {}
  self.learn.audition_target = nil
  self.learn.audition_source = nil
  self.learn.rel_samples = {}
  self.learn.rel_suggestion = nil
  self.learn.probe_event = nil
  self.learn.probe_deadline = nil
  self.last_dt2_raw_event = nil
  self.on_change("learn_started")
end

function Router:start_two_way_learn(opts)
  opts = opts or {}
  self.learn.active = true
  self.learn.keep_active = true
  self.learn.external_only = true
  self.learn.on_capture = opts.on_ctrl
  self.learn.on_dt2 = opts.on_dt2
  self.learn.dt2_session = opts.on_dt2 and {} or nil
  self.learn.audition_target = nil
  self.learn.audition_source = nil
  self.learn.rel_samples = {}
  self.learn.rel_suggestion = nil
  self.last_dt2_raw_event = nil
  self.on_change("learn_started")
end

function Router:stop_learn()
  self.learn.active = false
  self.learn.keep_active = false
  self.learn.detect_relative = false
  self.learn.on_capture = nil
  self.learn.on_dt2 = nil
  self.learn.dt2_session = nil
  self.learn.audition_target = nil
  self.learn.audition_source = nil
  self.learn.rel_samples = {}
  self.learn.rel_suggestion = nil
  self.learn.probe_event = nil
  self.learn.probe_deadline = nil
  self.on_change("learn_stopped")
end

function Router:capture_dt2_target(target)
  local cb = self.learn.active and self.learn.on_dt2
  if not cb or not target then return false end
  if not self.learn.keep_active then
    self.learn.active = false
    self.learn.on_dt2 = nil
    self.learn.dt2_session = nil
  end
  cb(target)
  self.on_change("learn_captured")
  return true
end

function Router:finish_learn_probe(enc_fmt)
  local l = self.learn
  if not l.active or not l.probe_event then return false end
  local evt = l.probe_event
  evt.enc_fmt = enc_fmt
  local cb = l.on_capture
  l.active = false
  l.detect_relative = false
  l.on_capture = nil
  l.probe_event = nil
  l.probe_deadline = nil
  l.rel_samples = {}
  l.rel_suggestion = enc_fmt
  if cb then cb(evt) end
  self.on_change("learn_captured")
  return true
end

function Router:set_audition(target, mode, source)
  self.learn.audition_target = target
  self.learn.audition_mode = mode or "absolute"
  if source ~= nil then
    self.learn.audition_source = source
  end
end

function Router:get_sysex_stream_spec(family, dump_type, slot)
  return dt2_sync.get_sysex_stream_spec(self, family, dump_type, slot)
end

function Router:handle_dt2_sysex(frame)
  dt2_sync.handle_sysex(self, frame)
end

function Router:is_sysex_rx_active()
  return self.sysex_parser ~= nil and self.sysex_parser:is_active()
end

local function dt2_midi_value(param, event, val7)
  if event.type == "nrpn" and param.nrpn_tx_steps then
    return event.value / param.nrpn_tx_steps
  end
  return val7
end

local function dt2_midi_state_value(dt2, param, event, val7)
  if param.kind == "toggle" then return val7 > 0 and 1 or 0 end
  return dt2.clamp_value(param, dt2_midi_value(param, event, val7), true)
end

function Router:handle_dt2_midi(bytes)
  if not bytes or #bytes == 0 then return end
  -- SysEx framing (can span multiple packets or arrive alongside leading realtime bytes)
  local has_syx_start = false
  if self.sysex_parser.buffer == nil then
    for i = 1, #bytes do
      local b = bytes[i]
      if b == 0xF0 then
        has_syx_start = true
        break
      elseif b < 0xF8 then
        break
      end
    end
  end
  local in_sysex = has_syx_start or (self.sysex_parser.buffer ~= nil)
  if in_sysex then
    dt2_sync.on_sysex_rx_activity(self, #bytes)
    local frames, leftover = self.sysex_parser:push(bytes)
    for _, frame in ipairs(frames) do
      self:handle_dt2_sysex(frame)
    end
    if not leftover or #leftover == 0 then
      return
    end
    bytes = leftover
  end

  local event = self:get_decoder(self.config.dt2_port):decode(bytes)
  if not event or event.type == "realtime" or event.type == "other" then return end

  self.last_dt2_midi_at = self.now_ms()

  if event.type ~= "noteoff" then
    self.last_dt2_raw_event = {
      port = self.config.dt2_port,
      type = event.type,
      channel = event.channel,
      number = event.number,
      value = event.value,
      timestamp_ms = self.now_ms(),
    }
    if self.learn.active then
      self.on_change("dt2_during_learn")
    end
  end

  if event.type == "program" then
    local prev_slot = self.current_pattern
    local next_slot = event.value
    self.current_pattern = next_slot
    if prev_slot == nil or prev_slot ~= next_slot then
      dt2_sync.reset_sample_selections(self)
      mode_engine.on_pattern_change(self, prev_slot, next_slot)
    end
    local now = self.now_ms()
    self.pending_pc_settle_at = now + PC_SYNC_DEBOUNCE_MS
    if self.config.sync_on_pc then
      self.last_sync_slot = next_slot
      self.pending_pc_sync_at = now + PC_SYNC_DEBOUNCE_MS
    else
      self.pending_pc_sync_at = nil
    end
    return
  end

  if event.type == "cc" or event.type == "nrpn" then
    local is_nrpn = event.type == "nrpn"
    if is_nrpn and event.number == SAMPLE_SELECT_NRPN and (not self.device or self.device.sample_select_nrpn_quirk) then
      -- Adjacent sample indices can emit the same Data Entry payload (DT2 quirk).
      dt2_sync.queue_sample_change(self, event.channel)
      return
    end
    local val7 = is_nrpn and ((event.value >> 7) & 0x7F) or event.value
    local fx_map = is_nrpn and self.dt2.BY_FX_NRPN or self.dt2.BY_FX_CC
    local learned_target = nil

    local fx_list = fx_map[event.number]
    if fx_list then
      local on_fx_channel = event.channel == self.config.fx_channel
      for _, param in ipairs(fx_list) do
        -- DT1/DT2 emit Mixer NRPNs on the selected track's channel. Their
        -- addresses are distinct from track NRPNs; Mixer CCs can overlap.
        if on_fx_channel or (is_nrpn and param.section == "Mixer") then
          local norm_val = dt2_midi_state_value(self.dt2, param, event, val7)
          self:set_param_state("FX:" .. param.id, norm_val, true)
          learned_target = learned_target or { track = "fx", parameter_id = param.id, param = param, value = val7 }
        end
      end
    end

    local function lookup_for_track(t)
      if is_nrpn then
        if self.dt2.get_by_track_nrpn then
          return self.dt2.get_by_track_nrpn(event.number, t)
        end
        return self.dt2.BY_TRACK_NRPN[event.number]
      end
      if self.dt2.get_by_track_cc then
        return self.dt2.get_by_track_cc(event.number, t)
      end
      return self.dt2.BY_TRACK_CC[event.number]
    end

    local mapped_tracks = self:tracks_for_channel(event.channel)
    local first_trk_param = nil
    for _, t in ipairs(mapped_tracks) do
      local t_list = lookup_for_track(t)
      if t_list then
        for _, param in ipairs(t_list) do
          if is_sample_selector(param) and (not self.device or self.device.sample_select_nrpn_quirk) then
            dt2_sync.invalidate_sample_selection(self, t)
          end
          local norm_val = dt2_midi_state_value(self.dt2, param, event, val7)
          self:set_param_state(tostring(t) .. ":" .. param.id, norm_val, true)
        end
        if not first_trk_param and t_list[1] then
          first_trk_param = { track = mapped_tracks[1], param = t_list[1] }
        end
      end
    end
    if not learned_target and first_trk_param then
      local param = first_trk_param.param
      learned_target = { track = first_trk_param.track, parameter_id = param.id, param = param, value = dt2_midi_value(param, event, val7) }
    end

    if self.config.auto_channel and event.channel == self.config.auto_channel then
      local at = tonumber(self.active_track)
      local auto_list = lookup_for_track(at or 1)
      if auto_list then
        for _, param in ipairs(auto_list) do
          if is_sample_selector(param) and (not self.device or self.device.sample_select_nrpn_quirk) then
            dt2_sync.invalidate_sample_selection(self, at)
          end
          local norm_val = dt2_midi_state_value(self.dt2, param, event, val7)
          self:set_param_state("AUTO:" .. param.id, norm_val, true)
          if at and at >= 1 and at <= 16 then
            self:set_param_state(tostring(at) .. ":" .. param.id, norm_val, true)
          end
        end
        if not learned_target and auto_list[1] then
          local param = auto_list[1]
          learned_target = { track = "auto", parameter_id = param.id, param = param, value = dt2_midi_value(param, event, val7) }
        end
      end
    end

    local dst_learned = self:capture_dt2_target(learned_target)
    self.on_change("dt2_cc")
    if dst_learned then return end
  end

  -- Native Digitakt traffic above still updates state and supports DST Learn.
  if not self.mc.is_p01_source_event(event, self.device and self.device.p01_source_ccs) then return false end
  if self:is_echo(self.config.dt2_port, bytes) then return false end
  return self:handle_mapping_midi(self.config.dt2_port, event)
end

local function should_passthrough(mode, event_type)
  if mode == "all" then return true end
  if mode == "notes" then
    return event_type == "note"
      or event_type == "noteoff"
      or event_type == "pitchbend"
      or event_type == "channel-pressure"
      or event_type == "poly-pressure"
  end
  return false
end

function Router:has_nrpn_mapping(port_id)
  for _, m in ipairs(self.mappings) do
    if m.enabled and m.source.type == "nrpn"
      and tonumber(m.source.port) == tonumber(port_id) then
      return true
    end
  end
  return false
end

function Router:find_mappings_by_source(source)
  local hits = {}
  if not source then return hits end
  for idx, m in ipairs(self.mappings) do
    if tonumber(m.source.port) == tonumber(source.port)
      and m.source.type == source.type
      and tonumber(m.source.channel) == tonumber(source.channel)
      and tonumber(m.source.number) == tonumber(source.number) then
      hits[#hits + 1] = idx
    end
  end
  return hits
end

function Router:list_connected_controllers()
  local list = {}
  for p = 1, 16 do
    if p ~= self.config.dt2_port then
      local name = self.port_name(p)
      if name and name ~= "none" and name ~= "" then
        list[#list + 1] = { port = p, name = name }
      end
    end
  end
  return list
end

-- Processes an incoming MIDI packet from `port_id`.
-- Returns true if the message was consumed by greipr (useful for mod .event chaining).
function Router:on_midi(port_id, bytes)
  if not bytes or #bytes == 0 then return false end
  if #bytes == 1 and bytes[1] >= 0xF8 then
    -- Single realtime byte (clock / active sensing): ignore without lighting up UI.
    return false
  end

  if bytes[1] < 0xF8 then
    self.port_activity[port_id] = self.now_ms()
  end

  if port_id == self.config.dt2_port then
    return self:handle_dt2_midi(bytes) == true
  end
  if bytes[1] >= 0xF8 then
    return false
  end

  if self:is_echo(port_id, bytes) then
    return true
  end

  local event = self:get_decoder(port_id):decode(bytes)
  if event == nil then
    -- Incomplete NRPN prefix (CC 99 / CC 98): forward raw when passthrough=all and no NRPN learn/mapping uses it
    if not self.learn.active and not self:has_nrpn_mapping(port_id)
      and self.config.armed and self.config.passthrough == "all" then
      self.send_midi(self.config.dt2_port, bytes)
    end
    return false
  end
  if event.type == "other" then
    return false
  end

  local matched, note_thru = self:handle_mapping_midi(port_id, event)

  -- Only external ports can pass unmatched messages through to Digitakt II.
  local forward = self.config.armed and (note_thru or (not matched and should_passthrough(self.config.passthrough, event.type)))
  if event.type == "note" or event.type == "noteoff" then
    local key = port_id .. ":" .. event.channel .. ":" .. event.number
    local held = self.forwarded_notes[key]
    if event.type == "note" then
      self.forwarded_notes[key] = (held == true or forward == true)
    else
      self.forwarded_notes[key] = nil
      if held ~= nil then forward = held end
    end
  end
  if forward then
    if self.mc.is_p01_source_event(event) then
      self:record_echo(self.config.dt2_port, bytes)
    end
    self.send_midi(self.config.dt2_port, bytes)
  end
  return matched
end

function Router:handle_mapping_midi(port_id, event)
  if event.type ~= "noteoff" then
    self.last_raw_event = {
      port = port_id,
      type = event.type,
      channel = event.channel,
      number = event.number,
      value = event.value,
      normalized = event.normalized,
    }
  end

  -- Active MIDI Learn capture
  if self.learn.active and event.type ~= "noteoff" and self.learn.on_capture
    and (not self.learn.external_only or port_id ~= self.config.dt2_port) then
    local captured = {
      port = port_id,
      type = event.type,
      channel = event.channel,
      number = event.number,
      value = event.value,
      normalized = event.normalized,
    }
    if not self.learn.keep_active then
      if self.learn.detect_relative then
        local pe = self.learn.probe_event
        local same_cc = pe and event.type == "cc" and pe.type == "cc"
          and pe.port == port_id and pe.channel == event.channel and pe.number == event.number
        if (not self.learn.gate_learn) and pe and (not same_cc) and pe.port == port_id and pe.channel == event.channel then
          -- Detect paired Touchstrip (Gate + Position CC) arriving together on the same port/channel
          local gate_evt, pos_evt
          if event.type == "cc" and (pe.type ~= "cc" or pe.value == 127 or pe.value == 0) then
            gate_evt, pos_evt = pe, captured
          elseif pe.type == "cc" and event.type ~= "cc" then
            gate_evt, pos_evt = captured, pe
          end
          if gate_evt and pos_evt and gate_evt.type ~= "nrpn" then
            pos_evt.type = "cc"
            pos_evt.enc_fmt = nil
            pos_evt.gate_type = gate_evt.type
            pos_evt.gate_channel = gate_evt.channel
            pos_evt.gate_number = gate_evt.number
            self.learn.probe_event = pos_evt
            self:finish_learn_probe(nil)
            return true
          end
        end
        if event.type == "cc" then
          if not pe or not same_cc then
            if self.mc.is_relative_candidate(event.value) then
              self.learn.probe_event = captured
              self.learn.rel_samples = { event.value }
              self.learn.probe_deadline = self.now_ms() + LEARN_REL_PROBE_MS
              self.on_change("learn_probing")
              return true
            end
          else
            local s = self.learn.rel_samples
            s[#s + 1] = event.value
            self.learn.probe_deadline = self.now_ms() + LEARN_REL_PROBE_MS
            local sug = self.mc.suggest_relative_mode(s)
            if sug then
              self:finish_learn_probe(sug)
              return true
            elseif #s >= 4 or not self.mc.is_relative_candidate(event.value) then
              self:finish_learn_probe(nil)
              return true
            end
            return true
          end
        end
      end
      self.learn.active = false
      self.learn.detect_relative = false
      self.learn.probe_event = nil
      self.learn.probe_deadline = nil
      local cb = self.learn.on_capture
      self.learn.on_capture = nil
      self.learn.rel_samples = event.type == "cc" and { event.value } or {}
      self.learn.rel_suggestion = nil
      if cb then cb(captured) end
    else
      if event.type == "cc" then
        local s = self.learn.rel_samples
        s[#s + 1] = event.value
        if #s > 6 then table.remove(s, 1) end
        self.learn.rel_suggestion = self.mc.suggest_relative_mode(s)
      end
      self.learn.on_capture(captured)
      if self.learn.audition_target and self.learn.audition_source
        and self.mc.matches_source(port_id, event, self.learn.audition_source) then
        local temp_mapping = {
          id = -1,
          enabled = true,
          feedback = false,
          source = {
            port = port_id,
            type = event.type,
            channel = event.channel,
            number = event.number,
            mode = self.learn.audition_mode or "absolute",
          },
          targets = { self.learn.audition_target },
        }
        self:route_mapping(temp_mapping, event)
      end
    end
    self.on_change("learn_captured")
    return true
  end

  -- Live audition while picking target in Quick Learn (filtered strictly to learned source)
  if self.learn.audition_target and event.type ~= "noteoff" then
    if not self.learn.audition_source or self.mc.matches_source(port_id, event, self.learn.audition_source) then
      if event.type == "cc" then
        local samples = self.learn.rel_samples
        samples[#samples + 1] = event.value
        if #samples > 6 then table.remove(samples, 1) end
        self.learn.rel_suggestion = self.mc.suggest_relative_mode(samples)
      end
      local temp_mapping = {
        id = -1,
        enabled = true,
        feedback = false,
        source = {
          port = port_id,
          type = event.type,
          channel = event.channel,
          number = event.number,
          mode = self.learn.audition_mode or "absolute",
        },
        targets = { self.learn.audition_target },
      }
      self:route_mapping(temp_mapping, event)
      self.on_change("audition")
      return true
    end
  end

  -- Match configured mappings
  local matched = false
  local note_thru = false
  local last_matched_idx = nil
  for idx, m in ipairs(self.mappings) do
    if m.enabled and self.mc.matches_source(port_id, event, m.source) then
      matched = true
      if event.type == "note" and not note_thru then
        local src = m.source
        note_thru = (src.note_thru == true and self.mc.matches_value_source(port_id, event, src))
          or (src.gate_note_thru == true and src.gate_type == "note" and self.mc.matches_touch_gate(port_id, event, src))
      end
      last_matched_idx = idx
      event.port = port_id
      self:route_mapping(m, event)
    end
  end

  if matched then
    self.last_routed_mapping_idx = last_matched_idx
    self.last_routed_event = event
    self.last_routed_seq = (self.last_routed_seq or 0) + 1
    if self.last_activity and last_matched_idx then
      self.last_activity.mapping_index = last_matched_idx
    end
    self.on_change("routed")
    return true, note_thru
  end

  return false
end

function Router:take_msg_id() return dt2_sync.take_msg_id(self) end
function Router:send_api_request(api_id, retries, cb) return dt2_sync.send_api_request(self, api_id, retries, cb) end
function Router:request_identify() dt2_sync.request_identify(self) end
function Router:collect_sync_targets() return dt2_sync.collect_sync_targets(self) end
function Router:dispatch_pending_sync(now) dt2_sync.dispatch_pending_sync(self, now) end
function Router:retry_pending_sync(now) return dt2_sync.retry_pending_sync(self, now) end
function Router:tick_attractors() return mode_engine.tick_attractors(self) end
function Router:flush_pending_pattern_rollbacks(slot) return mode_engine.flush_pending_pattern_rollbacks(self, slot) end
function Router:fail_pending_sync(now, msg, flash_ms, ev) dt2_sync.fail_pending_sync(self, now, msg, flash_ms, ev) end
function Router:check_timeouts() dt2_sync.check_timeouts(self) end

function Router:needs_snapshot_sync()
  local rf = self.config.rel_fallback
  for _, m in ipairs(self.mappings) do
    if m.enabled then
      local is_rel_src = self.mc.is_relative_src(m.source)
      local targets = m.targets or {}
      local all_meta = (#targets > 0)
      for _, t in ipairs(targets) do
        if not meta_engine.is_meta_target(t) then
          all_meta = false
          if mode_engine.mode_needs_sync(self.mc, t.mode or m.source.mode, rf, is_rel_src, t) then return true end
        end
      end
      if not all_meta and mode_engine.mode_needs_sync(self.mc, m.source.mode, rf, is_rel_src) then
        return true
      end
    end
  end
  return false
end

function Router:apply_dt2_settings_frame(frame) return dt2_sync.apply_settings_frame(self, frame) end
function Router:get_dt2_diagnostics() return dt2_sync.get_diagnostics(self) end
function Router:request_settings(opts) return dt2_sync.request_settings(self, opts) end
function Router:maybe_startup_sync(opts) return dt2_sync.maybe_startup_sync(self, opts) end
function Router:run_startup_check() return dt2_sync.run_startup_check(self) end
function Router:request_snapshot(slot, opts) dt2_sync.request_snapshot(self, slot, opts) end
function Router:sync_targets(targets, opts) return dt2_sync.sync_target_list(self, targets, opts) end

local function is_dt_name(name)
  if type(name) ~= "string" then return false end
  local lower = string.lower(name)
  return string.find(lower, "digitakt", 1, true) ~= nil
    or string.find(lower, "dt2", 1, true) ~= nil
end

function Router:is_dt2_connected()
  self.config.dt2_port = M.DT2_PORT
  if is_dt_name(self.port_name(M.DT2_PORT)) then return true, M.DT2_PORT end
  return false, nil
end

function Router:ensure_dt2_port()
  self.config.dt2_port = M.DT2_PORT
  return M.DT2_PORT
end

return M
