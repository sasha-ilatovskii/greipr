-- Verified Digitakt II MIDI CC / SysEx parameter catalog.
-- Sources:
--   - overcontrol/digitakt-parameters.js & overcontrol/mappings.json
--   - Digitakt II User Manual OS 1.15A (Appendix B)

local M = {}

local SOUND_SCALE = 1 / 256

-- Sections ordered for fast E2 navigation on norns.
M.SECTIONS = {
  { id = "Source",  short = "Src",    is_fx = false },
  { id = "Filter",  short = "Flt",    is_fx = false },
  { id = "Amp",     short = "Amp",    is_fx = false },
  { id = "FX",      short = "FX",     is_fx = false },
  { id = "LFO 1",   short = "LFO1",   is_fx = false },
  { id = "LFO 2",   short = "LFO2",   is_fx = false },
  { id = "LFO 3",   short = "LFO3",   is_fx = false },
  { id = "Trig",    short = "Trg",    is_fx = false },
  { id = "Track",   short = "Trk",    is_fx = false },
  { id = "Delay",   short = "Delay",  is_fx = true },
  { id = "Reverb",  short = "Reverb", is_fx = true },
  { id = "Chorus",  short = "Chorus", is_fx = true },
  { id = "Mixer",   short = "Mixer",  is_fx = true },
}

local function encode_nrpn(pair)
  if not pair then return nil end
  return ((pair[1] & 0x7F) << 7) | (pair[2] & 0x7F)
end

local TOGGLE_VALUES = {
  { short = "OFF", label = "OFF" },
  { short = "ON",  label = "ON" },
}

local PLAY_MODE_VALUES = {
  { short = "REV",  label = "Reverse" },
  { short = "REVL", label = "Rev Loop" },
  { short = "FWDL", label = "Fwd Loop" },
  { short = "FWD",  label = "Forward" },
}

local SAMPLE_BANK_VALUES = {
  { short = "BNKA", label = "Bank A" },
  { short = "BNKB", label = "Bank B" },
  { short = "BNKC", label = "Bank C" },
  { short = "BNKD", label = "Bank D" },
  { short = "BNKE", label = "Bank E" },
  { short = "BNKF", label = "Bank F" },
  { short = "BNKG", label = "Bank G" },
  { short = "BNKH", label = "Bank H" },
}

local AMP_MODE_VALUES = {
  { short = "AHD",  label = "AHD" },
  { short = "ADSR", label = "ADSR" },
}

local SRR_ROUTING_VALUES = {
  { short = "PRE",  label = "PRE Filter" },
  { short = "POST", label = "POST Filter" },
}

local LFO_WAVEFORM_VALUES = {
  { short = "TRI", label = "Triangle" },
  { short = "SIN", label = "Sine" },
  { short = "SQR", label = "Square" },
  { short = "SAW", label = "Saw" },
  { short = "EXP", label = "Exponential" },
  { short = "RMP", label = "Ramp" },
  { short = "RND", label = "Random" },
}

local LFO_TRIG_VALUES = {
  { short = "FREE", label = "Free" },
  { short = "TRG",  label = "Trig" },
  { short = "HLD",  label = "Hold" },
  { short = "ONE",  label = "One" },
  { short = "HLF",  label = "Half" },
}

