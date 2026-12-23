// Unified 3-character Elektron-style codes & clean full labels
// for all Digitakt II sections, parameters, system meta actions, and system states.

export const SECTION_CODE: Record<string, string> = {
  Source: "SRC",
  Filter: "FLT",
  Amp: "AMP",
  FX: "TFX",
  "LFO 1": "LF1",
  "LFO 2": "LF2",
  "LFO 3": "LF3",
  "MIDI CC": "MCC",
  Trig: "TRG",
  Track: "TRK",
  Delay: "DLY",
  Reverb: "REV",
  Chorus: "CHR",
  Mixer: "MIX",
  sys: "SYS",
};

export const SECTION_LABEL: Record<string, string> = {
  Source: "Source",
  Filter: "Filter",
  Amp: "Amp",
  FX: "Track FX",
  "LFO 1": "LFO 1",
  "LFO 2": "LFO 2",
  "LFO 3": "LFO 3",
  "MIDI CC": "MIDI CC",
  Trig: "Trig",
  Track: "Track",
  Delay: "Delay",
  Reverb: "Reverb",
  Chorus: "Chorus",
  Mixer: "Mixer",
  sys: "System",
};

export const PARAM_CODE: Record<string, string> = {
  // Source (SRC)
  "source.tune": "TUN",
  "source.playMode": "PLY",
  "source.sample.slot": "SLT",
  "source.sample.bank": "BNK",
  "source.bitReduction": "BIT",
  "source.dataE": "DTE",
  "source.dataF": "DTF",
  "source.dataG": "DTG",
  "source.sample.level": "LVL",

  // Filter (FLT)
  "filter.frequency": "FRQ",
  "filter.dataF": "RES",
  "filter.dataG": "TYP",
  "filter.resonance": "RES",
  "filter.type": "TYP",
  "filter.envelope.depth": "DEP",
  "filter.envelope.attack": "ATK",
  "filter.envelope.decay": "DEC",
  "filter.envelope.sustain": "SUS",
  "filter.envelope.release": "REL",
  "filter.envelope.delay": "DLY",
  "filter.keyTracking": "KTR",
  "filter.base": "BAS",
  "filter.width": "WID",
  "filter.envelope.reset": "RST",

  // Amp (AMP)
  "amp.volume": "VOL",
  "amp.pan": "PAN",
  "amp.overdrive": "OVD",
  "amp.mode": "MOD",
  "amp.envelope.attack": "ATK",
  "amp.envelope.hold": "HLD",
  "amp.envelope.decay": "DEC",
  "amp.envelope.sustain": "SUS",
  "amp.envelope.release": "REL",
  "amp.envelope.reset": "RST",
  "amp.delaySend": "DLY",
  "amp.reverbSend": "REV",
  "amp.chorusSend": "CHR",
  "amp.portamento.enabled": "PRT",
  "amp.portamento.time": "PTM",

  // Track FX (TFX)
  "fx.bitReduction": "BIT",
  "fx.sampleRateReduction": "SRR",
  "fx.srrRouting": "RTE",
  "fx.overdrive": "OVD",

  // LFO 1 (LF1)
  "lfo1.speed": "SPD",
  "lfo1.multiplier": "MUL",
  "lfo1.fade": "FAD",
  "lfo1.destination": "DST",
  "lfo1.waveform": "WAV",
  "lfo1.startPhase": "PHS",
  "lfo1.trigMode": "TRG",
  "lfo1.depth": "DEP",

  // LFO 2 (LF2)
  "lfo2.speed": "SPD",
  "lfo2.multiplier": "MUL",
  "lfo2.fade": "FAD",
  "lfo2.destination": "DST",
  "lfo2.waveform": "WAV",
  "lfo2.startPhase": "PHS",
  "lfo2.trigMode": "TRG",
  "lfo2.depth": "DEP",

  // LFO 3 (LF3)
  "lfo3.speed": "SPD",
  "lfo3.multiplier": "MUL",
  "lfo3.fade": "FAD",
  "lfo3.destination": "DST",
  "lfo3.waveform": "WAV",
  "lfo3.startPhase": "PHS",
  "lfo3.trigMode": "TRG",
  "lfo3.depth": "DEP",

  // Trig (TRG)
  "trigger.note": "NOT",
  "trigger.velocity": "VEL",
  "trigger.length": "LEN",
  "trigger.filter.restart": "FTR",
  "trigger.lfo.restart": "LTR",

  // Track (TRK)
  "track.level": "LVL",
  "track.mute": "GMT",
  "track.patternMute": "PMT",

  // Global Delay (DLY)
  "delay.time": "TIM",
  "delay.pingpong": "PNG",
  "delay.width": "WID",
  "delay.feedback": "FBK",
  "delay.hpf": "HPF",
  "delay.lpf": "LPF",
  "delay.reverbSend": "REV",
  "delay.mix": "MIX",

  // Global Reverb (REV)
  "reverb.predelay": "PRE",
  "reverb.decay": "DEC",
  "reverb.shelfFreq": "SHF",
  "reverb.shelfGain": "SHG",
  "reverb.hpf": "HPF",
  "reverb.lpf": "LPF",
  "reverb.prePost": "PRE",
  "reverb.mix": "MIX",

  // Global Chorus (CHR)
  "chorus.depth": "DEP",
  "chorus.speed": "SPD",
  "chorus.hpf": "HPF",
  "chorus.width": "WID",
  "chorus.delaySend": "DLY",
  "chorus.reverbSend": "REV",
  "chorus.mix": "MIX",

  // Global Mixer (MIX)
  "comp.threshold": "THR",
  "comp.attack": "ATK",
  "comp.release": "REL",
  "comp.makeup": "MUP",
  "comp.ratio": "RAT",
  "comp.scSource": "SCS",
  "comp.scFilter": "SCF",
  "comp.mix": "CMX",
  "comp.patternVol": "PVL",
  "ext.dualMono": "DMO",
  "ext.inL_level": "ILL",
  "ext.inL_pan": "ILP",
  "ext.inR_level": "IRL",
  "ext.inR_pan": "IRP",
  "ext.inL_delay": "ILD",
  "ext.inR_delay": "IRD",
  "ext.inL_reverb": "ILR",
  "ext.inR_reverb": "IRR",
  "master.overdrive": "OVD",

  // DT1 MIDI CC VAL 1..8 (MCC)
  "midi.val1": "VL1",
  "midi.val2": "VL2",
  "midi.val3": "VL3",
  "midi.val4": "VL4",
  "midi.val5": "VL5",
  "midi.val6": "VL6",
  "midi.val7": "VL7",
  "midi.val8": "VL8",

  // System Meta Actions (SYS)
  "meta.snap_load": "LOD",
  "meta.snap_save": "SAV",
  "meta.snap_slot": "SLT",
  "meta.arm": "ARM",
  "meta.sync": "SNC",
  "meta.push_fdbk": "PSH",
  "meta.panic": "PNC",
  "meta.morph": "MRP",

  // System Observable States (SYS)
  "sys.armed": "ARM",
  "sys.snap_slot": "SLT",
  "sys.syncing": "SNC",
  "sys.snap_1": "SN1",
  "sys.snap_2": "SN2",
  "sys.snap_3": "SN3",
  "sys.snap_4": "SN4",
  "sys.lstsnc": "LSN",
  "sys.morph": "MRP",
};

