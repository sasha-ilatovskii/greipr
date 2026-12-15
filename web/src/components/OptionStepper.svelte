<script lang="ts">
  import { greipr, type SelectOption } from '@/state/greiprStore.svelte';

  interface Props {
    label: string;
    value: string;
    options: SelectOption[];
    disabled?: boolean;
    onchange: (val: string) => void;
  }

  let { label, value, options, disabled = false, onchange }: Props = $props();

  const currentIdx = $derived.by(() => {
    const idx = options.findIndex((o) => o.value === value);
    return idx >= 0 ? idx : 0;
  });

  const currentOption = $derived<SelectOption | null>(options[currentIdx] ?? options[0] ?? null);
  const currentCode = $derived(currentOption?.code ?? '----');

  // Vertical counter-roll animation when switching options
  let rollDir = $state<'up' | 'down' | 'none'>('none');
  let rollKey = $state(0);
  let lastIdx = -1;
  let lastCode = '';

  $effect(() => {
    const idx = currentIdx;
    const code = currentCode;
    if (lastCode === '') {
      lastIdx = idx;
      lastCode = code;
      rollDir = 'none';
      return;
    }
    if (code !== lastCode) {
      rollDir = idx >= lastIdx ? 'up' : 'down';
      rollKey += 1;
      lastIdx = idx;
      lastCode = code;
    }
  });

  function emitIdx(nextIdx: number) {
    if (disabled || options.length === 0) return;
    const c = Math.max(0, Math.min(options.length - 1, nextIdx));
    const opt = options[c];
    if (opt && opt.value !== value) {
      onchange(opt.value);
    }
  }

  function openList() {
    if (disabled || options.length === 0) return;
    greipr.openSelect({
      title: label,
      value,
      options,
      onSelect: (val) => {
        if (val !== value) onchange(val);
      },
    });
  }

  // Drag scrubbing across the entire 2:1 card; short tap opens OrthoSelect
  let pointerActive = false;
  let scrubbing = $state(false);
  let scrubDir = $state<'up' | 'down' | null>(null);
  let suppressNextClick = false;
  let startX = 0;
  let startY = 0;
  let startIdx = 0;
  let activePointerId = -1;

  const PX_PER_STEP = 22;

  function onPointerDown(e: PointerEvent) {
    if (disabled) return;
    pointerActive = true;
    scrubbing = false;
    suppressNextClick = false;
    scrubDir = null;
    startX = e.clientX;
    startY = e.clientY;
    startIdx = currentIdx;
    activePointerId = e.pointerId;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: PointerEvent) {
    if (!pointerActive || e.pointerId !== activePointerId) return;
    const dx = e.clientX - startX;
    const dy = startY - e.clientY; // drag up or right = next option
    const combined = Math.abs(dy) >= Math.abs(dx) ? dy : dx;
    if (!scrubbing && Math.hypot(dx, dy) >= 6) {
      scrubbing = true;
      suppressNextClick = true;
    }
    if (!scrubbing) return;
    const steps = Math.trunc(combined / PX_PER_STEP);
    const target = Math.max(0, Math.min(options.length - 1, startIdx + steps));
    if (target !== currentIdx) {
      scrubDir = target > currentIdx ? 'up' : 'down';
      emitIdx(target);
    }
  }

  function onPointerUp(e: PointerEvent) {
    if (!pointerActive || e.pointerId !== activePointerId) return;
    const el = e.currentTarget as HTMLElement;
    if (el.hasPointerCapture?.(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }
    const wasScrub = scrubbing;
    pointerActive = false;
    scrubbing = false;
    scrubDir = null;
    activePointerId = -1;
    if (wasScrub) el.blur();
  }

  function onCardClick() {
    if (disabled) return;
    if (suppressNextClick) {
      suppressNextClick = false;
      return;
    }
    openList();
  }

  function onPointerCancel(e: PointerEvent) {
    const el = e.currentTarget as HTMLElement;
    if (activePointerId >= 0 && el.hasPointerCapture?.(activePointerId)) {
      el.releasePointerCapture(activePointerId);
    }
    pointerActive = false;
    scrubbing = false;
    scrubDir = null;
    activePointerId = -1;
    el.blur();
  }
</script>

<div
  class="option-card"
  class:scrubbing
  class:disabled
  role="button"
  tabindex={disabled ? -1 : 0}
  aria-disabled={disabled}
  aria-label={disabled ? `${label}: disabled` : `${label}: ${currentOption?.label ?? currentCode}. Tap for list or drag to switch.`}
  title={disabled ? `${label} unavailable` : 'Tap for list • Drag up/down or left/right to switch'}
  onpointerdown={onPointerDown}
  onpointermove={onPointerMove}
  onpointerup={onPointerUp}
  onpointercancel={onPointerCancel}
  onlostpointercapture={onPointerCancel}
  onclick={onCardClick}
  oncontextmenu={(e) => e.preventDefault()}
  onkeydown={(e) => {
    if (disabled) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openList();
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
      e.preventDefault();
      emitIdx(currentIdx + 1);
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
      e.preventDefault();
      emitIdx(currentIdx - 1);
    }
  }}
