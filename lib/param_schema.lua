-- Device-agnostic parameter schema builder shared by Digitakt I & II.

local M = {}

M.SOUND_SCALE = 1 / 256

M.TOGGLE_VALUES = {
  { short = "OFF", label = "OFF" },
  { short = "ON",  label = "ON" },
}

M.PLAY_MODE_VALUES = {
  { short = "REV",  label = "Reverse" },
  { short = "REVL", label = "Rev Loop" },
  { short = "FWDL", label = "Fwd Loop" },
  { short = "FWD",  label = "Forward" },
}

M.LFO_WAVEFORM_VALUES = {
  { short = "TRI", label = "Triangle" },
  { short = "SIN", label = "Sine" },
  { short = "SQR", label = "Square" },
  { short = "SAW", label = "Saw" },
  { short = "EXP", label = "Exponential" },
  { short = "RMP", label = "Ramp" },
  { short = "RND", label = "Random" },
}

M.LFO_TRIG_VALUES = {
  { short = "FREE", label = "Free" },
  { short = "TRG",  label = "Trig" },
  { short = "HLD",  label = "Hold" },
  { short = "ONE",  label = "One" },
  { short = "HLF",  label = "Half" },
}

M.LFO_MULT_VALUES = {
  { short = "B1",   label = "BPM 1" },
  { short = "B2",   label = "BPM 2" },
  { short = "B4",   label = "BPM 4" },
  { short = "B8",   label = "BPM 8" },
  { short = "B16",  label = "BPM 16" },
  { short = "B32",  label = "BPM 32" },
  { short = "B64",  label = "BPM 64" },
  { short = "B128", label = "BPM 128" },
  { short = "B256", label = "BPM 256" },
  { short = "B512", label = "BPM 512" },
  { short = "B1K",  label = "BPM 1K" },
  { short = "B2K",  label = "BPM 2K" },
  { short = "x1",   label = "1" },
  { short = "x2",   label = "2" },
  { short = "x4",   label = "4" },
  { short = "x8",   label = "8" },
  { short = "x16",  label = "16" },
  { short = "x32",  label = "32" },
  { short = "x64",  label = "64" },
  { short = "x128", label = "128" },
  { short = "x256", label = "256" },
  { short = "x512", label = "512" },
  { short = "x1K",  label = "1K" },
  { short = "x2K",  label = "2K" },
}

M.COMP_RATIO_VALUES = {
  { short = "1.5",  label = "1.5:1" },
  { short = "2:1",  label = "2:1" },
  { short = "3:1",  label = "3:1" },
  { short = "4:1",  label = "4:1" },
  { short = "6:1",  label = "6:1" },
  { short = "8:1",  label = "8:1" },
  { short = "16:1", label = "16:1" },
  { short = "20:1", label = "20:1" },
}

M.SEG_SIZE_VALUES = {
  { short = "1/32", label = "1/32" },
  { short = "1/16", label = "1/16" },
  { short = "1/8",  label = "1/8" },
}

M.BARS_VALUES = {
  { short = "1B", label = "1 Bar" },
  { short = "2B", label = "2 Bars" },
  { short = "4B", label = "4 Bars" },
  { short = "8B", label = "8 Bars" },
}

M.GRID_VALUES = {
  { short = "4",  label = "4 Slices" },
  { short = "8",  label = "8 Slices" },
  { short = "16", label = "16 Slices" },
  { short = "32", label = "32 Slices" },
  { short = "64", label = "64 Slices" },
}

M.SRR_ROUTING_VALUES = {
  { short = "PRE",  label = "PRE Filter" },
  { short = "POST", label = "POST Filter" },
}

M.NOTE_NAMES = { "C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B" }

function M.encode_nrpn(pair)
  if not pair then return nil end
  return ((pair[1] & 0x7F) << 7) | (pair[2] & 0x7F)
end

function M.s_u16(offset)
  return { scope = "sound", offset = offset, encoding = "u16be", scale = M.SOUND_SCALE }
end

function M.s_u8(offset, mask, shift)
  return { scope = "sound", offset = offset, encoding = "u8", scale = 1, mask = mask, shift = shift }
end

function M.s_bit(offset, mask)
  return { scope = "sound", offset = offset, encoding = "bitfield", mask = mask or 1, scale = 1 }
end

function M.k_u16(offset)
  return { scope = "kit", offset = offset, encoding = "u16be", scale = M.SOUND_SCALE }
end

function M.k_u8(offset, track_stride)
  return { scope = "kit", offset = offset, encoding = "u8", scale = 1, trackStride = track_stride }
