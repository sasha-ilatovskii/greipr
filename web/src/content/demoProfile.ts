import type { DeviceId, ProfileData } from '@/types/greipr';

export const DEMO_PROFILE_NAME = 'DEMO SHOWCASE';

export function demoProfileName(device: DeviceId = 'dt2'): string {
  return device === 'dt1' ? 'DEMO SHOWCASE DT1' : DEMO_PROFILE_NAME;
}

/**
 * Self-contained showcase profile designed for exploring Greipr Web with or
 * without a Digitakt I / II connected:
 * - Pickup (PCK) with exponential curve
 * - Multi-destination macro with Scale (SCL) & inverted range (MIN > MAX)
 * - 2-component VALUE + GATE (TMO) with Glide (GLD) & DELTA (dMIN/dMAX)
 * - Relative 2CM encoder with Note Shift-Gate on Current track Tune (x12)
 * - Machine-dependent Filter Reso / Data F (DT2 GUIDED tab) or Filter Reso (DT1)
 * - Watch-Only parameter for Snapshots without MIDI input
 * - System Meta Action (SYS · MRPH)
 * - Two FDBK rules (Track Mute + SYS Syncing)
 * - Two pre-populated Snapshots (S1 & S2) ready for LIVE 2xTap Recall & Drag Morph
 */
