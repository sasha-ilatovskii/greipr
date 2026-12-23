-- Pure MIDI parsing, NRPN decoding, relative encoder math, curves, and feedback builders.
-- Intentionally free of norns globals so it runs under desktop Lua 5.3/5.4 tests.

local M = {}

-- Digitakt II OS 1.17, Appendix B: omit device CCs (including LSBs),
-- Bank Select, Mod/Breath, Data Entry, RPN/NRPN and Channel Mode.
M.P01_SOURCE_CCS = {
  7, 8, 10, 11, 15, 18,
  33, 34, 35, 36, 37,
  39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51,
  64, 66, 67, 68, 69, 93,
}
M.P01_DEFAULT_CC = 15

local p01_ccs = {}
for _, cc in ipairs(M.P01_SOURCE_CCS) do p01_ccs[cc] = true end

local p01_set_cache = setmetatable({}, { __mode = "k" })
local function get_p01_set(allowed_list)
  if not allowed_list then return p01_ccs end
  local cached = p01_set_cache[allowed_list]
  if not cached then
    cached = {}
    for _, cc in ipairs(allowed_list) do cached[cc] = true end
    p01_set_cache[allowed_list] = cached
  end
  return cached
end

function M.is_p01_source_cc(number, allowed_list)
  return get_p01_set(allowed_list)[tonumber(number)] == true
end

function M.is_p01_source_event(event, allowed_list)
  return event.type == "note" or event.type == "noteoff"
    or (event.type == "cc" and M.is_p01_source_cc(event.number, allowed_list))
end

function M.clamp(value, min, max)
  min = min or 0
  max = max or 1
  if value < min then return min end
  if value > max then return max end
  return value
end

function M.round(value)
  return math.floor(value + 0.5)
end

function M.quantize(value, steps)
  if not steps or steps == 1 then return M.round(value) end
  return M.round(value * steps) / steps
end

function M.parse_midi(bytes)
  if not bytes or #bytes == 0 then
    return { type = "other", channel = 1, number = 0, value = 0, normalized = 0 }
  end
  local status = bytes[1] or 0
  if status >= 0xF8 then
    return { type = "realtime", status = status, channel = 1, number = 0, value = 0, normalized = 0 }
  end
  if status == 0xF0 then
    return { type = "sysex", channel = 1, number = 0, value = 0, normalized = 0 }
  end
  local kind = status & 0xF0
  local channel = (status & 0x0F) + 1
  local number = bytes[2] or 0
  local value = bytes[3] or 0

  if kind == 0xB0 then
    return { type = "cc", channel = channel, number = number, value = value, normalized = value / 127 }
  elseif kind == 0x90 then
    if value == 0 then
      return { type = "noteoff", channel = channel, number = number, value = 0, normalized = 0 }
    end
    return { type = "note", channel = channel, number = number, value = value, normalized = value / 127 }
  elseif kind == 0x80 then
    return { type = "noteoff", channel = channel, number = number, value = value, normalized = value / 127 }
  elseif kind == 0xE0 then
    local raw14 = number | (value << 7)
    return { type = "pitchbend", channel = channel, number = 0, value = raw14, normalized = raw14 / 16383 }
  elseif kind == 0xD0 then
    return { type = "channel-pressure", channel = channel, number = 0, value = number, normalized = number / 127 }
  elseif kind == 0xA0 then
    return { type = "poly-pressure", channel = channel, number = number, value = value, normalized = value / 127 }
  elseif kind == 0xC0 then
    return { type = "program", channel = channel, number = 0, value = number, normalized = number / 127 }
  end
  return { type = "other", channel = channel, number = number, value = value, normalized = 0 }
end

-- Per-port stateful NRPN decoder (isolates interleaved messages across ports/channels).
local Decoder = {}
Decoder.__index = Decoder

function Decoder.new()
  return setmetatable({ channels = {} }, Decoder)
end

