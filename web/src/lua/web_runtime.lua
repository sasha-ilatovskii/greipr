-- Web / PWA Runtime Adapter for Greipr (runs inside Lua 5.4 WASM via wasmoon).
-- Bridges the unmodified norns core (`lib/*.lua`) to JavaScript via deterministic JSON
-- snapshots/commands and zero-allocation fast paths for MIDI TX/RX.

local dt2_params = require("lib.dt2_params")
local devices = require("lib.devices")
local midi_core = require("lib.midi_core")
local sysex = require("lib.sysex")
local router_mod = require("lib.router")
local meta_engine = require("lib.meta_engine")
local storage = require("lib.storage")

local M = {}

-- =============================================================================
-- Minimal deterministic JSON encoder / decoder (handles arrays vs objects cleanly)
-- =============================================================================

local ESC_MAP = {
  ["\\"] = "\\\\",
  ['"'] = '\\"',
  ["\b"] = "\\b",
  ["\f"] = "\\f",
  ["\n"] = "\\n",
  ["\r"] = "\\r",
  ["\t"] = "\\t",
}

local function encode_str(s)
  return '"' .. string.gsub(s, '[\\"%z\1-\31]', function(c)
    return ESC_MAP[c] or string.format("\\u%04x", string.byte(c))
  end) .. '"'
end

local function is_seq_array(t)
  if getmetatable(t) and getmetatable(t).__jsontype == "array" then
    return true
  end
  if getmetatable(t) and getmetatable(t).__jsontype == "object" then
    return false
  end
  local max_i = 0
  local count = 0
  for k in pairs(t) do
    if type(k) == "number" and k >= 1 and k % 1 == 0 then
      if k > max_i then max_i = k end
      count = count + 1
    else
      return false
    end
  end
  return count > 0 and max_i == count
end

local ARRAY_MT = { __jsontype = "array" }
local OBJECT_MT = { __jsontype = "object" }

local function as_array(t)
  return setmetatable(t or {}, ARRAY_MT)
end

local function as_object(t)
  return setmetatable(t or {}, OBJECT_MT)
end