export const PARAM_LABEL: Record<string, string> = {
  // Source
  "source.tune": "Tune",
  "source.playMode": "Play Mode",
  "source.sample.slot": "Sample Slot",
  "source.sample.bank": "Sample Bank",
  "source.bitReduction": "Bit Reduction",
  "source.dataE": "Data E",
  "source.dataF": "Data F",
  "source.dataG": "Data G",
  "source.sample.level": "Sample Level",

  // Filter
  "filter.frequency": "Frequency",
  "filter.dataF": "Resonance / Data F",
  "filter.dataG": "Type / Data G",
  "filter.resonance": "Resonance",
  "filter.type": "Filter Type",
  "filter.envelope.depth": "Env Depth",
  "filter.envelope.attack": "Env Attack",
  "filter.envelope.decay": "Env Decay",
  "filter.envelope.sustain": "Env Sustain",
  "filter.envelope.release": "Env Release",
  "filter.envelope.delay": "Env Delay",
  "filter.keyTracking": "Key Tracking",
  "filter.base": "Base",
  "filter.width": "Width",
  "filter.envelope.reset": "Env Reset",

  // Amp
  "amp.volume": "Volume",
  "amp.pan": "Pan",
  "amp.overdrive": "Overdrive",
  "amp.mode": "Mode",
  "amp.envelope.attack": "Attack",
  "amp.envelope.hold": "Hold",
  "amp.envelope.decay": "Decay",
  "amp.envelope.sustain": "Sustain",
  "amp.envelope.release": "Release",
  "amp.envelope.reset": "Env Reset",
  "amp.delaySend": "Delay Send",
  "amp.reverbSend": "Reverb Send",
  "amp.chorusSend": "Chorus Send",
  "amp.portamento.enabled": "Portamento On/Off",
  "amp.portamento.time": "Portamento Time",

  // Track FX
  "fx.bitReduction": "Bit Reduction",
  "fx.sampleRateReduction": "Sample Rate Reduction",
  "fx.srrRouting": "SRR Routing",
  "fx.overdrive": "Overdrive",

  // LFO 1-3
  "lfo1.speed": "Speed",
  "lfo1.multiplier": "Multiplier",
  "lfo1.fade": "Fade",
  "lfo1.destination": "Destination",
  "lfo1.waveform": "Waveform",
  "lfo1.startPhase": "Start Phase",
  "lfo1.trigMode": "Trig Mode",
  "lfo1.depth": "Depth",
  "lfo2.speed": "Speed",
  "lfo2.multiplier": "Multiplier",
  "lfo2.fade": "Fade",
  "lfo2.destination": "Destination",
  "lfo2.waveform": "Waveform",
  "lfo2.startPhase": "Start Phase",
  "lfo2.trigMode": "Trig Mode",
  "lfo2.depth": "Depth",
  "lfo3.speed": "Speed",
  "lfo3.multiplier": "Multiplier",
  "lfo3.fade": "Fade",
  "lfo3.destination": "Destination",
  "lfo3.waveform": "Waveform",
  "lfo3.startPhase": "Start Phase",
  "lfo3.trigMode": "Trig Mode",
  "lfo3.depth": "Depth",

  // Trig
  "trigger.note": "Note",
  "trigger.velocity": "Velocity",
  "trigger.length": "Length",
  "trigger.filter.restart": "Filter Trig",
  "trigger.lfo.restart": "LFO Restart",

  // Track
  "track.level": "Level",
  "track.mute": "Global Mute",
  "track.patternMute": "Pattern Mute",

  // Delay
  "delay.time": "Delay Time",
  "delay.pingpong": "Pingpong",
  "delay.width": "Width",
  "delay.feedback": "Feedback",
  "delay.hpf": "HP Filter",
  "delay.lpf": "LP Filter",
  "delay.reverbSend": "Reverb Send",
  "delay.mix": "Mix Volume",

  // Reverb
  "reverb.predelay": "Predelay",
  "reverb.decay": "Decay Time",
  "reverb.shelfFreq": "Shelf Freq",
  "reverb.shelfGain": "Shelf Gain",
  "reverb.hpf": "HP Filter",
  "reverb.lpf": "LP Filter",
  "reverb.prePost": "Pre/Post",
  "reverb.mix": "Mix Volume",

  // Chorus
  "chorus.depth": "Depth",
  "chorus.speed": "Speed",
  "chorus.hpf": "HP Filter",
  "chorus.width": "Width",
  "chorus.delaySend": "Delay Send",
  "chorus.reverbSend": "Reverb Send",
  "chorus.mix": "Mix Volume",

  // Mixer
  "comp.threshold": "Comp Threshold",
  "comp.attack": "Comp Attack",
  "comp.release": "Comp Release",
  "comp.makeup": "Comp Makeup",
  "comp.ratio": "Comp Ratio",
  "comp.scSource": "Sidechain Source",
  "comp.scFilter": "Sidechain Filter",
  "comp.mix": "Comp Mix",
  "comp.patternVol": "Pattern Volume",
  "ext.dualMono": "Ext Dual Mono",
  "ext.inL_level": "Ext In L/LR Level",
  "ext.inL_pan": "Ext In L/LR Pan",
  "ext.inR_level": "Ext In R Level",
  "ext.inR_pan": "Ext In R Pan",
  "ext.inL_delay": "Ext In L Delay",
  "ext.inR_delay": "Ext In R Delay",
  "ext.inL_reverb": "Ext In L Reverb",
  "ext.inR_reverb": "Ext In R Reverb",
  "master.overdrive": "Master Overdrive",

  // DT1 MIDI CC VAL 1..8
  "midi.val1": "CC Val 1",
  "midi.val2": "CC Val 2",
  "midi.val3": "CC Val 3",
  "midi.val4": "CC Val 4",
  "midi.val5": "CC Val 5",
  "midi.val6": "CC Val 6",
  "midi.val7": "CC Val 7",
  "midi.val8": "CC Val 8",

  // System Meta Actions
  "meta.snap_load": "Load Snapshot",
  "meta.snap_save": "Save Snapshot",
  "meta.snap_slot": "Select Snapshot Slot",
  "meta.arm": "Arm / Safe",
  "meta.sync": "Sync Digitakt II",
  "meta.push_fdbk": "Push Feedback",
  "meta.panic": "Panic Reset",
  "meta.morph": "Morph Snapshot",

  // System Observable States
  "sys.armed": "Armed State",
  "sys.snap_slot": "Active Snapshot Slot",
  "sys.syncing": "Sync Active",
  "sys.snap_1": "Snapshot 1 Filled",
  "sys.snap_2": "Snapshot 2 Filled",
  "sys.snap_3": "Snapshot 3 Filled",
  "sys.snap_4": "Snapshot 4 Filled",
  "sys.lstsnc": "Last Sync Filled",
  "sys.morph": "Morph Position",
};