local function make_nrpn_event(channel, state)
  local data_lsb = state.data_lsb or 0
  local value = (state.data_msb << 7) | data_lsb
  return {
    type = "nrpn",
    channel = channel,
    number = (state.nrpn_msb << 7) | state.nrpn_lsb,
    value = value,
    normalized = value / 16383,
  }
end

function Decoder:decode(bytes)
  local event = M.parse_midi(bytes)
  if event.type ~= "cc" then
    return event
  end
  local state = self.channels[event.channel]
  if not state then
    state = {}
    self.channels[event.channel] = state
  end

  if event.number == 99 then
    state.nrpn_msb = event.value
    state.data_msb = nil
    state.data_lsb = nil
    return nil
  elseif event.number == 98 then
    state.nrpn_lsb = event.value
    state.data_msb = nil
    state.data_lsb = nil
    return nil
  elseif event.number == 101 or event.number == 100 then
    state.nrpn_msb = nil
    state.nrpn_lsb = nil
    state.data_msb = nil
    state.data_lsb = nil
    return event
  elseif event.number == 6 then
    if state.nrpn_msb == nil or state.nrpn_lsb == nil then
      return event
    end
    state.data_msb = event.value
    state.data_lsb = 0
    return make_nrpn_event(event.channel, state)
  elseif event.number == 38 then
    if state.data_msb ~= nil and state.nrpn_msb ~= nil and state.nrpn_lsb ~= nil then
      state.data_lsb = event.value
      return make_nrpn_event(event.channel, state)
    end
    return event
  end
  return event
end

M.Decoder = Decoder

M.SOURCE_MODES = {
  "pickup",
  "absolute",
  "scale",
  "glide",
  "toggle",
  "set",
  "nudge",
}

M.REL_FORMATS = {
  "twos-complement",
  "binary-offset",
  "sign-magnitude",
  "relative-1",
}

M.REL_MODES = {
  "absolute",
  "toggle",
  "nudge",
}

M.NOTE_MODES = {
  "toggle",
  "set",
  "nudge",
  "glide",
  "absolute",
}

M.TOUCH_GATE_TYPES = {
  "none",
  "timeout",
  "cc",
  "cc:2cm",
  "cc:bof",
  "cc:smg",
  "note",
  "pitchbend",
  "channel-pressure",
  "poly-pressure",
}

local GATE_ENC_FMT = {
  ["cc:2cm"] = "twos-complement",
  ["cc:bof"] = "binary-offset",
  ["cc:smg"] = "sign-magnitude",
}

M.P01_GATE_TYPES = { "none", "timeout", "cc", "cc:2cm", "cc:bof", "cc:smg", "note" }

function M.p01_source_error(source, allowed_list)
  local st = source.type or "none"
  if st == "none" then return nil end
  if tonumber(source.port) == 1 and st ~= "note"
    and ((st ~= "cc" and st ~= "touch") or not M.is_p01_source_cc(source.number, allowed_list)) then
    return "P01 source requires a note or an allowed CC"
  end
  local gt = source.gate_type or "none"
  if tonumber(source.gate_port or source.port) == 1 and gt ~= "none" and gt ~= "timeout" and gt ~= "note"
    and ((gt ~= "cc" and not GATE_ENC_FMT[gt]) or not M.is_p01_source_cc(source.gate_number, allowed_list)) then
    return "P01 gate requires a note or an allowed CC"
  end
  return nil
end

function M.gate_enc_fmt(gate_type)
  return GATE_ENC_FMT[gate_type]
end

M.MODE_SHORT = {
  ["absolute"]        = "abs",
  ["pickup"]          = "pck",
  ["scale"]           = "scl",
  ["glide"]           = "gld",
  ["twos-complement"] = "r2c",
  ["binary-offset"]   = "rbo",
  ["sign-magnitude"]  = "rsm",
  ["relative-1"]      = "r1",
  ["toggle"]          = "tog",
  ["set"]             = "set",
  ["nudge"]           = "ndg",
}

