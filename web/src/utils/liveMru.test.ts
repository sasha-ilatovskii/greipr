import { describe, expect, it } from "vitest";
import type { MruEntry } from "@/types/greipr";
import { reconcileLiveMruIds } from "./liveMru";

function entry(mappingId: number, lastHitMs: number): MruEntry {
  return {
    mapping_id: mappingId,
    mapping_index: mappingId - 1,
    name: `M${mappingId}`,
    label: `M${mappingId}`,
    formatted_val: "0",
    raw_val: 0,
    norm: 0,
    source_norm: 0,
    bipolar: false,
    waiting_pickup: false,
    anchor_norm: null,
    is_macro: false,
    macro_count: 1,
    target_preview: "",
    targets: [],
    section: "",
    last_hit_ms: lastHitMs,
    source_compact: "",
    track: 1,
    param_id: "track.level",
  };
}

describe("reconcileLiveMruIds", () => {
  it("keeps a visible mapping in place when it fires again", () => {
    const previous = [4, 3, 2, 1];
    const newestFirst = [entry(2, 500), entry(4, 400), entry(3, 300), entry(1, 200)];

    expect(reconcileLiveMruIds(previous, newestFirst)).toEqual(previous);
  });

  it("introduces a newly triggered mapping at the top", () => {
    const previous = [4, 3, 2, 1];
    const newestFirst = [entry(5, 600), entry(4, 400), entry(3, 300), entry(2, 200), entry(1, 100)];

    expect(reconcileLiveMruIds(previous, newestFirst)).toEqual([5, 4, 3, 2]);
  });

  it("fills empty rows and removes mappings that no longer exist", () => {
    const entries = [entry(3, 300), entry(2, 0), entry(1, 0)];

    expect(reconcileLiveMruIds([9, 2], entries)).toEqual([3, 2, 1]);
  });
});