function fallback3(raw: string): string {
  const clean = raw.replace(/[^A-Za-z0-9]/g, "").toUpperCase();
  if (!clean) return "PRM";
  return clean.slice(0, 3);
}

export function shortSectionCode(sectionId: string | undefined): string {
  if (!sectionId) return "PRM";
  return SECTION_CODE[sectionId] ?? fallback3(sectionId);
}

export function fullSectionLabel(
  sectionId: string | undefined,
  fallback?: string,
): string {
  if (!sectionId) return fallback ?? "";
  return SECTION_LABEL[sectionId] ?? fallback ?? sectionId;
}

export function shortParamCode(
  paramId: string | undefined,
  fallbackShort?: string,
): string {
  if (!paramId) return fallback3(fallbackShort ?? "");
  const mapped = PARAM_CODE[paramId];
  if (mapped) return mapped;
  if (fallbackShort) {
    const parts = fallbackShort.trim().split(/\s+/);
    return fallback3(parts[parts.length - 1] || fallbackShort);
  }
  const segs = paramId.split(".");
  return fallback3(segs[segs.length - 1] || paramId);
}

export function fullParamLabel(
  paramId: string | undefined,
  fallbackLabel?: string,
): string {
  if (!paramId) return fallbackLabel ?? "";
  return PARAM_LABEL[paramId] ?? fallbackLabel ?? paramId;
}
