-- Elektron Digitakt II device descriptor & parameter catalog.
-- Sources:
--   - overcontrol/digitakt-parameters.js & overcontrol/mappings.json
--   - Digitakt II User Manual OS 1.15A (Appendix B)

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

local schema = load_local("param_schema", "lib.param_schema")
local p = schema.param
local s_u16, s_u8, s_bit = schema.s_u16, schema.s_u8, schema.s_bit
local k_u16, k_u8, k_bit = schema.k_u16, schema.k_u8, schema.k_bit

local function s_sample_index(mask, shift)
  return { scope = "sound", offset = 100, encoding = "u16be_field", mask = mask, shift = shift, raw_max = 1015 }
end

local SECTIONS = {
  { id = "Source",  short = "Src",    is_fx = false, track_kind = "audio" },
  { id = "Filter",  short = "Flt",    is_fx = false, track_kind = "audio" },
  { id = "Amp",     short = "Amp",    is_fx = false, track_kind = "audio" },
  { id = "FX",      short = "FX",     is_fx = false, track_kind = "audio" },
  { id = "LFO 1",   short = "LFO1",   is_fx = false, track_kind = "audio" },
  { id = "LFO 2",   short = "LFO2",   is_fx = false, track_kind = "audio" },
  { id = "LFO 3",   short = "LFO3",   is_fx = false, track_kind = "audio" },
  { id = "Trig",    short = "Trg",    is_fx = false, track_kind = "audio" },
  { id = "Track",   short = "Trk",    is_fx = false, track_kind = "audio" },
  { id = "Delay",   short = "Delay",  is_fx = true },
  { id = "Reverb",  short = "Reverb", is_fx = true },
  { id = "Chorus",  short = "Chorus", is_fx = true },
  { id = "Mixer",   short = "Mixer",  is_fx = true },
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

local LEGACY_FLT_VALUES = {
  { short = "LP",  label = "Lowpass" },
  { short = "HP",  label = "Highpass" },
  { short = "OFF", label = "Off" },
}

local SOURCE_MACHINES = { "oneshot", "werp", "stretch", "repitch", "grid", "slice" }
local SOURCE_MACHINE_LABELS = {
  oneshot = "ONESHOT",
  werp = "WERP",
  stretch = "STRETCH",
  repitch = "REPITCH",
  grid = "GRID",
  slice = "SLICE",
}

local FILTER_MACHINES = { "multi", "lp4", "eq", "comb_neg", "comb_pos", "legacy" }
local FILTER_MACHINE_LABELS = {
  multi = "MULTI",
  lp4 = "LP4",
  eq = "EQ",
  comb_neg = "COMB-",
  comb_pos = "COMB+",
  legacy = "LEGACY",
}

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
  werp = { label = "Seg Size", min = 0, max = 2, values = schema.SEG_SIZE_VALUES },
  stretch = { label = "Start", min = 0, max = 120 },
  repitch = { label = "Start", min = 0, max = 120 },
  grid = { label = "Slice", min = 0, max = 64, format_fn = schema.format_slice_num },
  slice = { label = "Slice", min = 0, max = 64, format_fn = schema.format_slice_num },
}

local SOURCE_DATA_F_SPECS = {
  oneshot = { label = "Length", min = 0, max = 120 },
  werp = { label = "Seg Mode", min = 0, max = 3, values = schema.PLAY_MODE_VALUES },
  stretch = { label = "Length", min = 0, max = 120 },
  repitch = { label = "Length", min = 0, max = 120 },
  grid = { label = "Len", min = 0, max = 63, format_fn = schema.format_plus_one },
  slice = { label = "Len", min = 0, max = 63, format_fn = schema.format_plus_one },
}