function M.is_button_mode(mode)
  return mode == "toggle"
    or mode == "set"
    or mode == "momentary"
    or mode == "trigger"
    or mode == "nudge"
    or mode == "glide"
    or mode == "attractor"
end

function M.is_pressure_event(event)
  return event ~= nil and (event.type == "poly-pressure" or event.type == "channel-pressure")
end

function M.is_relative_mode(mode)
  return mode == "twos-complement"
    or mode == "binary-offset"
    or mode == "sign-magnitude"
    or mode == "relative-1"
end

function M.is_relative_src(source)
  return source ~= nil and source.type == "cc" and M.is_relative_mode(source.enc_fmt)
end

function M.relative_delta(value, mode)
  if mode == "twos-complement" then
    return value > 63 and (value - 128) or value
  elseif mode == "binary-offset" then
    return value - 64
  elseif mode == "sign-magnitude" then
    return (value & 0x40) ~= 0 and -(value & 0x3F) or (value & 0x3F)
  elseif mode == "relative-1" then
    if value == 127 then return -1 end
    if value == 1 then return 1 end
    return 0
  end
  return 0
end

function M.is_relative_candidate(value)
  return value == 1 or value == 2 or value == 126 or value == 127
    or value == 62 or value == 63 or value == 65 or value == 66
end

-- Detects whether a sequence of >=3 CC values looks like a relative encoder
-- rather than a single coincidental value from an absolute pot.
function M.suggest_relative_mode(samples)
  if not samples or #samples < 3 then return nil end
  local all_2c, all_bin = true, true
  for i = 1, #samples do
    local v = samples[i]
    if not (v == 1 or v == 2 or v == 126 or v == 127) then all_2c = false end
    if not (v == 62 or v == 63 or v == 65 or v == 66) then all_bin = false end
  end
  if all_2c then return "twos-complement" end
  if all_bin then return "binary-offset" end
  return nil
end

function M.has_gate(source)
  return source ~= nil and source.gate_type ~= nil and source.gate_type ~= "none"
end

function M.has_ext_gate(source)
  return source ~= nil and source.gate_type ~= nil and source.gate_type ~= "none" and source.gate_type ~= "timeout"
end

function M.matches_touch_gate(port_id, event, source)
  if not event or not source then return false end
  local gt = source.gate_type
  if not gt or gt == "none" or gt == "timeout" then return false end
  local gport = (source.gate_port ~= nil) and source.gate_port or source.port
  if gport ~= nil and tonumber(gport) ~= tonumber(port_id) then return false end
  local gch = tonumber(source.gate_channel or source.channel)
  if not gch or tonumber(event.channel) ~= gch then return false end
  local g_fmt = GATE_ENC_FMT[gt]
  local exp_type = g_fmt and "cc" or gt
  local type_match = (event.type == exp_type) or (gt == "note" and event.type == "noteoff")
  if not type_match then return false end
  if gt == "pitchbend" or gt == "channel-pressure" then return true end
  return tonumber(event.number) == tonumber(source.gate_number or 0)
end

function M.is_gate_pressed(event, gate_type)
  if not event then return false end
  local g_fmt = GATE_ENC_FMT[gate_type]
  if g_fmt then
    return M.relative_delta(event.value or 0, g_fmt) > 0
  end
  if gate_type == "note" then
    return event.type == "note" and (event.value or 0) > 0
  elseif gate_type == "pitchbend" then
    return (event.value or 8192) > 8192
  end
  return (event.value or 0) > 0
end

function M.matches_value_source(port_id, event, source)
  if not event or not source or not source.type or source.type == "none" then
    return false
  end
  if source.port == nil or tonumber(source.port) ~= tonumber(port_id) then
    return false
  end
  if not source.channel then return false end
  local type_match = (event.type == source.type)
    or (source.type == "note" and event.type == "noteoff")
  if not type_match or tonumber(event.channel) ~= tonumber(source.channel) then
    return false
  end
  if source.type == "pitchbend" or source.type == "channel-pressure" then
    return true
  end
  return tonumber(event.number) == tonumber(source.number)