local LFO_MULT_VALUES = {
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

local COMP_RATIO_VALUES = {
  { short = "1.5",  label = "1.5:1" },
  { short = "2:1",  label = "2:1" },
  { short = "3:1",  label = "3:1" },
  { short = "4:1",  label = "4:1" },
  { short = "6:1",  label = "6:1" },
  { short = "8:1",  label = "8:1" },
  { short = "16:1", label = "16:1" },
  { short = "20:1", label = "20:1" },
}

local SEG_SIZE_VALUES = {
  { short = "1/32", label = "1/32" },
  { short = "1/16", label = "1/16" },
  { short = "1/8",  label = "1/8" },
}

local BARS_VALUES = {
  { short = "1B", label = "1 Bar" },
  { short = "2B", label = "2 Bars" },
  { short = "4B", label = "4 Bars" },
  { short = "8B", label = "8 Bars" },
}

local GRID_VALUES = {
  { short = "4",  label = "4 Slices" },
  { short = "8",  label = "8 Slices" },
  { short = "16", label = "16 Slices" },
  { short = "32", label = "32 Slices" },
  { short = "64", label = "64 Slices" },
}

local LEGACY_FLT_VALUES = {
  { short = "LP",  label = "Lowpass" },
  { short = "HP",  label = "Highpass" },
  { short = "OFF", label = "Off" },
}

M.SOURCE_MACHINES = { "oneshot", "werp", "stretch", "repitch", "grid", "slice" }
M.SOURCE_MACHINE_LABELS = {
  oneshot = "ONESHOT",
  werp = "WERP",
  stretch = "STRETCH",
  repitch = "REPITCH",
  grid = "GRID",
  slice = "SLICE",
}

M.FILTER_MACHINES = { "multi", "lp4", "eq", "comb_neg", "comb_pos", "legacy" }
M.FILTER_MACHINE_LABELS = {
  multi = "MULTI",
  lp4 = "LP4",
  eq = "EQ",
  comb_neg = "COMB-",
  comb_pos = "COMB+",
  legacy = "LEGACY",
}

local function format_slice_num(v, full)
  if v == 0 then return full and "Random" or "RND" end
  return tostring(v)
end

local function format_plus_one(v)
  return tostring(v + 1)
end

local function format_zero_off(v)
  if v == 0 then return "OFF" end
  return tostring(v)
end

local TUNE_SPEC = { label = "Tune", min = 4, max = 124, display_offset = -64, display_style = "tune" }
local SOURCE_TUNE_SPECS = {
  oneshot = TUNE_SPEC,
  werp = TUNE_SPEC,
  stretch = TUNE_SPEC,
  repitch = { label = "N/A", na = true },
  grid = TUNE_SPEC,
  slice = TUNE_SPEC,
}

local SOURCE_DATA_E_SPECS = {
  oneshot = { label = "Start", min = 0, max = 120 },
  werp = { label = "Seg Size", min = 0, max = 2, values = SEG_SIZE_VALUES },
  stretch = { label = "Start", min = 0, max = 120 },
  repitch = { label = "Start", min = 0, max = 120 },
  grid = { label = "Slice", min = 0, max = 64, format_fn = format_slice_num },
  slice = { label = "Slice", min = 0, max = 64, format_fn = format_slice_num },
}

local SOURCE_DATA_F_SPECS = {
  oneshot = { label = "Length", min = 0, max = 120 },
  werp = { label = "Seg Mode", min = 0, max = 3, values = PLAY_MODE_VALUES },
  stretch = { label = "Length", min = 0, max = 120 },
  repitch = { label = "Length", min = 0, max = 120 },
  grid = { label = "Len", min = 0, max = 63, format_fn = format_plus_one },
  slice = { label = "Len", min = 0, max = 63, format_fn = format_plus_one },
}

local SOURCE_DATA_G_SPECS = {
  oneshot = { label = "Loop Pos", min = 0, max = 120, format_fn = format_zero_off },
  werp = { label = "Bars", min = 0, max = 3, values = BARS_VALUES },
  stretch = { label = "Bars", min = 0, max = 3, values = BARS_VALUES },
  repitch = { label = "Bars", min = 0, max = 3, values = BARS_VALUES },
  grid = { label = "Grid", min = 0, max = 4, values = GRID_VALUES },
  slice = { label = "N/A", na = true },
}

local FLT_FREQ_STD = { label = "Frequency", min = 0, max = 127 }
local FLT_FREQ_COMB = { label = "Comb Freq", min = 0, max = 127 }
local FILTER_FREQ_SPECS = {
  multi = FLT_FREQ_STD,
  lp4 = FLT_FREQ_STD,
  eq = FLT_FREQ_STD,
  comb_neg = FLT_FREQ_COMB,
  comb_pos = FLT_FREQ_COMB,
  legacy = FLT_FREQ_STD,
}

local FLT_RESO_STD = { label = "Resonance", min = 0, max = 127 }
local FLT_FDBK_COMB = { label = "Feedback", min = 0, max = 127 }
local FILTER_DATA_F_SPECS = {
  multi = FLT_RESO_STD,
  lp4 = FLT_RESO_STD,
  eq = { label = "EQ Gain", min = 0, max = 127, display_offset = -64 },
  comb_neg = FLT_FDBK_COMB,
  comb_pos = FLT_FDBK_COMB,
  legacy = FLT_RESO_STD,
}

local FLT_LP_COMB = { label = "Lowpass", min = 0, max = 127 }
local FILTER_DATA_G_SPECS = {
  multi = { label = "Type/Morph", min = 0, max = 127 },
  lp4 = { label = "N/A", na = true },
  eq = { label = "EQ Q", min = 0, max = 127 },
  comb_neg = FLT_LP_COMB,
  comb_pos = FLT_LP_COMB,
  legacy = { label = "Type", min = 0, max = 2, values = LEGACY_FLT_VALUES },
}

local function format_lfo_dest(v, full)
  if v == 0 then return full and "None" or "NONE" end
  return tostring(v)
end

local function format_comp_sc_source(v, full)
  if v == 0 then return full and "Main LR" or "MAIN" end
  if v >= 1 and v <= 16 then
    return full and ("Track " .. tostring(v)) or ("T" .. tostring(v))
  end
  return tostring(v)
end

-- Helper to construct a parameter record concisely.
local function p(section, id, label, short, cc, opts)
  opts = opts or {}
  local kind = opts.kind or "continuous"
  local values = opts.values
  if kind == "toggle" and not values then
    values = TOGGLE_VALUES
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
    nrpn = encode_nrpn(opts.nrpn),
    nrpn_tx_steps = opts.nrpn_tx_steps,
    alt_nrpn = encode_nrpn(opts.alt_nrpn),
    kind = kind,
    is_fx = opts.is_fx == true,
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
  }
