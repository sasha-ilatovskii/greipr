import { describe, expect, it } from 'vitest';
import { GreiprWasmEngine } from '@/engine/wasmEngine';
import { buildDemoProfile, DEMO_PROFILE_NAME } from '@/content/demoProfile';
import { MANUAL_SECTIONS, isManualSectionId } from '@/content/manualContent';

describe('Manual content & Demo showcase profile', () => {
  it('defines unique, valid manual sections', () => {
    const ids = new Set<string>();
    for (const sec of MANUAL_SECTIONS) {
      expect(ids.has(sec.id)).toBe(false);
      ids.add(sec.id);
      expect(isManualSectionId(sec.id)).toBe(true);
      expect(sec.subsections.length).toBeGreaterThan(0);
    }
    expect(isManualSectionId('nonexistent')).toBe(false);
    expect(isManualSectionId(null)).toBe(false);
  });

  it('loads DEMO SHOWCASE cleanly into the real Lua WASM engine with snapshots', async () => {
    const engine = await GreiprWasmEngine.create({
      sendMidiShort: () => {},
      sendMidiBytes: () => {},
      portName: () => 'Virtual Ctrl',
      nowMs: () => 1000,
      getBpm: () => 120,
      onChange: () => {},
      onLearnCapture: () => {},
    });

    try {
      const demo = buildDemoProfile();
      expect(engine.validateProfile(demo).ok).toBe(true);
      engine.loadProfile(demo, DEMO_PROFILE_NAME, false);
      const snap = engine.getSnapshot();

      expect(snap.config.active_profile).toBe(DEMO_PROFILE_NAME);
      expect(snap.mappings).toHaveLength(demo.mappings.length);
      expect(snap.feedback_rules).toHaveLength(demo.feedback_rules.length);

      // Verify multi-destination macro preserved both targets
      const macro = snap.mappings.find((m) => m.name === 'MACRO SWEEP');
      expect(macro).toBeDefined();
      expect(macro?.targets).toHaveLength(2);

      // Verify pre-populated snapshots S1 and S2 are performable
      const s1 = snap.snapshots.find((s) => s.slot === 1);
      const s2 = snap.snapshots.find((s) => s.slot === 2);
      expect(s1?.filled).toBe(true);
      expect(s1?.count).toBe(5);
      expect(s1?.entries).toHaveLength(5);
      expect(s2?.filled).toBe(true);
      expect(s2?.count).toBe(5);

      // Verify YAML round-trip compatibility with norns
      const yaml = engine.serializeYamlProfile(engine.exportProfile());
      const parsed = engine.parseYamlProfile(yaml);
      expect(parsed.ok).toBe(true);
      expect(parsed.errors).toEqual([]);
    } finally {
      engine.destroy();
    }
  });

  it('loads DT1 DEMO SHOWCASE cleanly into the real Lua WASM engine with snapshots', async () => {
    const engine = await GreiprWasmEngine.create({
      sendMidiShort: () => {},
      sendMidiBytes: () => {},
      portName: () => 'Virtual Ctrl',
      nowMs: () => 1000,
      getBpm: () => 120,
      onChange: () => {},
      onLearnCapture: () => {},
    });

    try {
      engine.applyConfig({ device: 'dt1' });
      const demo = buildDemoProfile('dt1');
      expect(demo.device).toBe('dt1');
      expect(engine.validateProfile(demo).ok).toBe(true);
      engine.loadProfile(demo, 'DEMO SHOWCASE DT1', false);
      const snap = engine.getSnapshot();

      expect(snap.config.device).toBe('dt1');
      expect(snap.config.active_profile).toBe('DEMO SHOWCASE DT1');
      expect(snap.mappings).toHaveLength(demo.mappings.length);
      expect(snap.feedback_rules).toHaveLength(demo.feedback_rules.length);

      const s1 = snap.snapshots.find((s) => s.slot === 1);
      const s2 = snap.snapshots.find((s) => s.slot === 2);
      expect(s1?.filled).toBe(true);
      expect(s1?.count).toBe(5);
      expect(s2?.filled).toBe(true);
      expect(s2?.count).toBe(5);

      const yaml = engine.serializeYamlProfile(engine.exportProfile());
      const parsed = engine.parseYamlProfile(yaml);
      expect(parsed.ok).toBe(true);
      expect(parsed.data?.device).toBe('dt1');
      expect(parsed.errors).toEqual([]);
    } finally {
      engine.destroy();
    }
  });
});
