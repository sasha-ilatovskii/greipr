import type { MruEntry } from "@/types/greipr";

/**
 * Keeps visible LIVE rows stable while still admitting newly triggered mappings.
 * The engine entries are newest-first, including after repeat triggers.
 */
export function reconcileLiveMruIds(
  previousIds: readonly number[],
  entries: readonly MruEntry[],
  limit = 4,
): number[] {
  if (limit <= 0) return [];

  const availableIds = new Set(entries.map((entry) => entry.mapping_id));
  const next: number[] = [];
  const seen = new Set<number>();

  for (const id of previousIds) {
    if (availableIds.has(id) && !seen.has(id)) {
      next.push(id);
      seen.add(id);
    }
  }

  const latestTriggered = entries.find((entry) => entry.last_hit_ms > 0);
  if (latestTriggered && !seen.has(latestTriggered.mapping_id)) {
    next.unshift(latestTriggered.mapping_id);
    seen.add(latestTriggered.mapping_id);
  }

  for (const entry of entries) {
    if (next.length >= limit) break;
    if (!seen.has(entry.mapping_id)) {
      next.push(entry.mapping_id);
      seen.add(entry.mapping_id);
    }
  }

  return next.slice(0, limit);
}