end

local function s_u16(offset)
  return { scope = "sound", offset = offset, encoding = "u16be", scale = SOUND_SCALE }
end

local function s_u8(offset, mask, shift)
  return { scope = "sound", offset = offset, encoding = "u8", scale = 1, mask = mask, shift = shift }
end

local function s_sample_index(mask, shift)
  return { scope = "sound", offset = 100, encoding = "u16be_field", mask = mask, shift = shift, raw_max = 1015 }
end

local function s_bit(offset, mask)
  return { scope = "sound", offset = offset, encoding = "bitfield", mask = mask or 1, scale = 1 }
end

local function k_u16(offset)
  return { scope = "kit", offset = offset, encoding = "u16be", scale = SOUND_SCALE }
end

local function k_u8(offset)
  return { scope = "kit", offset = offset, encoding = "u8", scale = 1 }
end

local function k_bit(offset, mask)
  return { scope = "kit", offset = offset, encoding = "bitfield", mask = mask or 1, scale = 1 }
end

M.PARAMETERS = {
  -- Source (B.3)
  p("Source", "source.tune",         "Tune",         "Tune",     16, { nrpn = { 1, 0 }, min = 4, max = 124, display_offset = -64, display_style = "tune", machine_group = "source", machine_specs = SOURCE_TUNE_SPECS, sysex = s_u16(94) }),
  p("Source", "source.playMode",     "Play mode",    "PlayMd",   17, { nrpn = { 1, 1 }, kind = "enum", values = PLAY_MODE_VALUES, sysex = s_u16(96) }),
  p("Source", "source.sample.slot",  "Sample slot",  "SmpSlot",  19, { nrpn = { 1, 8 }, sysex = s_sample_index(0x07F, 0) }),
  p("Source", "source.sample.bank",  "Sample bank",  "SmpBank",  24, { nrpn = { 1, 9 }, kind = "enum", values = SAMPLE_BANK_VALUES, sysex = s_sample_index(0x380, 7) }),
  p("Source", "source.dataE",        "Data E",       "Src E",    20, { nrpn = { 1, 4 }, machine_dependent = true, machine_group = "source", machine_specs = SOURCE_DATA_E_SPECS, sysex = s_u16(106) }),
  p("Source", "source.dataF",        "Data F",       "Src F",    21, { nrpn = { 1, 5 }, machine_dependent = true, machine_group = "source", machine_specs = SOURCE_DATA_F_SPECS, sysex = s_u16(108) }),
  p("Source", "source.dataG",        "Data G",       "Src G",    22, { nrpn = { 1, 6 }, machine_dependent = true, machine_group = "source", machine_specs = SOURCE_DATA_G_SPECS, sysex = s_u16(110) }),
  p("Source", "source.sample.level", "Sample level", "Src Lvl",  23, { nrpn = { 1, 7 }, sysex = s_u16(112) }),

  -- Filter (B.4)
  p("Filter", "filter.frequency",        "Frequency",     "Flt Frq",  74, { nrpn = { 1, 20 }, machine_group = "filter", machine_specs = FILTER_FREQ_SPECS, sysex = s_u16(116) }),
  p("Filter", "filter.dataF",            "Reso / Data F", "Flt Res",  75, { nrpn = { 1, 21 }, machine_dependent = true, machine_group = "filter", machine_specs = FILTER_DATA_F_SPECS, sysex = s_u16(118) }),
  p("Filter", "filter.dataG",            "Type / Data G", "Flt Typ",  76, { nrpn = { 1, 22 }, machine_dependent = true, machine_group = "filter", machine_specs = FILTER_DATA_G_SPECS, sysex = s_u16(114) }),
  -- The hardware sends 1/26 for Env Depth and reserves 1/23 for Env Delay.
  p("Filter", "filter.envelope.depth",   "Env depth",     "Flt Dep",  77, { nrpn = { 1, 26 }, display_offset = -64, sysex = s_u8(120) }),
  p("Filter", "filter.envelope.attack",  "Env attack",    "Flt Atk",  70, { nrpn = { 1, 16 }, sysex = s_u16(124) }),
  p("Filter", "filter.envelope.decay",   "Env decay",     "Flt Dec",  71, { nrpn = { 1, 17 }, sysex = s_u16(126) }),
  p("Filter", "filter.envelope.sustain", "Env sustain",   "Flt Sus",  72, { nrpn = { 1, 18 }, sysex = s_u16(128) }),
  p("Filter", "filter.envelope.release", "Env release",   "Flt Rel",  73, { nrpn = { 1, 19 }, sysex = s_u16(130) }),
  p("Filter", "filter.envelope.delay",   "Env delay",     "Flt Dly",  91, { nrpn = { 1, 23 }, sysex = s_u16(122) }),
  p("Filter", "filter.keyTracking",      "Key tracking",  "KeyTrk",   92, { nrpn = { 1, 69 }, sysex = s_u16(132) }),
  -- DT2 sends 1/24 and 1/25 for Base and Width. Appendix B lists 1/51 and 1/52.
  p("Filter", "filter.base",             "Base",          "Flt Bas",  26, { nrpn = { 1, 24 }, sysex = s_u8(134) }),
  p("Filter", "filter.width",            "Width",         "Flt Wid",  27, { nrpn = { 1, 25 }, sysex = s_u8(136) }),
  p("Filter", "filter.envelope.reset",   "Env reset",     "Flt Rst", 111, { nrpn = { 1, 68 }, kind = "toggle", sysex = s_u8(138) }),

  -- Amp (B.5)
  p("Amp", "amp.volume",             "Volume",            "Amp Vol",  89, { nrpn = { 1, 39 }, sysex = s_u16(160) }),
  p("Amp", "amp.pan",                "Pan",               "Amp Pan",  90, { nrpn = { 1, 38 }, display_offset = -64, display_style = "pan", sysex = s_u16(158) }),
  p("Amp", "amp.mode",               "Mode",              "Amp Mod",  87, { nrpn = { 1, 40 }, kind = "enum", values = AMP_MODE_VALUES, sysex = s_u8(162) }),
  p("Amp", "amp.envelope.attack",    "Attack",            "Amp Atk",  79, { nrpn = { 1, 30 }, sysex = s_u16(142) }),
  p("Amp", "amp.envelope.hold",      "Hold",              "Amp Hld",  80, { nrpn = { 1, 31 }, sysex = s_u16(144) }),
  p("Amp", "amp.envelope.decay",     "Decay",             "Amp Dec",  81, { nrpn = { 1, 32 }, sysex = s_u16(146) }),
  p("Amp", "amp.envelope.sustain",   "Sustain",           "Amp Sus",  82, { nrpn = { 1, 33 }, sysex = s_u16(148) }),
  p("Amp", "amp.envelope.release",   "Release",           "Amp Rel",  83, { nrpn = { 1, 34 }, sysex = s_u16(150) }),
  p("Amp", "amp.envelope.reset",     "Env reset",         "Amp Rst",  88, { nrpn = { 1, 41 }, kind = "toggle", sysex = s_bit(164, 1) }),
  p("Amp", "amp.delaySend",          "Delay send",        "Dly Snd",  84, { nrpn = { 1, 36 }, sysex = s_u16(154) }),
  p("Amp", "amp.reverbSend",         "Reverb send",       "Rev Snd",  85, { nrpn = { 1, 37 }, sysex = s_u16(156) }),
  p("Amp", "amp.chorusSend",         "Chorus send",       "Chr Snd",  12, { nrpn = { 1, 35 }, sysex = s_u16(152) }),
  p("Amp", "amp.portamento.enabled", "Portamento on/off", "Porta",    65, { nrpn = { 3, 7 }, kind = "toggle", sysex = s_u8(166) }),
  p("Amp", "amp.portamento.time",    "Portamento time",   "PrtTime",   9, { nrpn = { 3, 6 }, sysex = s_u8(168) }),

  -- Track FX (B.7). NRPN addresses observed on the hardware.
  p("FX", "fx.bitReduction",        "Bit reduction", "BitRed", 54, { nrpn = { 1, 11 }, sysex = s_u8(170) }),
  p("FX", "fx.sampleRateReduction", "SRR",           "SRR",    55, { nrpn = { 1, 12 }, sysex = s_u8(172) }),
  p("FX", "fx.srrRouting",          "SRR routing",   "SRR Rte",56, { nrpn = { 1, 13 }, kind = "enum", values = SRR_ROUTING_VALUES, sysex = s_u8(174) }),
  p("FX", "fx.overdrive",           "Overdrive",     "Ovdrv",  57, { nrpn = { 1, 14 }, sysex = s_u8(176) }),

  -- LFO 1 (B.8). NRPN TX verified for Speed and Depth across all three LFOs.
  p("LFO 1", "lfo1.speed",       "Speed",       "L1 Spd",  102, { cc_lsb = 58, nrpn = { 1, 42 }, nrpn_tx_steps = 128, display_offset = -64, sysex = s_u16(30) }),
  p("LFO 1", "lfo1.multiplier",  "Multiplier",  "L1 Mul",  103, { nrpn = { 1, 43 }, kind = "enum", values = LFO_MULT_VALUES, sysex = s_u8(38) }),
  p("LFO 1", "lfo1.fade",        "Fade",        "L1 Fad",  104, { nrpn = { 1, 44 }, display_offset = -64, sysex = s_u16(46) }),
  p("LFO 1", "lfo1.destination", "Destination", "L1 Dst",  105, { nrpn = { 1, 45 }, kind = "enum", format_fn = format_lfo_dest, sysex = s_u8(54) }),
  p("LFO 1", "lfo1.waveform",    "Waveform",    "L1 Wav",  106, { nrpn = { 1, 46 }, kind = "enum", values = LFO_WAVEFORM_VALUES, sysex = s_u8(62) }),
  p("LFO 1", "lfo1.startPhase",  "Start phase", "L1 Phs",  107, { nrpn = { 1, 47 }, sysex = s_u16(70) }),
  p("LFO 1", "lfo1.trigMode",    "Trig mode",   "L1 Trg",  108, { nrpn = { 1, 48 }, kind = "enum", values = LFO_TRIG_VALUES, sysex = s_u8(78) }),
  p("LFO 1", "lfo1.depth",       "Depth",       "L1 Dep",  109, { cc_lsb = 59, nrpn = { 1, 49 }, nrpn_tx_steps = 128, display_offset = -64, sysex = s_u16(86) }),

  -- LFO 2 (B.8)
  p("LFO 2", "lfo2.speed",       "Speed",       "L2 Spd",  112, { cc_lsb = 60, nrpn = { 1, 50 }, nrpn_tx_steps = 128, display_offset = -64, sysex = s_u16(32) }),
  p("LFO 2", "lfo2.multiplier",  "Multiplier",  "L2 Mul",  113, { nrpn = { 1, 51 }, kind = "enum", values = LFO_MULT_VALUES, sysex = s_u16(40) }),
  p("LFO 2", "lfo2.fade",        "Fade",        "L2 Fad",  114, { nrpn = { 1, 52 }, display_offset = -64, sysex = s_u16(48) }),
  p("LFO 2", "lfo2.destination", "Destination", "L2 Dst",  115, { nrpn = { 1, 53 }, kind = "enum", format_fn = format_lfo_dest, sysex = s_u8(56) }),
  p("LFO 2", "lfo2.waveform",    "Waveform",    "L2 Wav",  116, { nrpn = { 1, 54 }, kind = "enum", values = LFO_WAVEFORM_VALUES, sysex = s_u8(64) }),
  p("LFO 2", "lfo2.startPhase",  "Start phase", "L2 Phs",  117, { nrpn = { 1, 55 }, sysex = s_u16(72) }),
  p("LFO 2", "lfo2.trigMode",    "Trig mode",   "L2 Trg",  118, { nrpn = { 1, 56 }, kind = "enum", values = LFO_TRIG_VALUES, sysex = s_u8(80) }),
  -- Verified on DT2: Data Entry 64/0 = 0.00 and 64/64 = +0.50.
  p("LFO 2", "lfo2.depth",       "Depth",       "L2 Dep",  119, { cc_lsb = 61, nrpn = { 1, 57 }, nrpn_tx_steps = 128, display_offset = -64, sysex = s_u16(88) }),

  -- LFO 3 (B.8)
  p("LFO 3", "lfo3.speed",       "Speed",       "L3 Spd",   78, { cc_lsb = 62, nrpn = { 1, 58 }, nrpn_tx_steps = 128, display_offset = -64, sysex = s_u16(34) }),
  p("LFO 3", "lfo3.multiplier",  "Multiplier",  "L3 Mul",   52, { nrpn = { 1, 59 }, kind = "enum", values = LFO_MULT_VALUES, sysex = s_u8(42) }),
  p("LFO 3", "lfo3.fade",        "Fade",        "L3 Fad",   53, { nrpn = { 1, 60 }, display_offset = -64, sysex = s_u16(50) }),
  p("LFO 3", "lfo3.destination", "Destination", "L3 Dst",   28, { nrpn = { 1, 61 }, kind = "enum", format_fn = format_lfo_dest, sysex = s_u8(58) }),
  p("LFO 3", "lfo3.waveform",    "Waveform",    "L3 Wav",   29, { nrpn = { 1, 62 }, kind = "enum", values = LFO_WAVEFORM_VALUES, sysex = s_u8(66) }),
  p("LFO 3", "lfo3.startPhase",  "Start phase", "L3 Phs",   30, { nrpn = { 1, 70 }, sysex = s_u16(74) }),
  p("LFO 3", "lfo3.trigMode",    "Trig mode",   "L3 Trg",   31, { nrpn = { 1, 71 }, kind = "enum", values = LFO_TRIG_VALUES, sysex = s_u8(82) }),
  p("LFO 3", "lfo3.depth",       "Depth",       "L3 Dep",   86, { cc_lsb = 63, nrpn = { 1, 72 }, nrpn_tx_steps = 128, display_offset = -64, sysex = s_u16(90) }),

  -- Trig (B.2)
  p("Trig", "trigger.note",           "Note",           "Note",    3, { nrpn = { 3, 0 }, kind = "note", sysex = { scope = "pattern", offset = 1152, encoding = "u8", scale = 1 } }),
  p("Trig", "trigger.velocity",       "Velocity",       "Vel",     4, { nrpn = { 3, 1 }, sysex = { scope = "pattern", offset = 1153, encoding = "u8", scale = 1 } }),
  p("Trig", "trigger.length",         "Length",         "Len",     5, { nrpn = { 3, 2 }, sysex = { scope = "pattern", offset = 1154, encoding = "u8", scale = 1 } }),
  p("Trig", "trigger.filter.restart", "Filter trig",    "FltTrg", 13, { kind = "toggle", sysex = { scope = "pattern", offset = 1155, encoding = "bitfield", mask = 2, activeLow = true, scale = 1 } }),
  p("Trig", "trigger.lfo.restart",    "LFO restart",    "LfoTrg", 14, { kind = "toggle", sysex = { scope = "pattern", offset = 1155, encoding = "bitfield", mask = 4, activeLow = true, scale = 1 } }),

  -- Track (B.1)
  -- DT2 sends 1/110 for Track Level. Appendix B lists 1/100. Send via CC 95.
  p("Track", "track.level",       "Level",        "Level",  95,  { nrpn = { 1, 110 }, alt_nrpn = { 1, 100 }, sysex = { scope = "kit", offset = 28, trackStride = 2, encoding = "u8", scale = 1 } }),
  p("Track", "track.mute",        "Global mute",  "GlbMut", 94,  { nrpn = { 1, 108 }, alt_nrpn = { 1, 101 }, kind = "toggle", sysex = { scope = "settings", offset = 12, encoding = "u16be_track_bit" } }),
  p("Track", "track.patternMute", "Pattern mute", "PatMut", 110, { nrpn = { 1, 109 }, kind = "toggle", sysex = { scope = "pattern", offset = 88756, encoding = "u16be_track_bit" } }),

  -- Global Send FX: Delay (B.9, on FX Control Channel)
  p("Delay", "delay.time",       "Delay time",  "Dly Time", 21, { nrpn = { 2, 0 }, is_fx = true, sysex = k_u16(17824) }),
  p("Delay", "delay.pingpong",   "Pingpong",    "Pingpong", 22, { nrpn = { 2, 1 }, is_fx = true, kind = "toggle", sysex = k_bit(17826, 1) }),
  p("Delay", "delay.width",      "Width",       "Dly Wid",  23, { nrpn = { 2, 2 }, is_fx = true, display_offset = -64, sysex = k_u16(17828) }),
  p("Delay", "delay.feedback",   "Feedback",    "Dly Fdbk", 24, { nrpn = { 2, 3 }, is_fx = true, sysex = k_u16(17830) }),
  p("Delay", "delay.hpf",        "HP filter",   "Dly HPF",  25, { nrpn = { 2, 4 }, is_fx = true, sysex = k_u16(17832) }),
  p("Delay", "delay.lpf",        "LP filter",   "Dly LPF",  26, { nrpn = { 2, 5 }, is_fx = true, sysex = k_u16(17834) }),
  p("Delay", "delay.reverbSend", "Reverb send", "Dly->Rev", 27, { nrpn = { 2, 6 }, is_fx = true, sysex = k_u16(17836) }),
  p("Delay", "delay.mix",        "Mix volume",  "Dly Mix",  28, { nrpn = { 2, 7 }, is_fx = true, sysex = k_u16(17838) }),

  -- Global Send FX: Reverb (B.9, on FX Control Channel)
  p("Reverb", "reverb.predelay",  "Predelay",     "Rev Pre",  29, { nrpn = { 2, 8 }, is_fx = true, sysex = k_u16(17842) }),
  p("Reverb", "reverb.decay",     "Decay time",   "Rev Dec",  30, { nrpn = { 2, 9 }, is_fx = true, sysex = k_u16(17844) }),
  p("Reverb", "reverb.shelfFreq", "Shelf freq",   "Rev ShF",  31, { nrpn = { 2, 10 }, is_fx = true, sysex = k_u16(17846) }),
  p("Reverb", "reverb.shelfGain", "Shelf gain",   "Rev ShG",  89, { nrpn = { 2, 11 }, is_fx = true, display_offset = -64, sysex = k_u16(17848) }),
  p("Reverb", "reverb.hpf",       "HP filter",    "Rev HPF",  90, { nrpn = { 2, 12 }, is_fx = true, sysex = k_u16(17850) }),
  p("Reverb", "reverb.lpf",       "LP filter",    "Rev LPF",  91, { nrpn = { 2, 13 }, is_fx = true, sysex = k_u16(17852) }),
  p("Reverb", "reverb.mix",       "Mix volume",   "Rev Mix",  92, { nrpn = { 2, 15 }, is_fx = true, sysex = k_u16(17854) }),

  -- Global Send FX: Chorus (B.9, on FX Control Channel)
  p("Chorus", "chorus.depth",      "Depth",       "Chr Dep",  16, { nrpn = { 2, 41 }, is_fx = true, sysex = k_u16(17810) }),
  p("Chorus", "chorus.speed",      "Speed",       "Chr Spd",   9, { nrpn = { 2, 42 }, is_fx = true, sysex = k_u16(17812) }),
  p("Chorus", "chorus.hpf",        "HP filter",   "Chr HPF",  70, { nrpn = { 2, 43 }, is_fx = true, sysex = k_u16(17814) }),
  p("Chorus", "chorus.width",      "Width",       "Chr Wid",  71, { nrpn = { 2, 44 }, is_fx = true, sysex = k_u16(17816) }),
  p("Chorus", "chorus.delaySend",  "Delay send",  "Chr->Dly", 12, { nrpn = { 2, 45 }, is_fx = true, sysex = k_u16(17818) }),
  p("Chorus", "chorus.reverbSend", "Reverb send", "Chr->Rev", 13, { nrpn = { 2, 46 }, is_fx = true, sysex = k_u16(17820) }),
  p("Chorus", "chorus.mix",        "Mix volume",  "Chr Mix",  14, { nrpn = { 2, 47 }, is_fx = true, sysex = k_u16(17822) }),

  -- Global Mixer: Compressor, External In, Master Overdrive (B.10 & Misc, on FX Control Channel)
  p("Mixer", "comp.threshold",    "Comp thresh",   "Cmp Thr",  111, { nrpn = { 2, 16 }, is_fx = true, sysex = k_u16(17882) }),
  p("Mixer", "comp.attack",       "Comp attack",   "Cmp Atk",  112, { nrpn = { 2, 17 }, is_fx = true, sysex = k_u16(17884) }),
  p("Mixer", "comp.release",      "Comp release",  "Cmp Rel",  113, { nrpn = { 2, 18 }, is_fx = true, sysex = k_u16(17886) }),
  p("Mixer", "comp.makeup",       "Comp makeup",   "Cmp Gain", 114, { nrpn = { 2, 19 }, is_fx = true, sysex = k_u16(17888) }),
  p("Mixer", "comp.ratio",        "Comp ratio",    "Cmp Rat",  115, { nrpn = { 2, 20 }, is_fx = true, kind = "enum", values = COMP_RATIO_VALUES, sysex = k_u8(17890) }),
  p("Mixer", "comp.scSource",     "SC source",     "SC Src",   116, { nrpn = { 2, 21 }, is_fx = true, kind = "enum", format_fn = format_comp_sc_source, sysex = k_u8(17892) }),
  p("Mixer", "comp.scFilter",     "SC filter",     "SC Flt",   117, { nrpn = { 2, 22 }, is_fx = true, display_offset = -64, sysex = k_u16(17894) }),
  p("Mixer", "comp.mix",          "Comp mix",      "Cmp Mix",  118, { nrpn = { 2, 23 }, is_fx = true, sysex = k_u16(17896) }),
  -- Pattern Volume shares CC 119 with LFO 2 Depth. Select the Mixer target
  -- manually when the device emits CC 119 for Pattern Volume on a track channel.
  p("Mixer", "comp.patternVol",   "Pattern vol",   "Pat Vol",  119, { nrpn = { 2, 24 }, is_fx = true, sysex = k_u16(17898) }),
  p("Mixer", "ext.dualMono",      "Ext dual mono", "DualMono",  82, { nrpn = { 2, 40 }, is_fx = true, kind = "toggle", sysex = k_bit(17878, 1) }),
  p("Mixer", "ext.inL_level",     "Ext L/LR lvl",  "InL Lvl",   72, { nrpn = { 2, 30 }, is_fx = true, sysex = k_u16(17858) }),
  p("Mixer", "ext.inL_pan",       "Ext L/LR pan",  "InL Pan",   74, { nrpn = { 2, 32 }, is_fx = true, display_offset = -64, display_style = "pan", sysex = k_u16(17862) }),
  p("Mixer", "ext.inR_level",     "Ext R lvl",     "InR Lvl",   73, { nrpn = { 2, 31 }, is_fx = true, sysex = k_u16(17860) }),
  p("Mixer", "ext.inR_pan",       "Ext R pan",     "InR Pan",   75, { nrpn = { 2, 33 }, is_fx = true, display_offset = -64, display_style = "pan", sysex = k_u16(17864) }),
  p("Mixer", "master.overdrive",  "Master ovdrv",  "Mst Ovd",   17, { nrpn = { 2, 50 }, is_fx = true, sysex = k_u16(17880) }),
}