>
  <div class="option-inner">
    <span class="vert-arrow" class:lit={scrubbing && scrubDir === 'up'} aria-hidden="true">▴</span>

    <div class="value-stack">
      <span class="code-slot">
        {#key rollKey}
          <span
            class="code-val tabular"
            class:roll-up={rollDir === 'up' && rollKey > 0}
            class:roll-down={rollDir === 'down' && rollKey > 0}
          >
            {currentCode}
          </span>
        {/key}
      </span>

      <span class="option-label truncate">{label}</span>
    </div>

    <span class="vert-arrow" class:lit={scrubbing && scrubDir === 'down'} aria-hidden="true">▾</span>
  </div>
</div>

<style>
  .option-card {
    --val-size: clamp(calc(var(--px) * 12), 13cqi, calc(var(--px) * 23));
    --lbl-size: calc(var(--val-size) * 0.5);
    --stack-gap: calc(var(--val-size) * 0.25);
    position: relative;
    width: 100%;
    aspect-ratio: 2 / 1;
    container-type: inline-size;
    background: var(--surface-control);
    border: none;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05);
    display: flex;
    padding: 0;
    cursor: ns-resize;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
    outline: none;
    transition: background 0.12s ease;
    min-width: 0;
  }

  .option-inner {
    flex: 1 1 auto;
    width: 100%;
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 0 clamp(6px, 6cqi, 24px);
    gap: var(--stack-gap);
  }

  .option-card:not(.disabled)::after {
    content: '';
    position: absolute;
    right: 4px;
    bottom: 4px;
    width: 0;
    height: 0;
    border-style: solid;
    border-width: 0 0 6px 6px;
    border-color: transparent transparent #585858 transparent;
    pointer-events: none;
    transition: border-color 0.12s ease;
  }

  @media (hover: hover) and (pointer: fine) {
    .option-card:hover:not(.disabled) {
      background: var(--surface-control-hover);
    }

    .option-card:hover:not(.disabled)::after {
      border-color: transparent transparent var(--section-accent) transparent;
    }
  }

  .option-card.scrubbing {
    background: var(--section-tint);
  }

  .option-card.scrubbing::after {
    border-color: transparent transparent var(--section-accent) transparent;
  }

  .option-card.disabled {
    opacity: 0.48;
    cursor: not-allowed;
    background-color: #101010;
    background-image: repeating-linear-gradient(
      -45deg,
      rgba(255, 255, 255, 0.06) 0px,
      rgba(255, 255, 255, 0.06) 3px,
      rgba(0, 0, 0, 0.28) 3px,
      rgba(0, 0, 0, 0.28) 6px
    );
  }

  .value-stack {
    max-width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: var(--stack-gap);
  }

  .vert-arrow {
    font-size: clamp(calc(var(--px) * 9), 10.5cqi, calc(var(--px) * 18));
    line-height: 0.72;
    color: #646464;
    opacity: 0.8;
    transition: color 0.1s ease, opacity 0.1s ease, transform 0.1s ease;
  }

  .option-card.scrubbing .vert-arrow {
    opacity: 0.9;
  }

  .vert-arrow.lit {
    color: var(--section-accent);
    opacity: 1;
    transform: scale(1.2);
  }

  .code-slot {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: 1em;
    font-size: var(--val-size);
    overflow: hidden;
    max-width: 100%;
  }

  .code-val {
    display: inline-block;
    font-weight: 900;
    letter-spacing: 0.143em;
    padding-inline-start: 0.143em;
    line-height: 1;
    color: var(--fg-0);
    will-change: transform, opacity;
  }

  .code-val.roll-up {
    animation: optRollUp 115ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .code-val.roll-down {
    animation: optRollDown 115ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .option-label {
    max-width: 100%;
    font-size: var(--lbl-size);
    font-weight: 700;
    letter-spacing: 0.071em;
    padding-inline-start: 0.071em;
    color: var(--fg-2);
    text-transform: uppercase;
    line-height: 1;
  }

  .truncate {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  @keyframes optRollUp {
    from {
      transform: translateY(62%);
      opacity: 0.25;
    }
    to {
      transform: translateY(0%);
      opacity: 1;
    }
  }

  @keyframes optRollDown {
    from {
      transform: translateY(-62%);
      opacity: 0.25;
    }
    to {
      transform: translateY(0%);
      opacity: 1;
    }
  }
</style>
