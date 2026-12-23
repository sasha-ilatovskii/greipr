<script lang="ts">
  import { onMount, onDestroy } from "svelte";
  import { fly } from "svelte/transition";
  import { cubicIn, cubicOut } from "svelte/easing";
  import { greipr } from "@/state/greiprStore.svelte";
  import LiveVisualsCanvas from "@/components/LiveVisualsCanvas.svelte";
  import MarqueeText from "@/components/MarqueeText.svelte";
  import ScrollArea from "@/components/ScrollArea.svelte";
  import { selectShaderMode } from "@/visuals/liveShaders";
  import {
    fullParamLabel,
    fullSectionLabel,
    shortParamCode,
    shortSectionCode,
  } from "@/utils/paramCodes";
  import { reconcileLiveMruIds } from "@/utils/liveMru";
  import type {
    MruEntry,
    SnapshotSlotEntry,
    SnapshotSlotInfo,
  } from "@/types/greipr";

  const HOLD_MS = 850;
  const HOLD_VISUAL_DELAY_MS = 160;
  const DRAG_THRESHOLD_PX = 10;
  const DOUBLE_TAP_MS = 320;
  const SNAP_RECALL_HUD_MS = 1800;

  const snap = $derived(greipr.snapshot);
  const snapshots = $derived(snap?.snapshots ?? []);
  const activeSlot = $derived(snap?.active_snap_slot ?? 1);
  const armed = $derived(snap?.config.armed ?? true);
  const snapRecall = $derived(snap?.last_snap_recall ?? null);
  let liveMruIds = $state<number[]>([]);
  $effect(() => {
    const next = reconcileLiveMruIds(liveMruIds, snap?.mru ?? []);
    if (
      next.length !== liveMruIds.length ||
      next.some((id, idx) => id !== liveMruIds[idx])
    ) {
      liveMruIds = next;
    }
  });
  const orderedMru = $derived.by<MruEntry[]>(() => {
    const byId = new Map((snap?.mru ?? []).map((item) => [item.mapping_id, item]));
    return liveMruIds.flatMap((id) => {
      const item = byId.get(id);
      return item ? [item] : [];
    });
  });
  const triggeredMru = $derived(
    orderedMru.filter((item) => item.last_hit_ms > 0),
  );
  const liveMru = $derived(
    snapRecall !== null ? triggeredMru : orderedMru,
  );
  const latestTriggeredId = $derived(
    (snap?.mru ?? []).find((item) => item.last_hit_ms > 0)?.mapping_id ?? null,
  );
  const topMru = $derived(
    (snap?.mru ?? []).find((item) => item.mapping_id === latestTriggeredId) ??
      liveMru[0] ??
      null,
  );

  // Per-slot inspector subview (1..4, or null for main LIVE stage)
  let inspectSlot = $state<number | null>(null);
  const inspectedSlotInfo = $derived(
    inspectSlot !== null
      ? (snapshots.find((s) => s.slot === inspectSlot) ?? null)
      : null,
  );

  // Live stage height measurement for proportional pull-down morph travel (~50% of stage)
  let stageEl = $state<HTMLDivElement | null>(null);
  let maxTravel = $state(200);

  // Pull-down morph fader state (exclusive: only one slot can stay pulled at a time)
  let morphedSlot = $state<number | null>(null);
  let morphedPos = $state(0);
  let draggingSlot = $state<number | null>(null);

  // Top management button: Hold-to-save progress state (850ms on S1..S4)
  let holdingSlot = $state<number | null>(null);
  let holdProgress = $state(0);
  let holdRafId = 0;
  let holdStartAt = 0;
  let holdFired = false;
  let mgmtPointerId = -1;
  let mgmtPointerSlot: number | null = null;
  let mgmtStartX = 0;
  let mgmtStartY = 0;
  let mgmtMoved = false;
  let lastMgmtTapSlot = -1;
  let lastMgmtTapAt = 0;
  let pendingMgmtTapTimer: ReturnType<typeof setTimeout> | null = null;

  // Bottom performance button: Active pointer tracking (Double-tap: Load | Drag Down: Morph)
  let activePointerId = -1;
  let pointerSlot: number | null = null;
  let pointerStartX = 0;
  let pointerStartY = 0;
  let pointerBasePos = 0;
  let dragAnchorY = 0;
  let isDragging = false;
  let safeWarnedThisDrag = false;

  // Double-tap tracking for instant snapshot recall + single-tap hint timer
  let lastTapSlot = -1;
  let lastTapAt = 0;
  let pendingSnapTapTimer: ReturnType<typeof setTimeout> | null = null;

  function clearSnapTapTimer() {
    if (pendingSnapTapTimer !== null) {
      clearTimeout(pendingSnapTapTimer);
      pendingSnapTapTimer = null;
    }
  }

  function clearMgmtTapTimer() {
    if (pendingMgmtTapTimer !== null) {
      clearTimeout(pendingMgmtTapTimer);
      pendingMgmtTapTimer = null;
    }
  }

  function updateTravel() {
    if (!stageEl) return;
    const h = stageEl.getBoundingClientRect().height;
    if (h > 0) {
      maxTravel = Math.max(130, Math.min(320, Math.round((h - 100) * 0.52)));
    }
  }

  onMount(() => {
    // Restore active morph visual state if returning to LIVE while morphing
    if (
      snap?.morph.active &&
      snap.morph.target_slot !== null &&
      snap.morph.pos > 0
    ) {
      morphedSlot = snap.morph.target_slot;
      morphedPos = snap.morph.pos;
    }
    updateTravel();
    if (!stageEl || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => updateTravel());
    ro.observe(stageEl);
    return () => ro.disconnect();
  });

  let snapRecallVisible = $state(false);
  let lastSeenRecallSeq = greipr.snapshot?.last_snap_recall?.seq ?? 0;
  let snapRecallTimer: ReturnType<typeof setTimeout> | null = null;

  function clearSnapRecallTimer() {
    if (snapRecallTimer !== null) {
      clearTimeout(snapRecallTimer);
      snapRecallTimer = null;
    }
  }

  $effect(() => {
    const seq = snapRecall?.seq ?? 0;
    if (seq > lastSeenRecallSeq) {
      lastSeenRecallSeq = seq;
      snapRecallVisible = true;
      clearSnapRecallTimer();
      snapRecallTimer = setTimeout(() => {
        snapRecallTimer = null;
        snapRecallVisible = false;
      }, SNAP_RECALL_HUD_MS);
    }
  });

  onDestroy(() => {
    cancelHold();
    clearSnapTapTimer();
    clearMgmtTapTimer();
    clearSnapRecallTimer();
  });

  function cancelHold() {
    if (holdRafId) {
      cancelAnimationFrame(holdRafId);
      holdRafId = 0;
    }
    holdingSlot = null;
    holdProgress = 0;
  }

  function retractMorph(resetEngine = true) {
    morphedSlot = null;
    morphedPos = 0;
    draggingSlot = null;
    if (resetEngine) {
      greipr.resetMorph();
    }
  }

  const morphEngaged = $derived(morphedSlot !== null && morphedPos > 0.005);
  const showSnapRecall = $derived(
    snapRecallVisible &&
      snapRecall !== null &&
      triggeredMru.length === 0 &&
      !morphEngaged,
  );

  const visualMode = $derived(
    selectShaderMode(topMru, morphEngaged, morphedPos),
  );

  const visualValues = $derived.by<[number, number, number, number]>(() => {
    if (morphEngaged) {
      const m = Math.max(0, Math.min(1, morphedPos));
      return [m, (m * 1.45) % 1, 1 - m, 0.2 + m * 0.7];
    }
    const base = topMru?.norm ?? topMru?.source_norm ?? 0.5;
    const targets = topMru?.targets ?? [];
    const getN = (idx: number, fb: number) => {
      const v = targets[idx]?.norm;
      return v !== null && v !== undefined ? v : fb;
    };
    return [
      getN(0, base),
      getN(1, base),
      getN(2, 1 - base * 0.6),
      getN(3, base * 0.8),
    ];
  });

  const visualSourceNorm = $derived(
    morphEngaged ? morphedPos : (topMru?.source_norm ?? topMru?.norm ?? 0.5),
  );

  function pad2(n: number): string {
    return String(Math.max(0, Math.floor(n))).padStart(2, "0");
  }

  function formatMruSource(entry: MruEntry): string {
    const src = entry.source;
    if (!src) return (entry.source_compact || "---").toUpperCase();
    if (src.type === "none") return "WTC";
    const pfx = src.port ? `P${pad2(src.port)}` : "PXX";
    let base: string;
    if (src.type === "cc") {
      if (src.enc_fmt === "twos-complement" || src.enc_fmt === "relative-1") {
        base = `${pfx} 2CM${pad2(src.number)}`;
      } else if (src.enc_fmt === "binary-offset") {
        base = `${pfx} BOF${pad2(src.number)}`;
      } else if (src.enc_fmt === "sign-magnitude") {
        base = `${pfx} SMG${pad2(src.number)}`;
      } else {
        base = `${pfx} CC${pad2(src.number)}`;
      }
    } else if (src.type === "note") {
      base = `${pfx} NT${pad2(src.number)}`;
    } else if (src.type === "nrpn") {
      base = `${pfx} NR${src.number}`;
    } else if (src.type === "pitchbend") {
      base = `${pfx} PB`;
    } else if (src.type === "channel-pressure") {
      base = `${pfx} CAT`;
    } else if (src.type === "poly-pressure") {
      base = `${pfx} PAT${pad2(src.number)}`;
    } else {
      base = `${pfx} ${String(src.type).toUpperCase()}`;
    }
    const gt = src.gate_type;
    if (!gt || gt === "none") return base;
    if (gt === "timeout") return `${base} +TMO`;
    if (gt === "pitchbend") return `${base} +PB`;
    if (gt === "channel-pressure") return `${base} +CAT`;
    const gnum = pad2(src.gate_number ?? 0);
    if (gt === "note") return `${base} +NT${gnum}`;
    if (gt === "cc") return `${base} +CC${gnum}`;
    if (gt === "2cm") return `${base} +2CM${gnum}`;
    if (gt === "bof") return `${base} +BOF${gnum}`;
    if (gt === "smg") return `${base} +SMG${gnum}`;
    if (gt === "poly-pressure") return `${base} +PAT${gnum}`;
    return `${base} +${String(gt).toUpperCase()}`;
  }

  function formatMruDestinations(entry: MruEntry): string {
    const targets = entry.targets ?? [];
    if (targets.length === 0) return entry.label.toUpperCase();
    return targets
      .map((t) => {
        if (t.track === "sys") {
          return `SYS:${shortParamCode(t.parameter_id)}`;
        }
        const trk =
          t.track === "fx"
            ? "GFX"
            : t.track === "current"
              ? "CUR"
              : t.track === "auto"
                ? "AUT"
                : `T${pad2(Number(t.track))}`;
        return `${trk}:${shortSectionCode(t.section)}:${shortParamCode(t.parameter_id)}`;
      })
      .join("   /   ");
  }

  function barGeom(
    norm: number | null,
    bipolar: boolean,
  ): { left: number; width: number } {
    if (norm === null || norm === undefined || !Number.isFinite(norm)) {
      return { left: 0, width: 0 };
    }
    const c = Math.max(0, Math.min(1, norm));
    if (!bipolar) return { left: 0, width: c * 100 };
    if (c >= 0.5) return { left: 50, width: (c - 0.5) * 100 };
    return { left: c * 100, width: (0.5 - c) * 100 };
  }

  function formatEntryLabel(entry: SnapshotSlotEntry): string {
    const trk =
      entry.track === "fx"
        ? "GFX"
        : entry.track === "current"
          ? "CUR"
          : entry.track === "auto"
            ? "AUT"
            : `T${String(Number(entry.track)).padStart(2, "0")}`;
    return `${trk}:${shortSectionCode(entry.section)}:${shortParamCode(entry.parameter_id)}`;
  }

  function isSlotFilled(slotInfo: SnapshotSlotInfo): boolean {
    return Boolean(slotInfo.filled && slotInfo.count > 0);
  }

  function canPerformSlot(slotInfo: SnapshotSlotInfo): boolean {
    return Boolean(slotInfo.filled && (slotInfo.active_count ?? slotInfo.count) > 0);
  }

  function triggerHoldSave(slotInfo: SnapshotSlotInfo) {
    if (slotInfo.slot <= 0) return;
    greipr.selectSnapSlot(slotInfo.slot);
    if (isSlotFilled(slotInfo)) {
      greipr.askConfirm({
        title: `SNAPSHOT S${slotInfo.slot}`,
        message: `Overwrite S${slotInfo.slot} with current ${greipr.catalog?.device?.name ?? "Digitakt II"} parameter values, or clear this slot?`,
        confirmLabel: "OVERWRITE",
        onConfirm: () => {
          greipr.captureSnapshot(slotInfo.slot);
          retractMorph(true);
        },
        secondaryLabel: "CLEAR",
        secondaryDanger: true,
        onSecondary: () => {
          greipr.clearSnapshot(slotInfo.slot);
          retractMorph(true);
        },
      });
    } else {
      greipr.captureSnapshot(slotInfo.slot);
      retractMorph(true);
    }
  }

  function startHoldLoop(slotInfo: SnapshotSlotInfo) {
    cancelHold();
    holdingSlot = slotInfo.slot;
    holdProgress = 0;
    holdStartAt = performance.now();
    holdFired = false;

    const tick = () => {
      if (holdingSlot !== slotInfo.slot || mgmtMoved) return;
      const elapsed = performance.now() - holdStartAt;
      if (elapsed >= HOLD_MS) {
        holdFired = true;
        cancelHold();
        triggerHoldSave(slotInfo);
        return;
      }
      holdProgress =
        elapsed <= HOLD_VISUAL_DELAY_MS
          ? 0
          : Math.min(
              1,
              (elapsed - HOLD_VISUAL_DELAY_MS) /
                (HOLD_MS - HOLD_VISUAL_DELAY_MS),
            );
      holdRafId = requestAnimationFrame(tick);
    };

    holdRafId = requestAnimationFrame(tick);
  }

  // Top Management Button (S1..S4): Hold = Save/Overwrite | Double-tap = Inspect/Edit contents
  function onMgmtPointerDown(e: PointerEvent, slotInfo: SnapshotSlotInfo) {
    if (slotInfo.slot <= 0) return;
    e.preventDefault();
    clearMgmtTapTimer();
    const el = e.currentTarget as HTMLElement;
    el.setPointerCapture(e.pointerId);

    mgmtPointerId = e.pointerId;
    mgmtPointerSlot = slotInfo.slot;
    mgmtStartX = e.clientX;
    mgmtStartY = e.clientY;
    mgmtMoved = false;
    holdFired = false;

    startHoldLoop(slotInfo);
  }

  function onMgmtPointerMove(e: PointerEvent, slotInfo: SnapshotSlotInfo) {
    if (
      e.pointerId !== mgmtPointerId ||
      mgmtPointerSlot !== slotInfo.slot ||
      holdFired
    )
      return;
    const dx = e.clientX - mgmtStartX;
    const dy = e.clientY - mgmtStartY;
    if (Math.hypot(dx, dy) > DRAG_THRESHOLD_PX) {
      mgmtMoved = true;
      cancelHold();
    }
  }

  function finishMgmtPointer(
    e: PointerEvent,
    slotInfo: SnapshotSlotInfo,
    cancelled: boolean,
  ) {
    if (e.pointerId !== mgmtPointerId || mgmtPointerSlot !== slotInfo.slot)
      return;
    const el = e.currentTarget as HTMLElement;
    if (el.hasPointerCapture?.(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }
    const wasHoldFired = holdFired;
    const wasMoved = mgmtMoved;
    cancelHold();
    mgmtPointerId = -1;
    mgmtPointerSlot = null;
    mgmtMoved = false;

    if (wasHoldFired || wasMoved || cancelled) return;

    const now = performance.now();
    if (
      lastMgmtTapSlot === slotInfo.slot &&
      now - lastMgmtTapAt < DOUBLE_TAP_MS
    ) {
      clearMgmtTapTimer();
      lastMgmtTapSlot = -1;
      lastMgmtTapAt = 0;
      greipr.selectSnapSlot(slotInfo.slot);
      inspectSlot = slotInfo.slot;
    } else {
      lastMgmtTapSlot = slotInfo.slot;
      lastMgmtTapAt = now;
      clearMgmtTapTimer();
      pendingMgmtTapTimer = setTimeout(() => {
        pendingMgmtTapTimer = null;
        greipr.showToast(
          `Hold ${slotInfo.label} to save · 2×tap to inspect`,
          "info",
          1600,
        );
      }, DOUBLE_TAP_MS);
    }
  }

  // Bottom Performance Button (LS, S1..S4): Double-tap = Load | Drag Down = Morph
  function onSlotPointerDown(e: PointerEvent, slotInfo: SnapshotSlotInfo) {
    if (!canPerformSlot(slotInfo)) return;
    e.preventDefault();
    clearSnapTapTimer();
    const el = e.currentTarget as HTMLElement;
    el.setPointerCapture(e.pointerId);

    activePointerId = e.pointerId;
    pointerSlot = slotInfo.slot;
    pointerStartX = e.clientX;
    pointerStartY = e.clientY;
    pointerBasePos = morphedSlot === slotInfo.slot ? morphedPos : 0;
    dragAnchorY = e.clientY - pointerBasePos * maxTravel;
    isDragging = false;
    safeWarnedThisDrag = false;
  }

  function onSlotPointerMove(e: PointerEvent, slotInfo: SnapshotSlotInfo) {
    if (e.pointerId !== activePointerId || pointerSlot !== slotInfo.slot)
      return;

    const dy = e.clientY - pointerStartY;

    if (!isDragging) {
      const movedEnough = Math.abs(dy) >= DRAG_THRESHOLD_PX;
      const validDirection = pointerBasePos > 0 || dy > 0;
      if (movedEnough && validDirection) {
        isDragging = true;
        draggingSlot = slotInfo.slot;
        lastTapSlot = -1;

        if (morphedSlot !== slotInfo.slot) {
          morphedSlot = slotInfo.slot;
          morphedPos = 0;
          pointerBasePos = 0;
        }
        dragAnchorY = e.clientY - pointerBasePos * maxTravel;

        if (!armed && !safeWarnedThisDrag) {
          safeWarnedThisDrag = true;
          greipr.showToast("SAFE MODE — hold SAFE to arm output", "warn", 1800);
        }
      }
    }

    if (isDragging) {
      const nextPos = Math.max(
        0,
        Math.min(1, (e.clientY - dragAnchorY) / maxTravel),
      );
      morphedSlot = slotInfo.slot;
      morphedPos = nextPos;
      greipr.setMorph(nextPos, slotInfo.slot);
    }
  }

  function finishPointer(
    e: PointerEvent,
    slotInfo: SnapshotSlotInfo,
    cancelled: boolean,
  ) {
    if (e.pointerId !== activePointerId || pointerSlot !== slotInfo.slot)
      return;
    const el = e.currentTarget as HTMLElement;
    if (el.hasPointerCapture?.(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }

    const wasDragging = isDragging;
    activePointerId = -1;
    pointerSlot = null;
    isDragging = false;
    draggingSlot = null;

    if (cancelled) return;

    if (wasDragging) {
      if (morphedSlot === slotInfo.slot && morphedPos <= 0.015) {
        retractMorph(true);
      }
      return;
    }

    if (!canPerformSlot(slotInfo)) return;

    const now = performance.now();
    if (lastTapSlot === slotInfo.slot && now - lastTapAt < DOUBLE_TAP_MS) {
      clearSnapTapTimer();
      lastTapSlot = -1;
      lastTapAt = 0;
      if (slotInfo.slot > 0) {
        greipr.selectSnapSlot(slotInfo.slot);
      }
      greipr.recallSnapshot(slotInfo.slot);
      retractMorph(true);
    } else {
      lastTapSlot = slotInfo.slot;
      lastTapAt = now;
      clearSnapTapTimer();
      pendingSnapTapTimer = setTimeout(() => {
        pendingSnapTapTimer = null;
        greipr.showToast("2×tap to load · Drag down to morph", "info", 1500);
      }, DOUBLE_TAP_MS);
    }
  }
</script>

<div class="live-page">
  {#if inspectSlot !== null && inspectedSlotInfo}
    {@const entries = inspectedSlotInfo.entries ?? []}
    {@const activeCnt = inspectedSlotInfo.active_count ?? entries.length}
    {@const totalCnt = entries.length}
    <header class="subnav">
      <!-- Row 1: Back + SNAPSHOT Sx + Active/Total -->
      <div class="subnav-primary">
        <div class="subnav-left">
          <button
            type="button"
            class="subnav-btn back-always"
            onclick={() => (inspectSlot = null)}
            aria-label="Back to Live"
          >
            ←
          </button>
          <span class="subnav-title subnav-title-pad truncate">
            SNAPSHOT S{inspectSlot}
          </span>
        </div>
        <div class="subnav-actions">
          <div class="subnav-meter-cell" title="Active / Stored parameters">
            {activeCnt}/{totalCnt}
          </div>
        </div>
      </div>

      <!-- Row 2: Contextual Hint -->
      <div class="scope-hint-row">
        <span class="scope-hint-text">
          TAP TO MUTE · × REMOVE · SAVES INSTANTLY
        </span>
      </div>
    </header>

    <ScrollArea>
      <section class="scope-wrap">
        <div class="scope-panel">
        {#if entries.length === 0}
          <div class="scope-empty">
            <p>
              <strong>S{inspectSlot}</strong> is empty. Hold the top
              <strong>SAVE</strong> button on LIVE to capture all active mappings.
            </p>
          </div>
        {:else}
          <div class="scope-grid">
            {#each entries as entry (entry.key)}
              <div class="scope-row" class:excluded={entry.excluded}>
                <button
                  type="button"
                  class="scope-row-main"
                  title={entry.excluded
                    ? `Include ${entry.label} in S${inspectSlot}`
                    : `Mute ${entry.label} in S${inspectSlot}`}
                  onclick={() =>
                    greipr.toggleSnapshotKeyExcluded(inspectSlot!, entry.key)}
                >
                  <div class="scope-row-left">
                    <span class="scope-dot" class:on={!entry.excluded}></span>
                    <div class="scope-row-info">
                      <span class="scope-label">{formatEntryLabel(entry)}</span>
                      <span class="scope-meta">
                        {fullSectionLabel(entry.section)} · {fullParamLabel(
                          entry.parameter_id,
                        )}
                      </span>
                    </div>
                  </div>
                  <div class="scope-row-right">
                    <span class="tabular scope-val">{entry.formatted_val}</span>
                    <span class="scope-state">
                      {entry.excluded ? "MUTED" : "ON"}
                    </span>
                  </div>
                </button>
                <button
                  type="button"
                  class="scope-del-btn"
                  aria-label="Remove {entry.label} from S{inspectSlot}"
                  title="Remove from S{inspectSlot}"
                  onclick={() =>
                    greipr.removeSnapshotKey(inspectSlot!, entry.key)}
                >
                  ×
                </button>
              </div>
            {/each}
          </div>
        {/if}
        </div>
      </section>
    </ScrollArea>
  {:else}
    <!-- Row 1: Snapshots Header (SNAPSHOTS + gesture subtitle) -->
    <header class="subnav">
      <div class="subnav-primary" class:is-safe-mode={!armed}>
        <div class="subnav-left">
          <div class="live-title-stack">
            <span class="subnav-title truncate">
              SNAPSHOTS{#if !armed}
                <span class="safe-txt"> · SAFE</span>
              {/if}
            </span>
            <div class="subnav-hints">
              <span class="subnav-subtitle truncate">
                TOP: HOLD SAVE · 2×TAP EDIT
              </span>
              <span class="subnav-hint-sep" aria-hidden="true">·</span>
              <span class="subnav-subtitle truncate">
                BTM: 2×TAP LOAD · DRAG ▼ MORPH
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>

    <!-- Live Performance Stage (Background 3-Color Bayer Shader + 2-Row Snapshots + Centered 4-Row MRU HUD) -->
    <div class="live-stage" bind:this={stageEl}>
      <LiveVisualsCanvas
        mode={visualMode}
        values={visualValues}
        sourceNorm={visualSourceNorm}
        hitSeq={(snap?.last_routed_seq ?? 0) + (snapRecall?.seq ?? 0)}
        active={inspectSlot === null}
      />

      <!-- 5 Equal Columns (LS | S1 | S2 | S3 | S4): Top Management Row + Bottom Pull-Down Performance Row -->
      <div class="snap-faders-row" data-tour="live-snaps">
        {#each snapshots as slotInfo, idx (slotInfo.slot)}
          {@const filled = isSlotFilled(slotInfo)}
          {@const performable = canPerformSlot(slotInfo)}
          {@const activeCnt = slotInfo.active_count ?? slotInfo.count}
          {@const totalCnt = slotInfo.count}
          {@const isSelected =
            performable && slotInfo.slot === activeSlot && morphedSlot === null}
          {@const isPulled =
            performable && morphedSlot === slotInfo.slot && morphedPos > 0}
          {@const isDraggingThis = performable && draggingSlot === slotInfo.slot}
          {@const isHoldingThis = holdingSlot === slotInfo.slot}
          {@const pos =
            performable && morphedSlot === slotInfo.slot ? morphedPos : 0}
          {@const offsetPx = pos * maxTravel}
          {@const pct = Math.round(pos * 100)}
          {@const badgeLeft = idx === snapshots.length - 1}

          <div class="snap-col">
            <!-- Top Row: Management (Hold = Save/Overwrite | Double-tap = Inspect/Edit); LS has static cap -->
            {#if slotInfo.slot === 0}
              <div
                class="snap-mgmt-cap"
                title={filled
                  ? `Last Sync (${totalCnt} params)`
                  : "Last Sync empty — tap SYNC"}
              >
                <span class="mgmt-inner">
                  <span class="mgmt-cap-lbl">AUTO</span>
                  {#if filled}
                    <span class="mgmt-count tabular">{totalCnt}</span>
                  {/if}
                </span>
              </div>
            {:else}
              <button
                type="button"
                class="snap-mgmt-btn slot-mgmt-{idx}"
                class:filled
                class:holding={isHoldingThis && holdProgress > 0}
                onpointerdown={(e) => onMgmtPointerDown(e, slotInfo)}
                onpointermove={(e) => onMgmtPointerMove(e, slotInfo)}
                onpointerup={(e) => finishMgmtPointer(e, slotInfo, false)}
                onpointercancel={(e) => finishMgmtPointer(e, slotInfo, true)}
                onlostpointercapture={(e) =>
                  finishMgmtPointer(e, slotInfo, true)}
                onkeydown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    greipr.selectSnapSlot(slotInfo.slot);
                    inspectSlot = slotInfo.slot;
                  }
                }}
                oncontextmenu={(e) => e.preventDefault()}
                title={filled
                  ? `Hold: overwrite/clear ${slotInfo.label} • 2×tap: inspect (${activeCnt}/${totalCnt})`
                  : `Hold: save ${slotInfo.label} • 2×tap: inspect`}
              >
                {#if isHoldingThis && holdProgress > 0}
                  <span
                    class="hold-fill"
                    style:width="{holdProgress * 100}%"
                  ></span>
                {/if}
                <span class="mgmt-inner">
                  <span class="mgmt-tag">{filled ? "EDIT" : "SAVE"}</span>
                  {#if filled}
                    <span class="mgmt-count tabular">
                      {activeCnt}/{totalCnt}
                    </span>
                  {/if}
                </span>
              </button>
            {/if}

            <!-- Bottom Row: Performance Pull-Down Fader (Double-tap: Load | Drag Down: Morph; Disabled when empty) -->
            <div class="snap-perf-wrap">
              <!-- Recessed Dock Ghost -->
              <div class="snap-dock slot-dock-{idx}" aria-hidden="true">
                {#if isPulled || isDraggingThis}
                  <span class="dock-ghost-lbl">{slotInfo.label}</span>
                {/if}
              </div>

              <!-- Vertical Morph Track & Filled Ribbon -->
              <div
                class="snap-track"
                class:is-filled={performable}
                class:is-active={isPulled || isDraggingThis}
                style:height="{maxTravel}px"
                aria-hidden="true"
              >
                <div class="snap-rail-line"></div>
                <div
                  class="snap-ribbon"
                  class:no-anim={isDraggingThis}
                  style:height="{offsetPx}px"
                ></div>
              </div>

              <button
                type="button"
                class="snap-fader-btn slot-step-{idx}"
                class:filled={performable}
                class:selected={isSelected}
                class:pulled={isPulled}
                class:dragging={isDraggingThis}
                class:no-anim={isDraggingThis}
                disabled={!performable}
                style:transform="translateY({offsetPx}px)"
                onpointerdown={(e) => onSlotPointerDown(e, slotInfo)}
                onpointermove={(e) => onSlotPointerMove(e, slotInfo)}
                onpointerup={(e) => finishPointer(e, slotInfo, false)}
                onpointercancel={(e) => finishPointer(e, slotInfo, true)}
                onlostpointercapture={(e) => finishPointer(e, slotInfo, true)}
                oncontextmenu={(e) => e.preventDefault()}
                title={slotInfo.slot === 0
                  ? performable
                    ? "Double-tap: load Last Sync • Drag down: morph"
                    : "Last Sync empty — run SYNC first"
                  : performable
                    ? `Double-tap: load ${slotInfo.label} • Drag down: morph`
                    : `${slotInfo.label} empty — hold top button to save`}
              >
                <span class="snap-btn-inner">
                  <span class="slot-lbl">{slotInfo.label}</span>
                  <span class="slot-dot" class:on={performable}></span>
                </span>
                {#if performable}
                  <span class="pull-grip" aria-hidden="true">▾</span>
                {/if}
              </button>

              <!-- Side Morph Percentage Indicator -->
              {#if isPulled || isDraggingThis}
                <div
                  class="morph-pct-badge tabular"
                  class:side-left={badgeLeft}
                  class:no-anim={isDraggingThis}
                  class:dragging={isDraggingThis}
                  style:transform="translateY({offsetPx}px)"
                  aria-hidden="true"
                >
                  {pct}%
                </div>
              {/if}
            </div>
          </div>
        {/each}
      </div>

      <!-- Centered 4-Row Recent Mappings Telemetry HUD (or Snapshot Recall Notice) -->
      <div class="live-canvas">
        {#if showSnapRecall && snapRecall}
          <div class="snap-recall-stage" role="status" aria-live="polite">
            {#key snapRecall.seq}
              <div
                class="snap-recall-hud"
                in:fly={{ y: 28, duration: 280, opacity: 0, easing: cubicOut }}
                out:fly={{ y: -28, duration: 260, opacity: 0, easing: cubicIn }}
              >
                <span class="snap-recall-kicker">SNAPSHOT LOADED</span>
                <span class="snap-recall-slot tabular">{snapRecall.label}</span>
                <span class="snap-recall-meta tabular">
                  {snapRecall.count}
                  {snapRecall.count === 1 ? "PARAM" : "PARAMS"}{#if !armed}
                    {" · SAFE"}
                  {/if}
                </span>
              </div>
            {/key}
          </div>
        {:else if liveMru.length > 0}
          <div class="mru-hud" aria-label="Recent triggered mappings">
            {#each liveMru as item (item.mapping_id)}
              {@const isLatest =
                item.mapping_id === latestTriggeredId && item.last_hit_ms > 0}
              {@const srcBar = barGeom(item.source_norm, false)}
              {@const targets =
                item.targets && item.targets.length > 0
                  ? item.targets
                  : [
                      {
                        track: item.track ?? "",
                        parameter_id: item.param_id ?? "",
                        section: item.section ?? "",
                        norm: item.norm,
                        formatted_val: item.formatted_val,
                        bipolar: item.bipolar,
                        waiting_pickup: item.waiting_pickup,
                        anchor_norm: item.anchor_norm,
                      },
                    ]}
              <div
                class="mru-row"
                class:is-latest={isLatest}
                class:is-idle={item.last_hit_ms === 0}
              >
                <div class="mru-head">
                  <span class="mru-src tabular">{formatMruSource(item)}</span>
                  <span class="mru-arrow" aria-hidden="true">→</span>
                  <div class="mru-dest-wrap">
                    <MarqueeText text={formatMruDestinations(item)} />
                  </div>
                  <span class="mru-val tabular">{item.formatted_val}</span>
                </div>

                <div class="mru-bars" aria-hidden="true">
                  <!-- Source physical value bar -->
                  <div class="mru-bar-track is-src">
                    <span
                      class="mru-bar-fill is-src"
                      style:left="{srcBar.left}%"
                      style:width="{srcBar.width}%"
                    ></span>
                  </div>

                  <!-- Destination value bar(s) -->
                  {#each targets as tgt, ti (ti)}
                    {@const dstBar = barGeom(tgt.norm, tgt.bipolar)}
                    <div
                      class="mru-bar-track is-dst"
                      class:is-pickup={tgt.waiting_pickup}
                    >
                      {#if tgt.bipolar}
                        <span class="mru-bar-center"></span>
                      {/if}
                      <span
                        class="mru-bar-fill is-dst"
                        class:is-pickup={tgt.waiting_pickup}
                        style:left="{dstBar.left}%"
                        style:width="{dstBar.width}%"
                      ></span>
                      {#if tgt.waiting_pickup && tgt.anchor_norm !== null}
                        <span
                          class="mru-pickup-anchor"
                          style:left="{Math.max(
                            0,
                            Math.min(100, tgt.anchor_norm * 100),
                          )}%"
                        ></span>
                      {/if}
                    </div>
                  {/each}
                </div>
              </div>
            {/each}
          </div>
        {/if}
      </div>
    </div>
  {/if}
</div>

<style>
  .live-page {
    height: 100%;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  @media (orientation: landscape) {
    .live-page {
      border-left: 1px solid var(--surface-hairline);
    }
  }

  /* Unified Flush Level-2 Subnav */
  .subnav {
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    z-index: 10;
  }

  @media (max-width: 440px) {
    .subnav {
      --subnav-btn-w: var(--subnav-btn-w-sm);
    }
  }

  .subnav button:active:not(:disabled) {
    transform: none;
    filter: brightness(1.16);
  }

  .subnav-primary {
    min-height: var(--subnav-row-h);
    padding: 0;
    background: var(--surface-panel);
    display: flex;
    align-items: stretch;
    justify-content: space-between;
    gap: 0;
  }

  .subnav-primary.is-safe-mode {
    background: #35080b;
  }

  .subnav-left {
    display: flex;
    align-items: stretch;
    gap: 0;
    min-width: 0;
    flex: 1 1 auto;
  }

  .subnav-title {
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.1em;
    color: var(--fg-0);
  }

  .subnav-title-pad {
    display: inline-flex;
    align-items: center;
    padding: 0 12px;
  }

  .live-title-stack {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 3px;
    padding: 6px 12px;
    min-width: 0;
    flex: 1 1 auto;
  }

  .subnav-hints {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  .subnav-hint-sep {
    display: none;
  }

  .subnav-subtitle {
    font-size: var(--text-2xs);
    font-weight: 700;
    letter-spacing: 0.07em;
    color: color-mix(in srgb, var(--section-accent) 55%, var(--fg-2));
    line-height: 1.15;
  }

  @media (orientation: landscape) {
    .live-title-stack {
      gap: 2px;
      padding: 4px 12px;
    }

    .subnav-hints {
      flex-direction: row;
      align-items: center;
      gap: 6px;
    }

    .subnav-hint-sep {
      display: inline;
      font-size: var(--text-2xs);
      color: color-mix(in srgb, var(--section-accent) 45%, var(--fg-2));
      line-height: 1.1;
      flex-shrink: 0;
    }

    .subnav-subtitle {
      font-size: var(--text-2xs);
      letter-spacing: 0.07em;
      line-height: 1.1;
    }
  }

  .safe-txt {
    color: var(--accent-red);
  }

  .subnav-actions {
    display: flex;
    align-items: stretch;
    gap: 1px;
    padding-left: 1px;
    background: var(--bg-0);
    flex-shrink: 0;
  }

  .subnav-btn {
    width: var(--subnav-btn-w);
    min-height: var(--subnav-row-h);
    height: 100%;
    padding: 0 4px;
    border: none;
    border-radius: 0;
    font-size: var(--text-sm);
    font-weight: 700;
    letter-spacing: 0.07em;
    color: var(--fg-0);
    white-space: nowrap;
    flex-shrink: 0;
  }

  @media (max-width: 440px) {
    .subnav-btn {
      font-size: var(--text-xs);
      letter-spacing: 0.05em;
    }
  }

  @media (hover: hover) and (pointer: fine) {
    .subnav-btn:hover:not(:disabled) {
      filter: brightness(1.14);
    }
  }

  .subnav-btn.back-always {
    width: var(--subnav-row-h);
    padding: 0;
    background: #172102;
    border-right: 1px solid var(--bg-0);
  }

  .subnav-meter-cell {
    width: auto;
    min-width: 52px;
    padding: 0 10px;
    min-height: var(--subnav-row-h);
    background: #172102;
    color: var(--section-accent);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.06em;
    font-variant-numeric: tabular-nums;
  }

  /* Live Performance Stage */
  .live-stage {
    flex: 1;
    position: relative;
    isolation: isolate;
    overflow: hidden;
    background: var(--stage-bg);
    border-top: 1px solid var(--bg-0);
    display: flex;
    flex-direction: column;
  }

  .live-canvas {
    position: relative;
    z-index: 3;
    flex: 1;
    width: 100%;
    padding: 16px 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
    mix-blend-mode: difference;
  }

  .mru-hud {
    width: min(100%, 480px);
    display: flex;
    flex-direction: column;
    background: transparent;
  }

  .snap-recall-stage {
    position: relative;
    width: min(100%, 360px);
    height: 132px;
  }

  .snap-recall-hud {
    position: absolute;
    inset: 0;
    padding: 16px;
    border-top: 1px solid rgba(255, 255, 255, 0.28);
    border-bottom: 1px solid rgba(255, 255, 255, 0.28);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    text-align: center;
    will-change: transform, opacity;
  }

  .snap-recall-kicker {
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.2em;
    color: rgba(255, 255, 255, 0.78);
    line-height: 1;
  }

  .snap-recall-slot {
    font-size: clamp(36px, 9vw, 60px);
    font-weight: 900;
    letter-spacing: 0.1em;
    color: var(--section-accent);
    line-height: 1;
  }

  .snap-recall-meta {
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.14em;
    color: #ffffff;
    line-height: 1;
  }

  .mru-row {
    position: relative;
    padding: 9px 2px 10px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    opacity: 0.82;
    transition: opacity 180ms ease;
  }

  .mru-row + .mru-row {
    border-top: 1px solid rgba(255, 255, 255, 0.22);
  }

  .mru-row.is-latest {
    opacity: 1;
  }

  .mru-row.is-idle {
    opacity: 0.62;
  }

  .mru-head {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }

  .mru-src {
    flex-shrink: 0;
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.08em;
    color: #ffffff;
  }

  .mru-arrow {
    flex-shrink: 0;
    font-size: var(--text-xs);
    color: rgba(255, 255, 255, 0.55);
    line-height: 1;
  }

  .mru-dest-wrap {
    flex: 1 1 auto;
    min-width: 0;
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.07em;
    color: #ffffff;
  }

  .mru-row.is-latest .mru-dest-wrap {
    color: var(--section-accent);
  }

  .mru-val {
    flex-shrink: 0;
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.06em;
    color: #ffffff;
    min-width: 34px;
    text-align: right;
  }

  .mru-row.is-latest .mru-val {
    color: var(--section-accent);
  }

  .mru-bars {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .mru-bar-track {
    position: relative;
    width: 100%;
    height: 2px;
    background: rgba(255, 255, 255, 0.24);
    overflow: hidden;
  }

  .mru-bar-track.is-dst {
    background: rgba(192, 254, 4, 0.24);
  }

  .mru-bar-center {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 50%;
    width: 1px;
    background: rgba(255, 255, 255, 0.3);
    pointer-events: none;
  }

  .mru-bar-fill {
    position: absolute;
    top: 0;
    bottom: 0;
    transition:
      left 55ms linear,
      width 55ms linear;
  }

  .mru-bar-fill.is-src {
    background: var(--fg-0);
  }

  .mru-bar-fill.is-dst {
    background: var(--section-accent);
  }

  .mru-bar-fill.is-dst.is-pickup {
    background: rgba(192, 254, 4, 0.42);
  }

  .mru-pickup-anchor {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 3px;
    transform: translateX(-50%);
    background: var(--fg-0);
  }

  /* 2-Row Snapshot Strip (Top Management + Bottom Pull-Down Performance) */
  .snap-faders-row {
    position: relative;
    z-index: 6;
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 1px;
    background: var(--bg-0);
    height: calc(var(--inspector-row-h) * 2);
    flex-shrink: 0;
  }

  .snap-col {
    position: relative;
    display: flex;
    flex-direction: column;
    height: calc(var(--inspector-row-h) * 2);
    overflow: visible;
  }

  /* Top Management Row */
  .snap-mgmt-cap,
  .snap-mgmt-btn {
    position: relative;
    width: 100%;
    height: var(--inspector-row-h);
    min-height: var(--inspector-row-h);
    padding: 0 5px;
    border: none;
    border-bottom: 1px solid var(--bg-0);
    border-radius: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    overflow: hidden;
    flex-shrink: 0;
  }

  .snap-mgmt-cap {
    background: #0b0f03;
    color: rgba(192, 254, 4, 0.34);
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.1em;
    user-select: none;
  }

  .mgmt-cap-lbl {
    line-height: 1;
  }

  .snap-mgmt-btn {
    color: #9bb74c;
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.08em;
    touch-action: none;
    cursor: pointer;
    transition:
      background 0.12s ease,
      color 0.12s ease,
      filter 0.12s ease;
  }

  .snap-mgmt-btn.slot-mgmt-1 {
    background: #0e1404;
  }
  .snap-mgmt-btn.slot-mgmt-2 {
    background: #111905;
  }
  .snap-mgmt-btn.slot-mgmt-3 {
    background: #141e06;
  }
  .snap-mgmt-btn.slot-mgmt-4 {
    background: #182307;
  }

  .snap-mgmt-btn.filled {
    color: #d7f286;
  }

  @media (hover: hover) and (pointer: fine) {
    .snap-mgmt-btn:hover {
      filter: brightness(1.18);
    }
  }

  .snap-mgmt-btn.holding {
    background: #2a2604;
    color: var(--fg-0);
  }

  .mgmt-inner {
    position: relative;
    z-index: 1;
    display: inline-flex;
    align-items: baseline;
    justify-content: center;
    gap: 5px;
    min-width: 0;
    white-space: nowrap;
  }

  .mgmt-tag {
    line-height: 1;
  }

  .mgmt-count {
    display: inline-flex;
    align-items: center;
    font-size: var(--text-sm);
    font-weight: 800;
    padding: 3px 4px 2px;
    background: rgba(192, 254, 4, 0.14);
    color: var(--section-accent);
    line-height: 1;
    white-space: nowrap;
  }

  @media (max-width: 440px) {
    .snap-mgmt-cap,
    .snap-mgmt-btn {
      padding: 0 3px;
      font-size: var(--text-xs);
      letter-spacing: 0.05em;
    }

    .mgmt-inner {
      gap: 3px;
    }

    .mgmt-count {
      font-size: var(--text-xs);
      padding: 2px 3px 1px;
    }
  }

  .snap-mgmt-cap .mgmt-count {
    background: rgba(192, 254, 4, 0.09);
    color: rgba(192, 254, 4, 0.65);
  }

  /* Bottom Performance Wrapper */
  .snap-perf-wrap {
    position: relative;
    height: var(--inspector-row-h);
    flex-shrink: 0;
    overflow: visible;
  }

  .snap-dock {
    position: absolute;
    inset: 0;
    z-index: 1;
    background: #080808;
    border-right: 1px solid rgba(0, 0, 0, 0.8);
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
  }

  .dock-ghost-lbl {
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.1em;
    color: rgba(192, 254, 4, 0.24);
  }

  .snap-track {
    position: absolute;
    top: var(--inspector-row-h);
    left: 0;
    right: 0;
    z-index: 2;
    pointer-events: none;
    overflow: hidden;
  }

  .snap-rail-line {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 50%;
    width: 1px;
    transform: translateX(-50%);
    opacity: 0;
    background-image: linear-gradient(
      to bottom,
      rgba(192, 254, 4, 0.32) 45%,
      transparent 45%
    );
    background-size: 1px 8px;
    transition: opacity 0.16s ease;
  }

  .snap-track.is-active .snap-rail-line {
    opacity: 1;
  }

  .snap-ribbon {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 0;
    background: linear-gradient(
      to bottom,
      rgba(192, 254, 4, 0.1) 0%,
      rgba(192, 254, 4, 0.34) 100%
    );
    border-left: 1px solid rgba(192, 254, 4, 0.22);
    border-right: 1px solid rgba(192, 254, 4, 0.22);
    transition: height 230ms cubic-bezier(0.22, 1, 0.36, 1);
    will-change: height;
  }

  .snap-ribbon.no-anim {
    transition: none;
  }

  .snap-fader-btn {
    position: relative;
    z-index: 4;
    width: 100%;
    height: var(--inspector-row-h);
    min-height: var(--inspector-row-h);
    padding: 0 6px;
    border: none;
    border-radius: 0;
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.1em;
    color: #9cb84a;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    touch-action: none;
    cursor: pointer;
    transition:
      transform 230ms cubic-bezier(0.22, 1, 0.36, 1),
      background 0.12s ease,
      color 0.12s ease,
      opacity 0.14s ease,
      box-shadow 0.14s ease;
    will-change: transform;
  }

  .snap-fader-btn:disabled {
    opacity: 0.34;
    color: var(--fg-3);
    cursor: not-allowed;
    filter: saturate(0.25);
  }

  .snap-fader-btn.filled {
    color: var(--fg-0);
    cursor: grab;
  }

  .snap-fader-btn.no-anim {
    transition:
      background 0.12s ease,
      color 0.12s ease;
  }

  .snap-fader-btn.dragging {
    cursor: grabbing;
  }

  .snap-fader-btn.slot-step-0 {
    background: #101604;
  }
  .snap-fader-btn.slot-step-1 {
    background: #141c05;
  }
  .snap-fader-btn.slot-step-2 {
    background: #182206;
  }
  .snap-fader-btn.slot-step-3 {
    background: #1c2807;
  }
  .snap-fader-btn.slot-step-4 {
    background: #212f08;
  }

  .snap-fader-btn.selected {
    background: var(--btn-accent-bg);
    color: #000000;
  }

  .snap-fader-btn.pulled,
  .snap-fader-btn.dragging {
    background: var(--btn-accent-bg);
    color: #000000;
    box-shadow: 0 8px 22px rgba(0, 0, 0, 0.65);
  }

  .hold-fill {
    position: absolute;
    inset: 0 auto 0 0;
    background: linear-gradient(
      90deg,
      rgba(251, 230, 1, 0) 0%,
      rgba(251, 230, 1, 0.5) 100%
    );
    pointer-events: none;
  }

  .snap-btn-inner {
    position: relative;
    z-index: 1;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    line-height: 1;
  }

  .slot-lbl {
    line-height: 1;
  }

  .slot-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.16);
  }

  .slot-dot.on {
    background: var(--section-accent);
  }

  .snap-fader-btn.selected .slot-dot,
  .snap-fader-btn.pulled .slot-dot,
  .snap-fader-btn.dragging .slot-dot {
    background: rgba(0, 0, 0, 0.28);
  }

  .snap-fader-btn.selected .slot-dot.on,
  .snap-fader-btn.pulled .slot-dot.on,
  .snap-fader-btn.dragging .slot-dot.on {
    background: #000000;
  }

  .pull-grip {
    position: absolute;
    left: 50%;
    bottom: 2px;
    transform: translateX(-50%);
    font-size: var(--text-2xs);
    line-height: 1;
    color: currentColor;
    opacity: 0.72;
    pointer-events: none;
  }

  /* Side Morph Percentage Indicator */
  .morph-pct-badge {
    position: absolute;
    top: 0;
    left: calc(100% + 6px);
    height: var(--inspector-row-h);
    z-index: 7;
    display: inline-flex;
    align-items: center;
    padding: 0 8px;
    background: #141d02;
    color: var(--section-accent);
    font-size: var(--text-sm);
    font-weight: 900;
    letter-spacing: 0.08em;
    white-space: nowrap;
    pointer-events: none;
    transition: transform 230ms cubic-bezier(0.22, 1, 0.36, 1);
    will-change: transform;
  }

  .morph-pct-badge.side-left {
    left: auto;
    right: calc(100% + 6px);
  }

  .morph-pct-badge.no-anim {
    transition: none;
  }

  .morph-pct-badge.dragging {
    background: #1f2e03;
    color: var(--fg-0);
  }

  /* Snapshot Inspector Subview */
  .scope-hint-row {
    position: relative;
    min-height: var(--subnav-row-h);
    background: #141d02;
    display: flex;
    align-items: center;
    padding: 8px 12px;
  }

  .scope-hint-text {
    font-size: var(--text-sm);
    font-weight: 700;
    letter-spacing: 0.07em;
    line-height: 1.35;
    color: #c9f25c;
  }

  .scope-wrap {
    flex: 1 0 auto;
    padding: 12px;
  }

  .scope-panel {
    max-width: 960px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .scope-empty {
    padding: 24px 12px;
    text-align: center;
    color: var(--fg-2);
    font-size: var(--text-sm);
    border: 1px dashed var(--border-mid);
    border-radius: var(--radius-sm);
  }

  .scope-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 6px;
  }

  @media (min-width: 680px) {
    .scope-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  .scope-row {
    width: 100%;
    min-height: 48px;
    background: var(--bg-1);
    border: 1px solid var(--border-mid);
    border-radius: var(--radius-xs);
    display: flex;
    align-items: stretch;
    overflow: hidden;
    transition:
      opacity 0.14s ease,
      border-color 0.12s ease;
  }

  .scope-row.excluded {
    opacity: 0.45;
    border-color: var(--border-subtle);
    border-style: dashed;
  }

  .scope-row-main {
    flex: 1 1 auto;
    min-width: 0;
    padding: 8px 10px;
    background: transparent;
    border: none;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    text-align: left;
    cursor: pointer;
  }

  @media (hover: hover) and (pointer: fine) {
    .scope-row-main:hover {
      background: rgba(255, 255, 255, 0.03);
    }
  }

  .scope-del-btn {
    width: 38px;
    flex-shrink: 0;
    background: rgba(255, 59, 63, 0.08);
    border: none;
    border-left: 1px solid var(--border-subtle);
    color: var(--fg-2);
    font-size: var(--text-lg);
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition:
      background 0.12s ease,
      color 0.12s ease;
  }

  @media (hover: hover) and (pointer: fine) {
    .scope-del-btn:hover {
      background: #35080b;
      color: #ff8a8f;
    }
  }

  .scope-row-left {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }

  .scope-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--fg-3);
    flex-shrink: 0;
  }

  .scope-dot.on {
    background: var(--accent-cyan);
  }

  .scope-row-info {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .scope-label {
    font-size: var(--text-sm);
    font-weight: 700;
    color: var(--fg-0);
  }

  .scope-meta {
    font-size: var(--text-sm);
    color: var(--fg-2);
  }

  .scope-row-right {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
  }

  .scope-val {
    font-size: var(--text-sm);
    font-weight: 700;
    color: var(--fg-1);
  }

  .scope-state {
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.08em;
    color: var(--accent-cyan);
  }

  .scope-row.excluded .scope-state {
    color: var(--fg-3);
  }

  .truncate {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
</style>