end

function M.k_bit(offset, mask)
  return { scope = "kit", offset = offset, encoding = "bitfield", mask = mask or 1, scale = 1 }
end

function M.mk_u16(offset)
  return { scope = "midi_kit", offset = offset, encoding = "u16be", scale = M.SOUND_SCALE }
end

function M.mk_u8(offset, mask, shift)
  return { scope = "midi_kit", offset = offset, encoding = "u8", scale = 1, mask = mask, shift = shift }
end

function M.mk_bit(offset, mask)
  return { scope = "midi_kit", offset = offset, encoding = "bitfield", mask = mask or 1, scale = 1 }
end

function M.p_u8(offset)
  return { scope = "pattern", offset = offset, encoding = "u8", scale = 1 }
end

function M.p_bit(offset, mask, active_low)
  return { scope = "pattern", offset = offset, encoding = "bitfield", mask = mask or 1, activeLow = active_low == true, scale = 1 }
end

function M.set_track_bit(offset)
  return { scope = "settings", offset = offset, encoding = "u16be_track_bit" }
end

function M.pat_track_bit(offset)
  return { scope = "pattern", offset = offset, encoding = "u16be_track_bit" }
end

function M.param(section, id, label, short, cc, opts)
  opts = opts or {}
  local kind = opts.kind or "continuous"
  local values = opts.values
  if kind == "toggle" and not values then
    values = M.TOGGLE_VALUES
  end
  local min_v = opts.min
  local max_v = opts.max
  if kind == "toggle" then
    if min_v == nil then min_v = 0 end
    if max_v == nil then max_v = 1 end
  elseif values then
    if min_v == nil then min_v = 0 end
    if max_v == nil then max_v = min_v + #values - 1 end
  else
    if min_v == nil then min_v = 0 end
    if max_v == nil then max_v = 127 end
  end
  return {
    section = section,
    id = id,
    label = label,
    short = short,
    cc = cc,
    cc_lsb = opts.cc_lsb,
    nrpn = M.encode_nrpn(opts.nrpn),
    nrpn_tx_steps = opts.nrpn_tx_steps,
    alt_nrpn = M.encode_nrpn(opts.alt_nrpn),
    kind = kind,
    is_fx = opts.is_fx == true,
    track_kind = opts.track_kind,
    min = min_v,
    max = max_v,
    values = values,
    display_offset = opts.display_offset or 0,
    display_style = opts.display_style,
    format_fn = opts.format_fn,
    machine_dependent = opts.machine_dependent == true,
    machine_group = opts.machine_group,
    machine_specs = opts.machine_specs,
    sysex = opts.sysex,
    midi_sysex = opts.midi_sysex,
  }
end

function M.format_slice_num(v, full)
  if v == 0 then return full and "Random" or "RND" end
  return tostring(v)
end

function M.format_plus_one(v)
  return tostring(v + 1)
end

function M.format_zero_off(v)
  if v == 0 then return "OFF" end
  return tostring(v)
end

function M.format_lfo_dest(v, full)
  if v == 0 then return full and "None" or "NONE" end
  return tostring(v)
end

local function clamp_int(v, lo, hi)
  if v < lo then return lo end
  if v > hi then return hi end
  return math.floor(v + 0.5)
end

