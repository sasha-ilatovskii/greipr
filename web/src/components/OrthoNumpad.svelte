<script lang="ts">
  import { onMount, onDestroy } from "svelte";
  import { greipr } from "@/state/greiprStore.svelte";
  import ScrollArea from "@/components/ScrollArea.svelte";
  import type { Dt2ParamDef } from "@/types/greipr";

  interface Props {
    title: string;
    value: number;
    min: number;
    max: number;
    digits?: number;
    guidedParam?: Dt2ParamDef | null;
    formatValue?: (val: number) => string;
    onConfirm: (val: number) => void;
    onCancel: () => void;
  }

  let {
    title,
    value,
    min,
    max,
    digits = Math.max(3, String(Math.max(Math.abs(min), Math.abs(max))).length),
    guidedParam = null,
    formatValue = undefined,
    onConfirm,
    onCancel,
  }: Props = $props();

  const isSigned = $derived(min < 0);
  const machines = $derived(guidedParam?.machines ?? []);
  const hasGuided = $derived(machines.length > 0);
  let activeMode = $state<"numpad" | "guided">("numpad");
  let selectedMachineIdx = $state(0);
  const activeMachine = $derived(machines[selectedMachineIdx] ?? null);

  // "fresh" mode: first digit typed replaces initial value; Backspace edits current digits directly
  let raw = $state("");
  let sign = $state<1 | -1>(1);
  let fresh = $state(true);

  const maxDigits = $derived(
    Math.max(digits, String(Math.max(Math.abs(min), Math.abs(max))).length),
  );

  $effect(() => {
    const c = Math.max(min, Math.min(max, Math.round(value)));
    sign = c < 0 ? -1 : 1;
    raw = String(Math.abs(c));
    fresh = true;
    activeMode = "numpad";
    selectedMachineIdx = 0;
  });

  const parsed = $derived.by(() => {
    if (raw.length === 0) return null;
    const mag = Number(raw);
    if (!Number.isFinite(mag)) return null;
    return mag === 0 ? 0 : sign * mag;
  });

  const effMin = $derived(
    activeMode === "guided" && activeMachine && !activeMachine.na
      ? activeMachine.min
      : min,
  );
  const effMax = $derived(
    activeMode === "guided" && activeMachine && !activeMachine.na
      ? activeMachine.max
      : max,
  );

  const inRange = $derived(
    parsed !== null &&
      Number.isFinite(parsed) &&
      parsed >= effMin &&
      parsed <= effMax,
  );
  const currentClamped = $derived(
    parsed !== null && Number.isFinite(parsed)
      ? Math.max(effMin, Math.min(effMax, Math.round(parsed)))
      : effMin,
  );

  const formattedHint = $derived.by(() => {
    if (activeMode === "guided" && guidedParam && activeMachine) {
      return greipr.formatParamValue(guidedParam.id, currentClamped, activeMachine.machine);
    }
    if (formatValue) {
      const f = formatValue(currentClamped);
      if (f !== String(currentClamped)) return f;
    }
    return null;
  });

  // Per-digit odometer roll animation
  let rollDir = $state<"up" | "down" | "none">("none");
  let rollKeys = $state<number[]>([]);
  let lastNum = Number.NaN;
  let lastDisplayStr = "";

  const displayStr = $derived.by(() => {
    const src = raw.length > 0 ? raw : "";
    const padCount = Math.max(0, digits - src.length);
    return "0".repeat(padCount) + src;
  });

  $effect(() => {
    const curStr = displayStr;
    const curNum = parsed ?? 0;
    if (lastDisplayStr === "" || lastDisplayStr.length !== curStr.length) {
      rollKeys = Array.from({ length: curStr.length }, () => 0);
      rollDir = "none";
      lastDisplayStr = curStr;
      lastNum = curNum;
      return;
    }
    if (curStr !== lastDisplayStr) {
      rollDir = curNum >= lastNum ? "up" : "down";
      const next = rollKeys.slice();
      for (let i = 0; i < curStr.length; i++) {
        if (curStr[i] !== lastDisplayStr[i]) {
          next[i] = (next[i] ?? 0) + 1;
        }
      }
      rollKeys = next;
      lastDisplayStr = curStr;
      lastNum = curNum;
    }
  });

  const displayChars = $derived.by(() => {
    const src = raw.length > 0 ? raw : "";
    const padCount = Math.max(0, digits - src.length);
    const full = displayStr;
    let seenNonZero = false;
    return full.split("").map((ch, idx) => {
      const isLast = idx === full.length - 1;
      const isPad = idx < padCount;
      if (!isPad && ch !== "0") seenNonZero = true;
      const isLeadingZero = isPad || (!seenNonZero && !isLast && ch === "0");
      return { ch, isLeadingZero, key: rollKeys[idx] ?? 0 };
    });
  });

  function setNumeric(nextVal: number) {
    const c = Math.max(effMin, Math.min(effMax, Math.round(nextVal)));
    fresh = false;
    sign = c < 0 ? -1 : 1;
    raw = String(Math.abs(c));
  }

  function toggleSign() {
    if (!isSigned) return;
    fresh = false;
    sign = sign === 1 ? -1 : 1;
    if (raw === "") raw = "0";
  }

  function stepBy(delta: number) {
    const base =
      parsed !== null && Number.isFinite(parsed) ? Math.round(parsed) : effMin;
    setNumeric(base + delta);
  }

  function pushDigit(d: string) {
    if (fresh) {
      raw = d;
      fresh = false;
      return;
    }
    if (raw === "0") {
      raw = d;
      return;
    }
    if (raw.length >= maxDigits) return;
    raw = raw + d;
  }

  function backspace() {
    fresh = false;
    if (raw.length <= 1) {
      raw = "";
      sign = 1;
    } else {
      raw = raw.slice(0, -1);
    }
  }

  function clearAll() {
    fresh = false;
    raw = "";
    sign = 1;
  }

  function submit() {
    if (!inRange || parsed === null) return;
    onConfirm(parsed);
  }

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

  function startHoldAction(fn: () => void, e: PointerEvent) {
    e.preventDefault();
    e.stopPropagation();
    fn();
    stopRepeat();
    repeatDelay = setTimeout(() => {
      repeatInterval = setInterval(fn, 65);
    }, 320);
  }

  function startBkspHold(e: PointerEvent) {
    startHoldAction(backspace, e);
  }

  // Drag scrubbing directly on the big value readout
  let pointerActive = false;
  let scrubbing = $state(false);
  let scrubDir = $state<"up" | "down" | null>(null);
  let startX = 0;
  let startY = 0;
  let startVal = 0;
  let activePointerId = -1;

  const pxPerStep = $derived.by(() => {
    const span = Math.max(1, effMax - effMin);
    if (span <= 20) return 14;
    if (span <= 140) return 5.5;
    return 1.5;
  });

  function onDisplayPointerDown(e: PointerEvent) {
    if ((e.target as HTMLElement | null)?.closest("button")) return;
    e.preventDefault();
    pointerActive = true;
    scrubbing = false;
    scrubDir = null;
    startX = e.clientX;
    startY = e.clientY;
    startVal = currentClamped;
    activePointerId = e.pointerId;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }

  function onDisplayPointerMove(e: PointerEvent) {
    if (!pointerActive || e.pointerId !== activePointerId) return;
    const dx = e.clientX - startX;
    const dy = startY - e.clientY; // drag up or right = increase
    const combined = Math.abs(dy) >= Math.abs(dx) ? dy : dx;
    if (!scrubbing && Math.hypot(dx, dy) >= 6) {
      scrubbing = true;
    }
    if (!scrubbing) return;
    const span = effMax - effMin;
    const accel = span > 500 && Math.abs(combined) > 80 ? 3 : 1;
    const steps = Math.trunc((combined / pxPerStep) * accel);
    const target = Math.max(effMin, Math.min(effMax, startVal + steps));
    if (target !== currentClamped || raw === "" || !inRange) {
      scrubDir = target >= currentClamped ? "up" : "down";
      setNumeric(target);
    }
  }

  function onDisplayPointerEnd(e: PointerEvent) {
    if (!pointerActive || e.pointerId !== activePointerId) return;
    pointerActive = false;
    scrubbing = false;
    scrubDir = null;
    activePointerId = -1;
  }

  function onKeydown(e: KeyboardEvent) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      onCancel();
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      e.stopPropagation();
      submit();
      return;
    }
    if (e.key === "Backspace") {
      e.preventDefault();
      e.stopPropagation();
      backspace();
      return;
    }
    if (e.key === "ArrowUp" || e.key === "ArrowRight" || e.key === "+") {
      e.preventDefault();
      e.stopPropagation();
      stepBy(1);
      return;
    }
    if (e.key === "ArrowDown" || e.key === "ArrowLeft" || e.key === "-") {
      e.preventDefault();
      e.stopPropagation();
      stepBy(-1);
      return;
    }
    if (/^[0-9]$/.test(e.key)) {
      e.preventDefault();
      e.stopPropagation();
      pushDigit(e.key);
    }
  }

  onMount(() => {
    window.addEventListener("keydown", onKeydown, true);
  });

  onDestroy(() => {
    stopRepeat();
    window.removeEventListener("keydown", onKeydown, true);
  });

  function fmtBound(n: number): string {
    const abs = String(Math.abs(n)).padStart(digits, "0");
    return n < 0 ? `-${abs}` : abs;
  }
