-- Elektron Digitakt I (OS 1.52A+ / digiemu) device descriptor & parameter catalog.
-- Verified against real Digitakt I OS 1.52A SysEx dumps and live CoreMIDI audit.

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
local mk_u16, mk_u8 = schema.mk_u16, schema.mk_u8
local p_u8, p_bit = schema.p_u8, schema.p_bit
local set_track_bit, pat_track_bit = schema.set_track_bit, schema.pat_track_bit

local SECTIONS = {
  { id = "Source",  short = "Src",    is_fx = false, track_kind = "audio" },
  { id = "Filter",  short = "Flt",    is_fx = false, track_kind = "audio" },
  { id = "Amp",     short = "Amp",    is_fx = false, track_kind = "audio" },
  { id = "LFO 1",   short = "LFO1",   is_fx = false, track_kind = "both" },
  { id = "LFO 2",   short = "LFO2",   is_fx = false, track_kind = "both" },
  { id = "MIDI CC", short = "MCC",    is_fx = false, track_kind = "midi" },
  { id = "Trig",    short = "Trg",    is_fx = false, track_kind = "audio" },
  { id = "Track",   short = "Trk",    is_fx = false, track_kind = "both" },
  { id = "Delay",   short = "Delay",  is_fx = true },
  { id = "Reverb",  short = "Reverb", is_fx = true },
  { id = "Mixer",   short = "Mixer",  is_fx = true },
}

local DT1_FILTER_TYPE_VALUES = {
  { short = "OFF", label = "Off" },
  { short = "LP",  label = "Lowpass" },
  { short = "HP",  label = "Highpass" },
  { short = "EQ1", label = "EQ 1" },
  { short = "EQ2", label = "EQ 2" },
  { short = "EQ3", label = "EQ 3" },
  { short = "EQ4", label = "EQ 4" },
  { short = "EQ5", label = "EQ 5" },
}

local DT1_SC_SOURCE_VALUES = {
  { short = "MAIN", label = "Main LR" },
  { short = "TR1",  label = "Track 1" },
  { short = "TR2",  label = "Track 2" },
  { short = "TR3",  label = "Track 3" },
  { short = "TR4",  label = "Track 4" },
  { short = "TR5",  label = "Track 5" },
  { short = "TR6",  label = "Track 6" },
  { short = "TR7",  label = "Track 7" },
  { short = "TR8",  label = "Track 8" },
  { short = "INL",  label = "In L" },
  { short = "INR",  label = "In R" },
}

local SOURCE_MACHINES = { "oneshot", "werp", "repitch", "slice" }
local SOURCE_MACHINE_LABELS = {
  oneshot = "ONESHOT",
  werp = "WERP",
  repitch = "REPITCH",
  slice = "SLICE",
}

local TUNE_SPEC = { label = "Tune", min = 4, max = 88, display_offset = -64, display_style = "tune" }
local SOURCE_TUNE_SPECS = {
  oneshot = TUNE_SPEC,
  werp = TUNE_SPEC,
  repitch = { label = "N/A", na = true },
  slice = TUNE_SPEC,
}

local SOURCE_DATA_E_SPECS = {
  oneshot = { label = "Start", min = 0, max = 120 },
  werp = { label = "Seg Size", min = 0, max = 2, values = schema.SEG_SIZE_VALUES },
  repitch = { label = "Start", min = 0, max = 120 },
  slice = { label = "Slice", min = 0, max = 64, format_fn = schema.format_slice_num },
}

local SOURCE_DATA_F_SPECS = {
  oneshot = { label = "Length", min = 0, max = 120 },
  werp = { label = "Seg Mode", min = 0, max = 3, values = schema.PLAY_MODE_VALUES },
  repitch = { label = "Length", min = 0, max = 120 },
  slice = { label = "Len", min = 0, max = 63, format_fn = schema.format_plus_one },
}

