<script lang="ts">
  import { greipr } from '@/state/greiprStore.svelte';
  import HoldButton from '@/components/HoldButton.svelte';
  import PrecisionSlider from '@/components/PrecisionSlider.svelte';
  import type { MruEntry } from '@/types/greipr';

  const snap = $derived(greipr.snapshot);
  const mru = $derived(snap?.mru ?? []);
  const snapshots = $derived(snap?.snapshots ?? []);
  const activeSlot = $derived(snap?.active_snap_slot ?? 1);
  const armed = $derived(snap?.config.armed ?? true);

  let focusedId = $state<number | null>(null);
  let snapSaveMode = $state(false);
  let morphPos = $state(0);

  const focusedEntry = $derived.by(() => {
    if (mru.length === 0) return null;
    if (focusedId !== null) {
      const found = mru.find((e) => e.mapping_id === focusedId);
      if (found) return found;
    }
    return mru[0];
  });

  function handleSnapTap(slot: number, filled: boolean) {
    if (slot === 0) {
      greipr.recallSnapshot(0);
      return;
    }
    greipr.selectSnapSlot(slot);
    if (snapSaveMode) {
      if (filled) {
        greipr.askConfirm({
          title: `OVERWRITE S${slot}?`,
          message: `Replace stored snapshot S${slot} with current Digitakt II parameter values?`,
          confirmLabel: 'OVERWRITE',
          onConfirm: () => {
            greipr.captureSnapshot(slot);
            snapSaveMode = false;
          },
        });
      } else {
        greipr.captureSnapshot(slot);
        snapSaveMode = false;
      }
    } else {
      greipr.recallSnapshot(slot);
    }
  }

  function handleSnapHold(slot: number, filled: boolean) {
    if (slot === 0) return;
    greipr.selectSnapSlot(slot);
    if (filled) {
      greipr.askConfirm({
        title: `SNAPSHOT S${slot}`,
        message: `Overwrite S${slot} with current values?`,
        confirmLabel: 'OVERWRITE',
        onConfirm: () => greipr.captureSnapshot(slot),
      });
    } else {
      greipr.captureSnapshot(slot);
    }
  }

  function handleClearSlot(slot: number) {
    if (slot < 1 || slot > 4) return;
    greipr.askConfirm({
      title: `CLEAR S${slot}?`,
      message: `Remove all stored values from snapshot S${slot}?`,
      confirmLabel: 'CLEAR',
      danger: true,
      onConfirm: () => greipr.clearSnapshot(slot),
    });
  }

  // Live Touch Slide directly on a telemetry card when TOUCH mode is enabled
  let activeDragIdx = $state<number | null>(null);
  let dragStartX = 0;
  let dragStartNorm = 0;

  function cardPointerDown(e: PointerEvent, entry: MruEntry) {
    focusedId = entry.mapping_id;
    if (!greipr.liveTouchMode) return;
    const el = e.currentTarget as HTMLElement;
    el.setPointerCapture(e.pointerId);
    activeDragIdx = entry.mapping_index;
    dragStartX = e.clientX;
    dragStartNorm = entry.norm ?? 0.5;
  }

  function cardPointerMove(e: PointerEvent, entry: MruEntry) {
    if (!greipr.liveTouchMode || activeDragIdx !== entry.mapping_index) return;
    const el = e.currentTarget as HTMLElement;
    const width = Math.max(80, el.getBoundingClientRect().width);
    const delta = (e.clientX - dragStartX) / width;
    const nextNorm = Math.max(0, Math.min(1, dragStartNorm + delta));
    greipr.touchSetMappingNorm(entry.mapping_index, nextNorm);
  }

  function cardPointerUp(e: PointerEvent) {
    if (activeDragIdx === null) return;
    activeDragIdx = null;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  }

  function openInCtrl(entry: MruEntry) {
    greipr.selectedMappingIdx = entry.mapping_index;
    greipr.setTab('CTRL');
  }

  function decayOpacity(entry: MruEntry): number {
    if (!snap || !entry.last_hit_ms) return 0;
    const age = Math.max(0, snap.now_ms - entry.last_hit_ms);
    if (age > 1800) return 0;
    return 1 - age / 1800;
  }
</script>