M.BY_ID = {}
M.BY_SECTION = {}
M.BY_TRACK_CC = {}
M.BY_FX_CC = {}
M.BY_TRACK_NRPN = {}
M.BY_FX_NRPN = {}

for _, sec in ipairs(M.SECTIONS) do
  M.BY_SECTION[sec.id] = {}
end

for _, param in ipairs(M.PARAMETERS) do
  M.BY_ID[param.id] = param
  table.insert(M.BY_SECTION[param.section], param)
  if param.is_fx then
    M.BY_FX_CC[param.cc] = M.BY_FX_CC[param.cc] or {}
    table.insert(M.BY_FX_CC[param.cc], param)
    if param.nrpn then
      M.BY_FX_NRPN[param.nrpn] = M.BY_FX_NRPN[param.nrpn] or {}
      table.insert(M.BY_FX_NRPN[param.nrpn], param)
    end
    if param.alt_nrpn then
      M.BY_FX_NRPN[param.alt_nrpn] = M.BY_FX_NRPN[param.alt_nrpn] or {}
      table.insert(M.BY_FX_NRPN[param.alt_nrpn], param)
    end
  else
    M.BY_TRACK_CC[param.cc] = M.BY_TRACK_CC[param.cc] or {}
    table.insert(M.BY_TRACK_CC[param.cc], param)
    if param.nrpn then
      M.BY_TRACK_NRPN[param.nrpn] = M.BY_TRACK_NRPN[param.nrpn] or {}
      table.insert(M.BY_TRACK_NRPN[param.nrpn], param)
    end
    if param.alt_nrpn then
      M.BY_TRACK_NRPN[param.alt_nrpn] = M.BY_TRACK_NRPN[param.alt_nrpn] or {}
      table.insert(M.BY_TRACK_NRPN[param.alt_nrpn], param)
    end
  end