local SOURCE_DATA_G_SPECS = {
  oneshot = { label = "Loop Pos", min = 0, max = 120, format_fn = schema.format_zero_off },
  werp = { label = "Bars", min = 0, max = 3, values = schema.BARS_VALUES },
  repitch = { label = "Bars", min = 0, max = 3, values = schema.BARS_VALUES },
  slice = { label = "Grid", min = 0, max = 4, values = schema.GRID_VALUES },
}

local TRACK_LABELS = {
  "T01", "T02", "T03", "T04", "T05", "T06", "T07", "T08",
  "M1",  "M2",  "M3",  "M4",  "M5",  "M6",  "M7",  "M8",
}

local TRACK_LONG_LABELS = {
  "Track 01", "Track 02", "Track 03", "Track 04",
  "Track 05", "Track 06", "Track 07", "Track 08",
  "MIDI 1",   "MIDI 2",   "MIDI 3",   "MIDI 4",
  "MIDI 5",   "MIDI 6",   "MIDI 7",   "MIDI 8",
}

local PARAMETERS = {
  -- Source (Audio T1..T8)
  p("Source", "source.tune",          "Tune",          "Tune",    16, { nrpn = { 1, 0 }, min = 4, max = 88, display_offset = -64, display_style = "tune", track_kind = "audio", machine_group = "source", machine_specs = SOURCE_TUNE_SPECS, sysex = s_u16(62) }),
  p("Source", "source.playMode",      "Play mode",     "PlayMd",  17, { nrpn = { 1, 1 }, kind = "enum", values = schema.PLAY_MODE_VALUES, track_kind = "audio", sysex = s_u8(64) }),
  p("Source", "source.bitReduction",  "Bit reduction", "BitRed",  18, { nrpn = { 1, 2 }, track_kind = "audio", sysex = s_u16(66) }),
  p("Source", "source.sample.slot",   "Sample slot",   "SmpSlot", 19, { nrpn = { 1, 3 }, track_kind = "audio", sysex = s_u8(68) }),
  p("Source", "source.dataE",         "Data E",        "Src E",   20, { nrpn = { 1, 4 }, track_kind = "audio", machine_dependent = true, machine_group = "source", machine_specs = SOURCE_DATA_E_SPECS, sysex = s_u16(70) }),
  p("Source", "source.dataF",         "Data F",        "Src F",   21, { nrpn = { 1, 5 }, track_kind = "audio", machine_dependent = true, machine_group = "source", machine_specs = SOURCE_DATA_F_SPECS, sysex = s_u16(72) }),
  p("Source", "source.dataG",         "Data G",        "Src G",   22, { nrpn = { 1, 6 }, track_kind = "audio", machine_dependent = true, machine_group = "source", machine_specs = SOURCE_DATA_G_SPECS, sysex = s_u16(74) }),
  p("Source", "source.sample.level",  "Sample level",  "Src Lvl", 23, { nrpn = { 1, 7 }, track_kind = "audio", sysex = s_u16(76) }),

  -- Filter (Audio T1..T8; includes Filter Page 2 Base/Width/Delay/SRR/SRR Routing)
  p("Filter", "filter.frequency",       "Frequency",     "Flt Frq", 74, { nrpn = { 1, 20 }, track_kind = "audio", sysex = s_u16(80) }),
  p("Filter", "filter.resonance",       "Resonance",     "Flt Res", 75, { nrpn = { 1, 21 }, track_kind = "audio", sysex = s_u16(82) }),
  p("Filter", "filter.type",            "Filter type",   "Flt Typ", 76, { nrpn = { 1, 22 }, kind = "enum", values = DT1_FILTER_TYPE_VALUES, track_kind = "audio", sysex = s_u8(78) }),
  p("Filter", "filter.envelope.depth",  "Env depth",     "Flt Dep", 77, { nrpn = { 1, 23 }, display_offset = -64, track_kind = "audio", sysex = s_u16(84) }),
  p("Filter", "filter.envelope.attack", "Env attack",    "Flt Atk", 70, { nrpn = { 1, 16 }, track_kind = "audio", sysex = s_u16(86) }),
  p("Filter", "filter.envelope.decay",  "Env decay",     "Flt Dec", 71, { nrpn = { 1, 17 }, track_kind = "audio", sysex = s_u16(88) }),
  p("Filter", "filter.envelope.sustain","Env sustain",   "Flt Sus", 72, { nrpn = { 1, 18 }, track_kind = "audio", sysex = s_u16(90) }),
  p("Filter", "filter.envelope.release","Env release",   "Flt Rel", 73, { nrpn = { 1, 19 }, track_kind = "audio", sysex = s_u16(92) }),
  p("Filter", "filter.base",            "Base",          "Flt Bas", 84, { nrpn = { 1, 51 }, track_kind = "audio", sysex = s_u16(94) }),
  p("Filter", "filter.width",           "Width",         "Flt Wid", 85, { nrpn = { 1, 52 }, track_kind = "audio", sysex = s_u16(96) }),
  p("Filter", "filter.envelope.delay",  "Env delay",     "Flt Dly", 86, { nrpn = { 1, 50 }, track_kind = "audio", sysex = s_u16(98) }),
  p("Filter", "fx.sampleRateReduction", "SRR",           "SRR",     87, { nrpn = { 1, 53 }, track_kind = "audio", sysex = s_u16(100) }),
  p("Filter", "fx.srrRouting",          "SRR routing",   "SRR Rte", 88, { nrpn = { 1, 54 }, kind = "enum", values = schema.SRR_ROUTING_VALUES, track_kind = "audio", sysex = s_bit(118, 1) }),

  -- Amp (Audio T1..T8; single page only)
  p("Amp", "amp.envelope.attack", "Attack",      "Amp Atk", 78, { nrpn = { 1, 24 }, track_kind = "audio", sysex = s_u16(102) }),
  p("Amp", "amp.envelope.hold",   "Hold",        "Amp Hld", 79, { nrpn = { 1, 25 }, track_kind = "audio", sysex = s_u16(104) }),
  p("Amp", "amp.envelope.decay",  "Decay",       "Amp Dec", 80, { nrpn = { 1, 26 }, track_kind = "audio", sysex = s_u16(106) }),
  p("Amp", "amp.overdrive",       "Overdrive",   "Ovdrv",   81, { nrpn = { 1, 27 }, track_kind = "audio", sysex = s_u16(108) }),
  p("Amp", "amp.delaySend",       "Delay send",  "Dly Snd", 82, { nrpn = { 1, 28 }, track_kind = "audio", sysex = s_u16(110) }),
  p("Amp", "amp.reverbSend",      "Reverb send", "Rev Snd", 83, { nrpn = { 1, 29 }, track_kind = "audio", sysex = s_u16(112) }),
  p("Amp", "amp.pan",             "Pan",         "Amp Pan", 10, { nrpn = { 1, 30 }, display_offset = -64, display_style = "pan", track_kind = "audio", sysex = s_u16(114) }),
  p("Amp", "amp.volume",          "Volume",      "Amp Vol",  7, { nrpn = { 1, 31 }, track_kind = "audio", sysex = s_u16(116) }),

  -- LFO 1 (Audio T1..T8 + MIDI M1..M8)
  p("LFO 1", "lfo1.speed",       "Speed",       "L1 Spd", 102, { cc_lsb = 60, nrpn = { 1, 32 }, nrpn_tx_steps = 128, display_offset = -64, track_kind = "both", sysex = s_u16(30), midi_sysex = mk_u16(6) }),
  p("LFO 1", "lfo1.multiplier",  "Multiplier",  "L1 Mul", 103, { nrpn = { 1, 33 }, kind = "enum", values = schema.LFO_MULT_VALUES, track_kind = "both", sysex = s_u8(34), midi_sysex = mk_u8(10) }),
  p("LFO 1", "lfo1.fade",        "Fade",        "L1 Fad", 104, { nrpn = { 1, 34 }, display_offset = -64, track_kind = "both", sysex = s_u16(38), midi_sysex = mk_u16(14) }),
  p("LFO 1", "lfo1.destination", "Destination", "L1 Dst", 105, { nrpn = { 1, 35 }, kind = "enum", format_fn = schema.format_lfo_dest, track_kind = "both", sysex = s_u8(42), midi_sysex = mk_u8(18) }),
  p("LFO 1", "lfo1.waveform",    "Waveform",    "L1 Wav", 106, { nrpn = { 1, 36 }, kind = "enum", values = schema.LFO_WAVEFORM_VALUES, track_kind = "both", sysex = s_u8(46), midi_sysex = mk_u8(22) }),
  p("LFO 1", "lfo1.startPhase",  "Start phase", "L1 Phs", 107, { nrpn = { 1, 37 }, track_kind = "both", sysex = s_u16(50), midi_sysex = mk_u16(26) }),
  p("LFO 1", "lfo1.trigMode",    "Trig mode",   "L1 Trg", 108, { nrpn = { 1, 38 }, kind = "enum", values = schema.LFO_TRIG_VALUES, track_kind = "both", sysex = s_u8(54), midi_sysex = mk_u8(30) }),
  p("LFO 1", "lfo1.depth",       "Depth",       "L1 Dep", 109, { cc_lsb = 61, nrpn = { 1, 39 }, nrpn_tx_steps = 128, display_offset = -64, track_kind = "both", sysex = s_u16(58), midi_sysex = mk_u16(34) }),

  -- LFO 2 (Audio T1..T8 + MIDI M1..M8)
  p("LFO 2", "lfo2.speed",       "Speed",       "L2 Spd", 112, { cc_lsb = 62, nrpn = { 1, 40 }, nrpn_tx_steps = 128, display_offset = -64, track_kind = "both", sysex = s_u16(32), midi_sysex = mk_u16(8) }),
  p("LFO 2", "lfo2.multiplier",  "Multiplier",  "L2 Mul", 113, { nrpn = { 1, 41 }, kind = "enum", values = schema.LFO_MULT_VALUES, track_kind = "both", sysex = s_u8(36), midi_sysex = mk_u8(12) }),
  p("LFO 2", "lfo2.fade",        "Fade",        "L2 Fad", 114, { nrpn = { 1, 42 }, display_offset = -64, track_kind = "both", sysex = s_u16(40), midi_sysex = mk_u16(16) }),
  p("LFO 2", "lfo2.destination", "Destination", "L2 Dst", 115, { nrpn = { 1, 43 }, kind = "enum", format_fn = schema.format_lfo_dest, track_kind = "both", sysex = s_u8(44), midi_sysex = mk_u8(20) }),
  p("LFO 2", "lfo2.waveform",    "Waveform",    "L2 Wav", 116, { nrpn = { 1, 44 }, kind = "enum", values = schema.LFO_WAVEFORM_VALUES, track_kind = "both", sysex = s_u8(48), midi_sysex = mk_u8(24) }),
  p("LFO 2", "lfo2.startPhase",  "Start phase", "L2 Phs", 117, { nrpn = { 1, 45 }, track_kind = "both", sysex = s_u16(52), midi_sysex = mk_u16(28) }),
  p("LFO 2", "lfo2.trigMode",    "Trig mode",   "L2 Trg", 118, { nrpn = { 1, 46 }, kind = "enum", values = schema.LFO_TRIG_VALUES, track_kind = "both", sysex = s_u8(56), midi_sysex = mk_u8(32) }),
  p("LFO 2", "lfo2.depth",       "Depth",       "L2 Dep", 119, { cc_lsb = 63, nrpn = { 1, 47 }, nrpn_tx_steps = 128, display_offset = -64, track_kind = "both", sysex = s_u16(60), midi_sysex = mk_u16(36) }),

  -- MIDI CC VAL 1..8 (MIDI M1..M8 only; CC 70..77 collide with Filter on Audio tracks)
  p("MIDI CC", "midi.val1", "CC Val 1", "Val 1", 70, { track_kind = "midi", midi_sysex = mk_u16(54) }),
  p("MIDI CC", "midi.val2", "CC Val 2", "Val 2", 71, { track_kind = "midi", midi_sysex = mk_u16(56) }),
  p("MIDI CC", "midi.val3", "CC Val 3", "Val 3", 72, { track_kind = "midi", midi_sysex = mk_u16(58) }),
  p("MIDI CC", "midi.val4", "CC Val 4", "Val 4", 73, { track_kind = "midi", midi_sysex = mk_u16(60) }),
  p("MIDI CC", "midi.val5", "CC Val 5", "Val 5", 74, { track_kind = "midi", midi_sysex = mk_u16(62) }),
  p("MIDI CC", "midi.val6", "CC Val 6", "Val 6", 75, { track_kind = "midi", midi_sysex = mk_u16(64) }),
  p("MIDI CC", "midi.val7", "CC Val 7", "Val 7", 76, { track_kind = "midi", midi_sysex = mk_u16(66) }),
  p("MIDI CC", "midi.val8", "CC Val 8", "Val 8", 77, { track_kind = "midi", midi_sysex = mk_u16(68) }),

  -- Trig (Audio T1..T8)
  p("Trig", "trigger.note",           "Note",        "Note",    3, { nrpn = { 3, 0 }, kind = "note", min = 12, max = 84, track_kind = "audio", sysex = p_u8(896) }),
  p("Trig", "trigger.velocity",       "Velocity",    "Vel",     4, { nrpn = { 3, 1 }, track_kind = "audio", sysex = p_u8(897) }),
  p("Trig", "trigger.length",         "Length",      "Len",     5, { nrpn = { 3, 2 }, track_kind = "audio", sysex = p_u8(898) }),
  p("Trig", "trigger.filter.restart", "Filter trig", "FltTrg", 13, { kind = "toggle", track_kind = "audio", sysex = p_bit(899, 2, false) }),
  p("Trig", "trigger.lfo.restart",    "LFO restart", "LfoTrg", 14, { kind = "toggle", track_kind = "audio", sysex = p_bit(899, 4, false) }),

  -- Track
  p("Track", "track.level",       "Level",        "Level",   95, { nrpn = { 1, 100 }, track_kind = "audio", sysex = k_u8(20, 2) }),
  p("Track", "track.mute",        "Global mute",  "GlbMut",  94, { nrpn = { 1, 101 }, kind = "toggle", track_kind = "both", sysex = set_track_bit(12) }),
  p("Track", "track.patternMute", "Pattern mute", "PatMut", 110, { nrpn = { 1, 104 }, kind = "toggle", track_kind = "both", sysex = pat_track_bit(24996) }),

  -- Global Send FX: Delay (on FX Control Channel)
  p("Delay", "delay.time",       "Delay time",  "Dly Time", 85, { nrpn = { 2, 0 }, is_fx = true, sysex = k_u16(1322) }),
  p("Delay", "delay.pingpong",   "Pingpong",    "Pingpong", 86, { nrpn = { 2, 1 }, is_fx = true, kind = "toggle", sysex = k_bit(1324, 1) }),
  p("Delay", "delay.width",      "Width",       "Dly Wid",  87, { nrpn = { 2, 2 }, is_fx = true, display_offset = -64, sysex = k_u16(1326) }),
  p("Delay", "delay.feedback",   "Feedback",    "Dly Fdbk", 88, { nrpn = { 2, 3 }, is_fx = true, sysex = k_u16(1328) }),
  p("Delay", "delay.hpf",        "HP filter",   "Dly HPF",  89, { nrpn = { 2, 4 }, is_fx = true, sysex = k_u16(1330) }),
  p("Delay", "delay.lpf",        "LP filter",   "Dly LPF",  90, { nrpn = { 2, 5 }, is_fx = true, sysex = k_u16(1332) }),
  p("Delay", "delay.reverbSend", "Reverb send", "Dly->Rev", 91, { nrpn = { 2, 6 }, is_fx = true, sysex = k_u16(1334) }),
  p("Delay", "delay.mix",        "Mix volume",  "Dly Mix",  92, { nrpn = { 2, 7 }, is_fx = true, sysex = k_u16(1336) }),

  -- Global Send FX: Reverb (on FX Control Channel)
  p("Reverb", "reverb.predelay",  "Predelay",   "Rev Pre", 24, { nrpn = { 2, 8 },  is_fx = true, sysex = k_u16(1338) }),
  p("Reverb", "reverb.decay",     "Decay time", "Rev Dec", 25, { nrpn = { 2, 9 },  is_fx = true, sysex = k_u16(1340) }),
  p("Reverb", "reverb.shelfFreq", "Shelf freq", "Rev ShF", 26, { nrpn = { 2, 10 }, is_fx = true, sysex = k_u16(1342) }),
  p("Reverb", "reverb.shelfGain", "Shelf gain", "Rev ShG", 27, { nrpn = { 2, 11 }, is_fx = true, display_offset = -64, sysex = k_u16(1344) }),
  p("Reverb", "reverb.hpf",       "HP filter",  "Rev HPF", 28, { nrpn = { 2, 12 }, is_fx = true, sysex = k_u16(1346) }),
  p("Reverb", "reverb.lpf",       "LP filter",  "Rev LPF", 29, { nrpn = { 2, 13 }, is_fx = true, sysex = k_u16(1348) }),
  p("Reverb", "reverb.prePost",   "Pre/Post",   "Rev PreP",30, { nrpn = { 2, 14 }, is_fx = true, kind = "toggle", sysex = k_bit(1352, 1) }),
  p("Reverb", "reverb.mix",       "Mix volume", "Rev Mix", 31, { nrpn = { 2, 15 }, is_fx = true, sysex = k_u16(1350) }),

  -- Global Mixer (Compressor & External In)
  p("Mixer", "comp.threshold", "Comp thresh",   "Cmp Thr",  111, { nrpn = { 2, 16 }, is_fx = true, sysex = k_u16(1354) }),
  p("Mixer", "comp.attack",    "Comp attack",   "Cmp Atk",  112, { nrpn = { 2, 17 }, is_fx = true, sysex = k_u16(1356) }),
  p("Mixer", "comp.release",   "Comp release",  "Cmp Rel",  113, { nrpn = { 2, 18 }, is_fx = true, sysex = k_u16(1358) }),
  p("Mixer", "comp.makeup",    "Comp makeup",   "Cmp Gain", 114, { nrpn = { 2, 19 }, is_fx = true, sysex = k_u16(1360) }),
  p("Mixer", "comp.ratio",     "Comp ratio",    "Cmp Rat",  115, { nrpn = { 2, 20 }, is_fx = true, kind = "enum", values = schema.COMP_RATIO_VALUES, sysex = k_u8(1362) }),
  p("Mixer", "comp.scSource",  "SC source",     "SC Src",   116, { nrpn = { 2, 21 }, is_fx = true, kind = "enum", values = DT1_SC_SOURCE_VALUES, sysex = k_u8(1364) }),
  p("Mixer", "comp.scFilter",  "SC filter",     "SC Flt",   117, { nrpn = { 2, 22 }, is_fx = true, display_offset = -64, sysex = k_u16(1366) }),
  p("Mixer", "comp.mix",       "Comp mix",      "Cmp Mix",  118, { nrpn = { 2, 23 }, is_fx = true, sysex = k_u16(1368) }),
  p("Mixer", "comp.patternVol","Pattern vol",   "Pat Vol",  119, { nrpn = { 2, 24 }, is_fx = true, sysex = k_u16(1370) }),
  p("Mixer", "ext.dualMono",   "Ext dual mono", "DualMono",  84, { nrpn = { 2, 38 }, is_fx = true, kind = "toggle", sysex = k_bit(1390, 1) }),
  p("Mixer", "ext.inL_level",  "Ext In L lvl",  "InL Lvl",  102, { nrpn = { 2, 30 }, is_fx = true, sysex = k_u16(1374) }),
  p("Mixer", "ext.inL_pan",    "Ext In L pan",  "InL Pan",  103, { nrpn = { 2, 31 }, is_fx = true, display_offset = -64, display_style = "pan", sysex = k_u16(1376) }),
  p("Mixer", "ext.inR_level",  "Ext In R lvl",  "InR Lvl",  104, { nrpn = { 2, 32 }, is_fx = true, sysex = k_u16(1378) }),
  p("Mixer", "ext.inR_pan",    "Ext In R pan",  "InR Pan",  105, { nrpn = { 2, 33 }, is_fx = true, display_offset = -64, display_style = "pan", sysex = k_u16(1380) }),
  p("Mixer", "ext.inL_delay",  "Ext In L dly",  "InL Dly",  106, { nrpn = { 2, 34 }, is_fx = true, sysex = k_u16(1382) }),
  p("Mixer", "ext.inR_delay",  "Ext In R dly",  "InR Dly",  107, { nrpn = { 2, 35 }, is_fx = true, sysex = k_u16(1384) }),
  p("Mixer", "ext.inL_reverb", "Ext In L rev",  "InL Rev",  108, { nrpn = { 2, 36 }, is_fx = true, sysex = k_u16(1386) }),
  p("Mixer", "ext.inR_reverb", "Ext In R rev",  "InR Rev",  109, { nrpn = { 2, 37 }, is_fx = true, sysex = k_u16(1388) }),
}