export function buildDemoProfile(device: DeviceId = 'dt2'): ProfileData {
  const isDt1 = device === 'dt1';
  const fltResParam = isDt1 ? 'filter.resonance' : 'filter.dataF';
  const fltResKey = `2:${fltResParam}`;
  const tuneMax = isDt1 ? 88 : 124;

  return {
    schema: 2,
    device,
    mappings: [
      {
        id: 1,
        name: 'T1 FLT PICKUP',
        enabled: true,
        snap_include: true,
        source: {
          port: 2,
          type: 'cc',
          enc_fmt: null,
          channel: 1,
          number: 4,
          mode: 'pickup',
          gate_type: 'none',
          gate_timeout_ms: 0,
        },
        targets: [
          {
            track: 1,
            parameter_id: 'filter.frequency',
            mode: 'pickup',
            min: 16,
            max: 120,
            range_rel: false,
            curve: 'exponential',
            invert: false,
            mom: false,
            enc_scale: 1,
            nudge_step: 1,
            nudge_cycle: false,
            attr_beats: 8,
            attr_return: false,
          },
        ],
      },
      {
        id: 2,
        name: 'MACRO SWEEP',
        enabled: true,
        snap_include: true,
        source: {
          port: 2,
          type: 'cc',
          enc_fmt: null,
          channel: 1,
          number: 7,
          mode: 'scale',
          gate_type: 'none',
          gate_timeout_ms: 0,
        },
        targets: [
          {
            track: 1,
            parameter_id: 'amp.delaySend',
            mode: 'scale',
            min: 0,
            max: 112,
            range_rel: false,
            curve: 'linear',
            invert: false,
            mom: false,
            enc_scale: 1,
            nudge_step: 1,
            nudge_cycle: false,
            attr_beats: 8,
            attr_return: false,
          },
          {
            track: 'fx',
            parameter_id: 'delay.feedback',
            mode: 'scale',
            min: 108,
            max: 24,
            range_rel: false,
            curve: 'logarithmic',
            invert: false,
            mom: false,
            enc_scale: 1,
            nudge_step: 1,
            nudge_cycle: false,
            attr_beats: 8,
            attr_return: false,
          },
        ],
      },
      {
        id: 3,
        name: 'TOUCH GLIDE',
        enabled: true,
        snap_include: true,
        source: {
          port: 2,
          type: 'cc',
          enc_fmt: null,
          channel: 1,
          number: 12,
          mode: 'glide',
          gate_type: 'timeout',
          gate_timeout_ms: 180,
        },
        targets: [
          {
            track: 'current',
            parameter_id: 'filter.frequency',
            mode: 'glide',
            min: -24,
            max: 36,
            range_rel: true,
            curve: 'linear',
            invert: false,
            mom: false,
            enc_scale: 1,
            nudge_step: 1,
            nudge_cycle: false,
            attr_beats: 2,
            attr_return: true,
          },
        ],
      },
      {
        id: 4,
        name: 'OCT SHIFT 2CM',
        enabled: true,
        snap_include: true,
        source: {
          port: 2,
          type: 'cc',
          enc_fmt: 'twos-complement',
          channel: 1,
          number: 1,
          mode: 'absolute',
          gate_type: 'note',
          gate_channel: 1,
          gate_number: 53,
          gate_timeout_ms: 0,
        },
        targets: [
          {
            track: 'current',
            parameter_id: 'source.tune',
            mode: 'absolute',
            min: 4,
            max: tuneMax,
            range_rel: false,
            curve: 'linear',
            invert: false,
            mom: false,
            enc_scale: 12,
            nudge_step: 1,
            nudge_cycle: false,
            attr_beats: 8,
            attr_return: false,
          },
        ],
      },
      {
        id: 5,
        name: isDt1 ? 'T2 FLT RESO' : 'T2 FLT GUIDED',
        enabled: true,
        snap_include: true,
        source: {
          port: 2,
          type: 'cc',
          enc_fmt: null,
          channel: 1,
          number: 8,
          mode: 'pickup',
          gate_type: 'none',
          gate_timeout_ms: 0,
        },
        targets: [
          {
            track: 2,
            parameter_id: fltResParam,
            mode: 'pickup',
            min: 0,
            max: 96,
            range_rel: false,
            curve: 'linear',
            invert: false,
            mom: false,
            enc_scale: 1,
            nudge_step: 1,
            nudge_cycle: false,
            attr_beats: 8,
            attr_return: false,
          },
        ],
      },
      {
        id: 6,
        name: 'WATCH REV MIX',
        enabled: true,
        snap_include: true,
        source: {
          port: null,
          type: 'none',
          enc_fmt: null,
          channel: 1,
          number: 0,
          gate_type: 'none',
          gate_timeout_ms: 0,
        },
        targets: [
          {
            track: 'fx',
            parameter_id: 'reverb.mix',
            mode: 'absolute',
            min: 0,
            max: 127,
            range_rel: false,
            curve: 'linear',
            invert: false,
            mom: false,
            enc_scale: 1,
            nudge_step: 1,
            nudge_cycle: false,
            attr_beats: 8,
            attr_return: false,
          },
        ],
      },
      {
        id: 7,
        name: 'MORPH S1',
        enabled: true,
        snap_include: false,
        source: {
          port: 2,
          type: 'cc',
          enc_fmt: null,
          channel: 1,
          number: 16,
          mode: 'absolute',
          gate_type: 'none',
          gate_timeout_ms: 0,
        },
        targets: [
          {
            track: 'sys',
            parameter_id: 'meta.morph',
            mode: 'absolute',
            min: 0,
            max: 127,
            meta_arg: 1,
            meta_arg2: 'cont',
          },
        ],
      },
    ],
    feedback_rules: [
      {
        id: 1,
        name: 'T1 MUTE LED',
        enabled: true,
        source: {
          track: 1,
          parameter_id: 'track.mute',
        },
        dests: [
          {
            port: 2,
            type: 'note',
            channel: 1,
            number: 36,
            mode: 'gate',
            min: 0,
            max: 127,
            threshold: 1,
            out_val: 127,
            invert: false,
          },
        ],
      },
      {
        id: 2,
        name: 'SYNC BUSY LED',
        enabled: true,
        source: {
          track: 'sys',
          parameter_id: 'sys.syncing',
        },
        dests: [
          {
            port: 2,
            type: 'note',
            channel: 1,
            number: 37,
            mode: 'gate',
            min: 0,
            max: 127,
            threshold: 1,
            out_val: 127,
            invert: false,
          },
        ],
      },
    ],
    snapshots: {
      '1': {
        values: {
          '1:filter.frequency': 34,
          '1:amp.delaySend': 18,
          'FX:delay.feedback': 32,
          [fltResKey]: 22,
          'FX:reverb.mix': 28,
        },
        targets: {
          '1:filter.frequency': { track: 1, parameter_id: 'filter.frequency' },
          '1:amp.delaySend': { track: 1, parameter_id: 'amp.delaySend' },
          'FX:delay.feedback': { track: 'fx', parameter_id: 'delay.feedback' },
          [fltResKey]: { track: 2, parameter_id: fltResParam },
          'FX:reverb.mix': { track: 'fx', parameter_id: 'reverb.mix' },
        },
        excluded: {},
        count: 5,
        ts: 1734000001,
      },
      '2': {
        values: {
          '1:filter.frequency': 114,
          '1:amp.delaySend': 96,
          'FX:delay.feedback': 92,
          [fltResKey]: 78,
          'FX:reverb.mix': 88,
        },
        targets: {
          '1:filter.frequency': { track: 1, parameter_id: 'filter.frequency' },
          '1:amp.delaySend': { track: 1, parameter_id: 'amp.delaySend' },
          'FX:delay.feedback': { track: 'fx', parameter_id: 'delay.feedback' },
          [fltResKey]: { track: 2, parameter_id: fltResParam },
          'FX:reverb.mix': { track: 'fx', parameter_id: 'reverb.mix' },
        },
        excluded: {},
        count: 5,
        ts: 1734000002,
      },
    },
  };
}