end

local NOTE_NAMES = { "C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B" }

local function clamp_int(v, lo, hi)
  if v < lo then return lo end
  if v > hi then return hi end
  return math.floor(v + 0.5)
end

-- Returns the CC domain by default, or its full high-resolution span.
function M.domain(param, precise)
  if not param then return 0, 127 end
  local lo = tonumber(param.min) or 0
  local hi = tonumber(param.max) or 127
  if lo > hi then lo, hi = hi, lo end
  if precise and param.nrpn_tx_steps then hi = hi + 1 - 1 / param.nrpn_tx_steps end
  return lo, hi
end

function M.clamp_value(param, val, precise)
  if val == nil then return nil end
  local lo, hi = M.domain(param, precise)
  local v = tonumber(val) or lo
  if precise and param and param.nrpn_tx_steps then
    return math.max(lo, math.min(hi, v))
  end
  return clamp_int(v, lo, hi)
end

function M.normalize(param, val)
  if val == nil then return 0 end
  local lo, hi = M.domain(param)
  if hi <= lo then return 0 end
  local clamped = math.min(hi, M.clamp_value(param, val, true))
  return (clamped - lo) / (hi - lo)
end

function M.is_discrete_list(param)
  return param ~= nil and type(param.values) == "table" and #param.values > 0
