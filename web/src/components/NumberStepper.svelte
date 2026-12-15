<script lang="ts">
  import { onDestroy } from 'svelte';
  import { greipr } from '@/state/greiprStore.svelte';
  import type { Dt2ParamDef } from '@/types/greipr';

  interface Props {
    label: string;
    value: number;
    min: number;
    max: number;
    step?: number;
    digits?: number;
    disabled?: boolean;
    guidedParam?: Dt2ParamDef | null;
    formatValue?: (val: number) => string;
    onchange: (val: number) => void;
  }

  let {
    label,
    value,
    min,
    max,
    step = 1,
    digits = Math.max(3, String(Math.max(Math.abs(min), Math.abs(max))).length),
    disabled = false,
    guidedParam = null,
    formatValue = undefined,
    onchange,
  }: Props = $props();

  const isSigned = $derived(min < 0);
  const clamped = $derived(Math.max(min, Math.min(max, Math.round(value))));
  const signChar = $derived(
    !isSigned ? '' : clamped < 0 ? '−' : clamped > 0 ? '+' : ' ',
  );
  const formatted = $derived(String(Math.abs(clamped)).padStart(digits, '0'));

  // Mechanical odometer counter state (per-digit roll animation on changed digits only)
  let rollDir = $state<'up' | 'down' | 'none'>('none');
  let rollKeys = $state<number[]>([]);
  let lastNum = Number.NaN;
  let lastFormatted = '';

  $effect(() => {
    const curStr = formatted;
    const curNum = clamped;
    if (lastFormatted === '' || lastFormatted.length !== curStr.length) {
      rollKeys = Array.from({ length: curStr.length }, () => 0);
      rollDir = 'none';
      lastFormatted = curStr;
      lastNum = curNum;
      return;
    }
    if (curStr !== lastFormatted) {
      rollDir = curNum >= lastNum ? 'up' : 'down';
      const next = rollKeys.slice();
      for (let i = 0; i < curStr.length; i++) {
        if (curStr[i] !== lastFormatted[i]) {
          next[i] = (next[i] ?? 0) + 1;
        }
      }
      rollKeys = next;
      lastFormatted = curStr;
      lastNum = curNum;
    }
  });

  const digitCells = $derived.by(() => {
    const chars = formatted.split('');
    let seenNonZero = false;
    return chars.map((ch, idx) => {
      const isLast = idx === chars.length - 1;
      if (ch !== '0') seenNonZero = true;
      const isLeadingZero = !seenNonZero && !isLast && ch === '0';
      return { ch, isLeadingZero, key: rollKeys[idx] ?? 0 };
    });
  });

  function emit(nextVal: number) {
    const c = Math.max(min, Math.min(max, Math.round(nextVal)));
    if (c !== clamped) {
      onchange(c);
    }
  }

  // +/- hold repeat
  let repeatDelay: ReturnType<typeof setTimeout> | null = null;
  let repeatInterval: ReturnType<typeof setInterval> | null = null;

  function stopRepeat() {
    if (repeatDelay) {
      clearTimeout(repeatDelay);
      repeatDelay = null;
    }
    if (repeatInterval) {
      clearInterval(repeatInterval);
      repeatInterval = null;
    }
  }

  function startStepHold(delta: number, e: PointerEvent) {
    if (disabled) return;
    e.preventDefault();
    e.stopPropagation();
    emit(clamped + delta * step);
    stopRepeat();
    repeatDelay = setTimeout(() => {
      repeatInterval = setInterval(() => {
        emit(clamped + delta * step);
      }, 65);
    }, 320);
  }

  // Press-and-drag scrubbing on the number readout; short tap opens full-stage OrthoNumpad
  let pointerActive = false;
  let scrubbing = $state(false);
  let scrubDir = $state<'up' | 'down' | null>(null);
  let suppressNextClick = false;
  let startX = 0;
  let startY = 0;
  let startVal = 0;
  let activePointerId = -1;

  function openKeypad() {
    if (disabled) return;
    greipr.openNumpad({
      title: label,
      value: clamped,
      min,
      max,
      digits,
      guidedParam,
      formatValue,
      onConfirm: (val) => emit(val),
    });
  }

  const pxPerStep = $derived.by(() => {
    const span = Math.max(1, (max - min) / Math.max(1, step));
    if (span <= 20) return 14;
    if (span <= 160) return 5.5;
    return 1.5;
  });

  function onNumPointerDown(e: PointerEvent) {
    if (disabled) return;
    if ((e.target as HTMLElement | null)?.closest('button')) return;
    pointerActive = true;
    scrubbing = false;
    suppressNextClick = false;
    scrubDir = null;
    startX = e.clientX;
    startY = e.clientY;
    startVal = clamped;
    activePointerId = e.pointerId;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }

  function onNumPointerMove(e: PointerEvent) {
    if (!pointerActive || e.pointerId !== activePointerId) return;
    const dx = e.clientX - startX;
    const dy = startY - e.clientY; // drag up or right = increase
    const combined = Math.abs(dy) >= Math.abs(dx) ? dy : dx;
    if (!scrubbing && Math.hypot(dx, dy) >= 6) {
      scrubbing = true;
      suppressNextClick = true;
    }
    if (!scrubbing) return;
    const span = (max - min) / Math.max(1, step);
    const accel = span > 500 && Math.abs(combined) > 80 ? 3 : 1;
    const steps = Math.trunc((combined / pxPerStep) * accel);
    const target = Math.max(min, Math.min(max, startVal + steps * step));
    if (target !== clamped) {
      scrubDir = target > clamped ? 'up' : 'down';
      emit(target);
    }
  }

  function onNumPointerUp(e: PointerEvent) {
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

  function onCardClick(e: MouseEvent) {
    if (disabled) return;
    if ((e.target as HTMLElement | null)?.closest('button')) return;
    if (suppressNextClick) {
      suppressNextClick = false;
      return;
    }
    openKeypad();
  }

  function onNumPointerCancel(e: PointerEvent) {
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

  onDestroy(() => {
    stopRepeat();
  });
</script>

<div
  class="stepper-card"
  class:scrubbing
  class:disabled
  role="button"
  tabindex={disabled ? -1 : 0}
  aria-disabled={disabled}
  aria-label={disabled ? `${label}: disabled` : `${label}: ${formatted}. Tap for keypad or drag to adjust.`}
  title={disabled ? `${label} unavailable for current type` : 'Tap for keypad • Drag up/down or left/right to adjust'}
  onpointerdown={onNumPointerDown}
  onpointermove={onNumPointerMove}
  onpointerup={onNumPointerUp}
  onpointercancel={onNumPointerCancel}
  onlostpointercapture={onNumPointerCancel}
  onclick={onCardClick}
  oncontextmenu={(e) => e.preventDefault()}
  onkeydown={(e) => {
    if (disabled) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openKeypad();
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
      e.preventDefault();
      emit(clamped + step);
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
      e.preventDefault();
      emit(clamped - step);
    }
  }}
>
  <div class="stepper-inner">
    <button
      type="button"
      class="step-btn step-dec"
      disabled={disabled || clamped <= min}
      aria-label="Decrease {label}"
      onpointerdown={(e) => startStepHold(-1, e)}
      onpointerup={stopRepeat}
      onpointerleave={stopRepeat}
      onpointercancel={stopRepeat}
      oncontextmenu={(e) => e.preventDefault()}
    >
      −
    </button>

    <div class="stepper-center">
      <span class="vert-arrow" class:lit={scrubbing && scrubDir === 'up'} aria-hidden="true">▴</span>

      <div class="value-stack">
        <span class="odometer tabular" class:compact-digits={digits >= 4 || isSigned}>
          {#if isSigned}
            <span class="sign-char" class:dim={clamped === 0}>{signChar}</span>
          {/if}
          {#each digitCells as cell, i (i)}
            <span class="digit-slot">
              {#key cell.key}
                <span
                  class="digit-char"
                  class:dim={cell.isLeadingZero}
                  class:roll-up={rollDir === 'up' && cell.key > 0}
                  class:roll-down={rollDir === 'down' && cell.key > 0}
                >
                  {cell.ch}
                </span>
              {/key}
            </span>
          {/each}
        </span>

        <span class="stepper-label truncate">{label}</span>
      </div>

      <span class="vert-arrow" class:lit={scrubbing && scrubDir === 'down'} aria-hidden="true">▾</span>
    </div>

    <button
      type="button"
      class="step-btn step-inc"
      disabled={disabled || clamped >= max}
      aria-label="Increase {label}"
      onpointerdown={(e) => startStepHold(1, e)}
      onpointerup={stopRepeat}
      onpointerleave={stopRepeat}
      onpointercancel={stopRepeat}
      oncontextmenu={(e) => e.preventDefault()}
    >
      +
    </button>
  </div>
</div>

<style>
  .stepper-card {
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

  .stepper-inner {
    flex: 1 1 auto;
    width: 100%;
    min-width: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 clamp(4px, 4cqi, 18px);
    gap: clamp(2px, 3cqi, 12px);
  }

  .stepper-card:not(.disabled)::after {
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
    .stepper-card:hover:not(.disabled) {
      background: var(--surface-control-hover);
    }

    .stepper-card:hover:not(.disabled)::after {
      border-color: transparent transparent var(--section-accent) transparent;
    }

    .step-btn:hover:not(:disabled) {
      filter: brightness(1.18);
      color: var(--fg-0);
    }
  }

  .stepper-card.scrubbing {
    background: var(--section-tint);
  }

  .stepper-card.scrubbing::after {
    border-color: transparent transparent var(--section-accent) transparent;
  }

  .stepper-card.disabled {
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

  .stepper-card.disabled .step-btn {
    background-image: none !important;
    opacity: 0.45;
  }

  .step-btn {
    width: clamp(24px, 19cqi, 46px);
    height: clamp(24px, 19cqi, 46px);
    min-height: 0;
    padding: 0;
    border: none;
    border-radius: 50%;
    flex-shrink: 0;
    font-size: clamp(16px, 11cqi, 24px);
    font-weight: 800;
    line-height: 1;
    color: var(--fg-1);
    cursor: pointer;
    touch-action: none;
  }

  .step-dec {
    background: color-mix(in srgb, var(--surface-control) 82%, #ffffff);
  }

  .step-inc {
    background: color-mix(in srgb, var(--surface-control) 74%, #ffffff);
  }

  .step-btn:active:not(:disabled) {
    transform: none;
    background: var(--section-accent);
    color: var(--section-on-accent);
  }

  .stepper-center {
    flex: 1 1 auto;
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: var(--stack-gap);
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

  .stepper-card.scrubbing .vert-arrow {
    opacity: 0.9;
  }

  .vert-arrow.lit {
    color: var(--section-accent);
    opacity: 1;
    transform: scale(1.2);
  }

  .odometer {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.143em;
    font-size: var(--val-size);
    font-weight: 900;
    letter-spacing: 0;
    line-height: 1;
  }

  .odometer.compact-digits {
    font-size: clamp(13px, 10.5cqi, 24px);
    gap: 0.143em;
  }

  .sign-char {
    display: inline-block;
    width: 0.667em;
    text-align: center;
    color: var(--fg-0);
  }

  .sign-char.dim {
    color: var(--fg-3);
  }

  .stepper-label {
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

  .digit-slot {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 0.667em;
    height: 1em;
    overflow: hidden;
    position: relative;
  }

  .digit-char {
    display: inline-block;
    color: var(--fg-0);
    will-change: transform, opacity;
  }

  .digit-char.dim {
    color: var(--fg-3);
  }

  .digit-char.roll-up {
    animation: digitRollUp 115ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .digit-char.roll-down {
    animation: digitRollDown 115ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  @keyframes digitRollUp {
    from {
      transform: translateY(62%);
      opacity: 0.25;
    }
    to {
      transform: translateY(0%);
      opacity: 1;
    }
  }

  @keyframes digitRollDown {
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
