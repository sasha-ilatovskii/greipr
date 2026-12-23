-- High-level Digitakt II sync orchestrator built on top of lib/sync_channel.lua.
-- Manages:
--   * Boot probe (API_DEVICE -> API_VERSION -> 0x64 Project Settings)
--   * Auto-detection of OUTPUT CH = TRK vs AUTO
--   * TRK mode: zero background polling, debounced Program Change sync + Manual sync
--   * AUTO mode: gated adaptive 0x64 polling with backoff + debounced 0x6B on active_track change + PC & Manual sync
--   * Clean UI snapshot & ring-buffer event log for hardware telemetry.

local SyncChannel = (type(include) == "function") and include("lib/sync_channel") or require("lib.sync_channel")

local M = {}
M.__index = M

M.SCOPES = { "t1", "t4", "t8", "t16", "kit", "pat" }
M.POLL_MODES = { "off", "1000ms", "500ms", "250ms", "1/4", "1/8", "1/16" }

local DEFAULT_WATCH_IDS = {
  "filter.frequency",
  "filter.resonance",
  "track.level",
  "track.mute",
}

local PRIORITY = {
  BOOT = 0,
  MANUAL = 1,
  PC = 2,
  TRACK_SYNC = 3,
  TRACK_POLL = 4,
}

local DEFAULT_ENGINE_CFG = {
  pc_debounce_ms = 200,
  manual_debounce_ms = 40,
  track_debounce_ms = 120,
  poll_backoff_base_ms = 500,
  poll_backoff_max_ms = 4000,
  log_limit = 32,
}

local function merge(base, patch)
  local out = {}
  for k, v in pairs(base) do out[k] = v end
  if type(patch) == "table" then
    for k, v in pairs(patch) do out[k] = v end
  end
  return out
end

function M.new(deps)
  assert(deps and deps.sysex, "SyncEngine requires deps.sysex")
  local self = setmetatable({
    sx = deps.sysex,
    dt2 = deps.dt2_params,
    now_ms = deps.now_ms or function() return math.floor(os.clock() * 1000) end,
    get_bpm = deps.get_bpm or function() return 120 end,
    on_change = deps.on_change or function() end,
    on_log = deps.on_log,
    cfg = merge(DEFAULT_ENGINE_CFG, deps.config),

    watch_all = deps.watch_all == true,
    watch_ids = deps.watch_ids or DEFAULT_WATCH_IDS,

    connected = false,
    device = deps.device or (deps.dt2_params and deps.dt2_params._device) or nil,
    identity = { verified = false, mismatch = false, name = nil, os_version = nil, product_id = nil },
    midi_config = nil,
    detected_mode = nil, -- "trk" | "auto"
    mode_override = "detect", -- "detect" | "trk" | "auto"
    sync_scope = deps.sync_scope or "t4",
    poll_mode = deps.poll_mode or "1/8",
    external_poll_gate = true,

    active_track = 1,
    active_pattern = 0,
    track_synced = false,
    last_status = "CLOSED",
    last_error = nil,

    poll_fail_streak = 0,
    backoff_ms = 0,
    next_poll_at = 0,

    params = {},
    midi_stats = { ch_msgs = 0, pc_msgs = 0 },
    log = {},
  }, M)

  self.channel = SyncChannel.new({
    sysex = self.sx,
    send_midi = deps.send_midi,
    now_ms = self.now_ms,
    config = deps.channel_config,
    get_stream_spec = function(family, dump_type, slot, step)
      return self:_build_stream_spec(family, dump_type, slot, step)
    end,
    on_event = function(kind, data)
      self:_on_channel_event(kind, data)
    end,
  })

  return self
end