local params = schema.build({
  sections = SECTIONS,
  params = PARAMETERS,
  source_machines = SOURCE_MACHINES,
  source_machine_labels = SOURCE_MACHINE_LABELS,
  filter_machines = {},
  filter_machine_labels = {},
  audio_tracks = 8,
  total_tracks = 16,
  track_labels = TRACK_LABELS,
  track_long_labels = TRACK_LONG_LABELS,
})

local dev = {
  id = "dt1",
  name = "Digitakt",
  short_name = "DT1",
  product_id = 12,
  sysex_family = 0x0A,
  usb_vid = 0x1935,
  audio_tracks = 8,
  total_tracks = 16,
  sample_select_nrpn_quirk = false,
  p01_source_ccs = {
    8, 9, 11, 12, 15,
    33, 34, 35, 36, 37, 39,
    40, 41, 42, 43, 44, 45, 46, 47, 48, 49,
    50, 51, 52, 53, 54, 55, 56, 57, 58, 59,
    64, 65, 66, 67, 68, 69, 93,
  },
  track_labels = TRACK_LABELS,
  track_long_labels = TRACK_LONG_LABELS,
  sysex = {
    family = 0x0A,
    ver_hi = 1,
    ver_lo = 1,
    pattern_size = 25088,
    pattern_track_start = 4,
    pattern_track_size = 911,
    pattern_versions = { [9] = true, [10] = true },
    kit_has_magic = false,
    kit_magic = nil,
    kit_version_offset = 0,
    kit_specs = {
      [9]  = { size = 2560, sounds_offset = 36, sound_size = 160, midi_tracks_offset = 1424, midi_track_stride = 108 },
      [10] = { size = 2560, sounds_offset = 36, sound_size = 160, midi_tracks_offset = 1424, midi_track_stride = 108 },
    },
    kit_midi_tracks_offset = 1424,
    kit_midi_track_stride = 108,
    sound_wrapper = 0,
    sound_magic_head = 0xBEEFBACE,
    sound_magic_foot = 0xBACEF00C,
    sound_max_slot = 8,
    sound_versions = { [2] = true, [3] = true },
    settings_versions = { [7] = true, [8] = true },
    settings_active_track_offset = 7,
    settings_active_pattern_offset = 11,
    settings_min_len = 43,
    settings_prog_ch_len = 45,
    settings_port_config_len = 65,
    midi_config_offsets = {
      auto_ch = 25,
      track_ch_start = 26,
      fx_ch = 42,
      prog_ch_in_ch = 43,
      prog_ch_out_ch = 44,
      input_from = 47,
      output_to = 48,
      param_output = 49,
      clock_rx = 50,
      clock_tx = 51,
      transport_rx = 52,
      transport_tx = 53,
      prog_ch_rx = 54,
      prog_ch_tx = 55,
      trig_key_dest = 60,
      encoder_dest = 62,
      mute_dest = 63,
      output_ch = 64,
    },
  },
  params = params,
}

params._device = dev

return dev
