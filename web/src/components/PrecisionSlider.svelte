<script lang="ts">
  interface Props {
    label?: string;
    value: number;
    min: number;
    max: number;
    step?: number;
    displayValue?: string;
    bipolar?: boolean;
    showSteppers?: boolean;
    disabled?: boolean;
    onchange: (val: number) => void;
  }

  let {
    label = '',
    value,
    min,
    max,
    step = 1,
    displayValue,
    bipolar = false,
    showSteppers = true,
    disabled = false,
    onchange,
  }: Props = $props();

  let trackEl: HTMLDivElement | null = $state(null);
  let dragging = $state(false);
  let fineMode = $state(false);
  let dragStartX = 0;
  let dragStartY = 0;
  let dragStartVal = 0;

  const span = $derived(Math.max(1e-6, max - min));
  const norm = $derived(Math.max(0, Math.min(1, (value - min) / span)));

  function clampStep(v: number): number {
    const stepped = Math.round((v - min) / step) * step + min;
    return Math.max(min, Math.min(max, stepped));
  }

  function onPointerDown(e: PointerEvent) {
    if (disabled || !trackEl) return;
    e.preventDefault();
    trackEl.setPointerCapture(e.pointerId);
    dragging = true;
    fineMode = false;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragStartVal = value;
  }

  function onPointerMove(e: PointerEvent) {
    if (!dragging || !trackEl) return;
    const rect = trackEl.getBoundingClientRect();
    const width = Math.max(40, rect.width);
    const dx = e.clientX - dragStartX;
    const dy = Math.abs(e.clientY - dragStartY);
    // Pro-audio precision drag: pulling finger vertically away slows sensitivity to 0.25x
    const isFine = dy > 36;
    fineMode = isFine;
    const scale = isFine ? 0.25 : 1.0;
    const deltaVal = (dx / width) * span * scale;
    const next = clampStep(dragStartVal + deltaVal);
    if (next !== value) onchange(next);
  }

  function onPointerUp(e: PointerEvent) {
    if (!dragging) return;
    dragging = false;
    fineMode = false;
    try {
      trackEl?.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  }

  function nudge(dir: number) {
    if (disabled) return;
    const next = clampStep(value + dir * step);
    if (next !== value) onchange(next);
  }
</script>

<div class="pslider" class:disabled class:dragging>
  {#if label || displayValue !== undefined}
    <div class="pslider-head">
      <span class="section-label">{label}</span>
      <span class="pslider-val tabular">
        {#if fineMode}<span class="fine-tag">FINE</span>{/if}
        {displayValue ?? value}
      </span>
    </div>
  {/if}
  <div class="pslider-row">
    {#if showSteppers}
      <button type="button" class="step-btn" disabled={disabled || value <= min} onclick={() => nudge(-1)} aria-label="Decrease">
        −
      </button>
    {/if}
    <div
      bind:this={trackEl}
      class="track"
      role="slider"
      tabindex="0"
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      onpointerdown={onPointerDown}
      onpointermove={onPointerMove}
      onpointerup={onPointerUp}
      onpointercancel={onPointerUp}
      onkeydown={(e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); nudge(1); }
        if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); nudge(-1); }
      }}
    >
      <div class="rail"></div>
      {#if bipolar}
        <div class="center-tick"></div>
        <div
          class="fill"
          style:left="{Math.min(0.5, norm) * 100}%"
          style:width="{Math.abs(norm - 0.5) * 100}%"
        ></div>
      {:else}
        <div class="fill" style:left="0%" style:width="{norm * 100}%"></div>
      {/if}
      <div class="thumb" style:left="{norm * 100}%"></div>
    </div>
    {#if showSteppers}
      <button type="button" class="step-btn" disabled={disabled || value >= max} onclick={() => nudge(1)} aria-label="Increase">
        +
      </button>
    {/if}
  </div>
</div>

<style>
  .pslider {
    display: flex;
    flex-direction: column;
    gap: 5px;
    width: 100%;
  }

  .pslider.disabled {
    opacity: 0.45;
  }

  .pslider-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .pslider-val {
    font-size: var(--text-sm);
    font-weight: 700;
    color: var(--fg-0);
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .fine-tag {
    font-size: var(--text-sm);
    padding: 1px 4px;
    border-radius: 0;
    background: var(--accent-cyan-bg);
    color: var(--accent-cyan);
    border: 1px solid var(--accent-cyan);
  }

  .pslider-row {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .step-btn {
    width: 36px;
    min-width: 36px;
    height: 36px;
    min-height: 36px;
    padding: 0;
    font-size: var(--text-lg);
    font-weight: 700;
  }

  .track {
    position: relative;
    flex: 1;
    height: 38px;
    display: flex;
    align-items: center;
    touch-action: none;
    cursor: ew-resize;
    padding: 0 8px;
    background: var(--bg-0);
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-sm);
  }

  .dragging .track {
    border-color: var(--fg-1);
  }

  .rail {
    position: relative;
    width: 100%;
    height: 2px;
    background: var(--border-mid);
  }

  .center-tick {
    position: absolute;
    left: 50%;
    top: 8px;
    bottom: 8px;
    width: 1px;
    background: var(--border-strong);
    pointer-events: none;
  }

  .fill {
    position: absolute;
    height: 3px;
    background: var(--fg-0);
    pointer-events: none;
  }

  .thumb {
    position: absolute;
    width: 14px;
    height: 22px;
    transform: translateX(-50%);
    background: var(--fg-0);
    border: 2px solid var(--bg-0);
    border-radius: 0;
    pointer-events: none;
    box-shadow: 0 0 0 1px var(--border-strong);
  }

  .dragging .thumb {
    background: var(--accent-cyan);
  }
</style>