end

function M.matches_source(port_id, event, source)
  return source and source.type and source.type ~= "none"
    and (((source.gate_port ~= nil or source.port ~= nil) and M.matches_touch_gate(port_id, event, source))
      or M.matches_value_source(port_id, event, source))
    or false
end

function M.transform_normalized(value, target)
  local src = target.invert and (1 - value) or value
  local curved = src
  if target.curve == "exponential" then
    curved = src * src
  elseif target.curve == "logarithmic" then
    curved = math.sqrt(M.clamp(src, 0, 1))
  end
  return M.clamp(curved, 0, 1)
end

function M.target_value(normalized, target, steps)
  local low = tonumber(target.min or 0)
  local high = tonumber(target.max or 127)
  return M.quantize(low + M.transform_normalized(normalized, target) * (high - low), steps)
end

-- Computes the next target value for a button `nudge` step (supports pos/neg and wrap cycling).
function M.nudge_value(current, min_v, max_v, step, backwards, cycle, steps)
  local lower = tonumber(min_v) or 0
  local upper = tonumber(max_v) or 127
  local descending = lower > upper
  if descending then lower, upper = upper, lower end
  local lo, hi = math.floor(lower), math.floor(upper)
  local dir = (descending ~= (backwards == true)) and -1 or 1
  local sz = math.max(1, math.floor(tonumber(step) or 1))
  if current == nil then
    return (dir > 0) and lo or hi
  end
  local anchor = tonumber(current)
  if cycle and (anchor < lower or anchor > upper) then
    return M.clamp(anchor, lower, upper)
  end
  if lo == hi then return lo end
  local cur = M.quantize(anchor, steps)
  if cycle then
    local raw = cur + dir * sz
    return lo + ((raw - lo) % (hi - lo + 1))
  end
  return M.clamp(cur + dir * sz, lo, hi)
end

function M.nudge_list_index(values, index, current, backwards, cycle, output_value)
  local count = #values
  local dir = backwards and -1 or 1
  if not index and current ~= nil then
    for i = backwards and count or 1, backwards and 1 or count, dir do
      if output_value(values[i]) == current then
        index = i
        break
      end
    end
  end
  if not index then return backwards and count or 1 end
  local next_index = index + dir
  if cycle then return 1 + ((next_index - 1) % count) end
  return M.clamp(next_index, 1, count)
end

-- Computes a shaped value along [start_val -> goal_val] for progress in [0..1].
function M.glide_value(start_val, goal_val, progress, curve, steps)
  local p = M.clamp(tonumber(progress) or 0, 0, 1)
  local shaped = p
  if curve == "exponential" then
    shaped = p * p
  elseif curve == "logarithmic" then
    shaped = math.sqrt(p)
  end
  local s = tonumber(start_val) or 0
  local g = tonumber(goal_val) or 127
  steps = steps or 1
  return M.clamp(M.quantize(s + shaped * (g - s), steps), 0, 128 - 1 / steps)
end
M.attractor_value = M.glide_value