local function encode_json(v)
  local tv = type(v)
  if v == nil then
    return "null"
  elseif tv == "boolean" then
    return v and "true" or "false"
  elseif tv == "number" then
    if v ~= v or v == math.huge or v == -math.huge then
      return "null"
    end
    if math.type and math.type(v) == "integer" then
      return tostring(v)
    end
    return string.format("%.10g", v)
  elseif tv == "string" then
    return encode_str(v)
  elseif tv == "table" then
    if is_seq_array(v) then
      local parts = {}
      for i = 1, #v do
        parts[i] = encode_json(v[i])
      end
      return "[" .. table.concat(parts, ",") .. "]"
    else
      local parts = {}
      for k, val in pairs(v) do
        if val ~= nil and (type(k) == "string" or type(k) == "number") then
          parts[#parts + 1] = encode_str(tostring(k)) .. ":" .. encode_json(val)
        end
      end
      return "{" .. table.concat(parts, ",") .. "}"
    end
  end
  return "null"
end

-- Simple RFC 8259 JSON decoder
local function decode_json(str)
  if type(str) ~= "string" then return nil end
  local pos = 1
  local len = #str

  local function skip_ws()
    while pos <= len do
      local b = string.byte(str, pos)
      if b == 32 or b == 9 or b == 10 or b == 13 then
        pos = pos + 1
      else
        break
      end
    end
  end

  local parse_value

  local function parse_string()
    pos = pos + 1 -- skip opening "
    local out = {}
    while pos <= len do
      local c = string.sub(str, pos, pos)
      if c == '"' then
        pos = pos + 1
        return table.concat(out)
      elseif c == "\\" then
        pos = pos + 1
        local esc = string.sub(str, pos, pos)
        if esc == '"' or esc == "\\" or esc == "/" then
          out[#out + 1] = esc
        elseif esc == "b" then
          out[#out + 1] = "\b"
        elseif esc == "f" then
          out[#out + 1] = "\f"
        elseif esc == "n" then
          out[#out + 1] = "\n"
        elseif esc == "r" then
          out[#out + 1] = "\r"
        elseif esc == "t" then
          out[#out + 1] = "\t"
        elseif esc == "u" then
          local hex = string.sub(str, pos + 1, pos + 4)
          local code = tonumber(hex, 16) or 32
          pos = pos + 4
          if utf8 and utf8.char then
            out[#out + 1] = utf8.char(code)
          elseif code < 128 then
            out[#out + 1] = string.char(code)
          else
            out[#out + 1] = "?"
          end
        end
        pos = pos + 1
      else
        out[#out + 1] = c
        pos = pos + 1
      end
    end
    return table.concat(out)
  end

  local function parse_number()
    local start = pos
    local s = string.match(str, "^-?%d+%.?%d*[eE]?[+-]?%d*", start)
    pos = start + #s
    return tonumber(s)
  end

  local function parse_array()
    pos = pos + 1 -- skip [
    local arr = {}
    skip_ws()
    if string.sub(str, pos, pos) == "]" then
      pos = pos + 1
      return arr
    end
    while pos <= len do
      skip_ws()
      arr[#arr + 1] = parse_value()
      skip_ws()
      local c = string.sub(str, pos, pos)
      if c == "," then
        pos = pos + 1
      elseif c == "]" then
        pos = pos + 1
        return arr
      else
        break
      end
    end
    return arr
  end

  local function parse_object()
    pos = pos + 1 -- skip {
    local obj = {}
    skip_ws()
    if string.sub(str, pos, pos) == "}" then
      pos = pos + 1
      return obj
    end
    while pos <= len do
      skip_ws()
      if string.sub(str, pos, pos) ~= '"' then break end
      local key = parse_string()
      skip_ws()
      if string.sub(str, pos, pos) == ":" then pos = pos + 1 end
      skip_ws()
      local val = parse_value()
      obj[key] = val
      skip_ws()
      local c = string.sub(str, pos, pos)
      if c == "," then
        pos = pos + 1
      elseif c == "}" then
        pos = pos + 1
        return obj
      else
        break
      end
    end
    return obj
  end

  parse_value = function()
    skip_ws()
    local c = string.sub(str, pos, pos)
    if c == '"' then
      return parse_string()
    elseif c == "{" then
      return parse_object()
    elseif c == "[" then
      return parse_array()
    elseif c == "t" and string.sub(str, pos, pos + 3) == "true" then
      pos = pos + 4
      return true
    elseif c == "f" and string.sub(str, pos, pos + 4) == "false" then
      pos = pos + 5
      return false
    elseif c == "n" and string.sub(str, pos, pos + 3) == "null" then
      pos = pos + 4
      return nil
    else
      return parse_number()
    end
  end

  return parse_value()
end

-- Normalize JSON-decoded profile data (string snapshot keys "1".."4" -> numeric 1..4)
local function normalize_profile_from_json(data)
  if type(data) ~= "table" then
    return { schema = 2, mappings = {}, feedback_rules = {}, snapshots = {} }
  end
  local snaps = {}
  if type(data.snapshots) == "table" then
    for k, v in pairs(data.snapshots) do
      local nk = tonumber(k)
      if nk and nk >= 1 and type(v) == "table" then
        snaps[nk] = v
      end
    end
  end
  return {
    schema = tonumber(data.schema) or 2,
    device = type(data.device) == "string" and data.device ~= "" and data.device or nil,
    updated_at = tonumber(data.updated_at),
    mappings = type(data.mappings) == "table" and data.mappings or {},
    feedback_rules = type(data.feedback_rules) == "table" and data.feedback_rules or {},
    snapshots = snaps,
    snap_exclude = type(data.snap_exclude) == "table" and data.snap_exclude or nil,
  }
end

-- =============================================================================
-- Runtime instance factory
-- =============================================================================

local GLIDE_RATES = {
  { beats = 0.25, label = "1/4" },
  { beats = 0.5,  label = "1/2" },
  { beats = 1,    label = "1b" },
  { beats = 2,    label = "2b" },
  { beats = 4,    label = "4b" },
  { beats = 8,    label = "8b" },
  { beats = 16,   label = "16b" },
}

local ENC_SCALES = {
  { scale = 0.25, label = "/4" },
  { scale = 0.5,  label = "/2" },
  { scale = 1,    label = "x1" },
  { scale = 2,    label = "x2" },
  { scale = 4,    label = "x4" },
  { scale = 12,   label = "x12" },
}

function M.create(host)
  host = host or {}
  local learn_mode = nil
  local reading_settings = false
  local last_sync_at = nil
  local cached_snaps_out = nil

  local LIVE_ONLY_REASONS = {
    routed = true,
    dt2_cc = true,
    audition = true,
    morph_changed = true,
    meta_action = true,
    learn_captured = true,
    learn_probing = true,
    dt2_during_learn = true,
    sync_progress = true,
  }

  local function send_midi(port_id, bytes)
    if not bytes or #bytes == 0 then return end
    local n = #bytes
    if n <= 3 and host.send_midi_short then
      host.send_midi_short(port_id, bytes[1] or 0, bytes[2] or 0, bytes[3] or 0, n)
    elseif host.send_midi_hex then
      local hex = {}
      for i = 1, n do
        hex[i] = string.format("%02X", (bytes[i] or 0) & 0xFF)
      end
      host.send_midi_hex(port_id, table.concat(hex))
    end
  end

  local router
  router = router_mod.new({
    dt2_params = dt2_params,
    midi_core = midi_core,
    sysex = sysex,
    send_midi = send_midi,
    port_name = function(port_id)
      if host.port_name then
        return host.port_name(port_id) or "none"
      end
      return "none"
    end,
    unassigned_devices = function()
      return {}
    end,
    now_ms = function()
      if host.now_ms then
        return host.now_ms()
      end
      return math.floor(os.clock() * 1000)
    end,
    get_bpm = function()
      if host.get_bpm then
        return host.get_bpm() or 120
      end
      return 120
    end,
    on_change = function(reason)
      if not LIVE_ONLY_REASONS[reason] then
        cached_snaps_out = nil
      end
      if reason == "sync_ok" or reason == "sync_timeout" or reason == "sync_error" then
        reading_settings = false
        if reason == "sync_ok" then
          last_sync_at = host.now_ms and host.now_ms() or 0
        end
      elseif reason == "learn_stopped" or reason == "learn_captured" then
        if not router or not router.learn or not router.learn.active then
          learn_mode = nil
        end
      elseif reason == "snapshot_recalled" then
        if router then
          router.mru_slots = {}
          router.mru_times = {}
          router.mru_seq = {}
          router.mru_source_norm = {}
        end
      end
      if host.on_change then
        host.on_change(reason or "change")
      end
    end,
  })

  -- Web PWA keeps mapping & feedback names empty until explicitly assigned
  function router:build_mapping_name() return "" end
  function router:build_feedback_name() return "" end

  local api = { router = router }

  -- ---------------------------------------------------------------------------
  -- Fast MIDI RX
  -- ---------------------------------------------------------------------------

  function api.on_midi_short(port_id, b1, b2, b3, len)
    if len == 1 then
      return router:on_midi(port_id, { b1 })
    elseif len == 2 then
      return router:on_midi(port_id, { b1, b2 })
    else
      return router:on_midi(port_id, { b1, b2, b3 })
    end
  end

  local HEX_NIB = {}
  for i = 0, 9 do HEX_NIB[48 + i] = i end
  for i = 0, 5 do
    HEX_NIB[65 + i] = 10 + i
    HEX_NIB[97 + i] = 10 + i
  end

  function api.on_midi_hex(port_id, hex_str)
    if type(hex_str) ~= "string" then return false end
    local n = #hex_str
    if n < 2 then return false end
    local bytes = {}
    local bi = 0
    for i = 1, n - 1, 2 do
      local hi = HEX_NIB[string.byte(hex_str, i)] or 0
      local lo = HEX_NIB[string.byte(hex_str, i + 1)] or 0
      bi = bi + 1
      bytes[bi] = (hi << 4) | lo
    end
    return router:on_midi(port_id, bytes)
  end

  function api.tick()
    router:check_timeouts()
    router:tick_attractors()
    router:flush_pending_morph()
    router:flush_pending_recall()
  end

  -- ---------------------------------------------------------------------------
  -- Catalog & Formatting
  -- ---------------------------------------------------------------------------

  function api.get_catalog_json()
    local cur_dt2 = router.dt2 or dt2_params
    local cur_dev = router.device or devices.get("dt2")
    local sections = as_array({})
    for _, sec in ipairs(cur_dt2.SECTIONS) do
      local params = as_array({})
      for _, p in ipairs(cur_dt2.BY_SECTION[sec.id] or {}) do
        local pmin, pmax = cur_dt2.domain(p)
        local vals = nil
        if cur_dt2.is_discrete_list(p) then
          vals = as_array({})
          for i, entry in ipairs(p.values) do
            vals[i] = { short = entry.short or entry.label, label = entry.label or entry.short }
          end
        end
        local mviews = cur_dt2.machine_views(p)
        local machines = nil
        if mviews then
          machines = as_array({})
          for i, mv in ipairs(mviews) do
            local mvals = nil
            if type(mv.values) == "table" and #mv.values > 0 then
              mvals = as_array({})
              for j, me in ipairs(mv.values) do
                mvals[j] = { short = me.short or me.label, label = me.label or me.short }
              end
            end
            machines[i] = {
              machine = mv.machine,
              machine_label = mv.machine_label,
              label = mv.label,
              min = mv.min,
              max = mv.max,
              values = mvals,
              display_offset = mv.display_offset or 0,
              display_style = mv.display_style,
              na = mv.na == true,
            }
          end
        end
        params[#params + 1] = {
          id = p.id,
          section = p.section,
          label = p.label,
          short = p.short,
          cc = p.cc,
          is_fx = p.is_fx == true,
          track_kind = p.track_kind,
          kind = p.kind or "continuous",
          min = pmin,
          max = pmax,
          display_offset = p.display_offset or 0,
          display_style = p.display_style,
          values = vals,
          machine_dependent = p.machine_dependent == true,
          machine_group = p.machine_group,
          nrpn_tx_steps = p.nrpn_tx_steps,
          machines = machines,
        }
      end
      sections[#sections + 1] = {
        id = sec.id,
        label = sec.label or sec.id,
        is_fx = sec.is_fx == true,
        track_kind = sec.track_kind,
        params = params,
      }
    end

    local meta_actions = as_array({})
    for i, a in ipairs(meta_engine.ACTIONS) do
      meta_actions[i] = {
        id = a.id,
        short = a.short,
        label = a.label,
        modes = as_array(a.modes),
        default_mode = a.default_mode,
        default_arg = a.default_arg,
        default_arg2 = a.default_arg2,
        allow_in_safe = a.allow_in_safe == true,
      }
    end

    local sys_states = as_array({})
    for i, s in ipairs(meta_engine.SYS_STATES) do
      local vals = nil
      if type(s.values) == "table" and #s.values > 0 then
        vals = as_array({})
        for j, entry in ipairs(s.values) do
          vals[j] = { short = entry.short, label = entry.label }
        end
      end
      sys_states[i] = {
        id = s.id,
        short = s.short,
        label = s.label,
        kind = s.kind,
        min = s.min,
        max = s.max,
        values = vals,
      }
    end

    local avail = as_array({})
    for i, d in ipairs(devices.list()) do
      avail[i] = { id = d.id, short_name = d.short_name, name = d.name }
    end

    return encode_json({
      device = {
        id = cur_dev.id,
        name = cur_dev.name,
        short_name = cur_dev.short_name,
        product_id = cur_dev.product_id,
        audio_tracks = cur_dev.audio_tracks,
        total_tracks = cur_dev.total_tracks,
        track_labels = as_array(cur_dev.track_labels or cur_dt2.TRACK_LABELS),
        track_long_labels = as_array(cur_dev.track_long_labels or cur_dt2.TRACK_LONG_LABELS),
      },
      available_devices = avail,
      dt2_sections = sections,
      meta_actions = meta_actions,
      sys_states = sys_states,
      glide_rates = as_array(GLIDE_RATES),
      enc_scales = as_array(ENC_SCALES),
      p01_source_ccs = as_array(cur_dev.p01_source_ccs or midi_core.P01_SOURCE_CCS),
      p01_default_cc = midi_core.P01_DEFAULT_CC,
    })
  end

  function api.format_param_value(param_id, raw_val, machine_id)
    local cur_dt2 = router.dt2 or dt2_params
    if raw_val == nil then return "--" end
    local sys_def = meta_engine.SYS_BY_ID[param_id]
    if sys_def then
      return cur_dt2.format_label(sys_def, raw_val)
    end
    local p = cur_dt2.BY_ID[param_id]
    if not p then return tostring(raw_val) end
    if machine_id and machine_id ~= "" and p.machine_specs and p.machine_specs[machine_id] then
      return cur_dt2.format_label(p.machine_specs[machine_id], raw_val)
    end
    return cur_dt2.format_label(p, raw_val)
  end

  -- ---------------------------------------------------------------------------
  -- Snapshot builder
  -- ---------------------------------------------------------------------------

  local function format_target_short(t)
    local cur_dt2 = router.dt2 or dt2_params
    local cur_dev = router.device or devices.get("dt2")
    if meta_engine.is_meta_target(t) then
      return meta_engine.format_target(t)
    end
    local p = cur_dt2.BY_ID[t.parameter_id]
    local pname = p and p.short or tostring(t.parameter_id or "?")
    local tprefix
    if t.track == "fx" then
      tprefix = "GFX"
    elseif t.track == "auto" then
      tprefix = "AUT"
    elseif t.track == "current" then
      tprefix = "CUR"
    else
      local n = tonumber(t.track)
      if n and n > (cur_dev.audio_tracks or 16) and cur_dt2.format_track_code then
        tprefix = cur_dt2.format_track_code(n)
      else
        tprefix = "T" .. tostring(t.track or 1)
      end
    end
    return tprefix .. " " .. pname
  end

  local function get_target_telemetry(m, t, ti)
    local pkey = (ti == 1) and m.id or (tostring(m.id) .. ":" .. tostring(ti))
    local ps = router.pickup_state and router.pickup_state[pkey] or nil
    local waiting_pickup = false
    local anchor_norm = nil
    local raw_val = nil
    local formatted = "--"
    local norm = nil
    local bipolar = false
    local section = ""

    if t then
      if meta_engine.is_meta_target(t) then
        section = "sys"
        formatted = meta_engine.format_target(t)
        if t.parameter_id == "meta.morph" and router.morph then
          norm = router.morph.pos or 0
          formatted = string.format("%d%%", math.floor(norm * 100 + 0.5))
        elseif t.parameter_id == "meta.arm" then
          raw_val = router.config.armed and 1 or 0
          norm = raw_val
          formatted = router.config.armed and "ARM" or "SAFE"
        elseif t.parameter_id == "meta.snap_slot" then
          raw_val = router.active_snap_slot or 1
          norm = (raw_val - 1) / 3
          formatted = "S" .. tostring(raw_val)
        end
      else
        local cur_dt2 = router.dt2 or dt2_params
        local key = router:state_key(t)
        local p = cur_dt2.BY_ID[t.parameter_id]
        if key and router.param_state then
          raw_val = router.param_state[key]
        end
        if p then
          section = p.section or ""
          bipolar = (p.display_offset or 0) ~= 0
          if raw_val ~= nil then
            formatted = cur_dt2.format_short(p, raw_val)
            norm = cur_dt2.normalize(p, raw_val)
          end
        elseif raw_val ~= nil then
          formatted = tostring(raw_val)
          norm = raw_val / 127
        end
        if ps and t.mode == "pickup" and ps.armed == false and raw_val ~= nil then
          waiting_pickup = true
          anchor_norm = norm
          if ps.last_phys ~= nil then
            norm = ps.last_phys
          end
        end
      end
    end

    return raw_val, formatted, norm, bipolar, waiting_pickup, anchor_norm, section
  end

  local function get_mapping_telemetry(m)
    local t1 = m.targets and m.targets[1] or nil
    local gate_open = router.gate_state and router.gate_state[m.id] == true or false
    local raw_val, formatted, norm, bipolar, waiting_pickup, anchor_norm = get_target_telemetry(m, t1, 1)
    return raw_val, formatted, norm, bipolar, waiting_pickup, anchor_norm, gate_open
  end

  function api.get_snapshot_json()
    local now = router.now_ms()

    local track_channels = as_array({})
    for t = 1, 16 do
      track_channels[t] = (router.config.track_channels and router.config.track_channels[t]) or t
    end

    local cfg = {
      device = router.config.device or "dt2",
      dt2_port = router.config.dt2_port,
      armed = router.config.armed == true,
      auto_channel = router.config.auto_channel or 10,
      fx_channel = router.config.fx_channel or 0,
      dt2_send_mode = router.config.dt2_send_mode,
      passthrough = router.config.passthrough or "notes",
      sync_on_pc = router.config.sync_on_pc == true,
      startup_sync = router.config.startup_sync or "needed",
      sync_mode = router.config.sync_mode or "smart",
      rel_fallback = router.config.rel_fallback or "center",
      active_track_poll = router.config.active_track_poll or "off",
      active_profile = router.config.active_profile,
      track_channels = track_channels,
    }

    local mappings_out = as_array({})
    local idx_by_id = {}
    for i, m in ipairs(router.mappings or {}) do
      idx_by_id[m.id] = i - 1
      local raw_val, formatted, norm, bipolar, waiting_pickup, anchor_norm, gate_open = get_mapping_telemetry(m)
      local t_labels = as_array({})
      local targets_arr = as_array({})
      for ti, t in ipairs(m.targets or {}) do
        t_labels[ti] = format_target_short(t)
        targets_arr[ti] = t
      end
      local mru_hit = (router.mru_times and router.mru_times[m.id]) or nil
      mappings_out[i] = {
        id = m.id,
        name = m.name or "",
        enabled = m.enabled ~= false,
        snap_include = m.snap_include ~= false,
        source = m.source,
        targets = targets_arr,
        source_label = midi_core.format_source(m.source),
        source_compact = midi_core.format_source_compact(m.source),
        target_labels = t_labels,
        primary_val = raw_val,
        primary_formatted = formatted,
        primary_norm = norm,
        primary_bipolar = bipolar,
        waiting_pickup = waiting_pickup,
        anchor_norm = anchor_norm,
        gate_open = gate_open,
        last_hit_ms = mru_hit,
      }
    end

    -- Build MRU-12 list (newest triggered first via router:get_recent_entries, backfilled from enabled mappings)
    local mru_out = as_array({})
    local seen_ids = {}
    local function push_mru_mapping(m, hit_ms)
      if #mru_out >= 12 or seen_ids[m.id] then return end
      seen_ids[m.id] = true
      local raw_val, formatted, norm, bipolar, waiting_pickup, anchor_norm = get_mapping_telemetry(m)
      local t1 = m.targets and m.targets[1] or nil
      local tcount = #(m.targets or {})
      local t_labels = {}
      local t_telemetry = as_array({})
      local first_section = ""
      for ti, t in ipairs(m.targets or {}) do
        t_labels[ti] = format_target_short(t)
        local _traw, tfmt, tnorm, tbip, twait, tanc, tsec = get_target_telemetry(m, t, ti)
        if ti == 1 then first_section = tsec end
        t_telemetry[ti] = {
          track = t.track,
          parameter_id = t.parameter_id,
          section = tsec,
          norm = tnorm,
          formatted_val = tfmt,
          bipolar = tbip,
          waiting_pickup = twait,
          anchor_norm = tanc,
        }
      end
      local src_norm = (router.last_ctrl_norm and router.last_ctrl_norm[m.id])
        or (router.mru_source_norm and router.mru_source_norm[m.id])
        or nil
      if src_norm == nil and m.source and m.source.enc_fmt ~= nil then
        src_norm = norm
      end
      mru_out[#mru_out + 1] = {
        mapping_id = m.id,
        mapping_index = idx_by_id[m.id] or 0,
        name = m.name or "",
        label = (t1 and format_target_short(t1)) or (m.name or ("M" .. tostring(m.id))),
        formatted_val = formatted,
        raw_val = raw_val,
        norm = norm,
        source_norm = src_norm,
        bipolar = bipolar,
        waiting_pickup = waiting_pickup,
        anchor_norm = anchor_norm,
        is_macro = tcount > 1,
        macro_count = tcount,
        target_preview = table.concat(t_labels, " + "),
        targets = t_telemetry,
        section = first_section,
        last_hit_ms = hit_ms or 0,
        source_compact = midi_core.format_source_compact(m.source),
        source = m.source,
        track = t1 and t1.track or nil,
        param_id = t1 and t1.parameter_id or nil,
      }
    end

    local recent = router:get_recent_entries(12)
    for _, entry in ipairs(recent or {}) do
      local m = entry.mapping
      if m and m.enabled ~= false then
        push_mru_mapping(m, entry.last_hit_ms)
      end
    end
    for _, m in ipairs(router.mappings or {}) do
      if m.enabled ~= false then
        push_mru_mapping(m, 0)
      end
    end

    -- Feedback rules
    local fdbk_out = as_array({})
    for i, rule in ipairs(router.feedback_rules or {}) do
      local src = rule.source or {}
      local src_val = nil
      local src_formatted = "--"
      local cur_dt2 = router.dt2 or dt2_params
      local smin, smax = 0, 127
      local src_label = ""
      if meta_engine.is_sys_source(src) then
        local sdef = meta_engine.SYS_BY_ID[src.parameter_id]
        src_val = meta_engine.get_sys_value(router, src.parameter_id)
        if sdef then
          smin, smax = cur_dt2.domain(sdef)
          src_formatted = cur_dt2.format_short(sdef, src_val)
          src_label = "SYS " .. sdef.short
        end
      else
        local key = router:state_key(src)
        local p = cur_dt2.BY_ID[src.parameter_id]
        if key and router.param_state then
          src_val = router.param_state[key]
        end
        if p then
          smin, smax = cur_dt2.domain(p)
          src_formatted = cur_dt2.format_short(p, src_val)
        end
        src_label = format_target_short(src)
      end

      local dst_labels = as_array({})
      local dests_arr = as_array({})
      for di, d in ipairs(rule.dests or {}) do
        dests_arr[di] = d
        dst_labels[di] = string.format(
          "P%s:CH%02d:%s%02d [%s]",
          d.port and string.format("%02d", tonumber(d.port)) or "XX",
          tonumber(d.channel) or 1,
          d.type == "note" and "NT" or "CC",
          tonumber(d.number) or 0,
          string.upper(string.sub(d.mode or "val", 1, 3))
        )
      end

      fdbk_out[i] = {
        id = rule.id,
        name = rule.name or "",
        enabled = rule.enabled ~= false,
        source = src,
        dests = dests_arr,
        src_label = src_label,
        src_val = src_val,
        src_formatted = src_formatted,
        src_min = smin,
        src_max = smax,
        dst_labels = dst_labels,
      }
    end

    -- Helper to parse snapshot state key into (track, parameter_id)
    local function parse_snap_key(key)
      if type(key) ~= "string" then return nil, nil end
      local trk_s, pid = string.match(key, "^([^:]+):(.+)$")
      if not trk_s or not pid then return nil, nil end
      local up = string.upper(trk_s)
      if up == "FX" then return "fx", pid end
      if up == "AUTO" then return "auto", pid end
      if up == "CUR" or up == "CURRENT" then return "current", pid end
      return tonumber(trk_s), pid
    end

    local function snap_track_order(trk)
      if trk == "fx" then return 0 end
      if type(trk) == "number" then return trk end
      if trk == "auto" then return 17 end
      if trk == "current" then return 18 end
      return 99
    end

    -- Snapshots (0 = LS, 1..4 = S1..S4)
    local snaps_out = cached_snaps_out
    if not snaps_out then
      snaps_out = as_array({})
      for slot = 0, 4 do
        local s = router.snapshots and router.snapshots[slot] or nil
        local excl = (slot >= 1 and s and s.excluded) or nil
        local entries = as_array({})
        local active_cnt = 0
        local cnt = 0
        local skip_entries = false
        if slot == 0 and s and type(s.values) == "table" then
          if type(s.count) == "number" then
            cnt = s.count
          else
            for _ in pairs(s.values) do cnt = cnt + 1 end
          end
          if cnt > 64 then
            skip_entries = true
            active_cnt = cnt
          end
        end
        if not skip_entries and s and type(s.values) == "table" then
          for k, raw_v in pairs(s.values) do
            local t = s.targets and s.targets[k] or nil
            local trk, pid
            if t then
              trk, pid = t.track, t.parameter_id
            else
              trk, pid = parse_snap_key(k)
            end
            local cur_dt2 = router.dt2 or dt2_params
            local p = pid and cur_dt2.BY_ID[pid] or nil
            local fmt_v = p and cur_dt2.format_short(p, raw_v) or tostring(raw_v)
            local is_excl = (excl ~= nil and excl[k] == true)
            if not is_excl then active_cnt = active_cnt + 1 end
            local lbl = t and format_target_short(t)
              or (trk and pid and format_target_short({ track = trk, parameter_id = pid }))
              or tostring(k)
            entries[#entries + 1] = {
              key = k,
              track = trk or 1,
              parameter_id = pid or tostring(k),
              label = lbl,
              section = (p and p.section) or "",
              value = raw_v,
              formatted_val = fmt_v,
              excluded = is_excl,
              _ord = snap_track_order(trk),
            }
          end
          table.sort(entries, function(a, b)
            if a._ord ~= b._ord then return a._ord < b._ord end
            if a.section ~= b.section then return a.section < b.section end
            return a.parameter_id < b.parameter_id
          end)
          for i = 1, #entries do entries[i]._ord = nil end
          cnt = #entries
        end
        snaps_out[slot + 1] = {
          slot = slot,
          label = (slot == 0) and "LS" or ("S" .. tostring(slot)),
          filled = (s ~= nil and cnt > 0),
          count = cnt,
          active_count = active_cnt,
          ts = (s and s.ts) or 0,
          entries = entries,
        }
      end
      cached_snaps_out = snaps_out
    end

    -- Diagnostics
    local diag = router:get_dt2_diagnostics() or {}
    local mcfg = router.dt2_midi_config
    local diag_out = {
      ready = diag.ready == true,
      ok = diag.ok == true,
      connected = diag.connected ~= false,
      wrong_device = diag.wrong_device == true,
      hw_device_name = diag.hw_device_name,
      error = diag.error,
      issues = as_array(diag.issues or {}),
      auto_channel = mcfg and mcfg.auto_channel or nil,
      fx_channel = mcfg and mcfg.fx_channel or nil,
      port_config = mcfg and mcfg.port_config or nil,
    }

    local sq = router.sync_queue
    local queue_active = sq ~= nil and (
      (sq.follow_up ~= nil and not (sq.follow_up.req and sq.follow_up.req.silent))
      or (sq.snapshot ~= nil and not (sq.snapshot.opts and sq.snapshot.opts.silent))
      or (sq.settings ~= nil and not (sq.settings.opts and sq.settings.opts.silent))
    )
    local sync_active = (router.pending_sync ~= nil and not router.pending_sync.silent)
      or queue_active
      or ((router.sync_pending_until or 0) > now)
    local sync_fsm = (router.sync_channel and router.sync_channel.fsm) or "IDLE"

    local port_activity = as_object({})
    for p, ts in pairs(router.port_activity or {}) do
      port_activity[tostring(p)] = ts
    end

    -- Collect unique DT2 destination parameters across all enabled mappings for Snapshot Scope UI
    local snap_params_map = {}
    local snap_params = as_array({})
    local excl = router.snap_exclude or {}
    for _, m in ipairs(router.mappings or {}) do
      if m.enabled ~= false then
        local m_is_watch = (m.source and m.source.type == "none") == true
        for _, t in ipairs(m.targets or {}) do
          if t and t.parameter_id and not meta_engine.is_meta_target(t) and not meta_engine.is_sys_source(t) then
            local k = router:state_key(t)
            if k then
              local existing = snap_params_map[k]
              if not existing then
                local cur_dt2 = router.dt2 or dt2_params
                local p = cur_dt2.BY_ID[t.parameter_id]
                local raw_v = router.param_state and router.param_state[k]
                local fmt_v = p and cur_dt2.format_short(p, raw_v) or (raw_v ~= nil and tostring(raw_v) or "--")
                local entry = {
                  key = k,
                  track = t.track,
                  parameter_id = t.parameter_id,
                  label = format_target_short(t),
                  section = (p and p.section) or "",
                  formatted_val = fmt_v,
                  excluded = (excl[k] == true) or (m.snap_include == false),
                  is_watch = m_is_watch,
                }
                snap_params_map[k] = entry
                snap_params[#snap_params + 1] = entry
              else
                if not m_is_watch then existing.is_watch = false end
                if m.snap_include ~= false and excl[k] ~= true then existing.excluded = false end
              end
            end
          end
        end
      end
    end

    local dt2_info = router.dt2_device_info or {}
    local ident = router.identity or {}
    local cur_dev = router.device or devices.get("dt2")

    return encode_json({
      now_ms = now,
      config = cfg,
      device = {
        id = cur_dev.id,
        name = cur_dev.name,
        short_name = cur_dev.short_name,
        audio_tracks = cur_dev.audio_tracks,
        total_tracks = cur_dev.total_tracks,
      },
      dirty = router.dirty == true,
      active_track = router.active_track,
      active_snap_slot = router.active_snap_slot or 1,
      dt2_connected = router:is_dt2_connected() == true,
      dt2_device_info = {
        name = dt2_info.name or router.dt2_name or ident.name,
        os = dt2_info.os or router.dt2_os or ident.os_version,
        build = dt2_info.build or router.dt2_build or ident.build,
        mismatch = ident.mismatch == true,
        verified = ident.verified == true,
      },
      sync = {
        active = sync_active,
        status = router.last_sync_status or "",
        fsm = sync_fsm,
        reading_settings = reading_settings,
        last_sync_at = last_sync_at,
      },
      diagnostics = diag_out,
      morph = {
        active = (router.morph and router.morph.target_slot ~= nil) == true,
        target_slot = router.morph and router.morph.target_slot or nil,
        pos = (router.morph and router.morph.pos) or 0,
      },
      learn = {
        active = router.learn and router.learn.active == true or false,
        mode = (router.learn and router.learn.active) and learn_mode or nil,
        probing = (router.learn and router.learn.probe_event ~= nil) == true,
        rel_suggestion = router.learn and router.learn.rel_suggestion or nil,
      },
      snapshots = snaps_out,
      mappings = mappings_out,
      mru = mru_out,
      feedback_rules = fdbk_out,
      port_activity = port_activity,
      last_routed_seq = router.last_routed_seq or 0,
      last_routed_mapping_id = router.last_routed_mapping_id,
      last_meta_seq = router.last_meta_seq or 0,
      last_meta_event = router.last_meta_event,
      last_snap_recall = router.last_snap_recall,
      snap_param_count = router:count_snapshot_keys(),
      max_snap_params = router_mod.MAX_SNAP_PARAMS or 24,
      snap_params = snap_params,
    })
  end

  -- ---------------------------------------------------------------------------
  -- Commands: Config, Sync, Snapshots, Morph, Live Touch
  -- ---------------------------------------------------------------------------

  function api.apply_config_json(cfg_json)
    local cfg = decode_json(cfg_json)
    if type(cfg) == "table" then
      router:apply_config(cfg)
      router:ensure_dt2_port()
    end
  end

  function api.export_config_json()
    return encode_json(router:export_config())
  end

  function api.set_armed(val)
    local ok = router:set_armed(val == true)
    return ok == true
  end

  function api.set_active_snap_slot(slot)
    router:set_active_snap_slot(tonumber(slot) or 1)
  end

  function api.capture_snapshot(slot)
    cached_snaps_out = nil
    local snap = router:capture_snapshot(tonumber(slot) or 1)
    return snap and snap.count or 0
  end

  function api.recall_snapshot(slot)
    return router:recall_snapshot(tonumber(slot) or 1) or 0
  end

  function api.clear_snapshot(slot)
    cached_snaps_out = nil
    router:clear_snapshot(tonumber(slot) or 1)
  end

  function api.set_snapshot_key_excluded(slot, key, excluded)
    cached_snaps_out = nil
    local ok, reason = router:set_snapshot_key_excluded(tonumber(slot) or 1, key, excluded == true)
    return encode_json({ ok = ok == true, reason = reason or "" })
  end

  function api.toggle_snapshot_key_excluded(slot, key)
    cached_snaps_out = nil
    local ok, reason = router:toggle_snapshot_key_excluded(tonumber(slot) or 1, key)
    return encode_json({ ok = ok == true, reason = reason or "" })
  end

  function api.remove_snapshot_key(slot, key)
    cached_snaps_out = nil
    return router:remove_snapshot_key(tonumber(slot) or 1, key) == true
  end

  function api.set_snap_excluded(key, excluded)
    local ok, reason = router:set_snap_excluded(key, excluded == true)
    return encode_json({ ok = ok == true, reason = reason or "" })
  end

  function api.toggle_snap_excluded(key)
    local ok, reason = router:toggle_snap_excluded(key)
    return encode_json({ ok = ok == true, reason = reason or "" })
  end

  function api.set_morph(pos, slot)
    router:set_morph(tonumber(pos) or 0, { slot = slot })
  end

  function api.reset_morph()
    router:reset_morph()
  end

  function api.panic_reset()
    router:panic_reset()
  end

  function api.request_identify()
    router:request_identify()
  end

  function api.request_settings(run_sync)
    reading_settings = true
    router:request_settings({
      force = true,
      sync_on_ok = (run_sync == true),
    })
  end

  function api.request_snapshot(mode)
    local opts = {}
    if mode and mode ~= "" then
      opts.mode = mode
    end
    router:request_snapshot(nil, opts)
  end

  function api.run_startup_check()
    router:ensure_dt2_port()
    router:run_startup_check()
  end

  function api.on_ports_changed()
    router:ensure_dt2_port()
    if host.on_change then host.on_change("ports_changed") end
  end

  -- Direct touch manipulation from LIVE screen (norm in 0..1)
  function api.touch_set_mapping_norm(index0, norm)
    local m = router.mappings and router.mappings[(tonumber(index0) or 0) + 1]
    if not m or m.enabled == false then return false end
    local n = midi_core.clamp(tonumber(norm) or 0, 0, 1)
    for ti, t in ipairs(m.targets or {}) do
      if meta_engine.is_meta_target(t) then
        if t.parameter_id == "meta.morph" then
          router:set_morph(n, { slot = t.meta_arg })
        end
      else
        local cur_dt2 = router.dt2 or dt2_params
        local param = cur_dt2.BY_ID[t.parameter_id]
        local lo, hi = router:mapping_output_range(param, t.min, t.max)
        local range = { min = lo, max = hi, curve = t.curve, invert = t.invert }
        local out_val = midi_core.target_value(n, range, router:target_substeps(param))
        local pkey = tostring(m.id) .. ":" .. tostring(ti)
        router:send_target(t, out_val, nil, pkey)
      end
    end
    router:record_mru(m.id, n)
    if host.on_change then host.on_change("touch_live") end
    return true
  end

  -- ---------------------------------------------------------------------------
  -- Commands: Mappings (CTRL)
  -- ---------------------------------------------------------------------------

  local function sync_missing_from_pool(targets)
    if not targets or not router.sync_targets then return end
    local pool = router.last_sync_pool
    if not pool or next(pool) == nil then return end
    local missing = {}
    for _, t in ipairs(targets) do
      if t and t.parameter_id and not meta_engine.is_meta_target(t) and not meta_engine.is_sys_source(t) then
        local k = router:state_key(t)
        if k and pool[k] == nil then
          missing[#missing + 1] = t
        end
      end
    end
    if #missing > 0 then
      router:sync_targets(missing, { silent = true })
    end
  end

  function api.add_mapping_json(spec_json)
    local spec = decode_json(spec_json)
    local m = router:add_mapping(spec or {})
    if m and m.enabled ~= false then
      sync_missing_from_pool(m.targets)
    end
    return encode_json({ mapping = m, auto_excluded = as_array({}) })
  end

  function api.replace_mapping_json(index0, spec_json)
    local spec = decode_json(spec_json)
    local idx1 = (tonumber(index0) or 0) + 1
    local m = router:replace_mapping(idx1, spec or {})
    if m and m.enabled ~= false then
      sync_missing_from_pool(m.targets)
    end
    return encode_json({ mapping = m, auto_excluded = as_array({}) })
  end

  function api.delete_mapping(index0)
    return router:delete_mapping((tonumber(index0) or 0) + 1) == true
  end

  function api.toggle_mapping(index0)
    return router:toggle_mapping((tonumber(index0) or 0) + 1) == true
  end

  function api.reorder_mapping(from0, to0)
    local list = router.mappings
    local f = (tonumber(from0) or 0) + 1
    local t = (tonumber(to0) or 0) + 1
    if not list or f < 1 or f > #list or t < 1 or t > #list or f == t then
      return false
    end
    local item = table.remove(list, f)
    table.insert(list, t, item)
    router:mark_dirty()
    if host.on_change then host.on_change("mapping_reordered") end
    return true
  end

  function api.dup_mapping_next_track(index0)
    local src = router.mappings and router.mappings[(tonumber(index0) or 0) + 1]
    if not src then return nil end
    local copy = router:clone_mapping_copy(src)
    copy.id = nil
    local shifted = false
    for _, t in ipairs(copy.targets or {}) do
      if type(t.track) == "number" and t.track >= 1 and t.track < 16 then
        t.track = t.track + 1
        shifted = true
      end
    end
    local base_name = (copy.name and copy.name:match("^%s*(.-)%s*$")) or ""
    if shifted or base_name == "" then
      copy.name = ""
    else
      copy.name = string.upper(base_name) .. " COPY"
    end
    local added = router:add_mapping(copy)
    if added and added.enabled ~= false then
      sync_missing_from_pool(added.targets)
    end
    return encode_json(added)
  end

  function api.mirror_mapping_to_fdbk(index0)
    local m = router.mappings and router.mappings[(tonumber(index0) or 0) + 1]
    if not m or not m.source or m.source.type == "none" or tonumber(m.source.port) == router.config.dt2_port then return nil end
    local t1 = m.targets and m.targets[1]
    if not t1 then return nil end
    local src
    if meta_engine.is_meta_target(t1) then
      src = meta_engine.mirror_sys_source(t1)
      if not src then return nil end
    else
      src = { track = t1.track, parameter_id = t1.parameter_id }
    end
    local dst_type = (m.source.type == "note") and "note" or "cc"
    local cur_dt2 = router.dt2 or dt2_params
    local is_toggle = (t1.mode == "toggle")
      or (t1.parameter_id and cur_dt2.BY_ID[t1.parameter_id] and cur_dt2.BY_ID[t1.parameter_id].kind == "toggle")
    local rule = router:add_feedback_rule({
      enabled = true,
      source = src,
      dests = {
        {
          port = m.source.port,
          type = dst_type,
          channel = m.source.channel or 1,
          number = m.source.number or 0,
          mode = is_toggle and "gate" or "value",
          min = 0,
          max = 127,
          threshold = 1,
          out_val = 127,
          invert = false,
        },
      },
    })
    return encode_json(rule)
  end

  -- ---------------------------------------------------------------------------
  -- Commands: Feedback (FDBK)
  -- ---------------------------------------------------------------------------

  function api.add_feedback_json(spec_json)
    local spec = decode_json(spec_json)
    local r = router:add_feedback_rule(spec or {})
    if r and r.enabled ~= false and r.source and not meta_engine.is_sys_source(r.source) then
      sync_missing_from_pool({ r.source })
    end
    return encode_json(r)
  end

  function api.replace_feedback_json(index0, spec_json)
    local spec = decode_json(spec_json)
    local r = router:replace_feedback_rule((tonumber(index0) or 0) + 1, spec or {})
    if r and r.enabled ~= false and r.source and not meta_engine.is_sys_source(r.source) then
      sync_missing_from_pool({ r.source })
    end
    return encode_json(r)
  end

  function api.delete_feedback(index0)
    return router:delete_feedback_rule((tonumber(index0) or 0) + 1) == true
  end

  function api.toggle_feedback(index0)
    return router:toggle_feedback_rule((tonumber(index0) or 0) + 1) == true
  end

  function api.dup_feedback_next_track(index0)
    local src = router.feedback_rules and router.feedback_rules[(tonumber(index0) or 0) + 1]
    if not src then return nil end
    local copy_src = {}
    for k, v in pairs(src.source or {}) do copy_src[k] = v end
    local shifted = false
    if type(copy_src.track) == "number" and copy_src.track >= 1 and copy_src.track < 16 then
      copy_src.track = copy_src.track + 1
      shifted = true
    end
    local copy_dests = {}
    for i, d in ipairs(src.dests or {}) do
      local cd = {}
      for k, v in pairs(d) do cd[k] = v end
      copy_dests[i] = cd
    end
    local copy_name
    if shifted then
      copy_name = nil
    else
      copy_name = (src.name and src.name ~= "") and (string.upper(src.name) .. " COPY") or nil
    end
    local added = router:add_feedback_rule({
      name = copy_name,
      enabled = src.enabled ~= false,
      source = copy_src,
      dests = copy_dests,
    })
    return encode_json(added)
  end

  function api.preview_feedback_json(rule_json, test_val)
    local rule = decode_json(rule_json)
    if type(rule) ~= "table" then return end
    router:send_feedback_rule(rule, tonumber(test_val) or 127)
  end

  function api.refresh_all_feedback()
    return router:refresh_all_feedback() or 0
  end

  -- ---------------------------------------------------------------------------
  -- Commands: MIDI Learn
  -- ---------------------------------------------------------------------------

  function api.start_learn(mode)
    learn_mode = mode
    if mode == "src" or mode == "fdbk_dst" then
      router:start_learn(function(captured)
        learn_mode = nil
        if host.on_learn_capture then
          local payload = {
            kind = "src",
            port = captured.port,
            type = captured.type,
            enc_fmt = captured.enc_fmt,
            channel = captured.channel,
            number = captured.number,
            gate_type = captured.gate_type,
            gate_channel = captured.gate_channel,
            gate_number = captured.gate_number,
          }
          host.on_learn_capture(encode_json(payload))
        end
      end, { detect_relative = (mode == "src"), external_only = (mode == "fdbk_dst") })
    elseif mode == "gate" then
      router:start_learn(function(captured)
        learn_mode = nil
        if host.on_learn_capture then
          local payload = {
            kind = "gate",
            port = captured.port,
            type = captured.type,
            enc_fmt = captured.enc_fmt,
            channel = captured.channel,
            number = captured.number,
          }
          host.on_learn_capture(encode_json(payload))
        end
      end, { detect_relative = true, gate_learn = true })
    elseif mode == "dst" or mode == "fdbk_src" then
      router:start_dt2_learn(function(learned)
        learn_mode = nil
        if host.on_learn_capture then
          local payload = {
            kind = "dst",
            track = learned.track,
            parameter_id = learned.parameter_id,
            value = learned.value,
          }
          host.on_learn_capture(encode_json(payload))
        end
      end)
    elseif mode == "watch_bulk" then
      router:start_dt2_learn(function(learned)
        if host.on_learn_capture then
          local payload = {
            kind = "dst",
            track = learned.track,
            parameter_id = learned.parameter_id,
            value = learned.value,
          }
          host.on_learn_capture(encode_json(payload))
        end
      end, { keep_active = true })
    end
  end

  function api.stop_learn()
    learn_mode = nil
    router:stop_learn()
  end

  -- ---------------------------------------------------------------------------
  -- Commands: Profiles (.yaml parse/serialize + JSON load/export + validate)
  -- ---------------------------------------------------------------------------

  function api.load_profile_json(profile_json, active_name, dirty_flag)
    cached_snaps_out = nil
    local raw = decode_json(profile_json)
    local data = normalize_profile_from_json(raw)
    if active_name ~= nil then
      router.config.active_profile = (active_name ~= "") and active_name or nil
    end
    router:load_profile_data(data)
    router.dirty = (dirty_flag == true)
  end

  function api.export_profile_json()
    local data = router:export_profile_data()
    data.updated_at = math.floor((router.now_ms() or 0) / 1000)
    -- Ensure arrays stay JSON arrays even when empty
    data.mappings = as_array(data.mappings or {})
    data.feedback_rules = as_array(data.feedback_rules or {})
    data.snapshots = as_object(data.snapshots or {})
    for _, s in pairs(data.snapshots) do
      if type(s) == "table" then
        if type(s.values) == "table" then s.values = as_object(s.values) end
        if type(s.targets) == "table" then s.targets = as_object(s.targets) end
        if type(s.excluded) == "table" then s.excluded = as_object(s.excluded) end
      end
    end
    if data.snap_exclude then
      data.snap_exclude = as_object(data.snap_exclude)
    end
    return encode_json(data)
  end

  function api.clear_dirty()
    router:clear_dirty()
  end

  function api.set_active_profile_name(name)
    router.config.active_profile = (name and name ~= "") and name or nil
    if host.on_change then host.on_change("profile_renamed") end
  end

  function api.validate_profile_json(profile_json)
    local raw = decode_json(profile_json)
    local data = normalize_profile_from_json(raw)
    local report = router:validate_profile_data(data)
    return encode_json({
      ok = report.ok == true,
      errors = as_array(report.errors or {}),
      warnings = as_array(report.warnings or {}),
    })
  end

  function api.parse_yaml_profile(yaml_source)
    if type(yaml_source) ~= "string" or yaml_source == "" then
      return encode_json({
        ok = false,
        errors = as_array({ "Empty YAML source" }),
        warnings = as_array({}),
      })
    end
    local res, decode_err = storage.decode_profile_yaml(yaml_source)
    if not res then
      return encode_json({
        ok = false,
        errors = as_array({ tostring(decode_err or "Invalid YAML profile") }),
        warnings = as_array({}),
      })
    end
    local report = router:validate_profile_data(res)
    res.mappings = as_array(res.mappings or {})
    res.feedback_rules = as_array(res.feedback_rules or {})
    res.snapshots = as_object(res.snapshots or {})
    for _, s in pairs(res.snapshots) do
      if type(s) == "table" then
        if type(s.values) == "table" then s.values = as_object(s.values) end
        if type(s.targets) == "table" then s.targets = as_object(s.targets) end
        if type(s.excluded) == "table" then s.excluded = as_object(s.excluded) end
      end
    end
    if type(res.snap_exclude) == "table" then
      res.snap_exclude = as_object(res.snap_exclude)
    end
    return encode_json({
      ok = report.ok == true,
      errors = as_array(report.errors or {}),
      warnings = as_array(report.warnings or {}),
      data = res,
    })
  end

  function api.serialize_yaml_profile(profile_json)
    local raw = decode_json(profile_json)
    local data = normalize_profile_from_json(raw)
    return storage.encode_profile_yaml(data)
  end

  return api
end

M.encode_json = encode_json
M.decode_json = decode_json

return M