</script>

<div class="numpad-stage" role="dialog" aria-modal="true" aria-label={title}>
  {#if hasGuided}
    <div class="numpad-mode-bar" role="tablist" aria-label="Entry mode">
      <button
        type="button"
        role="tab"
        aria-selected={activeMode === "numpad"}
        class="mode-tab"
        class:active={activeMode === "numpad"}
        onclick={() => (activeMode = "numpad")}
      >
        NUMPAD
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={activeMode === "guided"}
        class="mode-tab"
        class:active={activeMode === "guided"}
        onclick={() => {
          activeMode = "guided";
          if (activeMachine && !activeMachine.na) {
            setNumeric(Math.max(activeMachine.min, Math.min(activeMachine.max, currentClamped)));
          }
        }}
      >
        GUIDED
      </button>
    </div>
  {/if}

  <div
    class="numpad-display"
    class:invalid={!inRange && raw.length > 0}
    class:fresh
    class:scrubbing
    role="slider"
    tabindex="0"
    aria-label={title}
    aria-valuemin={effMin}
    aria-valuemax={effMax}
    aria-valuenow={currentClamped}
    title="Drag anywhere in value area to adjust"
    onpointerdown={onDisplayPointerDown}
    onpointermove={onDisplayPointerMove}
    onpointerup={onDisplayPointerEnd}
    onpointercancel={onDisplayPointerEnd}
    oncontextmenu={(e) => e.preventDefault()}
  >
    <button
      type="button"
      class="disp-step disp-dec"
      disabled={inRange && currentClamped <= effMin}
      aria-label="Decrease {title}"
      onpointerdown={(e) => startHoldAction(() => stepBy(-1), e)}
      onpointerup={stopRepeat}
      onpointerleave={stopRepeat}
      onpointercancel={stopRepeat}
      oncontextmenu={(e) => e.preventDefault()}
    >
      −
    </button>

    <div class="disp-center">
      <span
        class="vert-arrow"
        class:lit={scrubbing && scrubDir === "up"}
        aria-hidden="true"
      >
        ▴
      </span>

      <div class="numpad-digits tabular">
        {#if isSigned}
          <span class="nd-sign" class:dim={parsed === 0 || raw.length === 0}>
            {sign < 0 ? "−" : "+"}
          </span>
        {/if}
        {#each displayChars as cell, i (i)}
          <span class="nd-slot">
            {#key cell.key}
              <span
                class="nd-char"
                class:dim={cell.isLeadingZero || raw.length === 0}
                class:roll-up={rollDir === "up" && cell.key > 0}
                class:roll-down={rollDir === "down" && cell.key > 0}
              >
                {cell.ch}
              </span>
            {/key}
          </span>
        {/each}
      </div>

      <div class="numpad-caption">
        {#if !inRange && raw.length > 0}
          <span class="range-err">
            {title} · {fmtBound(effMin)}..{fmtBound(effMax)}
          </span>
        {:else if formattedHint}
          <span class="numpad-label">{title} · <strong class="fmt-hint">{formattedHint}</strong></span>
        {:else}
          <span class="numpad-label">{title}</span>
        {/if}
      </div>

      {#if isSigned && activeMode === "numpad"}
        <button
          type="button"
          class="sign-toggle-btn"
          class:is-neg={sign < 0}
          onclick={toggleSign}
          title="Toggle positive / negative sign"
        >
          SIGN: {sign < 0 ? "−" : "+"}
        </button>
      {/if}

      <span
        class="vert-arrow"
        class:lit={scrubbing && scrubDir === "down"}
        aria-hidden="true"
      >
        ▾
      </span>
    </div>

    <button
      type="button"
      class="disp-step disp-inc"
      disabled={inRange && currentClamped >= effMax}
      aria-label="Increase {title}"
      onpointerdown={(e) => startHoldAction(() => stepBy(1), e)}
      onpointerup={stopRepeat}
      onpointerleave={stopRepeat}
      onpointercancel={stopRepeat}
      oncontextmenu={(e) => e.preventDefault()}
    >
      +
    </button>
  </div>

  {#if activeMode === "guided" && hasGuided}
    <div class="guided-body">
      <div class="guided-machines">
        {#each machines as m, idx (m.machine)}
          <button
            type="button"
            class="gm-tab"
            class:active={idx === selectedMachineIdx}
            onclick={() => {
              selectedMachineIdx = idx;
              if (!m.na) {
                setNumeric(Math.max(m.min, Math.min(m.max, currentClamped)));
              }
            }}
          >
            {m.machine_label}
          </button>
        {/each}
      </div>

      <ScrollArea>
        <div class="guided-content">
          {#if activeMachine}
          {#if activeMachine.na}
            <div class="guided-na">NOT USED ON {activeMachine.machine_label.toUpperCase()}</div>
          {:else if activeMachine.values && activeMachine.values.length > 0}
            <div class="guided-enums">
              {#each activeMachine.values as opt, i}
                {@const rawVal = activeMachine.min + i}
                <button
                  type="button"
                  class="guided-opt"
                  class:active={currentClamped === rawVal}
                  onclick={() => setNumeric(rawVal)}
                >
                  <span class="go-label truncate">{opt.label || opt.short}</span>
                  <span class="go-raw tabular">{String(rawVal).padStart(3, "0")}</span>
                </button>
              {/each}
            </div>
          {:else}
            <div class="guided-cont">
              <div class="guided-param-title">
                <span>{activeMachine.label.toUpperCase()}</span>
                <span class="tabular">{activeMachine.min}..{activeMachine.max}</span>
              </div>
              <div class="guided-presets">
                {#each [0, 0.25, 0.5, 0.75, 1] as ratio}
                  {@const pVal = Math.round(activeMachine.min + (activeMachine.max - activeMachine.min) * ratio)}
                  <button
                    type="button"
                    class="guided-preset"
                    class:active={currentClamped === pVal}
                    onclick={() => setNumeric(pVal)}
                  >
                    <span class="gp-pct">{Math.round(ratio * 100)}%</span>
                    <span class="gp-val tabular">
                      {guidedParam ? greipr.formatParamValue(guidedParam.id, pVal, activeMachine.machine) : pVal}
                    </span>
                  </button>
                {/each}
              </div>
            </div>
          {/if}
        {/if}
        </div>
      </ScrollArea>

      <div class="guided-actions">
        <button type="button" class="nkey nkey-cancel" onclick={onCancel}>
          CANCEL
        </button>
        <button
          type="button"
          class="nkey nkey-ok"
          disabled={!inRange || Boolean(activeMachine?.na)}
          onclick={submit}
        >
          OK
        </button>
      </div>
    </div>
  {:else}
  <!-- Ortholinear Matrix (identical DOM order across phone & iPad!):
       Phone (<640px): 4 cols × 4 rows (0..3 / 4..7 / 8 9 ⌫ CLR / CANCEL[2] OK[2])
       iPad / Desktop (>=640px): 6 cols × 3 rows (0..5 / 6..9 ⌫ CLR / CANCEL[3] OK[3]) -->
  <div class="numpad-grid" role="group" aria-label="Numeric ortholinear keypad">
    <button
      type="button"
      class="nkey"
      onpointerdown={(e) => {
        e.preventDefault();
        pushDigit("0");
      }}
    >
      0
    </button>
    <button
      type="button"
      class="nkey"
      onpointerdown={(e) => {
        e.preventDefault();
        pushDigit("1");
      }}
    >
      1
    </button>
    <button
      type="button"
      class="nkey"
      onpointerdown={(e) => {
        e.preventDefault();
        pushDigit("2");
      }}
    >
      2
    </button>
    <button
      type="button"
      class="nkey"
      onpointerdown={(e) => {
        e.preventDefault();
        pushDigit("3");
      }}
    >
      3
    </button>
    <button
      type="button"
      class="nkey"
      onpointerdown={(e) => {
        e.preventDefault();
        pushDigit("4");
      }}
    >
      4
    </button>
    <button
      type="button"
      class="nkey"
      onpointerdown={(e) => {
        e.preventDefault();
        pushDigit("5");
      }}
    >
      5
    </button>
    <button
      type="button"
      class="nkey"
      onpointerdown={(e) => {
        e.preventDefault();
        pushDigit("6");
      }}
    >
      6
    </button>
    <button
      type="button"
      class="nkey"
      onpointerdown={(e) => {
        e.preventDefault();
        pushDigit("7");
      }}
    >
      7
    </button>
    <button
      type="button"
      class="nkey"
      onpointerdown={(e) => {
        e.preventDefault();
        pushDigit("8");
      }}
    >
      8
    </button>
    <button
      type="button"
      class="nkey"
      onpointerdown={(e) => {
        e.preventDefault();
        pushDigit("9");
      }}
    >
      9
    </button>
    <button
      type="button"
      class="nkey nkey-fn"
      aria-label="Backspace"
      onpointerdown={startBkspHold}
      onpointerup={stopRepeat}
      onpointerleave={stopRepeat}
      onpointercancel={stopRepeat}
    >
      BKSP
    </button>
    <button
      type="button"
      class="nkey nkey-fn"
      onpointerdown={(e) => {
        e.preventDefault();
        clearAll();
      }}
    >
      CLR
    </button>
    <button type="button" class="nkey nkey-cancel" onclick={onCancel}>
      CANCEL
    </button>
    <button
      type="button"
      class="nkey nkey-ok"
      disabled={!inRange}
      onclick={submit}
    >
      OK
    </button>
  </div>
  {/if}
</div>

<style>
  .numpad-stage {
    position: absolute;
    inset: 0;
    z-index: 80;
    background: var(--bg-0);
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .numpad-mode-bar {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    flex-shrink: 0;
    border-bottom: 1px solid var(--bg-0);
  }

  .mode-tab {
    min-height: 44px;
    height: 44px;
    padding: 0 8px;
    border: none;
    border-radius: 0;
    background: #121212;
    color: var(--fg-2);
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.14em;
  }

  .mode-tab:nth-child(2) {
    background: #181818;
  }

  .mode-tab.active {
    background: var(--section-accent);
    color: var(--section-on-accent);
  }

  .mode-tab:active {
    transform: none;
  }

  .nd-sign {
    display: inline-block;
    width: 0.65em;
    text-align: center;
    color: var(--fg-0);
  }

  .nd-sign.dim {
    color: var(--fg-3);
  }

  .fmt-hint {
    color: var(--section-accent);
    font-weight: 900;
  }

  .sign-toggle-btn {
    min-height: 30px;
    padding: 0 12px;
    border: none;
    border-radius: 0;
    background: #1f1f1f;
    color: var(--fg-1);
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.12em;
  }

  .sign-toggle-btn.is-neg {
    background: #2a2604;
    color: var(--accent-amber);
  }

  .sign-toggle-btn:active {
    transform: none;
  }

  /* Integrated GUIDED Machine Panel */
  .guided-body {
    flex: 1 1 55%;
    min-height: 0;
    display: flex;
    flex-direction: column;
    background: #0a0a0a;
  }

  .guided-machines {
    display: flex;
    align-items: stretch;
    overflow-x: auto;
    flex-shrink: 0;
    background: #121212;
    border-bottom: 1px solid var(--bg-0);
    scrollbar-width: none;
  }

  .guided-machines::-webkit-scrollbar {
    display: none;
  }

  .gm-tab {
    flex: 1 0 auto;
    min-height: 44px;
    padding: 0 12px;
    border: none;
    border-radius: 0;
    background: #141414;
    color: var(--fg-2);
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    white-space: nowrap;
  }

  .gm-tab:nth-child(even) {
    background: #1a1a1a;
  }

  .gm-tab.active {
    background: var(--section-bg);
    color: var(--fg-0);
    box-shadow: inset 0 -2px 0 var(--section-accent);
  }

  .gm-tab:active {
    transform: none;
  }

  .guided-content {
    flex: 1 0 auto;
    padding: 8px;
  }

  .guided-na {
    height: 100%;
    min-height: 120px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.12em;
    color: var(--fg-3);
  }

  .guided-enums {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 2px;
  }

  @media (min-width: 640px) {
    .guided-enums {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }

  .guided-opt {
    min-height: 48px;
    padding: 6px 12px;
    border: none;
    border-radius: 0;
    background: #141414;
    color: var(--fg-1);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.07em;
  }

  .guided-opt.active {
    background: var(--section-accent);
    color: var(--section-on-accent);
  }

  .guided-opt:active {
    transform: none;
  }

  .go-raw {
    font-size: var(--text-sm);
    opacity: 0.65;
    flex-shrink: 0;
  }

  .guided-cont {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .guided-param-title {
    min-height: 40px;
    padding: 0 12px;
    background: #141414;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.1em;
    color: var(--fg-2);
  }

  .guided-presets {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 2px;
  }

  .guided-preset {
    min-height: 58px;
    padding: 6px 4px;
    border: none;
    border-radius: 0;
    background: #141414;
    color: var(--fg-1);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
  }

  .guided-preset.active {
    background: var(--section-accent);
    color: var(--section-on-accent);
  }

  .guided-preset:active {
    transform: none;
  }

  .gp-pct {
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.08em;
    opacity: 0.72;
  }

  .gp-val {
    font-size: var(--text-sm);
    font-weight: 900;
  }

  .guided-actions {
    flex-shrink: 0;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    grid-template-rows: min(16vw, 76px);
    gap: 2px;
    padding: 2px 0 env(safe-area-inset-bottom, 0px);
    background: var(--bg-0);
  }

  @media (min-width: 640px) {
    .guided-actions {
      grid-template-columns: repeat(6, minmax(0, 1fr));
      grid-template-rows: min(14vw, 80px);
    }
  }

  .truncate {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .numpad-display {
    flex: 1 1 auto;
    min-height: 120px;
    padding: 16px;
    background: #080808;
    border-bottom: 1px solid var(--border-mid);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: clamp(14px, 5vw, 44px);
    cursor: ns-resize;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
    outline: none;
    transition: background 0.12s ease;
  }

  .numpad-display.invalid {
    border-bottom-color: var(--accent-red);
    background: #240608;
  }

  .numpad-display.scrubbing {
    background: var(--section-tint);
  }

  .disp-step {
    width: clamp(50px, 12vw, 64px);
    height: clamp(50px, 12vw, 64px);
    min-height: 0;
    padding: 0;
    border: none;
    border-radius: 50%;
    flex-shrink: 0;
    font-size: clamp(24px, 6vw, 32px);
    font-weight: 800;
    line-height: 1;
    color: var(--fg-1);
    cursor: pointer;
    touch-action: none;
  }

  .disp-dec {
    background: #181818;
  }

  .disp-inc {
    background: #222222;
  }

  @media (hover: hover) and (pointer: fine) {
    .disp-step:hover:not(:disabled) {
      filter: brightness(1.18);
      color: var(--fg-0);
    }
  }

  .disp-step:active:not(:disabled) {
    transform: none;
    background: var(--section-accent);
    color: var(--section-on-accent);
  }

  .disp-center {
    min-width: clamp(140px, 38vw, 280px);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 12px 16px;
  }

  .vert-arrow {
    font-size: var(--text-lg);
    line-height: 1;
    color: var(--fg-3);
    opacity: 0.6;
    transition:
      color 0.1s ease,
      opacity 0.1s ease,
      transform 0.1s ease;
  }

  .numpad-display.scrubbing .vert-arrow {
    opacity: 0.9;
  }

  .vert-arrow.lit {
    color: var(--section-accent);
    opacity: 1;
    transform: scale(1.25);
  }

  .numpad-digits {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    font-size: clamp(52px, 14vw, 96px);
    font-weight: 900;
    letter-spacing: 0.08em;
    line-height: 1;
  }

  .nd-slot {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 0.72em;
    height: 1.18em;
    overflow: hidden;
  }

  .nd-char {
    display: inline-block;
    color: var(--fg-0);
    will-change: transform, opacity;
  }

  .numpad-display.fresh .nd-char:not(.dim) {
    color: var(--section-accent);
  }

  .nd-char.dim {
    color: var(--fg-3);
  }

  .nd-char.roll-up {
    animation: ndRollUp 115ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .nd-char.roll-down {
    animation: ndRollDown 115ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  @keyframes ndRollUp {
    from {
      transform: translateY(62%);
      opacity: 0.25;
    }
    to {
      transform: translateY(0%);
      opacity: 1;
    }
  }

  @keyframes ndRollDown {
    from {
      transform: translateY(-62%);
      opacity: 0.25;
    }
    to {
      transform: translateY(0%);
      opacity: 1;
    }
  }

  .numpad-caption {
    min-height: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .numpad-label {
    font-size: var(--text-md);
    font-weight: 800;
    letter-spacing: 0.16em;
    color: var(--fg-2);
    text-transform: uppercase;
  }

  .range-err {
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.12em;
    color: var(--accent-red);
  }

  .numpad-grid {
    --key-h: min(25vw, 17dvh);
    --action-h: min(20vw, 76px);
    flex-shrink: 0;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    grid-template-rows: repeat(3, var(--key-h)) var(--action-h);
    gap: 1px;
    padding-bottom: env(safe-area-inset-bottom, 0px);
    background: var(--bg-0);
  }

  .nkey {
    width: 100%;
    height: 100%;
    min-height: 0;
    padding: 0;
    border: none;
    border-radius: 0;
    background: #141414;
    color: var(--fg-0);
    font-size: clamp(22px, 6vw, 34px);
    font-weight: 800;
    letter-spacing: 0.06em;
    touch-action: manipulation;
  }

  @media (hover: hover) and (pointer: fine) {
    .nkey:hover:not(:disabled) {
      background: #202020;
    }
  }

  .nkey:active:not(:disabled) {
    transform: none;
    background: var(--fg-0);
    color: #000000;
  }

  .nkey-fn {
    background: #1c1c1c;
    color: var(--accent-amber);
    font-size: clamp(14px, 3vw, 18px);
    letter-spacing: 0.1em;
  }

  .nkey-cancel {
    grid-column: span 2;
    background: #111111;
    color: var(--fg-1);
    font-size: clamp(13px, 2.8vw, 16px);
    letter-spacing: 0.12em;
  }

  .nkey-ok {
    grid-column: span 2;
    background: var(--section-accent);
    color: var(--section-on-accent);
    font-size: clamp(15px, 3.2vw, 20px);
    font-weight: 900;
    letter-spacing: 0.12em;
  }

  @media (hover: hover) and (pointer: fine) {
    .nkey-ok:hover:not(:disabled) {
      background: var(--section-accent);
      filter: brightness(1.1);
    }
  }

  /* iPad / Tablet / Desktop: 6 square buttons × 2 rows + CANCEL / OK splitting row 3 */
  @media (min-width: 640px) {
    .numpad-grid {
      --key-h: min(calc(100vw / 6), 24dvh);
      --action-h: min(14vw, 80px);
      grid-template-columns: repeat(6, minmax(0, 1fr));
      grid-template-rows: repeat(2, var(--key-h)) var(--action-h);
    }

    .nkey {
      font-size: clamp(24px, 3.6vw, 38px);
    }

    .nkey-fn {
      font-size: clamp(15px, 2.2vw, 22px);
    }

    .nkey-cancel,
    .nkey-ok {
      grid-column: span 3;
      font-size: clamp(15px, 2.2vw, 20px);
    }
  }
</style>