function M.build(spec)
  local P = {}
  P.SECTIONS = spec.sections
  P.PARAMETERS = spec.params
  P.SOURCE_MACHINES = spec.source_machines or {}
  P.SOURCE_MACHINE_LABELS = spec.source_machine_labels or {}
  P.FILTER_MACHINES = spec.filter_machines or {}
  P.FILTER_MACHINE_LABELS = spec.filter_machine_labels or {}

  local audio_tracks = spec.audio_tracks or 16
  local total_tracks = spec.total_tracks or 16
  P.AUDIO_TRACKS = audio_tracks
  P.TOTAL_TRACKS = total_tracks

  local track_labels = spec.track_labels
  if not track_labels then
    track_labels = {}
    for t = 1, total_tracks do
      track_labels[t] = string.format("T%02d", t)
    end
  end
  local track_long_labels = spec.track_long_labels
  if not track_long_labels then
    track_long_labels = {}
    for t = 1, total_tracks do
      track_long_labels[t] = string.format("Track %02d", t)
    end
  end
  P.TRACK_LABELS = track_labels
  P.TRACK_LONG_LABELS = track_long_labels

  P.BY_ID = {}
  P.BY_SECTION = {}
  P.BY_TRACK_CC = {}
  P.BY_FX_CC = {}
  P.BY_TRACK_NRPN = {}
  P.BY_FX_NRPN = {}
  P.BY_MIDI_CC = {}
  P.BY_MIDI_NRPN = {}

  local sec_by_id = {}
  for _, sec in ipairs(P.SECTIONS) do
    P.BY_SECTION[sec.id] = {}
    sec_by_id[sec.id] = sec
  end

  local function add_idx(tbl, key, item)
    if key == nil then return end
    tbl[key] = tbl[key] or {}
    table.insert(tbl[key], item)
  end

  for _, param in ipairs(P.PARAMETERS) do
    P.BY_ID[param.id] = param
    if P.BY_SECTION[param.section] then
      table.insert(P.BY_SECTION[param.section], param)
    end
    local sec = sec_by_id[param.section]
    local tk = param.track_kind or (sec and sec.track_kind) or (param.is_fx and "fx" or "audio")
    if param.track_kind == nil and not param.is_fx and sec and sec.track_kind then
      param.track_kind = sec.track_kind
    end
    if param.is_fx then
      add_idx(P.BY_FX_CC, param.cc, param)
      add_idx(P.BY_FX_NRPN, param.nrpn, param)
      add_idx(P.BY_FX_NRPN, param.alt_nrpn, param)
    else
      if tk == "audio" or tk == "both" or tk == nil then
        add_idx(P.BY_TRACK_CC, param.cc, param)
        add_idx(P.BY_TRACK_NRPN, param.nrpn, param)
        add_idx(P.BY_TRACK_NRPN, param.alt_nrpn, param)
      end
      if tk == "midi" or tk == "both" then
        add_idx(P.BY_MIDI_CC, param.cc, param)
        add_idx(P.BY_MIDI_NRPN, param.nrpn, param)
        add_idx(P.BY_MIDI_NRPN, param.alt_nrpn, param)
      end
    end
  end

  function P.get_track_kind(track)
    if track == "fx" then return "fx" end
    if track == "sys" then return "sys" end
    if track == "auto" or track == "current" then return "both" end
    local n = tonumber(track)
    if n then
      if n > audio_tracks and n <= total_tracks then return "midi" end
      if n >= 1 and n <= audio_tracks then return "audio" end
    end
    return "audio"
  end

  function P.get_param(id)
    return id and P.BY_ID[id] or nil
  end

  function P.get_by_track_cc(cc, track)
    if P.get_track_kind(track) == "midi" then
      return P.BY_MIDI_CC[cc]
    end
    return P.BY_TRACK_CC[cc]
  end

  function P.get_by_track_nrpn(nrpn_or_msb, track_or_lsb, maybe_track)
    local nrpn, track
    if maybe_track ~= nil then
      nrpn = ((nrpn_or_msb & 0x7F) << 7) | (track_or_lsb & 0x7F)
      track = maybe_track
    else
      nrpn = nrpn_or_msb
      track = track_or_lsb
    end
    if P.get_track_kind(track) == "midi" then
      return P.BY_MIDI_NRPN[nrpn]
    end
    return P.BY_TRACK_NRPN[nrpn]
  end

  function P.is_param_allowed_on_track(param_id, track)
    if track == "sys" then return false end
    local param = P.BY_ID[param_id]
    if not param then return false end
    if track == "fx" then return param.is_fx == true end
    if param.is_fx then return false end
    if track == "auto" or track == "current" then return true end
    local n = tonumber(track)
    if not n or n < 1 or n > total_tracks then return false end
    local tk = param.track_kind or "audio"
    if tk == "both" then return true end
    if tk == "midi" then return n > audio_tracks end
    return n <= audio_tracks
  end

  function P.format_track_code(track)
    if track == "fx" then return "FX" end
    if track == "auto" then return "AUTO" end
    if track == "current" then return "CUR" end
    if track == "sys" then return "SYS" end
    local n = tonumber(track)
    if n and track_labels[n] then return track_labels[n] end
    return "T" .. tostring(track)
  end

  function P.format_track_label(track)
    if track == "fx" then return "FX Channel" end
    if track == "auto" then return "Auto Ch" end
    if track == "current" then return "Current" end
    if track == "sys" then return "System" end
    local n = tonumber(track)
    if n and track_long_labels[n] then return track_long_labels[n] end
    return "Track " .. tostring(track)
  end

  -- Returns the CC domain by default, or its full high-resolution span.
  function P.domain(param, precise)
    if not param then return 0, 127 end
    local lo = tonumber(param.min) or 0
    local hi = tonumber(param.max) or 127
    if lo > hi then lo, hi = hi, lo end
    if precise and param.nrpn_tx_steps then hi = hi + 1 - 1 / param.nrpn_tx_steps end
    return lo, hi
  end

  function P.clamp_value(param, val, precise)
    if val == nil then return nil end
    local lo, hi = P.domain(param, precise)
    local v = tonumber(val) or lo
    if precise and param and param.nrpn_tx_steps then
      return math.max(lo, math.min(hi, v))
    end
    return clamp_int(v, lo, hi)
  end

  function P.normalize(param, val)
    if val == nil then return 0 end
    local lo, hi = P.domain(param)
    if hi <= lo then return 0 end
    local clamped = math.min(hi, P.clamp_value(param, val, true))
    return (clamped - lo) / (hi - lo)
  end

  function P.is_discrete_list(param)
    return param ~= nil and type(param.values) == "table" and #param.values > 0
  end

  function P.option_labels(param, lo, hi)
    if not P.is_discrete_list(param) then return {}, {} end
    local dlo, dhi = P.domain(param)
    local rlo = clamp_int(tonumber(lo) or dlo, dlo, dhi)
    local rhi = clamp_int(tonumber(hi) or dhi, dlo, dhi)
    if rlo > rhi then rlo, rhi = rhi, rlo end
    local labels, vals = {}, {}
    for v = rlo, rhi do
      local entry = param.values[(v - dlo) + 1]
      labels[#labels + 1] = entry and (entry.label or entry.short) or tostring(v)
      vals[#vals + 1] = v
    end
    return labels, vals
  end

  local function format_note(v, full)
    local n = clamp_int(v, 0, 127)
    local oct = math.floor(n / 12)
    local name = M.NOTE_NAMES[(n % 12) + 1] .. tostring(oct)
    if full then
      return string.format("%s (%d)", name, n)
    end
    return name
  end

  local function format_core(param, raw_val, full)
    if raw_val == nil then return "--" end
    local v = P.clamp_value(param, raw_val, true)
    if not param then return tostring(v) end
    if param.nrpn_tx_steps and v % 1 ~= 0 then
      local offset = param.display_offset or 0
      return string.format(offset ~= 0 and "%+.2f" or "%.2f", v + offset)
    end
    v = math.floor(v)
    if P.is_discrete_list(param) then
      local lo = P.domain(param)
      local entry = param.values[(v - lo) + 1]
      if entry then
        return full and (entry.label or entry.short) or (entry.short or entry.label)
      end
    elseif param.kind == "toggle" then
      return v > 0 and "ON" or "OFF"
    elseif param.kind == "note" then
      return format_note(v, full)
    end
    if param.format_fn then
      return param.format_fn(v, full)
    end
    local offset = param.display_offset or 0
    if offset ~= 0 then
      local signed = v + offset
      if param.display_style == "pan" then
        if signed == 0 then return "C" end
        if signed < 0 then return "L" .. tostring(-signed) end
        return "R" .. tostring(signed)
      elseif param.display_style == "tune" and full and (signed % 12 == 0) then
        local oct = signed // 12
        local base = signed > 0 and ("+" .. signed) or tostring(signed)
        local oct_s = oct > 0 and ("+" .. oct .. "o") or (tostring(oct) .. "o")
        return string.format("%s (%s)", base, oct_s)
      end
      return signed > 0 and ("+" .. signed) or tostring(signed)
    end
    return tostring(v)
  end

  function P.format_short(param, raw_val)
    return format_core(param, raw_val, false)
  end

  function P.format_value(param, raw_val)
    return format_core(param, raw_val, false)
  end

  function P.format_label(param, raw_val)
    return format_core(param, raw_val, true)
  end

  function P.machine_views(param)
    if not param or not param.machine_specs then return nil end
    local order = (param.machine_group == "filter") and P.FILTER_MACHINES or P.SOURCE_MACHINES
    local labels = (param.machine_group == "filter") and P.FILTER_MACHINE_LABELS or P.SOURCE_MACHINE_LABELS
    local out = {}
    for _, mid in ipairs(order) do
      local spec_entry = param.machine_specs[mid]
      if spec_entry then
        out[#out + 1] = {
          machine = mid,
          machine_label = labels[mid] or string.upper(mid),
          label = spec_entry.label or param.label,
          min = spec_entry.min or 0,
          max = spec_entry.max or 127,
          values = spec_entry.values,
          display_offset = spec_entry.display_offset or 0,
          display_style = spec_entry.display_style,
          format_fn = spec_entry.format_fn,
          na = spec_entry.na == true,
        }
      end
    end
    return #out > 0 and out or nil
  end

  return P
end

return M
