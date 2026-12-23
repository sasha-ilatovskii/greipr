<script lang="ts">
  import { onMount, onDestroy, tick } from "svelte";
  import { greipr } from "@/state/greiprStore.svelte";

  interface TourStepDef {
    id: string;
    kicker: string;
    title: string;
    body: string;
    bullets?: string[];
    selector?: string;
    accent: "neutral" | "cntr" | "fdbk" | "live";
    /**
     * When set, the spotlight cutout is clickable and the tour advances
     * automatically as soon as `isSatisfied()` becomes true.
     */
    actionPrompt?: string;
    isSatisfied?: () => boolean;
    /** Allow interacting inside the spotlight even on a non-gating step (e.g. final LIVE morph test) */
    allowCutoutInteraction?: boolean;
    /** Optional placement override relative to the spotlight block */
    cardAlign?: "auto" | "bottom-inside";
    /** Restores clean prior UI state when user clicks PREV into this step */
    prepareOnBack?: () => void;
  }

  const devId = $derived(greipr.deviceId);
  const devShort = $derived(greipr.deviceShortName);
  const devName = $derived(greipr.deviceName);

  const STEPS = $derived<TourStepDef[]>([
    {
      id: "welcome",
      kicker: "GREIPR WEB · INTERACTIVE TOUR",
      title: "DIGITAKT MIDI MEDIATOR",
      body: "Jump-free soft-takeover pickup, multi-destination macros, VALUE + GATE expression, outgoing feedback, and live snapshot morphing — powered by the unmodified Lua core in WebAssembly.",
      bullets: [
        `100% read-only SysEx: Greipr never writes SysEx to your ${devName}.`,
        "This tour guides you through the real controls — tap the highlighted buttons to move between screens.",
      ],
      accent: "neutral",
    },
    {
      id: "open-stng",
      kicker: "STEP 01 · GLOBAL BAR",
      title: "TOP BAR & SETTINGS",
      body: `The top bar stays available everywhere: PROFILES manages local & .yaml profiles, SYNC reads ${devShort} state (read-only), and HOLD ARMD/SAFE (1s) mutes output live.`,
      bullets: [
        "Now tap the highlighted STNG button to open Settings & Diagnostics.",
      ],
      selector: '[data-tour="stng-btn"]',
      accent: "neutral",
      actionPrompt: "TAP STNG IN THE TOP BAR",
      isSatisfied: () => greipr.settingsOpen,
      prepareOnBack: () => {
        greipr.settingsOpen = false;
        greipr.activeTab = "LIVE";
      },
    },
    {
      id: "open-dt2",
      kicker: "STEP 02 · HARDWARE & MANUAL",
      title: "INSIDE SETTINGS (STNG)",
      body: "Here you configure ENGINE (device & sync), MIDI port slots (P01..P16), BPM clock, and the built-in Manual / Demo Profile (top MANUAL button or GUIDE & DEMO below).",
      bullets: [
        `Tap ${devShort} CONFIG (0x54) to inspect ${devName} MIDI diagnostics.`,
      ],
      selector: '[data-tour="stng-dt2-head"]',
      accent: "neutral",
      actionPrompt: `TAP ${devShort} CONFIG (0x54)`,
      isSatisfied: () =>
        greipr.settingsOpen && greipr.settingsActivePanel === "dt2",
      prepareOnBack: () => {
        greipr.settingsOpen = true;
        greipr.settingsActivePanel = null;
        greipr.settingsPanelRequest = "none";
      },
    },
    {
      id: "dt2-diag",
      kicker: "STEP 03 · 0x54 DIAGNOSTICS",
      title: `AUTOMATIC ${devShort} CHECK`,
      body: `Tap GET 0x54 + SYNC whenever you connect your ${devName}. Greipr reads Project Settings read-only and flags any missing PORT CONFIG options automatically.`,
      bullets: [
        `Recommended ${devShort} Port Config: USB I/O, PARAM OUTPUT = CC/NRPN, ENCODER/TRIG/MUTE DEST = INT+EXT.`,
      ],
      selector: '[data-tour="stng-dt2"]',
      accent: "neutral",
      prepareOnBack: () => {
        greipr.settingsOpen = true;
        greipr.settingsPanelRequest = "dt2";
      },
    },
    {
      id: "go-cntr",
      kicker: "STEP 04 · NAVIGATION",
      title: "OPEN CONTROL MAPPINGS",
      body: "The three color-coded section tabs (CNTR · FDBK · LIVE) switch between routing, feedback, and live performance.",
      bullets: ["Tap CNTR to open incoming controller mappings."],
      selector: '[data-tour="tab-CTRL"]',
      accent: "cntr",
      actionPrompt: "TAP CNTR",
      isSatisfied: () => !greipr.settingsOpen && greipr.activeTab === "CTRL",
      prepareOnBack: () => {
        greipr.settingsOpen = true;
        greipr.settingsPanelRequest = "dt2";
      },
    },
    {
      id: "cntr-overview",
      kicker: "STEP 05 · CONTROL MAPPINGS",
      title: "2-WAY LEARN & UNIFIED GESTURES",
      body: `CNTR routes external controllers to ${devName} parameters, multi-target macros, or SYS actions. CNTR, FDBK, and PRFL share one gesture language:`,
      bullets: [
        `+ NEW opens a safe Draft: LEARN VAL (auto-detects 2CM/BOF/SMG & touchstrips), LEARN DST on ${devShort}, then SAVE.`,
        `+ WATCH adds ${devShort} knobs in bulk for Snapshots without any controller; FOLLOW tracks touched knobs.`,
        "HOLD title (0.5s) = Filter & Batch Edit · TAP row = Edit · 2×TAP / LED = Bypass · HOLD row = CLONE/DEL.",
      ],
      selector: '[data-tour="cntr-list"]',
      accent: "cntr",
      cardAlign: "bottom-inside",
      prepareOnBack: () => {
        greipr.settingsOpen = false;
        greipr.activeTab = "CTRL";
      },
    },
    {
      id: "go-fdbk",
      kicker: "STEP 06 · NAVIGATION",
      title: "OPEN FEEDBACK",
      body: "Outgoing feedback rules live in their own orange section so they stay completely independent from incoming controls.",
      bullets: ["Tap FDBK to open Feedback rules."],
      selector: '[data-tour="tab-FBCK"]',
      accent: "fdbk",
      actionPrompt: "TAP FDBK",
      isSatisfied: () => !greipr.settingsOpen && greipr.activeTab === "FBCK",
      prepareOnBack: () => {
        greipr.settingsOpen = false;
        greipr.activeTab = "CTRL";
      },
    },
    {
      id: "fdbk-overview",
      kicker: "STEP 07 · FEEDBACK",
      title: `${devName.toUpperCase()} → CONTROLLERS`,
      body: `FDBK sends ${devName} parameters or Greipr System states (sys.armed, sys.syncing, active slot) back to your controllers (LEDs, rings, motorized faders, displays, etc.).`,
      bullets: [
        "Modes: VAL (continuous), GAT (threshold on/off), RNG (discrete enum ranges).",
        "Tap PUSH anytime to re-broadcast all current feedback states to your controllers.",
      ],
      selector: '[data-tour="fdbk-header"]',
      accent: "fdbk",
      prepareOnBack: () => {
        greipr.settingsOpen = false;
        greipr.activeTab = "FBCK";
      },
    },
    {
      id: "go-live",
      kicker: "STEP 08 · NAVIGATION",
      title: "OPEN LIVE STAGE",
      body: "Now switch to the acid-lime performance screen where snapshots, morphing, and real-time telemetry live.",
      bullets: ["Tap LIVE to open the Performance Stage."],
      selector: '[data-tour="tab-LIVE"]',
      accent: "live",
      actionPrompt: "TAP LIVE",
      isSatisfied: () => !greipr.settingsOpen && greipr.activeTab === "LIVE",
      prepareOnBack: () => {
        greipr.settingsOpen = false;
        greipr.activeTab = "FBCK";
      },
    },
    {
      id: "live-snaps",
      kicker: "STEP 09 · PERFORMANCE STAGE",
      title: "SNAPSHOTS & PULL-DOWN MORPH",
      body: "LIVE features 5 snapshot columns — LS (Last Sync) plus user scenes S1..S4 — above the live MRU HUD. Try dragging S1 or S2 downward right now!",
      bullets: [
        "TOP ROW (S1..S4): HOLD (0.85s) to Save/Overwrite/Clear · 2×TAP to inspect & mute individual parameters.",
        "BOTTOM ROW (LS, S1..S4): 2×TAP to Recall · DRAG DOWN ▼ to morph smoothly and park anywhere.",
        "Full reference & Replay Tour are always inside STNG → MANUAL / GUIDE & DEMO.",
      ],
      selector: '[data-tour="live-snaps"]',
      accent: "live",
      allowCutoutInteraction: true,
    },
  ]);

  const stepIdx = $derived(
    Math.max(0, Math.min(STEPS.length - 1, greipr.tourStep)),
  );
  const step = $derived(STEPS[stepIdx]);
  const isWelcome = $derived(stepIdx === 0);
  const isLast = $derived(stepIdx === STEPS.length - 1);
  const isInteractiveGate = $derived(Boolean(step.isSatisfied));
  const cutoutOpen = $derived(
    Boolean(
      !isWelcome && (step.isSatisfied || step.allowCutoutInteraction),
    ),
  );

  const snap = $derived(greipr.snapshot);
  const hasAnyUserItems = $derived(
    (snap?.mappings.length ?? 0) > 0 || (snap?.feedback_rules.length ?? 0) > 0,
  );
  const midiStatus = $derived(greipr.midiStatus);
  const dt2Connected = $derived(Boolean(snap?.dt2_connected));
  const diag = $derived(snap?.diagnostics);

  interface RectBox {
    x: number;
    y: number;
    w: number;
    h: number;
  }

  let vw = $state(typeof window !== "undefined" ? window.innerWidth : 1024);
  let vh = $state(typeof window !== "undefined" ? window.innerHeight : 768);
  let targetRect = $state<RectBox | null>(null);
  let cardEl = $state<HTMLDivElement | null>(null);
  let cardHeight = $state(220);
  let settleTimer: ReturnType<typeof setTimeout> | null = null;
  let rafMeasure = 0;

  function clearTimers() {
    if (settleTimer) {
      clearTimeout(settleTimer);
      settleTimer = null;
    }
    if (rafMeasure) {
      cancelAnimationFrame(rafMeasure);
      rafMeasure = 0;
    }
  }

  function measureTarget() {
    if (typeof window === "undefined") return;
    vw = window.innerWidth;
    vh = window.innerHeight;
    if (cardEl) {
      const ch = cardEl.getBoundingClientRect().height;
      if (ch > 0) cardHeight = ch;
    }
    if (!step.selector) {
      targetRect = null;
      return;
    }
    const el = document.querySelector<HTMLElement>(step.selector);
    if (!el) {
      targetRect = null;
      return;
    }
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) {
      targetRect = null;
      return;
    }
    const pad = 2;
    const x = Math.max(0, r.left - pad);
    const y = Math.max(0, r.top - pad);
    const w = Math.min(vw - x, r.width + pad * 2);
    const h = Math.min(vh - y, r.height + pad * 2);
    targetRect = { x, y, w, h };
  }

  async function scheduleMeasure() {
    clearTimers();
    await tick();
    rafMeasure = requestAnimationFrame(() => {
      measureTarget();
      settleTimer = setTimeout(() => {
        measureTarget();
      }, 220);
    });
  }

  // Re-measure whenever step or active screen changes
  $effect(() => {
    void step;
    void greipr.activeTab;
    void greipr.settingsOpen;
    void greipr.settingsActivePanel;
    void scheduleMeasure();
  });

  // Track exact card height reactively when step content changes
  $effect(() => {
    const el = cardEl;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => {
      const h = el.getBoundingClientRect().height;
      if (h > 0 && Math.abs(h - cardHeight) > 1) {
        cardHeight = h;
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  });

  // Auto-advance when the user completes an interactive navigation step!
  $effect(() => {
    const check = step.isSatisfied;
    if (!check) return;
    if (check()) {
      const next = Math.min(STEPS.length - 1, stepIdx + 1);
      if (next !== stepIdx) {
        greipr.tourStep = next;
      }
    }
  });

  const cardStyle = $derived.by(() => {
    if (isWelcome || !targetRect) {
      return "";
    }
    const margin = 12;
    const inset = 10;
    const maxW = Math.min(430, vw - margin * 2);
    const estH = Math.min(cardHeight || 220, vh - margin * 2);

    // Explicit bottom-inside alignment (e.g. tall full-height panes like CNTR list):
    // anchors the card cleanly to the bottom edge of the highlighted block.
    if (step.cardAlign === "bottom-inside") {
      const blockW = Math.max(
        Math.min(340, vw - margin * 2),
        Math.min(maxW, targetRect.w - inset * 2),
      );
      const bottom = Math.max(
        margin,
        vh - (targetRect.y + targetRect.h) + inset,
      );
      const idealLeft = targetRect.x + (targetRect.w - blockW) / 2;
      const left = Math.max(margin, Math.min(vw - blockW - margin, idealLeft));
      return `bottom:${Math.round(bottom)}px;left:${Math.round(left)}px;width:${Math.round(blockW)}px;`;
    }

    // If spotlight is a narrow dock button on the left (landscape nav bar),
    // place card neatly to the right of the spotlight!
    const isLeftRailTarget =
      targetRect.x < 20 &&
      targetRect.w < 100 &&
      vw - (targetRect.x + targetRect.w) >= maxW + margin * 2;

    if (isLeftRailTarget) {
      const left = targetRect.x + targetRect.w + 14;
      const idealTop = targetRect.y + targetRect.h / 2 - estH / 2;
      const top = Math.max(margin, Math.min(vh - estH - margin, idealTop));
      return `top:${Math.round(top)}px;left:${Math.round(left)}px;width:${Math.round(maxW)}px;`;
    }

    const spaceBelow = vh - (targetRect.y + targetRect.h) - margin;
    const spaceAbove = targetRect.y - margin;
    const idealLeft = targetRect.x + targetRect.w / 2 - maxW / 2;
    const left = Math.max(margin, Math.min(vw - maxW - margin, idealLeft));

    if (spaceBelow >= estH + 12) {
      const top = targetRect.y + targetRect.h + 12;
      return `top:${Math.round(top)}px;left:${Math.round(left)}px;width:${Math.round(maxW)}px;`;
    }
    if (spaceAbove >= estH + 12) {
      const bottom = vh - targetRect.y + 12;
      return `bottom:${Math.round(bottom)}px;left:${Math.round(left)}px;width:${Math.round(maxW)}px;`;
    }

    // Fallback for tall targets: align to bottom edge of target block
    const bottom = Math.max(
      margin,
      vh - (targetRect.y + targetRect.h) + inset,
    );
    return `bottom:${Math.round(bottom)}px;left:${Math.round(left)}px;width:${Math.round(maxW)}px;`;
  });

  function nextStep() {
    if (isLast) {
      greipr.finishTour(true);
      return;
    }
    if (isInteractiveGate) return;
    greipr.tourStep = stepIdx + 1;
  }

  function prevStep() {
    if (stepIdx <= 0) return;
    const prevIdx = stepIdx - 1;
    STEPS[prevIdx]?.prepareOnBack?.();
    greipr.tourStep = prevIdx;
  }

  async function startWithDemo() {
    await greipr.loadDemoProfile({
      silentConfirm: !hasAnyUserItems,
      onLoaded: () => {
        greipr.settingsOpen = false;
        greipr.activeTab = "LIVE";
        greipr.tourStep = 1;
      },
    });
  }

  function startEmpty() {
    greipr.settingsOpen = false;
    greipr.activeTab = "LIVE";
    greipr.tourStep = 1;
  }

  function skipTour() {
    greipr.finishTour(true);
  }

  function finishAndOpenManual() {
    greipr.finishTour(true);
    greipr.openManual("setup");
  }

  function onKeydown(e: KeyboardEvent) {
    if (greipr.confirmDialog) return;
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      skipTour();
    } else if ((e.key === "ArrowRight" || e.key === "Enter") && !isInteractiveGate) {
      e.preventDefault();
      e.stopPropagation();
      nextStep();
    } else if (e.key === "ArrowLeft" && stepIdx > 1) {
      e.preventDefault();
      e.stopPropagation();
      prevStep();
    }
  }

  function onResize() {
    measureTarget();
  }

  onMount(() => {
    window.addEventListener("keydown", onKeydown, true);
    window.addEventListener("resize", onResize);
  });

  onDestroy(() => {
    clearTimers();
    window.removeEventListener("keydown", onKeydown, true);
    window.removeEventListener("resize", onResize);
  });
</script>

<div
  class="tour-layer"
  data-tour-accent={step.accent}
  role="dialog"
  aria-modal="false"
  aria-label="Greipr Interactive Onboarding Tour"
>
  <!-- 4-Rect Click-Blocking Dim Backdrop around Cutout (or Full Cover on Welcome) -->
  {#if isWelcome || !targetRect}
    <div class="dim-pane full" aria-hidden="true"></div>
  {:else}
    <!-- Top -->
    <div
      class="dim-pane"
      style:left="0px"
      style:top="0px"
      style:width="{vw}px"
      style:height="{Math.max(0, targetRect.y)}px"
      aria-hidden="true"
    ></div>
    <!-- Bottom -->
    <div
      class="dim-pane"
      style:left="0px"
      style:top="{targetRect.y + targetRect.h}px"
      style:width="{vw}px"
      style:height="{Math.max(0, vh - (targetRect.y + targetRect.h))}px"
      aria-hidden="true"
    ></div>
    <!-- Left -->
    <div
      class="dim-pane"
      style:left="0px"
      style:top="{targetRect.y}px"
      style:width="{Math.max(0, targetRect.x)}px"
      style:height="{targetRect.h}px"
      aria-hidden="true"
    ></div>
    <!-- Right -->
    <div
      class="dim-pane"
      style:left="{targetRect.x + targetRect.w}px"
      style:top="{targetRect.y}px"
      style:width="{Math.max(0, vw - (targetRect.x + targetRect.w))}px"
      style:height="{targetRect.h}px"
      aria-hidden="true"
    ></div>

    <!-- Optional transparent shield over cutout on passive info steps -->
    {#if !cutoutOpen}
      <div
        class="cutout-shield"
        style:left="{targetRect.x}px"
        style:top="{targetRect.y}px"
        style:width="{targetRect.w}px"
        style:height="{targetRect.h}px"
        aria-hidden="true"
      ></div>
    {/if}

    <!-- Crisp Spotlight Frame -->
    <div
      class="spotlight-frame"
      class:pulsing={isInteractiveGate}
      style:left="{targetRect.x}px"
      style:top="{targetRect.y}px"
      style:width="{targetRect.w}px"
      style:height="{targetRect.h}px"
      aria-hidden="true"
    ></div>
  {/if}

  <!-- Tour Card -->
  <div
    class="tour-card"
    class:centered={isWelcome || !targetRect}
    style={cardStyle}
    bind:this={cardEl}
  >
    <div class="card-head">
      <span class="card-kicker tabular">{step.kicker}</span>
      <button
        type="button"
        class="skip-btn"
        onclick={skipTour}
        aria-label="Skip tour"
      >
        SKIP ×
      </button>
    </div>

    <div class="card-body">
      <h2 class="card-title">{step.title}</h2>
      <p class="card-text">{step.body}</p>

      {#if step.bullets}
        <ul class="card-bullets">
          {#each step.bullets as b}
            <li>{b}</li>
          {/each}
        </ul>
      {/if}

      <!-- Live Environment Telemetry on Welcome & Diagnostics steps -->
      {#if isWelcome}
        <div class="dev-pick-block">
          <span class="env-lbl">SELECT YOUR DEVICE</span>
          <div class="dev-pick-row" role="group" aria-label="Select Digitakt model">
            <button
              type="button"
              class="dev-pick-btn"
              class:active={devId === "dt2"}
              aria-pressed={devId === "dt2"}
              onclick={() => greipr.switchDevice("dt2")}
            >
              DT2 · DIGITAKT II
            </button>
            <button
              type="button"
              class="dev-pick-btn"
              class:active={devId === "dt1"}
              aria-pressed={devId === "dt1"}
              onclick={() => greipr.switchDevice("dt1")}
            >
              DT1 · DIGITAKT
            </button>
          </div>
          <span class="dev-pick-hint">
            You can switch devices anytime in STNG → ENGINE → DEVICE.
          </span>
        </div>

        <div class="env-strip">
          <div
            class="env-cell"
            class:ok={midiStatus === "ready"}
            class:warn={midiStatus === "unsupported" ||
              midiStatus === "denied" ||
              midiStatus === "error"}
          >
            <span class="env-lbl">WEB MIDI</span>
            <span class="env-val">{midiStatus.toUpperCase()}</span>
          </div>
          <div class="env-cell" class:ok={dt2Connected}>
            <span class="env-lbl">{devName.toUpperCase()}</span>
            <span class="env-val">
              {dt2Connected ? "CONNECTED" : "NOT DETECTED"}
            </span>
          </div>
        </div>

        {#if midiStatus === "unsupported"}
          <div class="env-note warn">
            Web MIDI is unavailable in this browser. Use Chrome/Edge/Brave (Desktop/Android) or Web MIDI Browser on iPadOS for USB hardware. You can still explore the full UI with the Demo Profile.
          </div>
        {/if}
      {:else if step.id === "dt2-diag"}
        <div class="env-strip">
          <div
            class="env-cell"
            class:ok={Boolean(diag?.ready && diag?.ok)}
            class:warn={(diag?.issues.length ?? 0) > 0}
          >
            <span class="env-lbl">0x54 STATUS</span>
            <span class="env-val">
              {#if diag?.ready && diag?.ok}
                VERIFIED OK
              {:else if (diag?.issues.length ?? 0) > 0}
                {diag?.issues.length} ISSUES
              {:else if dt2Connected}
                READY TO READ
              {:else}
                OFFLINE PREVIEW
              {/if}
            </span>
          </div>
        </div>
      {/if}
    </div>

    <!-- Progress Bar -->
    <div class="progress-rail" aria-hidden="true">
      <div
        class="progress-fill"
        style:width="{((stepIdx + 1) / STEPS.length) * 100}%"
      ></div>
    </div>

    <!-- Footer Actions -->
    <div class="card-foot">
      {#if isWelcome}
        {#if !hasAnyUserItems}
          <button
            type="button"
            class="foot-btn primary-cta"
            onclick={() => void startWithDemo()}
          >
            LOAD DEMO + START
          </button>
          <button type="button" class="foot-btn" onclick={startEmpty}>
            START EMPTY
          </button>
        {:else}
          <button
            type="button"
            class="foot-btn primary-cta"
            onclick={startEmpty}
          >
            START TOUR →
          </button>
          <button
            type="button"
            class="foot-btn"
            onclick={() => void startWithDemo()}
          >
            LOAD DEMO
          </button>
        {/if}
      {:else if isInteractiveGate}
        <button
          type="button"
          class="foot-btn prev-compact"
          disabled={stepIdx <= 1}
          onclick={prevStep}
        >
          ← PREV
        </button>
        <div class="action-prompt-bar" role="status" aria-live="polite">
          <span class="prompt-dot" aria-hidden="true"></span>
          <span class="prompt-txt">{step.actionPrompt}</span>
        </div>
      {:else}
        <button
          type="button"
          class="foot-btn"
          disabled={stepIdx <= 1}
          onclick={prevStep}
        >
          ← PREV
        </button>

        {#if isLast}
          <button
            type="button"
            class="foot-btn"
            onclick={finishAndOpenManual}
          >
            MANUAL
          </button>
          <button
            type="button"
            class="foot-btn primary-cta"
            onclick={nextStep}
          >
            DONE
          </button>
        {:else}
          <button
            type="button"
            class="foot-btn primary-cta"
            onclick={nextStep}
          >
            NEXT →
          </button>
        {/if}
      {/if}
    </div>
  </div>
</div>

<style>
  .tour-layer {
    --t-accent: #ffffff;
    --t-on-accent: #000000;
    position: fixed;
    inset: 0;
    z-index: 180;
    pointer-events: none;
    overflow: hidden;
  }

  .tour-layer[data-tour-accent="cntr"] {
    --t-accent: var(--sec-cntr-accent);
    --t-on-accent: #ffffff;
  }

  .tour-layer[data-tour-accent="fdbk"] {
    --t-accent: var(--sec-fdbk-accent);
    --t-on-accent: #000000;
  }

  .tour-layer[data-tour-accent="live"] {
    --t-accent: var(--sec-live-accent);
    --t-on-accent: #000000;
  }

  .dim-pane {
    position: fixed;
    background: rgba(0, 0, 0, 0.46);
    pointer-events: auto;
  }

  .dim-pane.full {
    inset: 0;
    background: rgba(0, 0, 0, 0.58);
    backdrop-filter: blur(2px);
  }

  .cutout-shield {
    position: fixed;
    background: transparent;
    pointer-events: auto;
  }

  .spotlight-frame {
    position: fixed;
    border: 2px solid var(--t-accent);
    box-shadow:
      0 0 0 1px rgba(0, 0, 0, 0.9),
      0 0 22px rgba(0, 0, 0, 0.7);
    pointer-events: none;
    transition:
      left 160ms ease,
      top 160ms ease,
      width 160ms ease,
      height 160ms ease;
  }

  @keyframes spotlightPulse {
    0%,
    100% {
      box-shadow:
        0 0 0 0 var(--t-accent),
        inset 0 0 0 1px var(--t-accent);
    }
    50% {
      box-shadow:
        0 0 0 6px transparent,
        inset 0 0 0 2px var(--t-accent);
    }
  }

  .spotlight-frame.pulsing {
    animation: spotlightPulse 1.35s ease-in-out infinite;
  }

  .tour-card {
    position: fixed;
    pointer-events: auto;
    background: #0b0b0b;
    border: 1px solid var(--t-accent);
    box-shadow: 0 20px 56px rgba(0, 0, 0, 0.88);
    display: flex;
    flex-direction: column;
    max-height: calc(100vh - 24px);
    overflow: hidden;
    transition: border-color 160ms ease;
  }

  .tour-card.centered {
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: min(460px, calc(100vw - 24px));
  }

  .card-head {
    display: flex;
    align-items: stretch;
    justify-content: space-between;
    min-height: 38px;
    background: #141414;
    border-bottom: 1px solid #242424;
  }

  .card-kicker {
    display: inline-flex;
    align-items: center;
    padding: 0 12px;
    font-size: var(--text-xs);
    font-weight: 800;
    letter-spacing: 0.12em;
    color: var(--t-accent);
  }

  .skip-btn {
    min-height: 38px;
    padding: 0 12px;
    border: none;
    border-left: 1px solid #242424;
    border-radius: 0;
    background: transparent;
    color: var(--fg-2);
    font-size: var(--text-xs);
    font-weight: 700;
    letter-spacing: 0.1em;
  }

  @media (hover: hover) and (pointer: fine) {
    .skip-btn:hover {
      background: #1f1f1f;
      color: var(--fg-0);
    }
  }

  .skip-btn:active {
    transform: none;
  }

  .card-body {
    padding: 14px 14px 12px;
    display: flex;
    flex-direction: column;
    gap: 9px;
    overflow-y: auto;
  }

  .card-title {
    margin: 0;
    font-size: var(--text-lg);
    font-weight: 800;
    letter-spacing: 0.08em;
    color: var(--fg-0);
  }

  .card-text {
    margin: 0;
    font-family: var(--font-sans);
    font-synthesis-weight: auto;
    letter-spacing: normal;
    font-size: 13.5px;
    line-height: 1.55;
    color: var(--fg-1);
  }

  .card-bullets {
    margin: 0;
    padding-left: 16px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-family: var(--font-sans);
    font-synthesis-weight: auto;
    letter-spacing: normal;
    font-size: 13px;
    line-height: 1.5;
    color: var(--fg-1);
  }

  .card-bullets li::marker {
    color: var(--t-accent);
  }

  .env-strip {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
    gap: 1px;
    background: #222222;
    border: 1px solid #222222;
    margin-top: 2px;
  }

  .env-cell {
    background: #101010;
    padding: 7px 9px;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .dev-pick-block {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .dev-pick-row {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1px;
    background: #1c1c1c;
    border: 1px solid #242424;
  }

  .dev-pick-btn {
    min-height: 40px;
    padding: 0 8px;
    border: none;
    border-radius: 0;
    background: #101010;
    color: var(--fg-2);
    font-size: var(--text-xs);
    font-weight: 800;
    letter-spacing: 0.08em;
    cursor: pointer;
  }

  @media (hover: hover) and (pointer: fine) {
    .dev-pick-btn:hover:not(.active) {
      background: #1a1a1a;
      color: var(--fg-0);
    }
  }

  .dev-pick-btn.active {
    background: #ffffff;
    color: #000000;
  }

  .dev-pick-hint {
    font-family: var(--font-sans);
    font-size: 12px;
    color: var(--fg-2);
    line-height: 1.35;
  }

  .env-lbl {
    font-size: var(--text-2xs);
    letter-spacing: 0.12em;
    color: var(--fg-3);
  }

  .env-val {
    font-size: var(--text-sm);
    font-weight: 800;
    color: var(--fg-1);
  }

  .env-cell.ok .env-val {
    color: var(--accent-green);
  }

  .env-cell.warn .env-val {
    color: var(--accent-amber);
  }

  .env-note {
    padding: 8px 10px;
    font-family: var(--font-sans);
    font-synthesis-weight: auto;
    letter-spacing: normal;
    font-size: 12.5px;
    line-height: 1.5;
    border: 1px solid rgba(251, 230, 1, 0.35);
    background: rgba(251, 230, 1, 0.07);
    color: var(--accent-amber);
  }

  .progress-rail {
    height: 2px;
    background: #1d1d1d;
    flex-shrink: 0;
  }

  .progress-fill {
    height: 100%;
    background: var(--t-accent);
    transition: width 180ms ease;
  }

  .card-foot {
    display: flex;
    align-items: stretch;
    gap: 1px;
    background: #1c1c1c;
    border-top: 1px solid #242424;
    flex-shrink: 0;
  }

  .foot-btn {
    flex: 1 1 0;
    min-height: 44px;
    padding: 0 10px;
    border: none;
    border-radius: 0;
    background: #121212;
    color: var(--fg-1);
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.09em;
    white-space: nowrap;
  }

  .foot-btn.prev-compact {
    flex: 0 0 84px;
  }

  @media (hover: hover) and (pointer: fine) {
    .foot-btn:hover:not(:disabled) {
      background: #1c1c1c;
      color: var(--fg-0);
    }
  }

  .foot-btn.primary-cta {
    background: var(--t-accent);
    color: var(--t-on-accent);
    flex: 1.5 1 0;
  }

  @media (hover: hover) and (pointer: fine) {
    .foot-btn.primary-cta:hover:not(:disabled) {
      filter: brightness(1.08);
      background: var(--t-accent);
      color: var(--t-on-accent);
    }
  }

  .foot-btn:active {
    transform: none;
  }

  .action-prompt-bar {
    flex: 1 1 auto;
    min-height: 44px;
    padding: 0 12px;
    background: #111111;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    color: var(--t-accent);
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.1em;
  }

  @keyframes dotBlink {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.25;
    }
  }

  .prompt-dot {
    width: 7px;
    height: 7px;
    background: var(--t-accent);
    flex-shrink: 0;
    animation: dotBlink 1s ease-in-out infinite;
  }

  .prompt-txt {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
</style>