-- Soft proportional catch-up ("scale" mode) in normalized [0..1] effective parameter space.
function M.scale_step(phys_norm, state, anchor_norm)
  local phys = M.clamp(tonumber(phys_norm) or 0, 0, 1)
  if anchor_norm == nil then
    local st = state or {}
    st.armed = true
    st.last_phys = phys
    st.virt_norm = phys
    return phys, st
  end
  local anc = M.clamp(tonumber(anchor_norm), 0, 1)
  local st = state
  if not st then
    st = {
      armed = math.abs(phys - anc) <= (1 / 127),
      last_phys = phys,
      virt_norm = anc,
    }
    local out = st.armed and phys or anc
    st.virt_norm = out
    return out, st
  end
  if st.armed then
    st.last_phys = phys
    st.virt_norm = phys
    return phys, st
  end
  local prev_phys = st.last_phys or phys
  local prev_virt = st.virt_norm or anc
  local dp = phys - prev_phys
  local next_virt = prev_virt
  if dp < 0 then
    if prev_phys <= 0 then
      next_virt = 0
    else
      next_virt = M.clamp(prev_virt + dp * (prev_virt / prev_phys), 0, 1)
    end
  elseif dp > 0 then
    if prev_phys >= 1 then
      next_virt = 1
    else
      next_virt = M.clamp(prev_virt + dp * ((1 - prev_virt) / (1 - prev_phys)), 0, 1)
    end
  end
  st.last_phys = phys
  if math.abs(phys - next_virt) <= (1 / 127) then
    st.armed = true
    st.virt_norm = phys
    return phys, st
  end
  st.virt_norm = next_virt
  return next_virt, st
end

function M.cc_message(channel, cc, value)
  return {
    0xB0 | (((tonumber(channel) or 1) - 1) & 0x0F),
    tonumber(cc) & 0x7F,
    M.clamp(M.round(value), 0, 127),
  }
end

function M.nrpn_messages(channel, number, value14)
  return {
    M.cc_message(channel, 99, (number >> 7) & 0x7F),
    M.cc_message(channel, 98, number & 0x7F),
    M.cc_message(channel, 6, (value14 >> 7) & 0x7F),
    M.cc_message(channel, 38, value14 & 0x7F),
  }
end

function M.feedback_messages(source, value)
  local channel = tonumber(source.channel) or 1
  local norm = M.clamp(value, 0, 127) / 127
  if source.type == "nrpn" then
    return M.nrpn_messages(channel, tonumber(source.number), M.round(norm * 16383))
  elseif source.type == "pitchbend" then
    local data14 = M.round(norm * 16383)
    return {
      { 0xE0 | ((channel - 1) & 0x0F), data14 & 0x7F, (data14 >> 7) & 0x7F },
    }
  elseif source.type == "channel-pressure" then
    return {
      { 0xD0 | ((channel - 1) & 0x0F), M.round(norm * 127) },
    }
  elseif source.type == "poly-pressure" then
    return {
      { 0xA0 | ((channel - 1) & 0x0F), tonumber(source.number) & 0x7F, M.round(norm * 127) },
    }
  elseif source.type == "program" then
    return {
      { 0xC0 | ((channel - 1) & 0x0F), M.round(norm * 127) },
    }
  elseif source.type == "note" then
    local scaled = M.round(norm * tonumber(source.max or 127))
    return {
      { 0x90 | ((channel - 1) & 0x0F), tonumber(source.number) & 0x7F, M.clamp(scaled, 0, 127) },
    }
  end
  local scaled = M.round(norm * tonumber(source.max or 127))
  return { M.cc_message(channel, source.number, scaled) }
end

M.FEEDBACK_MODES = { "value", "gate", "range" }

