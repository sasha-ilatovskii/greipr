import { describe, it, expect } from "vitest";
import { GreiprWasmEngine } from "@/engine/wasmEngine";
import { selectShaderMode } from "./liveShaders";
import type { MruEntry } from "@/types/greipr";

function makeMru(partial: Partial<MruEntry>): MruEntry {
  return {
    mapping_id: 1,
    mapping_index: 0,
    name: "TEST",
    label: "T1 FLT FRQ",
    formatted_val: "64",
    raw_val: 64,
    norm: 0.5,
    source_norm: 0.5,
    bipolar: false,
    waiting_pickup: false,
    anchor_norm: null,
    is_macro: false,
    macro_count: 1,
    target_preview: "T1 FLT FRQ",
    targets: [],
    section: "Filter",
    last_hit_ms: 1000,
    source_compact: "P1 CC1",
    track: 1,
    param_id: "filter.frequency",
    ...partial,
  };
}

describe("liveShaders mode selection & MRU telemetry", () => {
  it("selects distinct shader modes per parameter category, macro size, and morph", () => {
    expect(selectShaderMode(makeMru({ section: "Filter" }), false, 0)).toBe(0);
    expect(selectShaderMode(makeMru({ section: "Source" }), false, 0)).toBe(1);
    expect(selectShaderMode(makeMru({ section: "Track" }), false, 0)).toBe(2);
    expect(selectShaderMode(makeMru({ section: "LFO 2" }), false, 0)).toBe(3);
    expect(selectShaderMode(makeMru({ section: "Delay" }), false, 0)).toBe(4);
    expect(selectShaderMode(makeMru({ section: "Mixer" }), false, 0)).toBe(5);
    expect(selectShaderMode(makeMru({ macro_count: 2, is_macro: true }), false, 0)).toBe(6);
    expect(selectShaderMode(makeMru({ macro_count: 4, is_macro: true }), false, 0)).toBe(7);
    expect(selectShaderMode(makeMru({ section: "Filter" }), true, 0.35)).toBe(7);
  });

  it("exposes newest-first MRU order with source_norm and per-target telemetry from wasmEngine", async () => {
    let now = 1000;
    const engine = await GreiprWasmEngine.create({
      sendMidiShort: () => {},
      sendMidiBytes: () => {},
      portName: (id) => (id === 1 ? "Elektron Digitakt II" : "XONE:K2"),
      findDt2Port: () => 1,
      nowMs: () => now,
      getBpm: () => 120,
      onChange: () => {},
      onLearnCapture: () => {},
    });
    try {
      engine.applyConfig({ fx_channel: 15 });
      engine.addMapping({
        name: "M1 FILTER",
        enabled: true,
        source: {
          port: 2,
          port_name: "XONE:K2",
          type: "cc",
          channel: 1,
          number: 16,
        },
        targets: [
          {
            track: 1,
            parameter_id: "filter.frequency",
            mode: "absolute",
            min: 0,
            max: 127,
            curve: "linear",
          },
          {
            track: "fx",
            parameter_id: "delay.feedback",
            mode: "absolute",
            min: 0,
            max: 127,
            curve: "linear",
          },
        ],
      });
      engine.addMapping({
        name: "M2 LEVEL",
        enabled: true,
        source: {
          port: 2,
          port_name: "XONE:K2",
          type: "cc",
          channel: 1,
          number: 17,
        },
        targets: [
          {
            track: 2,
            parameter_id: "track.level",
            mode: "absolute",
            min: 0,
            max: 127,
            curve: "linear",
          },
        ],
      });

      // Trigger M1 (CC 16 = 100) then M2 (CC 17 = 64)
      now = 2000;
      engine.onMidi(2, new Uint8Array([0xb0, 16, 100]));
      now = 3000;
      engine.onMidi(2, new Uint8Array([0xb0, 17, 64]));

      const snap = engine.getSnapshot();
      expect(snap.mru.length).toBeGreaterThanOrEqual(2);
      // M2 should now be newest (index 0), M1 second (index 1)
      expect(snap.mru[0].name).toBe("M2 LEVEL");
      expect(snap.mru[0].source_norm).toBeCloseTo(64 / 127, 2);
      expect(snap.mru[0].targets.length).toBe(1);
      expect(snap.mru[0].targets[0].section).toBe("Track");
      expect(snap.mru[0].targets[0].norm).toBeCloseTo(64 / 127, 2);

      expect(snap.mru[1].name).toBe("M1 FILTER");
      expect(snap.mru[1].is_macro).toBe(true);
      expect(snap.mru[1].targets.length).toBe(2);
      expect(snap.mru[1].targets[0].section).toBe("Filter");
      expect(snap.mru[1].targets[1].section).toBe("Delay");
      expect(snap.mru[1].targets[0].norm).toBeCloseTo(100 / 127, 2);
      expect(snap.mru[1].targets[1].norm).toBeCloseTo(100 / 127, 2);
    } finally {
      engine.destroy();
    }
  });
});
