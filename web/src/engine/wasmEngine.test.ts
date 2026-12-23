import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { GreiprWasmEngine } from './wasmEngine';
import type { LearnCapture } from '@/types/greipr';

const SAMPLE_YAML_PROFILE = `
schema: 2
mappings:
  - name: T1 Filter Pickup
    enabled: true
    snap_include: true
    source:
      port: 2
      type: cc
      channel: 1
      number: 16
    targets:
      - track: 1
        parameter_id: filter.frequency
        mode: pickup
        min: 0
        max: 127
        curve: linear
      - track: fx
        parameter_id: delay.feedback
        mode: scale
        min: 10
        max: 110
        curve: exponential
  - name: Cur Tune Rel
    enabled: true
    source:
      port: 2
      type: cc
      enc_fmt: twos-complement
      channel: 1
      number: 1
    targets:
      - track: current
        parameter_id: source.tune
        mode: absolute
        min: 4
        max: 124
        enc_scale: 2
feedback_rules:
  - enabled: true
    source:
      track: 1
      parameter_id: track.mute
    dests:
      - port: 2
        type: note
        channel: 1
        number: 36
        mode: gate
        min: 0
        max: 127
        threshold: 1
snapshots: {}
`;

describe('GreiprWasmEngine (Lua 5.4 WASM + shared lib/*.lua)', () => {
  let engine: GreiprWasmEngine;
  let now: number;
  let sentMidi: Array<{ portId: number; bytes: number[] }>;
  let learnCaptures: LearnCapture[];
  let changes: string[];
  let dt2Port: number;

  beforeEach(async () => {
    now = 1000;
    sentMidi = [];
    learnCaptures = [];
    changes = [];
    dt2Port = 1;

    engine = await GreiprWasmEngine.create({
      sendMidiShort: (portId, b1, b2, b3, len) => {
        sentMidi.push({ portId, bytes: [b1, b2, b3].slice(0, len) });
      },
      sendMidiBytes: (portId, bytes) => {
        sentMidi.push({ portId, bytes: Array.from(bytes) });
      },
      portName: (portId) => {
        if (portId === dt2Port) return 'Elektron Digitakt II';
        if (portId === 2) return 'XONE:K2';
        return 'none';
      },
      nowMs: () => now,
      getBpm: () => 124,
      onChange: (reason) => changes.push(reason),
      onLearnCapture: (cap) => learnCaptures.push(cap),
    });
  });

  afterEach(() => {
    engine.destroy();
  });

  it('exports the full DT2 parameter catalog, meta actions, and sys states', () => {
    const catalog = engine.getCatalog();
    expect(catalog.dt2_sections.length).toBeGreaterThanOrEqual(10);
    const totalParams = catalog.dt2_sections.reduce((acc, s) => acc + s.params.length, 0);
    expect(totalParams).toBeGreaterThanOrEqual(100);
    expect(catalog.meta_actions.some((a) => a.id === 'meta.morph')).toBe(true);
    expect(catalog.sys_states.some((s) => s.id === 'sys.armed')).toBe(true);

    // Guided machine views on filter.dataF
    const flt = catalog.dt2_sections.find((s) => s.id === 'Filter');
    const dataF = flt?.params.find((p) => p.id === 'filter.dataF');
    expect(dataF?.machine_dependent).toBe(true);
    expect(dataF?.machines?.length).toBeGreaterThanOrEqual(4);
  });

  it('requires Digitakt II on P01 and reports a diagnostic issue when it is on another port', () => {
    dt2Port = 2;
    engine.onPortsChanged();
    const snap = engine.getSnapshot();
    expect(snap.dt2_connected).toBe(false);
    expect(snap.diagnostics.issues).toContain('DT2 MUST BE P1');
    expect(snap.config.dt2_port).toBe(1);
  });

  it('routes controller CC -> DT2 CC with absolute and pickup modes', () => {
    engine.addMapping({
      enabled: true,
      source: { port: 2, type: 'cc', channel: 15, number: 16 },
      targets: [
        {
          track: 1,
          parameter_id: 'filter.frequency',
          mode: 'absolute',
          min: 0,
          max: 127,
          curve: 'linear',
        },
      ],
    });

    // Send CC 16 val 64 on Ch 15 (0xBE) from port 2
    const consumed = engine.onMidi(2, new Uint8Array([0xbe, 16, 64]));
    expect(consumed).toBe(true);
    expect(sentMidi.length).toBe(1);
    expect(sentMidi[0]).toEqual({ portId: 1, bytes: [0xb0, 74, 64] });

    const snap = engine.getSnapshot();
    expect(snap.mappings[0].primary_val).toBe(64);
    expect(snap.mru[0].mapping_id).toBe(snap.mappings[0].id);
  });

  it('roundtrips Note Thru and repeated Nudge List values through the web engine', () => {
    engine.addMapping({
      enabled: true,
      source: { port: 2, type: 'note', channel: 1, number: 48, note_thru: true },
      targets: [{
        track: 1, parameter_id: 'filter.frequency', mode: 'nudge', min: 0, max: 127,
        nudge_values: [7, 7, 12], nudge_cycle: true,
      }],
    });

    for (let i = 0; i < 3; i++) {
      engine.onMidi(2, new Uint8Array([0x90, 48, 101]));
      engine.onMidi(2, new Uint8Array([0x80, 48, 0]));
    }
    expect(sentMidi.map((packet) => packet.bytes)).toEqual([
      [0xb0, 74, 7], [0x90, 48, 101], [0x80, 48, 0],
      [0xb0, 74, 7], [0x90, 48, 101], [0x80, 48, 0],
      [0xb0, 74, 12], [0x90, 48, 101], [0x80, 48, 0],
    ]);

    const yaml = engine.serializeYamlProfile(engine.exportProfile());
    const parsed = engine.parseYamlProfile(yaml);
    expect(parsed.ok).toBe(true);
    expect(parsed.data?.mappings[0].source.note_thru).toBe(true);
    expect(parsed.data?.mappings[0].targets[0].nudge_values).toEqual([7, 7, 12]);
    expect(engine.getSnapshot().mappings[0].targets[0].nudge_values).toEqual([7, 7, 12]);
  });

  it('uses descending Nudge bounds and restores the starting value on Gate Back', () => {
    engine.addMapping({
      enabled: true,
      source: { port: 2, type: 'cc', channel: 1, number: 44, enc_fmt: 'twos-complement',
        gate_type: 'note', gate_channel: 1, gate_number: 45 },
      targets: [{
        track: 1, parameter_id: 'filter.frequency', mode: 'nudge', min: 30, max: 10,
        nudge_step: 4, attr_return: true,
      }],
    });

    engine.onMidi(1, new Uint8Array([0xb0, 74, 22]));
    engine.onMidi(2, new Uint8Array([0x90, 45, 127]));
    engine.onMidi(2, new Uint8Array([0xb0, 44, 1]));
    engine.onMidi(2, new Uint8Array([0x80, 45, 0]));
    expect(sentMidi.map((packet) => packet.bytes)).toEqual([[0xb0, 74, 18], [0xb0, 74, 22]]);
    expect(engine.exportProfile().mappings[0].targets[0]).toMatchObject({
      min: 30, max: 10, attr_return: true,
    });
  });

  it('supports 2-way MIDI Learn (SRC + DST)', () => {
    engine.startLearn('src');
    // Send a non-relative CC value (e.g. 50)
    engine.onMidi(2, new Uint8Array([0xbe, 20, 50]));
    expect(learnCaptures.length).toBe(1);
    expect(learnCaptures[0]).toMatchObject({
      kind: 'src',
      port: 2,
      type: 'cc',
      channel: 15,
      number: 20,
    });

    engine.startLearn('dst');
    // Send DT2 Track 2 CC 74 (Filter Frequency) on Port 1 Ch 2 (0xB1)
    engine.onMidi(1, new Uint8Array([0xb1, 74, 90]));
    expect(learnCaptures.length).toBe(2);
    expect(learnCaptures[1]).toMatchObject({
      kind: 'dst',
      track: 2,
      parameter_id: 'filter.frequency',
    });
  });

  it('limits P01 CC sources to the allowlist while keeping native CC state tracking', () => {
    engine.startLearn('src');
    expect(engine.onMidi(1, new Uint8Array([0xb0, 74, 50]))).toBe(false);
    expect(engine.onMidi(1, new Uint8Array([0xe0, 0, 64]))).toBe(false);
    expect(learnCaptures).toHaveLength(0);
    engine.onMidi(1, new Uint8Array([0xb0, 15, 50]));
    expect(learnCaptures[0]).toMatchObject({ kind: 'src', port: 1, number: 15 });

    engine.loadProfile({
      schema: 2,
      mappings: [{
        id: 1, name: 'P01 source', enabled: true, snap_include: true,
        source: { port: 1, type: 'cc', channel: 1, number: 15, mode: 'absolute' },
        targets: [{ track: 1, parameter_id: 'filter.frequency', mode: 'absolute', min: 0, max: 127 }],
      }],
      feedback_rules: [],
      snapshots: {},
    });
    expect(engine.validateProfile(engine.exportProfile()).ok).toBe(true);
    const legacy = engine.exportProfile();
    legacy.mappings[0].source.number = 74;
    expect(engine.validateProfile(legacy).errors).toContain('M1: P01 source requires a note or an allowed CC');

    engine.applyConfig({ passthrough: 'all' });
    expect(engine.onMidi(1, new Uint8Array([0xb0, 21, 60]))).toBe(false);
    expect(sentMidi).toHaveLength(0);
    expect(engine.onMidi(1, new Uint8Array([0xb0, 15, 61]))).toBe(true);
    expect(sentMidi).toEqual([{ portId: 1, bytes: [0xb0, 74, 61] }]);

    // An already-saved disallowed mapping cannot route the returning target CC,
    // even after the echo guard has expired.
    engine.loadProfile(legacy);
    now += 150;
    expect(engine.onMidi(1, new Uint8Array([0xb0, 74, 62]))).toBe(false);
    expect(engine.getSnapshot().mappings[0].primary_val).toBe(62);
    expect(sentMidi).toHaveLength(1);
  });

  it('learns P01 Note On and restores Momentary targets on Note Off', () => {
    engine.startLearn('src');
    engine.onMidi(1, new Uint8Array([0x82, 60, 0]));
    expect(learnCaptures).toHaveLength(0);
    engine.onMidi(1, new Uint8Array([0x92, 60, 80]));
    expect(learnCaptures[0]).toMatchObject({
      kind: 'src', port: 1, type: 'note', channel: 3, number: 60,
    });

    engine.loadProfile({
      schema: 2,
      mappings: [{
        id: 1, name: 'P01 note', enabled: true, snap_include: true,
        source: { port: 1, type: 'note', channel: 3, number: 60 },
        targets: [{ track: 1, parameter_id: 'filter.frequency', mode: 'set', mom: true, min: 0, max: 100 }],
      }],
      feedback_rules: [],
      snapshots: {},
    });
    expect(engine.validateProfile(engine.exportProfile()).ok).toBe(true);

    engine.applyConfig({ passthrough: 'all' });
    engine.onMidi(1, new Uint8Array([0xb0, 74, 40])); // Momentary anchor
    expect(engine.onMidi(1, new Uint8Array([0x91, 60, 80]))).toBe(false);
    expect(engine.onMidi(1, new Uint8Array([0x92, 61, 80]))).toBe(false);
    expect(sentMidi).toHaveLength(0);

    expect(engine.onMidi(1, new Uint8Array([0x92, 60, 80]))).toBe(true);
    expect(engine.onMidi(1, new Uint8Array([0x82, 60, 64]))).toBe(true);
    expect(sentMidi).toEqual([
      { portId: 1, bytes: [0xb0, 74, 100] },
      { portId: 1, bytes: [0xb0, 74, 40] },
    ]);

    // A P02 note forwarded to DT2 is not a new P01 performance event if echoed.
    engine.onMidi(2, new Uint8Array([0x92, 60, 80]));
    expect(sentMidi[2]).toEqual({ portId: 1, bytes: [0x92, 60, 80] });
    expect(engine.onMidi(1, new Uint8Array(sentMidi[2].bytes))).toBe(false);
    expect(sentMidi).toHaveLength(3);
  });

  it('keeps DT2 learn active in watch_bulk mode across multiple knobs and addMapping calls until stopped', () => {
    engine.startLearn('watch_bulk');
    expect(engine.getSnapshot().learn).toMatchObject({
      active: true,
      mode: 'watch_bulk',
    });

    // Turn knob 1: Track 1 Filter Frequency (Ch 1 CC 74) twice
    engine.onMidi(1, new Uint8Array([0xb0, 74, 40]));
    engine.onMidi(1, new Uint8Array([0xb0, 74, 52]));
    expect(learnCaptures.length).toBe(2);
    expect(learnCaptures[0]).toMatchObject({
      kind: 'dst',
      track: 1,
      parameter_id: 'filter.frequency',
      value: 40,
    });
    expect(engine.getSnapshot().learn).toMatchObject({
      active: true,
      mode: 'watch_bulk',
    });

    // Adding a watch-only mapping while listening must keep watch_bulk active
    engine.addMapping({
      name: 'T1 FLT FRQ',
      enabled: true,
      snap_include: true,
      source: { type: 'none', channel: 1, number: 0 },
      targets: [{ track: 1, parameter_id: 'filter.frequency', mode: 'absolute', min: 0, max: 127 }],
    });
    expect(engine.getSnapshot().learn).toMatchObject({
      active: true,
      mode: 'watch_bulk',
    });

    // Turn knob 2: Track 3 Amp Volume (Ch 3 CC 89)
    engine.onMidi(1, new Uint8Array([0xb2, 89, 100]));
    expect(learnCaptures.length).toBe(3);
    expect(learnCaptures[2]).toMatchObject({
      kind: 'dst',
      track: 3,
      parameter_id: 'amp.volume',
      value: 100,
    });
    expect(engine.getSnapshot().learn).toMatchObject({
      active: true,
      mode: 'watch_bulk',
    });

    // Stop listening
    engine.stopLearn();
    const afterStop = engine.getSnapshot().learn;
    expect(afterStop.active).toBe(false);
    expect(afterStop.mode ?? null).toBeNull();

    // Further DT2 CC messages must not trigger learn captures
    engine.onMidi(1, new Uint8Array([0xb3, 74, 60]));
    expect(learnCaptures.length).toBe(3);
  });

  it('parses, validates, loads, and re-serializes a .yaml profile', () => {
    const parsed = engine.parseYamlProfile(SAMPLE_YAML_PROFILE);
    expect(parsed.ok).toBe(true);
    expect(parsed.errors).toEqual([]);
    expect(parsed.data).toBeDefined();
    expect(parsed.data!.mappings.length).toBe(2);

    engine.loadProfile(parsed.data!, 'sample_profile', false);
    const snap = engine.getSnapshot();
    expect(snap.config.active_profile).toBe('sample_profile');
    expect(snap.mappings.length).toBe(2);
    expect(snap.dirty).toBe(false);

    // Roundtrip back to .yaml and validate again
    const exported = engine.exportProfile();
    const yamlText = engine.serializeYamlProfile(exported);
    expect(yamlText).toContain('schema: 2');
    expect(yamlText).toContain('mappings:');

    const reparsed = engine.parseYamlProfile(yamlText);
    expect(reparsed.ok).toBe(true);
    expect(reparsed.data!.mappings.length).toBe(exported.mappings.length);
  });

  it('sends valid Elektron SysEx IDENTIFY request via binary TX path', () => {
    engine.requestIdentify();
    engine.tick();
    expect(sentMidi.length).toBeGreaterThanOrEqual(1);
    const syx = sentMidi[0].bytes;
    expect(syx[0]).toBe(0xf0);
    expect(syx[1]).toBe(0x00);
    expect(syx[2]).toBe(0x20);
    expect(syx[3]).toBe(0x3c);
    expect(syx[syx.length - 1]).toBe(0xf7);
  });

  it('supports snapshots capture/recall and direct LIVE touch control', () => {
    engine.addMapping({
      enabled: true,
      snap_include: true,
      source: { port: 2, type: 'cc', channel: 15, number: 16 },
      targets: [
        { track: 1, parameter_id: 'filter.frequency', mode: 'absolute', min: 0, max: 127 },
      ],
    });
    engine.touchSetMappingNorm(0, 0.5);
    expect(engine.getSnapshot().mappings[0].primary_val).toBe(64);

    const captured = engine.captureSnapshot(1);
    expect(captured).toBe(1);

    engine.touchSetMappingNorm(0, 1.0);
    expect(engine.getSnapshot().mappings[0].primary_val).toBe(127);

    const recalled = engine.recallSnapshot(1);
    expect(recalled).toBe(1);
    expect(engine.getSnapshot().mappings[0].primary_val).toBe(64);
  });

  it('sends and recalls fractional LFO 2 Depth from Live Touch in Hybrid mode', () => {
    expect(engine.getSnapshot().config.dt2_send_mode).toBe('cc');
    engine.applyConfig({ dt2_send_mode: 'hybrid' });
    expect(engine.getSnapshot().config.dt2_send_mode).toBe('hybrid');
    engine.addMapping({
      enabled: true,
      source: { port: 2, type: 'cc', channel: 1, number: 16 },
      targets: [{ track: 1, parameter_id: 'lfo2.depth', mode: 'absolute', min: 64, max: 65 }],
    });

    engine.touchSetMappingNorm(0, 0.5);
    const depthMessages = [[0xb0, 99, 1], [0xb0, 98, 57], [0xb0, 6, 64], [0xb0, 38, 64]];
    expect(sentMidi.slice(-4)).toEqual(depthMessages.map((bytes) => ({ portId: 1, bytes })));
    expect(engine.getSnapshot().mappings[0].primary_val).toBe(64.5);
    expect(engine.captureSnapshot(1)).toBe(1);

    engine.touchSetMappingNorm(0, 0);
    expect(engine.recallSnapshot(1)).toBe(1);
    expect(sentMidi.slice(-4)).toEqual(depthMessages.map((bytes) => ({ portId: 1, bytes })));
    expect(engine.getSnapshot().mappings[0].primary_val).toBe(64.5);
  });

  it('supports per-snapshot mute/unmute, key removal, and YAML persistence', () => {
    engine.applyConfig({ fx_channel: 16 });
    engine.addMapping({
      enabled: true,
      source: { port: 2, type: 'cc', channel: 15, number: 16 },
      targets: [
        { track: 1, parameter_id: 'filter.frequency', mode: 'absolute', min: 0, max: 127 },
        { track: 'fx', parameter_id: 'delay.mix', mode: 'absolute', min: 0, max: 127 },
      ],
    });
    engine.touchSetMappingNorm(0, 0.5); // sets both to 64

    // Capturing S1 stores both active targets
    expect(engine.captureSnapshot(1)).toBe(2);
    let s1 = engine.getSnapshot().snapshots[1];
    expect(s1.count).toBe(2);
    expect(s1.active_count).toBe(2);
    expect(s1.entries.map((e) => e.key)).toEqual(['FX:delay.mix', '1:filter.frequency']);

    // Mute FX:delay.mix inside S1 only (non-destructive)
    expect(engine.toggleSnapshotKeyExcluded(1, 'FX:delay.mix').ok).toBe(true);
    s1 = engine.getSnapshot().snapshots[1];
    expect(s1.count).toBe(2);
    expect(s1.active_count).toBe(1);
    expect(s1.entries.find((e) => e.key === 'FX:delay.mix')?.excluded).toBe(true);

    // Move both to 127, recall S1 -> only 1:filter.frequency restores to 64
    engine.touchSetMappingNorm(0, 1.0);
    expect(engine.recallSnapshot(1)).toBe(1);
    const snapAfterRecall = engine.getSnapshot();
    expect(snapAfterRecall.mappings[0].primary_val).toBe(64);

    // Roundtrip via .yaml preserves per-snapshot excluded map
    const exported = engine.exportProfile();
    const yaml = engine.serializeYamlProfile(exported);
    const parsed = engine.parseYamlProfile(yaml);
    expect(parsed.ok).toBe(true);
    const parsedS1 = (parsed.data?.snapshots as Record<string, { excluded?: Record<string, boolean> }>)['1'];
    expect(parsedS1?.excluded).toEqual({ 'FX:delay.mix': true });

    // Remove FX:delay.mix from S1 completely
    expect(engine.removeSnapshotKey(1, 'FX:delay.mix')).toBe(true);
    s1 = engine.getSnapshot().snapshots[1];
    expect(s1.count).toBe(1);
    expect(s1.active_count).toBe(1);
  });

  it('allows >24 snapshot parameters and recalls them in 24-command batches', () => {
    for (let t = 1; t <= 16; t++) {
      const r = engine.addMapping({
        enabled: true,
        source: { port: 2, type: 'cc', channel: 1, number: t },
        targets: [{ track: t, parameter_id: 'filter.frequency', mode: 'absolute', min: 0, max: 127 }],
      });
      expect(r.auto_excluded).toEqual([]);
      engine.touchSetMappingNorm(t - 1, 0.75);
    }
    for (let t = 1; t <= 14; t++) {
      const r = engine.addMapping({
        enabled: true,
        source: { port: 2, type: 'cc', channel: 1, number: 20 + t },
        targets: [{ track: t, parameter_id: 'amp.volume', mode: 'absolute', min: 0, max: 127 }],
      });
      expect(r.auto_excluded).toEqual([]);
      engine.touchSetMappingNorm(16 + t - 1, 0.5);
    }
    expect(engine.captureSnapshot(1)).toBe(30);

    // Recall sends 24 immediately + 6 on next tick after batch interval
    sentMidi = [];
    expect(engine.recallSnapshot(1)).toBe(30);
    expect(sentMidi.length).toBe(24);
    now += 25;
    engine.tick();
    expect(sentMidi.length).toBe(30);
  });

  it('decodes real Digitakt II 0x54 settings & 0x50 pattern SysEx dumps cleanly and projects last_sync_pool onto newly added mappings', () => {
    const settingsPath = path.resolve(__dirname, '../../../dumps/dt2-settings-1.syx');
    const patternPath = path.resolve(__dirname, '../../../dumps/dt2-pattern-1.syx');
    if (!existsSync(settingsPath) || !existsSync(patternPath)) return;

    // 1. Settings 0x54 dump
    engine.requestSettings(false);
    engine.tick();
    const settingsBytes = new Uint8Array(readFileSync(settingsPath));
    const t0 = performance.now();
    engine.onMidi(1, settingsBytes);
    const dtSettings = performance.now() - t0;
    expect(dtSettings).toBeLessThan(100);

    const snapAfterSettings = engine.getSnapshot();
    expect(snapAfterSettings.diagnostics.ready).toBe(true);

    // 2. Full 0x50 pattern dump (~100 KB) with 1 mapping on Track 1
    engine.addMapping({
      enabled: true,
      source: { port: 2, type: 'cc', channel: 15, number: 16 },
      targets: [
        { track: 1, parameter_id: 'filter.frequency', mode: 'pickup', min: 0, max: 127 },
      ],
    });
    now += 200;
    engine.tick();
    sentMidi = [];
    engine.requestSnapshot('full');
    engine.tick();
    expect(sentMidi.at(-1)?.bytes[6]).toBe(0x68);

    const patBytes = new Uint8Array(readFileSync(patternPath));
    // Active buffer response (0x58) matches request (0x68); checksum covers bytes 10..end-5.
    patBytes[6] = 0x58;
    const t1 = performance.now();
    engine.onMidi(1, patBytes);
    const dtPat = performance.now() - t1;
    expect(dtPat).toBeLessThan(200);

    const snapAfterPat = engine.getSnapshot();
    expect(snapAfterPat.mappings[0].primary_val).not.toBeNull();
    expect(snapAfterPat.snapshots[0].filled).toBe(true); // LS (LSTSNC) captured!
    expect(snapAfterPat.snapshots[0].count).toBe(1); // LS projects only active mapped params

    // 3. Adding a NEW mapping on Track 2 AFTER full sync immediately pulls its value from last_sync_pool without re-syncing!
    sentMidi = [];
    engine.addMapping({
      enabled: true,
      source: { port: 2, type: 'cc', channel: 15, number: 17 },
      targets: [
        { track: 2, parameter_id: 'filter.frequency', mode: 'pickup', min: 0, max: 127 },
      ],
    });
    const snapAfterNewMap = engine.getSnapshot();
    expect(sentMidi.length).toBe(0); // No new SysEx dump needed!
    expect(snapAfterNewMap.snapshots[0].count).toBe(2);
    expect(snapAfterNewMap.mappings[1].primary_val).not.toBeNull();
  });

  it('keeps mapping and feedback names empty on create, clear, and YAML round-trip', () => {
    engine.addMapping({
      name: 'CUSTOM NAME',
      enabled: true,
      source: { port: 2, type: 'cc', channel: 1, number: 10 },
      targets: [{ track: 1, parameter_id: 'filter.frequency', mode: 'absolute', min: 0, max: 127 }],
    });
    engine.addFeedback({
      name: 'LED RULE',
      enabled: true,
      source: { track: 1, parameter_id: 'filter.frequency' },
      dests: [
        {
          port: 2,
          type: 'cc',
          channel: 1,
          number: 10,
          mode: 'value',
          min: 0,
          max: 127,
          threshold: 1,
          out_val: 127,
          invert: false,
        },
      ],
    });

    // Clear both names back to empty string
    const m0 = engine.getSnapshot().mappings[0];
    const r0 = engine.getSnapshot().feedback_rules[0];
    engine.replaceMapping(0, { ...m0, name: '' });
    engine.replaceFeedback(0, { ...r0, name: '' });

    let snap = engine.getSnapshot();
    expect(snap.mappings[0].name).toBe('');
    expect(snap.feedback_rules[0].name).toBe('');

    // YAML round-trip preserves empty names
    const exported = engine.exportProfile();
    const yaml = engine.serializeYamlProfile(exported);
    const parsed = engine.parseYamlProfile(yaml);
    expect(parsed.ok).toBe(true);
    engine.loadProfile(parsed.data!);
    snap = engine.getSnapshot();
    expect(snap.mappings[0].name).toBe('');
    expect(snap.feedback_rules[0].name).toBe('');
  });

  it('switches to Digitakt I (dt1), refreshes catalog, exports device: dt1, and blocks ARM on mismatch', () => {
    engine.applyConfig({ device: 'dt1' });
    expect(engine.getSnapshot().config.device).toBe('dt1');
    expect(engine.exportConfig().device).toBe('dt1');
    const cat = engine.getCatalog();
    expect(cat.device?.id).toBe('dt1');
    expect(cat.device?.short_name).toBe('DT1');
    expect(cat.device?.audio_tracks).toBe(8);
    expect(cat.device?.track_labels?.[8]).toBe('M1');
    expect(cat.dt2_sections.some((s) => s.id === 'MIDI CC')).toBe(true);
    expect(cat.dt2_sections.some((s) => s.id === 'Chorus')).toBe(false);
    expect(cat.dt2_sections.some((s) => s.id === 'LFO 3')).toBe(false);
    // DT1 CC 7, 10, 18 are live audio params so must not appear in p01_source_ccs
    expect(cat.p01_source_ccs).not.toContain(7);
    expect(cat.p01_source_ccs).not.toContain(10);
    expect(cat.p01_source_ccs).not.toContain(18);

    const exported = engine.exportProfile();
    expect(exported.device).toBe('dt1');
    const yaml = engine.serializeYamlProfile(exported);
    expect(yaml).toContain('device: dt1');
    const parsed = engine.parseYamlProfile(yaml);
    expect(parsed.ok).toBe(true);
    expect(parsed.data?.device).toBe('dt1');

    // Simulate wrong hardware reply (DT2 product_id=42 while config.device='dt1')
    engine.requestIdentify();
    const lastSent = sentMidi.at(-1)!;
    expect(lastSent.bytes[0]).toBe(0xf0);
    // Encode API_DEVICE response with msg_id from request and product_id=42 ("Digitakt II")
    const reqEnc = lastSent.bytes.slice(6, -1);
    const h = reqEnc[0];
    const reqBody = [
      (reqEnc[1] & 0x7f) | ((h << 1) & 0x80),
      (reqEnc[2] & 0x7f) | ((h << 2) & 0x80),
    ];
    const respBody = [
      0x00, 0x00, reqBody[0], reqBody[1], 0x81,
      42, 0,
      ...'Digitakt II'.split('').map((c) => c.charCodeAt(0)), 0,
    ];
    const respEnc: number[] = [];
    for (let i = 0; i < respBody.length; i += 7) {
      let head = 0;
      const grp: number[] = [];
      for (let b = 0; b < 7 && i + b < respBody.length; b++) {
        head |= (respBody[i + b] & 0x80) >> (b + 1);
        grp.push(respBody[i + b] & 0x7f);
      }
      respEnc.push(head, ...grp);
    }
    engine.onMidi(1, new Uint8Array([0xf0, 0x00, 0x20, 0x3c, 0x10, 0x00, ...respEnc, 0xf7]));
    const snapAfter = engine.getSnapshot();
    expect(snapAfter.dt2_device_info.mismatch).toBe(true);
    expect(snapAfter.diagnostics.wrong_device).toBe(true);
    expect(snapAfter.config.armed).toBe(false);
    engine.setArmed(true);
    expect(engine.getSnapshot().config.armed).toBe(false);

    // Verify DT1 SYNC uses active buffer opcode 0x68 (family 0x0A), never slot-0 0x60
    sentMidi = [];
    engine.requestSnapshot('full');
    engine.tick();
    expect(sentMidi.at(-1)?.bytes[4]).toBe(0x0a);
    expect(sentMidi.at(-1)?.bytes[6]).toBe(0x68);

    // Switch back to DT2 and verify snapshot config reflects it
    engine.applyConfig({ device: 'dt2' });
    expect(engine.getSnapshot().config.device).toBe('dt2');
    expect(engine.exportConfig().device).toBe('dt2');
    expect(engine.getCatalog().device?.id).toBe('dt2');
  });
});