function M:_log(fmt, ...)
  local msg = select("#", ...) > 0 and string.format(fmt, ...) or tostring(fmt)
  local ts = self.now_ms()
  self.log[#self.log + 1] = { ts = ts, msg = msg }
  if #self.log > self.cfg.log_limit then
    table.remove(self.log, 1)
  end
  if self.on_log then
    self.on_log(string.format("[%d] %s", math.floor(ts), msg))
  end
end

function M:_notify(reason)
  if self.on_change then
    self.on_change(reason)
  end
end

function M:_on_channel_event(kind, data)
  if kind == "step_ok" then
    local lbl = (data.step and data.step.label) or "?"
    if not (data.job and data.job.silent) then
      self:_log("OK %s (%dms %dB)", lbl, data.rtt_ms or 0, (data.frame and data.frame.raw_len) or 0)
    end
  elseif kind == "step_retry" then
    local lbl = (data.step and data.step.label) or "?"
    self:_log("RETRY %s (%s) left=%d", lbl, tostring(data.reason), data.retries_left or 0)
  elseif kind == "job_fail" then
    local key = (data.job and data.job.key) or "?"
    if not (data.job and data.job.silent) then
      self.last_error = tostring(data.reason)
      self.last_status = "ERR: " .. tostring(data.reason)
      self:_log("FAIL %s: %s", key, tostring(data.reason))
    elseif data.reason ~= "superseded" then
      self:_log("BG-FAIL %s: %s", key, tostring(data.reason))
    end
  elseif kind == "job_ok" then
    if data.job and data.job.key ~= "track_poll" then
      local interval = self:_poll_interval_ms()
      if interval then
        self.next_poll_at = math.max(self.next_poll_at or 0, self.now_ms() + interval)
      end
    end
  elseif kind == "job_upgraded" then
    self:_log("UPGRADE %s <- %s", data.active.key, data.by.key)
  end
  self:_notify(kind)
end

function M:effective_mode()
  if self.mode_override == "trk" or self.mode_override == "auto" then
    return self.mode_override
  end
  return self.detected_mode or "trk"
end

function M:_needed_keys_for_tracks(tracks)
  if self.watch_all or not self.dt2 then
    return nil
  end
  local keys = {}
  for _, trk in ipairs(tracks) do
    for _, pid in ipairs(self.watch_ids) do
      keys[tostring(trk) .. ":" .. pid] = true
    end
  end
  return keys
end

function M:_build_stream_spec(family, dump_type, slot, step)
  local expected_family = (self.device and self.device.sysex_family) or self.sx.FAMILY_DIGITAKT_II
  if family ~= expected_family then
    return false
  end
  if not self.dt2 then
    return nil
  end
  local track_hint = (dump_type == self.sx.KIT_TRACK_SOUND_RESPONSE) and ((slot or 0) + 1) or nil
  local needed = step and step.needed_keys or nil
  return self.sx.build_watch_map(dump_type, self.dt2.PARAMETERS, needed, track_hint, self.device or self.dt2)
end

function M:_apply_dump_frame(frame, step)
  local dev = self.device or self.dt2
  if self.dt2 then
    local params = frame.params or self.dt2.PARAMETERS
    local values, err = self.sx.extract_values_from_frame(frame, params, step and step.needed_keys or nil, dev)
    if not values then
      return false, err or "extract_failed"
    end
    for k, v in pairs(values) do
      self.params[k] = v
    end
  end

  if frame.type == self.sx.PROJECT_SETTINGS_RESPONSE then
    local mcfg = self.sx.extract_midi_config_from_settings(frame, dev)
    if mcfg then
      self.midi_config = mcfg
      local new_mode = (mcfg.port_config and mcfg.port_config.output_ch == "auto") and "auto" or "trk"
      if self.detected_mode ~= new_mode then
        self:_log("MODE %s -> %s", tostring(self.detected_mode or "?"), string.upper(new_mode))
        self.detected_mode = new_mode
        if self:effective_mode() == "trk" then
          self.channel:cancel("track_poll")
          self.channel:cancel("track_sync")
        end
      end
    end
    local ap = self.sx.extract_active_pattern_from_settings(frame, dev)
    if ap ~= nil then
      self.active_pattern = ap
    end
    local at = self.sx.extract_active_track_from_settings(frame, dev)
    if at ~= nil then
      local prev = self.active_track
      self.active_track = at
      if prev ~= at then
        self:_log("TRK %02d -> %02d", prev or 0, at)
        if self:effective_mode() == "auto" then
          self.track_synced = false
          self:_schedule_track_sync(at)
        end
      end
    end
  elseif frame.type == self.sx.KIT_TRACK_SOUND_RESPONSE then
    local trk = (frame.slot or 0) + 1
    if trk == self.active_track then
      self.track_synced = true
    end
  elseif frame.type == self.sx.ACTIVE_KIT_RESPONSE or frame.type == self.sx.ACTIVE_PATTERN_KIT_RESPONSE then
    self.track_synced = true
  end

  return true
end

function M:_make_settings_step(label)
  local tracks = { self.active_track or 1 }
  return {
    kind = "dump",
    label = label or "0x64 SET",
    request_type = self.sx.PROJECT_SETTINGS_REQUEST,
    expected_type = self.sx.PROJECT_SETTINGS_RESPONSE,
    expected_slot = 0,
    needed_keys = self:_needed_keys_for_tracks(tracks),
  }
end

function M:_make_track_step(trk)
  return {
    kind = "dump",
    label = string.format("0x6B T%02d", trk),
    request_type = self.sx.KIT_TRACK_SOUND_REQUEST,
    expected_type = self.sx.KIT_TRACK_SOUND_RESPONSE,
    expected_slot = trk - 1,
    needed_keys = self:_needed_keys_for_tracks({ trk }),
  }
end

function M:_build_scope_steps(scope, custom_tracks)
  local sc = scope or self.sync_scope or "t4"
  local steps = {}
  if sc == "settings" then
    steps[1] = self:_make_settings_step("0x64 SET")
    return steps
  elseif sc == "kit" then
    local all = {}
    for t = 1, 16 do all[t] = t end
    steps[1] = {
      kind = "dump",
      label = "0x6A KIT",
      request_type = self.sx.ACTIVE_KIT_REQUEST,
      expected_type = self.sx.ACTIVE_KIT_RESPONSE,
      expected_slot = nil,
      needed_keys = self:_needed_keys_for_tracks(all),
    }
    return steps
  elseif sc == "pat" then
    local all = {}
    for t = 1, 16 do all[t] = t end
    steps[1] = {
      kind = "dump",
      label = "0x68 PAT",
      request_type = self.sx.ACTIVE_PATTERN_KIT_REQUEST,
      expected_type = self.sx.ACTIVE_PATTERN_KIT_RESPONSE,
      expected_slot = nil,
      needed_keys = self:_needed_keys_for_tracks(all),
    }
    return steps
  end

  local tracks = custom_tracks
  if not tracks then
    if sc == "t1" then
      tracks = { self.active_track or 1 }
    elseif sc == "t4" then
      tracks = { 1, 2, 3, 4 }
    elseif sc == "t8" then
      tracks = { 1, 2, 3, 4, 5, 6, 7, 8 }
    else
      tracks = {}
      for t = 1, 16 do tracks[t] = t end
    end
  end
  for _, trk in ipairs(tracks) do
    steps[#steps + 1] = self:_make_track_step(trk)
  end
  return steps
end

function M:_schedule_track_sync(trk)
  return self.channel:enqueue({
    key = "track_sync",
    priority = PRIORITY.TRACK_SYNC,
    debounce_ms = self.cfg.track_debounce_ms,
    silent = true,
    interruptible = true,
    max_retries = 1,
    supersedes_keys = { track_poll = true },
    build_steps = function()
      return { self:_make_track_step(self.active_track or trk) }
    end,
    on_step_ok = function(frame, step)
      return self:_apply_dump_frame(frame, step)
    end,
    on_done = function()
      self:_log("TRK T%02d SYNCED", self.active_track or trk)
      self:_notify("track_synced")
    end,
    on_fail = function()
      self:_notify("track_sync_fail")
    end,
  })
end

function M:open(opts)
  local opened = self.channel:open()
  if not opened then return false end
  self.last_status = "OPEN"
  self.last_error = nil
  self.poll_fail_streak = 0
  self.backoff_ms = 0
  self.next_poll_at = self.now_ms()
  self:_log("CHANNEL OPEN")
  if not (opts and opts.skip_boot) then
    self:boot_probe()
  end
  self:_notify("open")
  return true
end

function M:close()
  local closed = self.channel:close({ clear_queue = true })
  if not closed then return false end
  self.track_synced = false
  self.last_status = "CLOSED"
  self:_log("CHANNEL CLOSED")
  self:_notify("close")
  return true
end

function M:set_connected(is_conn)
  local next_c = is_conn == true
  if self.connected == next_c then return end
  self.connected = next_c
  if next_c then
    self:_log("DT2 CONNECTED")
    if not self.channel:is_open() then
      self:open()
    end
  else
    self:_log("DT2 DISCONNECTED")
    self:close()
  end
end

function M:boot_probe()
  return self.channel:enqueue({
    key = "boot",
    priority = PRIORITY.BOOT,
    debounce_ms = 0,
    silent = false,
    interruptible = false,
    max_retries = 2,
    supersedes_keys = { track_poll = true, track_sync = true },
    steps = {
      { kind = "api", api_id = self.sx.API_DEVICE, label = "API DEV" },
      { kind = "api", api_id = self.sx.API_VERSION, label = "API VER" },
      self:_make_settings_step("BOOT 0x64"),
    },
    on_step_ok = function(frame, step)
      if step.kind == "api" then
        if step.api_id == self.sx.API_DEVICE then
          local pid, name = self.sx.parse_device_args(frame.args)
          local expected_pid = (self.device and self.device.product_id) or self.sx.PRODUCT_ID_DIGITAKT_II
          self.identity.product_id = pid
          self.identity.name = name
          self.identity.mismatch = (pid ~= nil and pid ~= expected_pid)
          self.identity.verified = (pid == expected_pid)
        elseif step.api_id == self.sx.API_VERSION then
          local _, ver = self.sx.parse_version_args(frame.args)
          self.identity.os_version = ver
        end
        return true
      end
      return self:_apply_dump_frame(frame, step)
    end,
    on_done = function()
      self.last_status = "READY (" .. string.upper(self:effective_mode()) .. ")"
      self.last_error = nil
      self:_log("BOOT OK %s OS %s [%s]",
        tostring(self.identity.name or "DT2"),
        tostring(self.identity.os_version or "?"),
        string.upper(self:effective_mode()))
      if self:effective_mode() == "auto" then
        self.track_synced = false
        self:_schedule_track_sync(self.active_track)
      else
        self:sync_manual({ scope = self.sync_scope })
      end
      self:_notify("boot_ok")
    end,
    on_fail = function(reason)
      self.last_error = tostring(reason)
      self.last_status = "BOOT ERR"
      self:_notify("boot_fail")
    end,
  })
end

function M:sync_settings(opts)
  opts = opts or {}
  return self.channel:enqueue({
    key = "settings",
    priority = PRIORITY.MANUAL,
    debounce_ms = 0,
    silent = opts.silent == true,
    interruptible = false,
    max_retries = 1,
    upgrade_dump_type = self.sx.PROJECT_SETTINGS_RESPONSE,
    supersedes_keys = { track_poll = true },
    build_steps = function()
      return { self:_make_settings_step("GET 0x64") }
    end,
    on_step_ok = function(frame, step)
      return self:_apply_dump_frame(frame, step)
    end,
    on_done = function()
      self.last_status = "SET OK (" .. string.upper(self:effective_mode()) .. ")"
      self.last_error = nil
      self:_notify("settings_ok")
    end,
  })
end

function M:sync_manual(opts)
  opts = opts or {}
  local scope = opts.scope or self.sync_scope
  local refresh_settings = opts.refresh_settings == true
  return self.channel:enqueue({
    key = "manual_sync",
    priority = PRIORITY.MANUAL,
    debounce_ms = opts.immediate and 0 or self.cfg.manual_debounce_ms,
    silent = false,
    interruptible = true,
    max_retries = 1,
    upgrade_dump_type = (scope == "settings") and self.sx.PROJECT_SETTINGS_RESPONSE or nil,
    supersedes_keys = { pc_sync = true, track_sync = true, track_poll = true },
    build_steps = function()
      local steps = {}
      if refresh_settings and scope ~= "settings" then
        steps[#steps + 1] = self:_make_settings_step("0x64 SET")
      end
      for _, s in ipairs(self:_build_scope_steps(scope, opts.tracks)) do
        steps[#steps + 1] = s
      end
      return steps
    end,
    on_step_ok = function(frame, step)
      return self:_apply_dump_frame(frame, step)
    end,
    on_done = function()
      self.last_status = "SYNC OK (" .. string.upper(scope) .. ")"
      self.last_error = nil
      self:_notify("sync_ok")
    end,
  })
end

function M:schedule_pc_sync(slot)
  if slot ~= nil then
    self.active_pattern = slot
  end
  self:_log("PC -> %s", self.sx.format_slot(self.active_pattern))
  return self.channel:enqueue({
    key = "pc_sync",
    priority = PRIORITY.PC,
    debounce_ms = self.cfg.pc_debounce_ms,
    silent = false,
    interruptible = true,
    max_retries = 1,
    supersedes_keys = { track_sync = true, track_poll = true },
    build_steps = function()
      if self:effective_mode() == "auto" then
        return {
          self:_make_settings_step("PC 0x64"),
          self:_make_track_step(self.active_track or 1),
        }
      end
      return self:_build_scope_steps(self.sync_scope)
    end,
    on_step_ok = function(frame, step)
      return self:_apply_dump_frame(frame, step)
    end,
    on_done = function()
      self.last_status = "PC " .. self.sx.format_slot(self.active_pattern) .. " OK"
      self.last_error = nil
      self:_notify("pc_sync_ok")
    end,
  })
end

function M:_poll_interval_ms()
  local mode = self.poll_mode
  if not mode or mode == "off" then return nil end
  if mode == "1000ms" then return 1000 end
  if mode == "500ms" then return 500 end
  if mode == "250ms" then return 250 end
  local bpm = tonumber(self.get_bpm and self.get_bpm()) or 120
  if bpm <= 0 then bpm = 120 end
  if mode == "1/4" then return math.floor(60000 / bpm + 0.5) end
  if mode == "1/8" then return math.floor(30000 / bpm + 0.5) end
  if mode == "1/16" then return math.floor(15000 / bpm + 0.5) end
  return nil
end

function M:is_poll_gate_open()
  if not self.channel:is_open() then return false end
  if self:effective_mode() ~= "auto" then return false end
  if not self.external_poll_gate then return false end
  if not self:_poll_interval_ms() then return false end
  return true
end

function M:_maybe_schedule_poll(now)
  if not self:is_poll_gate_open() then return end
  if self.channel.fsm ~= SyncChannel.FSM.IDLE then return end
  if #self.channel.queue > 0 then return end
  if now < (self.next_poll_at or 0) then return end

  local interval = self:_poll_interval_ms()
  if not interval then return end

  self.channel:enqueue({
    key = "track_poll",
    priority = PRIORITY.TRACK_POLL,
    debounce_ms = 0,
    quiet_midi = true,
    silent = true,
    interruptible = true,
    max_retries = 0,
    steps = { self:_make_settings_step("POLL 0x64") },
    on_step_ok = function(frame, step)
      return self:_apply_dump_frame(frame, step)
    end,
    on_done = function()
      self.poll_fail_streak = 0
      self.backoff_ms = 0
      self.next_poll_at = self.now_ms() + (self:_poll_interval_ms() or interval)
    end,
    on_fail = function(reason)
      if reason == "superseded" or reason == "preempted" or reason == "closed" then
        self.next_poll_at = self.now_ms() + (self:_poll_interval_ms() or interval)
        return
      end
      self.poll_fail_streak = self.poll_fail_streak + 1
      local b = self.cfg.poll_backoff_base_ms * (2 ^ math.min(self.poll_fail_streak - 1, 3))
      self.backoff_ms = math.min(b, self.cfg.poll_backoff_max_ms)
      self.next_poll_at = self.now_ms() + self.backoff_ms
    end,
  })
end

function M:on_midi(bytes)
  local leftover = self.channel:on_midi(bytes)
  if not leftover or #leftover == 0 then
    return
  end
  local status = leftover[1]
  if status >= 0x80 and status < 0xF0 then
    self.midi_stats.ch_msgs = self.midi_stats.ch_msgs + 1
    local msg_type = status & 0xF0
    if msg_type == 0xC0 and #leftover >= 2 then
      self.midi_stats.pc_msgs = self.midi_stats.pc_msgs + 1
      local slot = leftover[2] & 0x7F
      if self.channel:is_open() then
        self:schedule_pc_sync(slot)
      end
    end
  end
end

function M:tick(now)
  now = now or self.now_ms()
  self.channel:tick(now)
  self:_maybe_schedule_poll(now)
end

function M:set_scope(scope)
  self.sync_scope = scope
  self:_notify("config")
end

function M:set_poll_mode(mode)
  self.poll_mode = mode
  self.next_poll_at = self.now_ms()
  if mode == "off" then
    self.channel:cancel("track_poll")
  end
  self:_notify("config")
end

function M:set_poll_gate(open)
  self.external_poll_gate = open == true
  if not self.external_poll_gate then
    self.channel:cancel("track_poll")
  end
  self:_log("POLL GATE %s", self.external_poll_gate and "OPEN" or "CLOSED")
  self:_notify("config")
end

function M:set_mode_override(mode)
  self.mode_override = mode or "detect"
  if self:effective_mode() == "trk" then
    self.channel:cancel("track_poll")
    self.channel:cancel("track_sync")
  end
  self:_notify("config")
end

function M:set_gap_ms(ms)
  self.channel:set_config({ inter_job_gap_ms = ms })
  self:_notify("config")
end

function M:snapshot()
  local ch = self.channel:state()
  local trk = self.active_track or 1
  local pfx = tostring(trk) .. ":"
  return {
    connected = self.connected,
    identity = self.identity,
    mode = self:effective_mode(),
    detected_mode = self.detected_mode,
    mode_override = self.mode_override,
    active_track = trk,
    active_pattern = self.active_pattern,
    pattern_label = self.sx.format_slot(self.active_pattern or 0),
    track_synced = self.track_synced,
    sync_scope = self.sync_scope,
    poll_mode = self.poll_mode,
    poll_gate_open = self:is_poll_gate_open(),
    external_poll_gate = self.external_poll_gate,
    backoff_ms = self.backoff_ms,
    gap_ms = self.channel.config.inter_job_gap_ms,
    last_status = self.last_status,
    last_error = self.last_error,
    fsm = ch.fsm,
    open = ch.open,
    rx_active = ch.rx_active,
    in_flight = ch.in_flight,
    queue = ch.queue,
    stats = ch.stats,
    midi_stats = self.midi_stats,
    live_params = {
      flt = self.params[pfx .. "filter.frequency"],
      res = self.params[pfx .. "filter.resonance"],
      lvl = self.params[pfx .. "track.level"],
      mut = self.params[pfx .. "track.mute"],
    },
    log = self.log,
  }
end

return M