<div class="live-page">
  <!-- Top Stage Strip: Snapshots + Morph + Touch Lock -->
  <section class="stage-strip">
    <div class="snap-bar">
      <div class="snap-header">
        <span class="section-label">
          {#if !armed}
            <span class="safe-txt">SAFE MODE</span>
          {:else if snapSaveMode}
            <span class="amber-txt">TAP SLOT TO SAVE</span>
          {:else}
            SNAPSHOTS ({snap?.snap_param_count ?? 0}/{snap?.max_snap_params ?? 24})
          {/if}
        </span>
        <div class="snap-tools">
          <button
            type="button"
            class="compact"
            class:amber={snapSaveMode}
            onclick={() => (snapSaveMode = !snapSaveMode)}
          >
            {snapSaveMode ? 'CANCEL SAVE' : 'SAVE'}
          </button>
          <button
            type="button"
            class="compact"
            class:cyan={greipr.morphStripOpen}
            onclick={() => (greipr.morphStripOpen = !greipr.morphStripOpen)}
          >
            MORPH
          </button>
          <button
            type="button"
            class="compact"
            class:amber={greipr.liveTouchMode}
            onclick={() => greipr.setLiveTouchMode(!greipr.liveTouchMode)}
            title="Enable horizontal touch dragging on telemetry cards"
          >
            {greipr.liveTouchMode ? 'TOUCH ON' : 'LOCKED'}
          </button>
        </div>
      </div>

      <div class="snap-slots">
        {#each snapshots as slotInfo (slotInfo.slot)}
          {@const isSelected = slotInfo.slot === activeSlot}
          <HoldButton
            class="snap-pill {isSelected ? 'selected' : ''} {slotInfo.filled ? 'filled' : ''} {snapSaveMode && slotInfo.slot > 0 ? 'save-target' : ''}"
            holdMs={450}
            onTap={() => handleSnapTap(slotInfo.slot, slotInfo.filled)}
            onTrigger={() => handleSnapHold(slotInfo.slot, slotInfo.filled)}
            title={slotInfo.slot === 0 ? 'Last Sync snapshot (recall only)' : 'Tap: recall • Hold: save'}
          >
            <span class="slot-lbl">{slotInfo.label}</span>
            <span class="slot-dot" class:on={slotInfo.filled}></span>
          </HoldButton>
        {/each}
        {#if activeSlot > 0 && snapshots[activeSlot]?.filled}
          <button
            type="button"
            class="compact ghost clear-slot-btn"
            onclick={() => handleClearSlot(activeSlot)}
            title="Clear selected snapshot"
          >
            CLR S{activeSlot}
          </button>
        {/if}
      </div>
    </div>

    {#if greipr.morphStripOpen}
      <div class="morph-panel">
        <div class="morph-row">
          <PrecisionSlider
            label="MORPH -> S{activeSlot}"
            value={Math.round((snap?.morph.active ? snap.morph.pos : morphPos) * 100)}
            min={0}
            max={100}
            displayValue="{Math.round((snap?.morph.active ? snap.morph.pos : morphPos) * 100)}%"
            showSteppers={false}
            onchange={(v) => {
              morphPos = v / 100;
              greipr.setMorph(morphPos, activeSlot);
            }}
          />
          <button
            type="button"
            class="compact"
            onclick={() => {
              morphPos = 0;
              greipr.resetMorph();
            }}
          >
            RESET
          </button>
        </div>
      </div>
    {/if}
  </section>

  <!-- MRU-12 Telemetry Grid -->
  <section class="telemetry-wrap scroll-y">
    {#if mru.length === 0}
      <div class="empty-live">
        <div class="empty-title">NO MAPPINGS YET</div>
        <div class="empty-sub">
          Create a mapping in <strong>CTRL</strong> using 2-Way MIDI Learn, or import a
          <code>.lua</code> profile in <strong>PRFL</strong>.
        </div>
        <div class="empty-actions">
          <button type="button" class="primary" onclick={() => greipr.setTab('CTRL')}>
            + NEW MAPPING
          </button>
          <button type="button" onclick={() => greipr.setTab('PRFL')}>
            IMPORT .LUA
          </button>
        </div>
      </div>
    {:else}
      <div class="mru-grid">
        {#each mru as entry (entry.mapping_id)}
          {@const glow = decayOpacity(entry)}
          {@const isFocused = focusedEntry?.mapping_id === entry.mapping_id}
          {@const norm = entry.norm ?? 0}
          <div
            class="mru-card"
            class:focused={isFocused}
            class:touchable={greipr.liveTouchMode}
            class:dragging={activeDragIdx === entry.mapping_index}
            style:--glow={glow.toFixed(2)}
            role="button"
            tabindex="0"
            onpointerdown={(e) => cardPointerDown(e, entry)}
            onpointermove={(e) => cardPointerMove(e, entry)}
            onpointerup={cardPointerUp}
            onpointercancel={cardPointerUp}
            onclick={() => (focusedId = entry.mapping_id)}
            onkeydown={(e) => {
              if (e.key === 'Enter') openInCtrl(entry);
            }}
          >
            <div class="mru-top">
              <div class="mru-name">
                {#if entry.is_macro}
                  <span class="macro-tag">M{entry.macro_count}</span>
                {/if}
                <span class="truncate">{entry.label}</span>
              </div>
              <div class="mru-val tabular" class:pickup-wait={entry.waiting_pickup}>
                {#if entry.waiting_pickup}<span class="pck-q">?</span>{/if}
                {entry.formatted_val}
              </div>
            </div>

            <!-- Signature Greipr 1px Hairline Meter -->
            <div class="meter">
              <div class="meter-dots"></div>
              {#if entry.bipolar}
                <div class="meter-center"></div>
                {#if entry.norm !== null}
                  <div
                    class="meter-bar"
                    style:left="{Math.min(0.5, norm) * 100}%"
                    style:width="{Math.abs(norm - 0.5) * 100}%"
                  ></div>
                {/if}
              {:else if entry.norm !== null}
                <div class="meter-bar" style:left="0%" style:width="{norm * 100}%"></div>
              {/if}

              {#if entry.waiting_pickup && entry.anchor_norm !== null}
                <div class="anchor-tick" style:left="{entry.anchor_norm * 100}%"></div>
                <div class="tip-hollow" style:left="{norm * 100}%"></div>
              {:else if entry.norm !== null}
                <div class="tip-dot" style:left="{norm * 100}%"></div>
              {/if}
            </div>

            <div class="mru-sub">
              <span class="src-tag">{entry.source_compact}</span>
              {#if entry.is_macro}
                <span class="macro-preview truncate">{entry.target_preview}</span>
              {/if}
            </div>
          </div>
        {/each}
      </div>
    {/if}
  </section>

  <!-- Bottom Focus Inspector Strip -->
  {#if focusedEntry}
    <footer class="focus-bar">
      <div class="focus-info">
        <span class="pill">{focusedEntry.source_compact}</span>
        <span class="focus-arrow">→</span>
        <span class="focus-target truncate">{focusedEntry.target_preview || focusedEntry.label}</span>
      </div>
      <div class="focus-actions">
        <span class="focus-val tabular">{focusedEntry.formatted_val}</span>
        <button type="button" class="compact" onclick={() => openInCtrl(focusedEntry)}>
          EDIT
        </button>
      </div>
    </footer>
  {/if}
</div>

<style>
  .live-page {
    height: 100%;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .stage-strip {
    flex-shrink: 0;
    background: var(--bg-1);
    border-bottom: 1px solid var(--border-subtle);
    padding: 10px 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .snap-bar {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .snap-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
  }

  .safe-txt {
    color: var(--accent-red);
  }

  .amber-txt {
    color: var(--accent-amber);
  }

  .snap-tools {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
  }

  .snap-slots {
    display: flex;
    align-items: center;
    gap: 6px;
    overflow-x: auto;
    padding-bottom: 2px;
  }

  :global(.snap-pill) {
    flex: 1 1 0;
    min-width: 54px;
    max-width: 110px;
    min-height: 44px;
    padding: 6px 10px;
    font-weight: 700;
    letter-spacing: 0.06em;
    background: var(--bg-0);
    border: 1px solid var(--border-mid);
  }

  :global(.snap-pill.filled) {
    border-color: var(--fg-2);
    color: var(--fg-0);
  }

  :global(.snap-pill.selected) {
    background: var(--fg-0);
    color: var(--bg-0);
    border-color: var(--fg-0);
  }

  :global(.snap-pill.save-target) {
    border-color: var(--accent-amber);
    box-shadow: inset 0 0 0 1px rgba(245, 166, 35, 0.3);
  }

  .slot-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--border-mid);
  }

  .slot-dot.on {
    background: var(--accent-cyan);
  }

  :global(.snap-pill.selected) .slot-dot.on {
    background: var(--bg-0);
  }

  .clear-slot-btn {
    flex-shrink: 0;
    color: var(--fg-2);
  }

  .morph-panel {
    background: var(--bg-0);
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-sm);
    padding: 8px 10px;
  }

  .morph-row {
    display: flex;
    align-items: flex-end;
    gap: 8px;
  }

  .telemetry-wrap {
    flex: 1;
    padding: 12px;
  }

  .mru-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }

  @media (min-width: 720px) {
    .mru-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 10px;
    }
  }

  @media (min-width: 1120px) {
    .mru-grid {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }

  .mru-card {
    background: var(--bg-1);
    border: 1px solid color-mix(in srgb, var(--fg-0) calc(var(--glow, 0) * 45%), var(--border-subtle));
    border-radius: var(--radius-md);
    padding: 10px 11px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    cursor: pointer;
    user-select: none;
    transition: border-color 0.12s ease, background 0.12s ease;
    box-shadow: 0 0 calc(var(--glow, 0) * 14px) rgba(56, 189, 248, calc(var(--glow, 0) * 0.18));
  }

  .mru-card.focused {
    border-color: var(--fg-1);
    background: var(--bg-2);
  }

  .mru-card.touchable {
    touch-action: none;
    cursor: ew-resize;
  }

  .mru-card.dragging {
    border-color: var(--accent-amber);
  }

  .mru-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
  }

  .mru-name {
    display: flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    font-size: 12px;
    font-weight: 600;
    color: var(--fg-0);
  }

  .macro-tag {
    flex-shrink: 0;
    font-size: 9px;
    font-weight: 800;
    padding: 1px 4px;
    border-radius: 3px;
    background: var(--fg-0);
    color: var(--bg-0);
  }

  .mru-val {
    flex-shrink: 0;
    font-size: 13px;
    font-weight: 700;
    color: var(--fg-0);
  }

  .mru-val.pickup-wait {
    color: var(--accent-amber);
  }

  .pck-q {
    margin-right: 2px;
  }

  .meter {
    position: relative;
    height: 14px;
    display: flex;
    align-items: center;
  }

  .meter-dots {
    width: 100%;
    height: 1px;
    background-image: linear-gradient(to right, var(--border-strong) 40%, transparent 40%);
    background-size: 4px 1px;
  }

  .meter-center {
    position: absolute;
    left: 50%;
    top: 2px;
    bottom: 2px;
    width: 1px;
    background: var(--fg-3);
  }

  .meter-bar {
    position: absolute;
    height: 2px;
    background: color-mix(in srgb, var(--accent-cyan) calc(var(--glow, 0) * 60%), var(--fg-0));
  }

  .tip-dot {
    position: absolute;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    transform: translateX(-50%);
    background: var(--fg-0);
    box-shadow: 0 0 8px rgba(255, 255, 255, 0.45);
  }

  .tip-hollow {
    position: absolute;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    transform: translateX(-50%);
    background: var(--bg-0);
    border: 2px solid var(--accent-amber);
  }

  .anchor-tick {
    position: absolute;
    top: 1px;
    bottom: 1px;
    width: 2px;
    transform: translateX(-50%);
    background: var(--fg-0);
  }

  .mru-sub {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    font-size: 10px;
    color: var(--fg-2);
    min-width: 0;
  }

  .src-tag {
    flex-shrink: 0;
    color: var(--fg-2);
  }

  .macro-preview {
    color: var(--fg-3);
    text-align: right;
  }

  .truncate {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .focus-bar {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 8px 12px;
    background: var(--bg-1);
    border-top: 1px solid var(--border-subtle);
  }

  .focus-info {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    font-size: 12px;
  }

  .focus-arrow {
    color: var(--fg-3);
  }

  .focus-target {
    color: var(--fg-1);
    font-weight: 600;
  }

  .focus-actions {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
  }

  .focus-val {
    font-weight: 700;
    color: var(--fg-0);
  }

  .empty-live {
    height: 100%;
    min-height: 260px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 12px;
    padding: 24px;
    max-width: 420px;
    margin: 0 auto;
  }

  .empty-title {
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 0.08em;
  }

  .empty-sub {
    font-size: 12px;
    color: var(--fg-2);
    line-height: 1.6;
  }

  .empty-actions {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    justify-content: center;
    margin-top: 4px;
  }
</style>