function M.build_feedback_rule_messages(rule, value, prev_lit_note, src_min, src_max)
  local dest = rule and (rule.dest or rule) or nil
  if not rule or not dest then return {}, prev_lit_note end
  local smin = tonumber(src_min) or 0
  local smax = tonumber(src_max) or 127
  if smin > smax then smin, smax = smax, smin end
  local val = M.clamp(tonumber(value) or smin, smin, smax)
  local fb_mode = rule.fb_mode or "value"

  if fb_mode == "range" then
    local lo = tonumber(rule.min) or 0
    local hi = tonumber(rule.max) or 127
    if lo > hi then lo, hi = hi, lo end
    local matched = (val >= lo and val <= hi)
    if rule.invert then matched = not matched end
    if not matched then
      return {}, nil
    end
    local out_v = M.clamp(tonumber(rule.out_val) or 127, 0, 127)
    local lit = (dest.type == "note" and out_v > 0) and ((tonumber(dest.number) or 0) & 0x7F) or nil
    local msg_dest = { port = dest.port, type = dest.type, channel = dest.channel, number = dest.number }
    return M.feedback_messages(msg_dest, out_v), lit
  elseif fb_mode == "gate" then
    local thresh = tonumber(rule.threshold) or 1
    local active = (val >= thresh)
    if rule.invert then active = not active end
    local out_v = active and (tonumber(rule.max) or 127) or (tonumber(rule.min) or 0)
    local msg_dest = { port = dest.port, type = dest.type, channel = dest.channel, number = dest.number }
    return M.feedback_messages(msg_dest, out_v), nil
  end

  local norm = (smax > smin) and M.clamp((val - smin) / (smax - smin), 0, 1) or 0
  if rule.invert then norm = 1 - norm end
  local lo = tonumber(rule.min) or 0
  local hi = tonumber(rule.max) or 127
  local out_v = M.round(lo + norm * (hi - lo))
  local msg_dest = { port = dest.port, type = dest.type, channel = dest.channel, number = dest.number }
  return M.feedback_messages(msg_dest, out_v), nil
end

function M.format_source(source)
  if not source or not source.type or source.type == "none" then return "---" end
  local port_prefix = source.port and ("P" .. tostring(source.port) .. " ") or ""
  if source.type == "cc" then
    return string.format("%sCC%d c%d", port_prefix, source.number or 0, source.channel or 1)
  elseif source.type == "note" then
    return string.format("%sN%d c%d", port_prefix, source.number or 0, source.channel or 1)
  elseif source.type == "nrpn" then
    return string.format("%sNRPN%d c%d", port_prefix, source.number or 0, source.channel or 1)
  elseif source.type == "pitchbend" then
    return string.format("%sPB c%d", port_prefix, source.channel or 1)
  elseif source.type == "channel-pressure" then
    return string.format("%sAT c%d", port_prefix, source.channel or 1)
  elseif source.type == "poly-pressure" then
    return string.format("%sPAT%d c%d", port_prefix, source.number or 0, source.channel or 1)
  elseif source.type == "program" then
    return string.format("%sPC c%d", port_prefix, source.channel or 1)
  end
  return port_prefix .. tostring(source.type)
end

function M.format_source_compact(source)
  if not source or not source.type or source.type == "none" then return "---" end
  local p = source.port and (tostring(source.port) .. ":") or ""
  local ch = tonumber(source.channel) or 1
  local ch_sfx = ch ~= 1 and ("." .. ch) or ""
  if source.type == "cc" then
    return string.format("%sC%d%s", p, source.number or 0, ch_sfx)
  elseif source.type == "note" then
    return string.format("%sN%d%s", p, source.number or 0, ch_sfx)
  elseif source.type == "nrpn" then
    return string.format("%sR%d%s", p, source.number or 0, ch_sfx)
  elseif source.type == "pitchbend" then
    return string.format("%sPB%s", p, ch_sfx)
  elseif source.type == "channel-pressure" then
    return string.format("%sAT%s", p, ch_sfx)
  elseif source.type == "poly-pressure" then
    return string.format("%sPA%d%s", p, source.number or 0, ch_sfx)
  elseif source.type == "program" then
    return string.format("%sPC%s", p, ch_sfx)
  end
  return p .. tostring(source.type)
end

function M.fingerprint(port_id, bytes)
  local n = #bytes
  if n == 3 then
    return port_id .. ":" .. bytes[1] .. ":" .. bytes[2] .. ":" .. bytes[3]
  elseif n == 2 then
    return port_id .. ":" .. bytes[1] .. ":" .. bytes[2]
  elseif n == 1 then
    return port_id .. ":" .. bytes[1]
  end
  local parts = { tostring(port_id) }
  for i = 1, n do
    parts[i + 1] = tostring(bytes[i])
  end
  return table.concat(parts, ":")
end

return M