end

-- Returns (labels, values) for discrete toggle/enum options within [lo..hi].
function M.option_labels(param, lo, hi)
  if not M.is_discrete_list(param) then return {}, {} end
  local dlo, dhi = M.domain(param)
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
  local name = NOTE_NAMES[(n % 12) + 1] .. tostring(oct)
  if full then
    return string.format("%s (%d)", name, n)
  end
  return name
end

local function format_core(param, raw_val, full)
  if raw_val == nil then return "--" end
  local v = M.clamp_value(param, raw_val, true)
  if not param then return tostring(v) end
  if param.nrpn_tx_steps and v % 1 ~= 0 then
    local offset = param.display_offset or 0
    return string.format(offset ~= 0 and "%+.2f" or "%.2f", v + offset)
  end
  v = math.floor(v)
  if M.is_discrete_list(param) then
    local lo = M.domain(param)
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

function M.format_short(param, raw_val)
  return format_core(param, raw_val, false)
end

function M.format_value(param, raw_val)
  return format_core(param, raw_val, false)
end

function M.format_label(param, raw_val)
  return format_core(param, raw_val, true)
end

-- Returns an ordered list of per-machine parameter views for Guided Editor, or nil.
function M.machine_views(param)
  if not param or not param.machine_specs then return nil end
  local order = (param.machine_group == "filter") and M.FILTER_MACHINES or M.SOURCE_MACHINES
  local labels = (param.machine_group == "filter") and M.FILTER_MACHINE_LABELS or M.SOURCE_MACHINE_LABELS
  local out = {}
  for _, mid in ipairs(order) do
    local spec = param.machine_specs[mid]
    if spec then
      out[#out + 1] = {
        machine = mid,
        machine_label = labels[mid] or string.upper(mid),
        label = spec.label or param.label,
        min = spec.min or 0,
        max = spec.max or 127,
        values = spec.values,
        display_offset = spec.display_offset or 0,
        display_style = spec.display_style,
        format_fn = spec.format_fn,
        na = spec.na == true,
      }
    end
  end
  return #out > 0 and out or nil
end

return M
