<script lang="ts">
  import { onMount, onDestroy } from "svelte";
  import { greipr } from "@/state/greiprStore.svelte";
  import LiveVisualsCanvas from "@/components/LiveVisualsCanvas.svelte";
  import MarqueeText from "@/components/MarqueeText.svelte";
  import { selectShaderMode } from "@/visuals/liveShaders";
  import {
    fullParamLabel,
    fullSectionLabel,
    shortParamCode,
    shortSectionCode,
  } from "@/utils/paramCodes";
  import type {
    MruEntry,
    SnapshotParamEntry,
    SnapshotSlotInfo,
  } from "@/types/greipr";

  const HOLD_MS = 850;
  const HOLD_VISUAL_DELAY_MS = 160;
  const DRAG_THRESHOLD_PX = 10;
  const DOUBLE_TAP_MS = 320;

  const snap = $derived(greipr.snapshot);
  const snapshots = $derived(snap?.snapshots ?? []);
  const snapParams = $derived(snap?.snap_params ?? []);
  const activeSlot = $derived(snap?.active_snap_slot ?? 1);
  const armed = $derived(snap?.config.armed ?? true);
  const liveMru = $derived((snap?.mru ?? []).slice(0, 4));
  const topMru = $derived(liveMru[0] ?? null);

  let snapScopeOpen = $state(false);

  // Live stage height measurement for proportional pull-down morph travel (~50% of stage)
  let stageEl = $state<HTMLDivElement | null>(null);
  let maxTravel = $state(220);

  // Pull-down morph fader state (exclusive: only one slot can stay pulled at a time)
  let morphedSlot = $state<number | null>(null);
  let morphedPos = $state(0);
  let draggingSlot = $state<number | null>(null);

  // Hold-to-save progress state (850ms on S1..S4)
  let holdingSlot = $state<number | null>(null);
  let holdProgress = $state(0);
  let holdRafId = 0;
  let holdStartAt = 0;
  let holdFired = false;

  // Active pointer tracking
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

  // Double-tap tracking for Snapshot Scope list + single-tap hint timer
  let lastScopeTapKey = "";
  let lastScopeTapAt = 0;
  let pendingScopeTapTimer: ReturnType<typeof setTimeout> | null = null;

  function clearSnapTapTimer() {
    if (pendingSnapTapTimer !== null) {
      clearTimeout(pendingSnapTapTimer);
      pendingSnapTapTimer = null;
    }
  }

  function clearScopeTapTimer() {
    if (pendingScopeTapTimer !== null) {
      clearTimeout(pendingScopeTapTimer);
      pendingScopeTapTimer = null;
    }
  }

  function updateTravel() {
    if (!stageEl) return;
    const h = stageEl.getBoundingClientRect().height;
    if (h > 0) {
      maxTravel = Math.max(150, Math.min(340, Math.round((h - 48) * 0.52)));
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

  onDestroy(() => {
    cancelHold();
    clearSnapTapTimer();
    clearScopeTapTimer();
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

  function handleScopeTap(key: string) {
    const now = performance.now();
    if (lastScopeTapKey === key && now - lastScopeTapAt < 340) {
      clearScopeTapTimer();
      lastScopeTapKey = "";
      lastScopeTapAt = 0;
      greipr.toggleSnapExcluded(key);
      return;
    }
    lastScopeTapKey = key;
    lastScopeTapAt = now;
    clearScopeTapTimer();
    pendingScopeTapTimer = setTimeout(() => {
      pendingScopeTapTimer = null;
      greipr.showToast("2×tap parameter to include / exclude", "info", 1400);
    }, 340);
  }

  const morphEngaged = $derived(morphedSlot !== null && morphedPos > 0.005);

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
    if (src.type === "none") return "WATCH";
    const pfx = src.port ? `P${pad2(src.port)}` : "P**";
    if (src.type === "cc") {
      if (src.enc_fmt === "twos-complement" || src.enc_fmt === "relative-1") {
        return `${pfx} 2CM${pad2(src.number)}`;
      }
      if (src.enc_fmt === "binary-offset") return `${pfx} BOF${pad2(src.number)}`;
      if (src.enc_fmt === "sign-magnitude") return `${pfx} SMG${pad2(src.number)}`;
      return `${pfx} CC${pad2(src.number)}`;
    }
    if (src.type === "note") return `${pfx} NT${pad2(src.number)}`;
    if (src.type === "nrpn") return `${pfx} NR${src.number}`;
    if (src.type === "pitchbend") return `${pfx} PB`;
    if (src.type === "channel-pressure") return `${pfx} CAT`;
    if (src.type === "poly-pressure") return `${pfx} PAT${pad2(src.number)}`;
    return `${pfx} ${String(src.type).toUpperCase()}`;
  }

  function formatMruDestinations(entry: MruEntry): string {
    const targets = entry.targets ?? [];
    if (targets.length === 0) return entry.label.toUpperCase();
    return targets
      .map((t) => {
        if (t.track === "sys") {
          return `SYS · ${shortParamCode(t.parameter_id)}`;
        }
        const trk =
          t.track === "fx"
            ? "FX"
            : t.track === "current"
              ? "CUR"
              : t.track === "auto"
                ? "AUT"
                : `T${pad2(Number(t.track))}`;
        return `${trk} · ${shortSectionCode(t.section)} · ${shortParamCode(t.parameter_id)}`;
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

  function formatScopeLabel(sp: SnapshotParamEntry): string {
    const trk =
      sp.track === "fx"
        ? "FX"
        : sp.track === "current"
          ? "CUR"
          : sp.track === "auto"
            ? "AUT"
            : `T${String(Number(sp.track)).padStart(2, "0")}`;
    return `${trk} · ${shortSectionCode(sp.section)} · ${shortParamCode(sp.parameter_id)}`;
  }

  function isSlotFilled(slotInfo: SnapshotSlotInfo): boolean {
    return Boolean(slotInfo.filled && slotInfo.count > 0);
  }

  function triggerHoldSave(slotInfo: SnapshotSlotInfo) {
    if (slotInfo.slot <= 0) return;
    greipr.selectSnapSlot(slotInfo.slot);
    if (isSlotFilled(slotInfo)) {
      greipr.askConfirm({
        title: `SNAPSHOT S${slotInfo.slot}`,
        message: `Overwrite S${slotInfo.slot} with current Digitakt II parameter values, or clear this slot?`,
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
      if (holdingSlot !== slotInfo.slot || isDragging) return;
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

  function onSlotPointerDown(e: PointerEvent, slotInfo: SnapshotSlotInfo) {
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
    holdFired = false;
    safeWarnedThisDrag = false;

    if (slotInfo.slot > 0) {
      startHoldLoop(slotInfo);
    }
  }

  function onSlotPointerMove(e: PointerEvent, slotInfo: SnapshotSlotInfo) {
    if (
      e.pointerId !== activePointerId ||
      pointerSlot !== slotInfo.slot ||
      holdFired
    )
      return;

    const dx = e.clientX - pointerStartX;
    const dy = e.clientY - pointerStartY;

    if (!isDragging) {
      if (!isSlotFilled(slotInfo)) {
        if (Math.hypot(dx, dy) > DRAG_THRESHOLD_PX) {
          cancelHold();
        }
        return;
      }

      const movedEnough = Math.abs(dy) >= DRAG_THRESHOLD_PX;
      const validDirection = pointerBasePos > 0 || dy > 0;
      if (movedEnough && validDirection) {
        cancelHold();
        isDragging = true;
        draggingSlot = slotInfo.slot;
        lastTapSlot = -1;

        // If another slot was parked lower, immediately retract it and start morphing this slot from 0
        if (morphedSlot !== slotInfo.slot) {
          morphedSlot = slotInfo.slot;
          morphedPos = 0;
          pointerBasePos = 0;
        }
        // Anchor seamlessly at the threshold crossing so there is zero jump
        dragAnchorY = e.clientY - pointerBasePos * maxTravel;

        if (!armed && !safeWarnedThisDrag) {
          safeWarnedThisDrag = true;
          greipr.showToast("SAFE MODE — hold SAFE to arm output", "warn", 1800);
        }
      } else if (Math.abs(dx) > DRAG_THRESHOLD_PX * 1.5) {
        cancelHold();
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
    const wasHoldFired = holdFired;
    cancelHold();

    activePointerId = -1;
    pointerSlot = null;
    isDragging = false;
    draggingSlot = null;

    if (wasHoldFired || cancelled) return;

    if (wasDragging) {
      // If pulled all the way back to top, cleanly reset morph
      if (morphedSlot === slotInfo.slot && morphedPos <= 0.015) {
        retractMorph(true);
      }
      return;
    }

    // Short tap: empty slots immediately hint; filled slots wait for double-tap or show hint
    if (!isSlotFilled(slotInfo)) {
      clearSnapTapTimer();
      lastTapSlot = -1;
      lastTapAt = 0;
      greipr.showToast(
        slotInfo.slot === 0
          ? "LS empty — run SYNC first"
          : `Hold ${slotInfo.label} to save snapshot`,
        "info",
        1600,
      );
      return;
    }

    const now = performance.now();
    if (lastTapSlot === slotInfo.slot && now - lastTapAt < DOUBLE_TAP_MS) {
      clearSnapTapTimer();
      lastTapSlot = -1;
      lastTapAt = 0;
      greipr.selectSnapSlot(slotInfo.slot);
      greipr.recallSnapshot(slotInfo.slot);
      retractMorph(true);
    } else {
      lastTapSlot = slotInfo.slot;
      lastTapAt = now;
      clearSnapTapTimer();
      const hintMsg =
        slotInfo.slot === 0
          ? "2×tap to load · Drag down to morph"
          : "2×tap to load · Hold to overwrite · Drag to morph";
      pendingSnapTapTimer = setTimeout(() => {
        pendingSnapTapTimer = null;
        greipr.showToast(hintMsg, "info", 1600);
      }, DOUBLE_TAP_MS);
    }
  }
</script>

<div class="live-page">
  {#if snapScopeOpen}
    {@const used = snap?.snap_param_count ?? 0}
    {@const limit = snap?.max_snap_params ?? 24}
    <header class="subnav">
      <!-- Row 1: Back + SNAPSHOT SCOPE + Budget Counter -->
      <div class="subnav-primary">
        <div class="subnav-left">
          <button
            type="button"
            class="subnav-btn back-always"
            onclick={() => (snapScopeOpen = false)}
            aria-label="Back to Live"
          >
            ←
          </button>
          <span class="subnav-title subnav-title-pad truncate">
            SNAPSHOT SCOPE
          </span>
        </div>
        <div class="subnav-actions">
          <div
            class="subnav-meter-cell"
            class:full={used >= limit}
            class:over={used > limit}
          >
            {used}/{limit}
          </div>
        </div>
      </div>

      <!-- Row 2: Contextual Hint + Budget Progress Bar -->
      <div class="scope-hint-row">
        <span class="scope-hint-text truncate">DOUBLE-TAP PARAMETER TO INCLUDE / EXCLUDE</span>
        <div class="scope-budget-bar">
          <div
            class="scope-budget-fill"
            class:over={used > limit}
            style:width="{Math.min(100, (used / Math.max(1, limit)) * 100)}%"
          ></div>
        </div>
      </div>
    </header>

    <section class="scope-wrap scroll-y">
      <div class="scope-panel">
        {#if snapParams.length === 0}
          <div class="scope-empty">
            No destination parameters yet. Add mappings or watch targets in <strong>
              CNTR
            </strong>.
          </div>
        {:else}
          <div class="scope-grid">
            {#each snapParams as sp (sp.key)}
              <button
                type="button"
                class="scope-row"
                class:excluded={sp.excluded}
                title="Double-tap to include / exclude from snapshots"
                onclick={() => handleScopeTap(sp.key)}
                onkeydown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    greipr.toggleSnapExcluded(sp.key);
                  }
                }}
              >
                <div class="scope-row-left">
                  <span class="scope-dot" class:on={!sp.excluded}></span>
                  <div class="scope-row-info">
                    <span class="scope-label">{formatScopeLabel(sp)}</span>
                    <span class="scope-meta">
                      {fullSectionLabel(sp.section)} · {fullParamLabel(sp.parameter_id)}{#if sp.is_watch}
                        • WATCH{/if}
                    </span>
                  </div>
                </div>
                <div class="scope-row-right">
                  <span class="tabular scope-val">{sp.formatted_val}</span>
                  <span class="scope-state">
                    {sp.excluded ? "EXCLUDED" : "INCLUDED"}
                  </span>
                </div>
              </button>
            {/each}
          </div>
        {/if}
      </div>
    </section>
  {:else}
    <!-- Row 1: Snapshots Header (SNAPSHOTS + gesture subtitle | CHANGE SCOPE) -->
    <header class="subnav">
      <div class="subnav-primary" class:is-safe-mode={!armed}>
        <div class="subnav-left">
          <div class="live-title-stack">
            <span class="subnav-title truncate">
              SNAPSHOTS{#if !armed}
                <span class="safe-txt"> · SAFE</span>
              {/if}
            </span>
            <span class="subnav-subtitle truncate">
              2×TAP LOAD · HOLD SAVE · DRAG ▼ MORPH
            </span>
          </div>
        </div>
        <div class="subnav-actions">
          <button
            type="button"
            class="subnav-btn scope-btn"
            onclick={() => (snapScopeOpen = true)}
            title="Choose which destination parameters are included in snapshots ({snap?.snap_param_count ??
              0}/{snap?.max_snap_params ?? 24})"
          >
            CHANGE SCOPE
          </button>
        </div>
      </div>
    </header>

    <!-- Live Performance Stage (Background 3-Color Bayer Shader + Pull-Down Snapshots + Centered 4-Row MRU HUD) -->
    <div class="live-stage" bind:this={stageEl}>
      <LiveVisualsCanvas
        mode={visualMode}
        values={visualValues}
        sourceNorm={visualSourceNorm}
        hitSeq={snap?.last_routed_seq ?? 0}
        active={!snapScopeOpen}
      />

      <!-- 5 Equal Pull-Down Snapshot Faders (LS | S1 | S2 | S3 | S4) -->
      <div class="snap-faders-row">
        {#each snapshots as slotInfo, idx (slotInfo.slot)}
          {@const filled = isSlotFilled(slotInfo)}
          {@const isSelected =
            slotInfo.slot === activeSlot && morphedSlot === null}
          {@const isPulled =
            filled && morphedSlot === slotInfo.slot && morphedPos > 0}
          {@const isDraggingThis = filled && draggingSlot === slotInfo.slot}
          {@const isHoldingThis = holdingSlot === slotInfo.slot}
          {@const pos =
            filled && morphedSlot === slotInfo.slot ? morphedPos : 0}
          {@const offsetPx = pos * maxTravel}
          {@const pct = Math.round(pos * 100)}
          {@const badgeLeft = idx === snapshots.length - 1}

          <div class="snap-col">
            <!-- Recessed Top Dock Ghost -->
            <div class="snap-dock slot-dock-{idx}" aria-hidden="true">
              <span class="dock-ghost-lbl">{slotInfo.label}</span>
            </div>

            <!-- Vertical Morph Track & Filled Ribbon -->
            <div
              class="snap-track"
              class:is-filled={filled}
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

            <!-- Movable Snapshot Button (Double-tap: Load | Hold: Save/Clear | Drag Down: Morph) -->
            <button
              type="button"
              class="snap-fader-btn slot-step-{idx}"
              class:filled
              class:selected={isSelected}
              class:pulled={isPulled}
              class:dragging={isDraggingThis}
              class:holding={isHoldingThis && holdProgress > 0}
              class:no-anim={isDraggingThis}
              style:transform="translateY({offsetPx}px)"
              onpointerdown={(e) => onSlotPointerDown(e, slotInfo)}
              onpointermove={(e) => onSlotPointerMove(e, slotInfo)}
              onpointerup={(e) => finishPointer(e, slotInfo, false)}
              onpointercancel={(e) => finishPointer(e, slotInfo, true)}
              onlostpointercapture={(e) => finishPointer(e, slotInfo, true)}
              oncontextmenu={(e) => e.preventDefault()}
              title={slotInfo.slot === 0
                ? filled
                  ? "Double-tap: load Last Sync • Drag down: morph"
                  : "Last Sync empty — run SYNC first"
                : filled
                  ? "Double-tap: load • Hold: overwrite/clear • Drag down: morph"
                  : "Empty slot — hold to capture snapshot"}
            >
              {#if isHoldingThis && holdProgress > 0}
                <span class="hold-fill" style:width="{holdProgress * 100}%"
                ></span>
              {/if}
              <span class="snap-btn-inner">
                <span class="slot-lbl">{slotInfo.label}</span>
                <span class="slot-dot" class:on={filled}></span>
              </span>
              {#if filled}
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
        {/each}
      </div>

      <!-- Centered 4-Row Recent Mappings Telemetry HUD -->
      <div class="live-canvas">
        {#if liveMru.length > 0}
          <div class="mru-hud" aria-label="Recent triggered mappings">
            {#each liveMru as item, idx (item.mapping_id)}
              {@const isLatest = idx === 0 && item.last_hit_ms > 0}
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

  /* Unified Flush Level-2 Subnav (emerald theme steps, 44px rows, fixed action widths) */
  .subnav {
    --subnav-row-h: 44px;
    --subnav-btn-w: 76px;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    z-index: 10;
  }

  @media (max-width: 440px) {
    .subnav {
      --subnav-btn-w: 66px;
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
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 0.08em;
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
    gap: 2px;
    padding: 4px 12px;
    min-width: 0;
    flex: 1 1 auto;
  }

  .subnav-subtitle {
    font-size: 8.5px;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: color-mix(in srgb, var(--section-accent) 55%, var(--fg-2));
    line-height: 1.1;
  }

  .safe-txt {
    color: var(--accent-red);
  }

  .subnav-actions {
    display: flex;
    align-items: stretch;
    gap: 0;
    flex-shrink: 0;
  }

  .subnav-btn {
    width: var(--subnav-btn-w);
    min-height: var(--subnav-row-h);
    height: 100%;
    padding: 0 4px;
    border: none;
    border-radius: 0;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.05em;
    color: var(--fg-0);
    white-space: nowrap;
    flex-shrink: 0;
  }

  @media (max-width: 440px) {
    .subnav-btn {
      font-size: 10px;
      letter-spacing: 0.03em;
    }
  }

  .subnav-btn:hover:not(:disabled) {
    filter: brightness(1.14);
  }

  .subnav-btn.back-always {
    width: 44px;
    padding: 0;
    background: #172102;
  }

  .subnav-btn.scope-btn {
    width: auto;
    padding: 0 12px;
    background: #1f2e03;
    color: var(--fg-0);
    font-weight: 800;
  }

  .subnav-meter-cell {
    width: var(--subnav-btn-w);
    min-height: var(--subnav-row-h);
    background: #172102;
    color: var(--section-accent);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.04em;
    font-variant-numeric: tabular-nums;
  }

  .subnav-meter-cell.full {
    background: #2a2604;
    color: var(--accent-amber);
  }

  .subnav-meter-cell.over {
    background: #35080b;
    color: #ff8a8f;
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
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 0.06em;
    color: #ffffff;
  }

  .mru-arrow {
    flex-shrink: 0;
    font-size: 10px;
    color: rgba(255, 255, 255, 0.55);
    line-height: 1;
  }

  .mru-dest-wrap {
    flex: 1 1 auto;
    min-width: 0;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 0.05em;
    color: #ffffff;
  }

  .mru-row.is-latest .mru-dest-wrap {
    color: var(--section-accent);
  }

  .mru-val {
    flex-shrink: 0;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 0.04em;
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

  /* Pull-Down Snapshot Faders Row */
  .snap-faders-row {
    position: relative;
    z-index: 6;
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 0;
    height: 48px;
    flex-shrink: 0;
  }

  .snap-col {
    position: relative;
    height: 48px;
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
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.08em;
    color: rgba(192, 254, 4, 0.24);
  }

  .snap-track {
    position: absolute;
    top: 48px;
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
    height: 48px;
    min-height: 48px;
    padding: 0 6px;
    border: none;
    border-radius: 0;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 0.08em;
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
      box-shadow 0.14s ease;
    will-change: transform;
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
    background: var(--section-accent);
    color: #000000;
  }

  .snap-fader-btn.pulled,
  .snap-fader-btn.dragging {
    background: var(--section-accent);
    color: #000000;
    box-shadow: 0 8px 22px rgba(0, 0, 0, 0.65);
  }

  .snap-fader-btn.holding {
    background: #2a2604;
    color: var(--fg-0);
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
    font-size: 9px;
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
    height: 48px;
    z-index: 7;
    display: inline-flex;
    align-items: center;
    padding: 0 8px;
    background: #141d02;
    color: var(--section-accent);
    font-size: 12px;
    font-weight: 900;
    letter-spacing: 0.06em;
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

  /* Snapshot Scope Subview */
  .scope-hint-row {
    position: relative;
    min-height: var(--subnav-row-h);
    background: #141d02;
    display: flex;
    align-items: center;
    padding: 0 12px;
  }

  .scope-hint-text {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #c9f25c;
  }

  .scope-budget-bar {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 3px;
    background: rgba(0, 0, 0, 0.35);
  }

  .scope-budget-fill {
    height: 100%;
    background: var(--section-accent);
    transition: width 0.15s ease;
  }

  .scope-budget-fill.over {
    background: var(--accent-red);
  }

  .scope-wrap {
    flex: 1;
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
    font-size: 12px;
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
    padding: 8px 10px;
    background: var(--bg-1);
    border: 1px solid var(--border-mid);
    border-radius: var(--radius-xs);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    text-align: left;
    transition:
      opacity 0.14s ease,
      border-color 0.12s ease;
  }

  .scope-row.excluded {
    opacity: 0.4;
    border-color: var(--border-subtle);
    border-style: dashed;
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
    font-size: 12px;
    font-weight: 700;
    color: var(--fg-0);
  }

  .scope-meta {
    font-size: 10px;
    color: var(--fg-2);
  }

  .scope-row-right {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
  }

  .scope-val {
    font-size: 12px;
    font-weight: 700;
    color: var(--fg-1);
  }

  .scope-state {
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 0.06em;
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