local SOURCE_DATA_G_SPECS = {
  oneshot = { label = "Loop Pos", min = 0, max = 120, format_fn = schema.format_zero_off },
  werp = { label = "Bars", min = 0, max = 3, values = schema.BARS_VALUES },
  stretch = { label = "Bars", min = 0, max = 3, values = schema.BARS_VALUES },
  repitch = { label = "Bars", min = 0, max = 3, values = schema.BARS_VALUES },
  grid = { label = "Grid", min = 0, max = 4, values = schema.GRID_VALUES },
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

local function format_comp_sc_source(v, full)
  if v == 0 then return full and "Main LR" or "MAIN" end
  if v >= 1 and v <= 16 then
    return full and ("Track " .. tostring(v)) or ("T" .. tostring(v))
  end
  return tostring(v)
end

local PARAMETERS = {
  -- Source (B.3)
  p("Source", "source.tune",         "Tune",         "Tune",     16, { nrpn = { 1, 0 }, min = 4, max = 124, display_offset = -64, display_style = "tune", machine_group = "source", machine_specs = SOURCE_TUNE_SPECS, sysex = s_u16(94) }),
  p("Source", "source.playMode",     "Play mode",    "PlayMd",   17, { nrpn = { 1, 1 }, kind = "enum", values = schema.PLAY_MODE_VALUES, sysex = s_u16(96) }),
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
  p("Filter", "filter.envelope.depth",   "Env depth",     "Flt Dep",  77, { nrpn = { 1, 26 }, display_offset = -64, sysex = s_u8(120) }),
  p("Filter", "filter.envelope.attack",  "Env attack",    "Flt Atk",  70, { nrpn = { 1, 16 }, sysex = s_u16(124) }),
  p("Filter", "filter.envelope.decay",   "Env decay",     "Flt Dec",  71, { nrpn = { 1, 17 }, sysex = s_u16(126) }),
  p("Filter", "filter.envelope.sustain", "Env sustain",   "Flt Sus",  72, { nrpn = { 1, 18 }, sysex = s_u16(128) }),
  p("Filter", "filter.envelope.release", "Env release",   "Flt Rel",  73, { nrpn = { 1, 19 }, sysex = s_u16(130) }),
  p("Filter", "filter.envelope.delay",   "Env delay",     "Flt Dly",  91, { nrpn = { 1, 23 }, sysex = s_u16(122) }),
  p("Filter", "filter.keyTracking",      "Key tracking",  "KeyTrk",   92, { nrpn = { 1, 69 }, sysex = s_u16(132) }),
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

  -- Track FX (B.7)
  p("FX", "fx.bitReduction",        "Bit reduction", "BitRed", 54, { nrpn = { 1, 11 }, sysex = s_u8(170) }),
  p("FX", "fx.sampleRateReduction", "SRR",           "SRR",    55, { nrpn = { 1, 12 }, sysex = s_u8(172) }),
  p("FX", "fx.srrRouting",          "SRR routing",   "SRR Rte",56, { nrpn = { 1, 13 }, kind = "enum", values = schema.SRR_ROUTING_VALUES, sysex = s_u8(174) }),
  p("FX", "fx.overdrive",           "Overdrive",     "Ovdrv",  57, { nrpn = { 1, 14 }, sysex = s_u8(176) }),

  -- LFO 1 (B.8)
  p("LFO 1", "lfo1.speed",       "Speed",       "L1 Spd",  102, { cc_lsb = 58, nrpn = { 1, 42 }, nrpn_tx_steps = 128, display_offset = -64, sysex = s_u16(30) }),
  p("LFO 1", "lfo1.multiplier",  "Multiplier",  "L1 Mul",  103, { nrpn = { 1, 43 }, kind = "enum", values = schema.LFO_MULT_VALUES, sysex = s_u8(38) }),
  p("LFO 1", "lfo1.fade",        "Fade",        "L1 Fad",  104, { nrpn = { 1, 44 }, display_offset = -64, sysex = s_u16(46) }),
  p("LFO 1", "lfo1.destination", "Destination", "L1 Dst",  105, { nrpn = { 1, 45 }, kind = "enum", format_fn = schema.format_lfo_dest, sysex = s_u8(54) }),
  p("LFO 1", "lfo1.waveform",    "Waveform",    "L1 Wav",  106, { nrpn = { 1, 46 }, kind = "enum", values = schema.LFO_WAVEFORM_VALUES, sysex = s_u8(62) }),
  p("LFO 1", "lfo1.startPhase",  "Start phase", "L1 Phs",  107, { nrpn = { 1, 47 }, sysex = s_u16(70) }),
  p("LFO 1", "lfo1.trigMode",    "Trig mode",   "L1 Trg",  108, { nrpn = { 1, 48 }, kind = "enum", values = schema.LFO_TRIG_VALUES, sysex = s_u8(78) }),
  p("LFO 1", "lfo1.depth",       "Depth",       "L1 Dep",  109, { cc_lsb = 59, nrpn = { 1, 49 }, nrpn_tx_steps = 128, display_offset = -64, sysex = s_u16(86) }),

  -- LFO 2 (B.8)
  p("LFO 2", "lfo2.speed",       "Speed",       "L2 Spd",  112, { cc_lsb = 60, nrpn = { 1, 50 }, nrpn_tx_steps = 128, display_offset = -64, sysex = s_u16(32) }),
  p("LFO 2", "lfo2.multiplier",  "Multiplier",  "L2 Mul",  113, { nrpn = { 1, 51 }, kind = "enum", values = schema.LFO_MULT_VALUES, sysex = s_u16(40) }),
  p("LFO 2", "lfo2.fade",        "Fade",        "L2 Fad",  114, { nrpn = { 1, 52 }, display_offset = -64, sysex = s_u16(48) }),
  p("LFO 2", "lfo2.destination", "Destination", "L2 Dst",  115, { nrpn = { 1, 53 }, kind = "enum", format_fn = schema.format_lfo_dest, sysex = s_u8(56) }),
  p("LFO 2", "lfo2.waveform",    "Waveform",    "L2 Wav",  116, { nrpn = { 1, 54 }, kind = "enum", values = schema.LFO_WAVEFORM_VALUES, sysex = s_u8(64) }),
  p("LFO 2", "lfo2.startPhase",  "Start phase", "L2 Phs",  117, { nrpn = { 1, 55 }, sysex = s_u16(72) }),
  p("LFO 2", "lfo2.trigMode",    "Trig mode",   "L2 Trg",  118, { nrpn = { 1, 56 }, kind = "enum", values = schema.LFO_TRIG_VALUES, sysex = s_u8(80) }),
  p("LFO 2", "lfo2.depth",       "Depth",       "L2 Dep",  119, { cc_lsb = 61, nrpn = { 1, 57 }, nrpn_tx_steps = 128, display_offset = -64, sysex = s_u16(88) }),

  -- LFO 3 (B.8)
  p("LFO 3", "lfo3.speed",       "Speed",       "L3 Spd",   78, { cc_lsb = 62, nrpn = { 1, 58 }, nrpn_tx_steps = 128, display_offset = -64, sysex = s_u16(34) }),
  p("LFO 3", "lfo3.multiplier",  "Multiplier",  "L3 Mul",   52, { nrpn = { 1, 59 }, kind = "enum", values = schema.LFO_MULT_VALUES, sysex = s_u8(42) }),
  p("LFO 3", "lfo3.fade",        "Fade",        "L3 Fad",   53, { nrpn = { 1, 60 }, display_offset = -64, sysex = s_u16(50) }),
  p("LFO 3", "lfo3.destination", "Destination", "L3 Dst",   28, { nrpn = { 1, 61 }, kind = "enum", format_fn = schema.format_lfo_dest, sysex = s_u8(58) }),
  p("LFO 3", "lfo3.waveform",    "Waveform",    "L3 Wav",   29, { nrpn = { 1, 62 }, kind = "enum", values = schema.LFO_WAVEFORM_VALUES, sysex = s_u8(66) }),
  p("LFO 3", "lfo3.startPhase",  "Start phase", "L3 Phs",   30, { nrpn = { 1, 70 }, sysex = s_u16(74) }),
  p("LFO 3", "lfo3.trigMode",    "Trig mode",   "L3 Trg",   31, { nrpn = { 1, 71 }, kind = "enum", values = schema.LFO_TRIG_VALUES, sysex = s_u8(82) }),
  p("LFO 3", "lfo3.depth",       "Depth",       "L3 Dep",   86, { cc_lsb = 63, nrpn = { 1, 72 }, nrpn_tx_steps = 128, display_offset = -64, sysex = s_u16(90) }),

  -- Trig (B.2)
  p("Trig", "trigger.note",           "Note",           "Note",    3, { nrpn = { 3, 0 }, kind = "note", sysex = { scope = "pattern", offset = 1152, encoding = "u8", scale = 1 } }),
  p("Trig", "trigger.velocity",       "Velocity",       "Vel",     4, { nrpn = { 3, 1 }, sysex = { scope = "pattern", offset = 1153, encoding = "u8", scale = 1 } }),
  p("Trig", "trigger.length",         "Length",         "Len",     5, { nrpn = { 3, 2 }, sysex = { scope = "pattern", offset = 1154, encoding = "u8", scale = 1 } }),
  p("Trig", "trigger.filter.restart", "Filter trig",    "FltTrg", 13, { kind = "toggle", sysex = { scope = "pattern", offset = 1155, encoding = "bitfield", mask = 2, activeLow = true, scale = 1 } }),
  p("Trig", "trigger.lfo.restart",    "LFO restart",    "LfoTrg", 14, { kind = "toggle", sysex = { scope = "pattern", offset = 1155, encoding = "bitfield", mask = 4, activeLow = true, scale = 1 } }),

  -- Track (B.1)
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

  -- Global Mixer (B.10 & Misc, on FX Control Channel)
  p("Mixer", "comp.threshold",    "Comp thresh",   "Cmp Thr",  111, { nrpn = { 2, 16 }, is_fx = true, sysex = k_u16(17882) }),
  p("Mixer", "comp.attack",       "Comp attack",   "Cmp Atk",  112, { nrpn = { 2, 17 }, is_fx = true, sysex = k_u16(17884) }),
  p("Mixer", "comp.release",      "Comp release",  "Cmp Rel",  113, { nrpn = { 2, 18 }, is_fx = true, sysex = k_u16(17886) }),
  p("Mixer", "comp.makeup",       "Comp makeup",   "Cmp Gain", 114, { nrpn = { 2, 19 }, is_fx = true, sysex = k_u16(17888) }),
  p("Mixer", "comp.ratio",        "Comp ratio",    "Cmp Rat",  115, { nrpn = { 2, 20 }, is_fx = true, kind = "enum", values = schema.COMP_RATIO_VALUES, sysex = k_u8(17890) }),
  p("Mixer", "comp.scSource",     "SC source",     "SC Src",   116, { nrpn = { 2, 21 }, is_fx = true, kind = "enum", format_fn = format_comp_sc_source, sysex = k_u8(17892) }),
  p("Mixer", "comp.scFilter",     "SC filter",     "SC Flt",   117, { nrpn = { 2, 22 }, is_fx = true, display_offset = -64, sysex = k_u16(17894) }),
  p("Mixer", "comp.mix",          "Comp mix",      "Cmp Mix",  118, { nrpn = { 2, 23 }, is_fx = true, sysex = k_u16(17896) }),
  p("Mixer", "comp.patternVol",   "Pattern vol",   "Pat Vol",  119, { nrpn = { 2, 24 }, is_fx = true, sysex = k_u16(17898) }),
  p("Mixer", "ext.dualMono",      "Ext dual mono", "DualMono",  82, { nrpn = { 2, 40 }, is_fx = true, kind = "toggle", sysex = k_bit(17878, 1) }),
  p("Mixer", "ext.inL_level",     "Ext L/LR lvl",  "InL Lvl",   72, { nrpn = { 2, 30 }, is_fx = true, sysex = k_u16(17858) }),
  p("Mixer", "ext.inL_pan",       "Ext L/LR pan",  "InL Pan",   74, { nrpn = { 2, 32 }, is_fx = true, display_offset = -64, display_style = "pan", sysex = k_u16(17862) }),
  p("Mixer", "ext.inR_level",     "Ext R lvl",     "InR Lvl",   73, { nrpn = { 2, 31 }, is_fx = true, sysex = k_u16(17860) }),
  p("Mixer", "ext.inR_pan",       "Ext R pan",     "InR Pan",   75, { nrpn = { 2, 33 }, is_fx = true, display_offset = -64, display_style = "pan", sysex = k_u16(17864) }),
  p("Mixer", "master.overdrive",  "Master ovdrv",  "Mst Ovd",   17, { nrpn = { 2, 50 }, is_fx = true, sysex = k_u16(17880) }),
}

local params = schema.build({
  sections = SECTIONS,
  params = PARAMETERS,
  source_machines = SOURCE_MACHINES,
  source_machine_labels = SOURCE_MACHINE_LABELS,
  filter_machines = FILTER_MACHINES,
  filter_machine_labels = FILTER_MACHINE_LABELS,
  audio_tracks = 16,
  total_tracks = 16,
})

local dev = {
  id = "dt2",
  name = "Digitakt II",
  short_name = "DT2",
  product_id = 42,
  sysex_family = 0x14,
  usb_vid = 0x1935,
  audio_tracks = 16,
  total_tracks = 16,
  sample_select_nrpn_quirk = true,
  p01_source_ccs = {
    7, 8, 10, 11, 15, 18,
    33, 34, 35, 36, 37,
    39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51,
    64, 66, 67, 68, 69, 93,
  },
  track_labels = params.TRACK_LABELS,
  track_long_labels = params.TRACK_LONG_LABELS,
  sysex = {
    family = 0x14,
    ver_hi = 1,
    ver_lo = 1,
    pattern_size = 89088,
    pattern_track_start = 4,
    pattern_track_size = 1184,
    pattern_versions = { [3] = true, [4] = true },
    kit_has_magic = true,
    kit_magic = 0xBEEFBACE,
    kit_version_offset = 4,
    kit_specs = {
      [3] = { size = 10240, sounds_offset = 60, sound_size = 341 },
      [4] = { size = 22528, sounds_offset = 60, sound_size = 1109 },
    },
    kit_midi_tracks_offset = nil,
    kit_midi_track_stride = nil,
    sound_wrapper = 5,
    sound_magic_head = 0xBEEFBACE,
    sound_magic_foot = 0xBACEF00C,
    sound_max_slot = 16,
    sound_versions = nil, -- accept any sound version bounded by head/foot magic
    settings_versions = { [2] = true },
    settings_active_track_offset = 7,
    settings_active_pattern_offset = 11,
    settings_min_len = 45,
    settings_prog_ch_len = 47,
    settings_port_config_len = 67,
    midi_config_offsets = {
      auto_ch = 27,
      track_ch_start = 28,
      fx_ch = 44,
      prog_ch_in_ch = 45,
      prog_ch_out_ch = 46,
      input_from = 49,
      output_to = 50,
      param_output = 51,
      clock_rx = 52,
      clock_tx = 53,
      transport_rx = 54,
      transport_tx = 55,
      prog_ch_rx = 56,
      prog_ch_tx = 57,
      trig_key_dest = 62,
      encoder_dest = 64,
      mute_dest = 65,
      output_ch = 66,
    },
  },
  params = params,
}

params._device = dev

return dev
