import { describe, it, expect } from "vitest";
import { GreiprWasmEngine } from "@/engine/wasmEngine";
import {
  PARAM_CODE,
  PARAM_LABEL,
  SECTION_CODE,
  SECTION_LABEL,
  shortParamCode,
  shortSectionCode,
} from "./paramCodes";

describe("paramCodes 3-character catalog coverage", () => {
  it("gives every DT2 section, param, meta action, and sys state an explicit 3-char code with no per-section duplicates", async () => {
    const engine = await GreiprWasmEngine.create({
      sendMidiShort: () => {},
      sendMidiBytes: () => {},
      portName: () => "none",
      findDt2Port: () => null,
      nowMs: () => 0,
      getBpm: () => 120,
      onChange: () => {},
      onLearnCapture: () => {},
    });
    try {
      const catalog = engine.getCatalog();

      const sectionCodes = new Set<string>();
      for (const sec of catalog.dt2_sections) {
        expect(sec.label, `section ${sec.id} should have a label`).toBeTruthy();
        const sc = SECTION_CODE[sec.id];
        expect(sc, `missing SECTION_CODE for ${sec.id}`).toBeDefined();
        expect(sc).toMatch(/^[A-Z0-9]{3}$/);
        expect(SECTION_LABEL[sec.id], `missing SECTION_LABEL for ${sec.id}`).toBeTruthy();
        expect(sectionCodes.has(sc), `duplicate section code ${sc}`).toBe(false);
        sectionCodes.add(sc);

        const paramCodesInSec = new Set<string>();
        for (const p of sec.params) {
          const pc = PARAM_CODE[p.id];
          expect(pc, `missing PARAM_CODE for ${p.id}`).toBeDefined();
          expect(pc).toMatch(/^[A-Z0-9]{3}$/);
          expect(PARAM_LABEL[p.id], `missing PARAM_LABEL for ${p.id}`).toBeTruthy();
          expect(
            paramCodesInSec.has(pc),
            `duplicate param code ${pc} in section ${sec.id} (${p.id})`,
          ).toBe(false);
          paramCodesInSec.add(pc);
        }
      }

      const metaCodes = new Set<string>();
      for (const ma of catalog.meta_actions) {
        const mc = PARAM_CODE[ma.id];
        expect(mc, `missing PARAM_CODE for meta action ${ma.id}`).toBeDefined();
        expect(mc).toMatch(/^[A-Z0-9]{3}$/);
        expect(PARAM_LABEL[ma.id], `missing PARAM_LABEL for ${ma.id}`).toBeTruthy();
        expect(metaCodes.has(mc), `duplicate meta code ${mc}`).toBe(false);
        metaCodes.add(mc);
      }

      const sysCodes = new Set<string>();
      for (const st of catalog.sys_states) {
        const sc = PARAM_CODE[st.id];
        expect(sc, `missing PARAM_CODE for sys state ${st.id}`).toBeDefined();
        expect(sc).toMatch(/^[A-Z0-9]{3}$/);
        expect(PARAM_LABEL[st.id], `missing PARAM_LABEL for ${st.id}`).toBeTruthy();
        expect(sysCodes.has(sc), `duplicate sys code ${sc}`).toBe(false);
        sysCodes.add(sc);
      }

      // Verify specific user examples
      expect(shortSectionCode("Track")).toBe("TRK");
      expect(shortParamCode("track.level")).toBe("LVL");
      expect(shortParamCode("track.mute")).toBe("GMT");
      expect(shortParamCode("track.patternMute")).toBe("PMT");
    } finally {
      engine.destroy();
    }
  });
});
