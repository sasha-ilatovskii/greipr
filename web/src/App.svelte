<script lang="ts">
  import { onMount, onDestroy } from "svelte";
  import { fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import { greipr, type NavTab } from "@/state/greiprStore.svelte";
  import HoldButton from "@/components/HoldButton.svelte";
  import ConfirmDialog from "@/components/ConfirmDialog.svelte";
  import SyncOverlay from "@/components/SyncOverlay.svelte";
  import OrthoNumpad from "@/components/OrthoNumpad.svelte";
  import OrthoSelect from "@/components/OrthoSelect.svelte";
  import LiveScreen from "@/screens/LiveScreen.svelte";
  import CtrlScreen from "@/screens/CtrlScreen.svelte";
  import FdbkScreen from "@/screens/FdbkScreen.svelte";
  import PrflScreen from "@/screens/PrflScreen.svelte";
  import SettingsDrawer from "@/screens/SettingsDrawer.svelte";
  import ManualScreen from "@/screens/ManualScreen.svelte";
  import OnboardingTour from "@/components/OnboardingTour.svelte";
  import DitheredTabGlow from "@/components/DitheredTabGlow.svelte";

  const TABS: Array<{
    id: NavTab;
    label: string;
    theme: "cntr" | "fdbk" | "live";
  }> = [
    { id: "CTRL", label: "CNTR", theme: "cntr" },
    { id: "FBCK", label: "FDBK", theme: "fdbk" },
    { id: "LIVE", label: "LIVE", theme: "live" },
  ];

  const snap = $derived(greipr.snapshot);
  const armed = $derived(snap?.config.armed ?? true);
  const diagIssueCount = $derived(snap?.diagnostics.issues?.length ?? 0);
  const profilesOpen = $derived(
    !greipr.settingsOpen && !greipr.manualOpen && greipr.activeTab === "PRFL",
  );
  const activeSection = $derived(
    greipr.settingsOpen || greipr.manualOpen
      ? "neutral"
      : greipr.activeTab === "CTRL"
        ? "cntr"
        : greipr.activeTab === "FBCK"
          ? "fdbk"
          : greipr.activeTab === "LIVE"
            ? "live"
            : "neutral",
  );
  let isLandscape = $state(
    typeof window !== "undefined"
      ? window.matchMedia("(orientation: landscape)").matches
      : false,
  );
  const showTopBar = $derived(!greipr.manualOpen);
  const showBottomBar = $derived(
    !greipr.manualOpen &&
      (isLandscape || !greipr.hideBottomBar || greipr.settingsOpen),
  );

  function onKeydown(e: KeyboardEvent) {
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

    if (e.key === "Escape") {
      if (greipr.confirmDialog) greipr.closeConfirm();
      else if (greipr.numpad) greipr.closeNumpad();
      else if (greipr.selectPicker) greipr.closeSelect();
      else if (snap?.learn.active) greipr.stopLearn();
      else if (greipr.tourActive) greipr.finishTour(true);
      else if (greipr.manualOpen) greipr.closeManual();
      else if (greipr.settingsOpen) greipr.toggleSettings();
      return;
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
      e.preventDefault();
      void greipr.saveActiveProfile();
      return;
    }
    if (!e.metaKey && !e.ctrlKey && !e.altKey && showBottomBar) {
      if (e.key === "1") greipr.setTab("CTRL");
      else if (e.key === "2") greipr.setTab("FBCK");
      else if (e.key === "3") greipr.setTab("LIVE");
      else if (e.key === "4") greipr.setTab("PRFL");
    }
  }

  onMount(() => {
    void greipr.init();
    window.addEventListener("keydown", onKeydown);
    const mqLand = window.matchMedia("(orientation: landscape)");
    const syncOrientation = () => {
      isLandscape = mqLand.matches;
    };
    syncOrientation();
    mqLand.addEventListener("change", syncOrientation);
    return () => {
      mqLand.removeEventListener("change", syncOrientation);
    };
  });

  onDestroy(() => {
    window.removeEventListener("keydown", onKeydown);
  });
</script>

<div class="app-shell" data-section={activeSection}>
  <!-- TOP BAR: Profiles button (left) + SYNC / ARMD / STNG (right) -->
  {#if showTopBar}
    <header class="topbar" data-tour="topbar">
    <button
      type="button"
      class="profiles-top-btn"
      class:active-prfl={profilesOpen}
      onclick={() => greipr.setTab("PRFL")}
      title="Manage profiles"
    >
      <span class="profiles-btn-title">PROFILES</span>
      <span class="profiles-btn-sub truncate">
        {(
          snap?.config.active_profile ?? "UNTITLED"
        ).toUpperCase()}{#if snap?.dirty}<span class="dirty-mark">*</span>{/if}
      </span>
    </button>

    <div class="topbar-actions">
      <button
        type="button"
        class="top-action sync-btn"
        class:is-syncing={snap?.sync.active}
        onclick={() => greipr.requestSync()}
        title="Read-only SysEx sync from {greipr.catalog?.device?.name ?? 'Digitakt II'}"
      >
        {snap?.sync.active ? "SYNC..." : "SYNC"}
      </button>

      <HoldButton
        class="top-action arm-btn {armed ? 'is-armed' : 'is-safe'}"
        holdMs={1000}
        onTrigger={() => greipr.setArmed(!armed)}
        onTap={() =>
          greipr.showToast("Hold to toggle ARMD / SAFE", "info", 1400)}
        title="Hold to switch ARMD / SAFE"
      >
        {armed ? "ARMD" : "SAFE"}
      </HoldButton>

      <button
        type="button"
        class="top-action stng-btn"
        data-tour="stng-btn"
        class:active-stng={greipr.settingsOpen}
        class:has-warn={!greipr.settingsOpen &&
          (diagIssueCount > 0 ||
            greipr.midiStatus === "unsupported" ||
            greipr.midiStatus === "denied")}
        onclick={() => greipr.toggleSettings()}
        aria-label="Settings and Diagnostics"
      >
        <span>STNG</span>
        {#if diagIssueCount > 0}
          <span class="diag-badge">{diagIssueCount}</span>
        {:else if !snap?.dt2_connected}
          <span class="dt2-dot" title="{greipr.catalog?.device?.name ?? 'Digitakt II'} not connected"></span>
        {/if}
      </button>
    </div>
  </header>
  {/if}

  <!-- BODY STAGE (Workspace + Bottom Bar; overlays like OrthoNumpad cover both!) -->
  <div class="body-stage">
    <!-- MAIN WORKSPACE -->
    <main class="screen-stage">
      {#if greipr.bootError}
        <div class="boot-state err">
          <div class="boot-title">ENGINE BOOT ERROR</div>
          <p>{greipr.bootError}</p>
        </div>
      {:else if !greipr.ready}
        <div class="boot-state">
          <div class="boot-title">LOADING GREIPR WASM CORE...</div>
        </div>
      {:else if greipr.manualOpen}
        <ManualScreen />
      {:else if greipr.settingsOpen}
        <SettingsDrawer />
      {:else if greipr.activeTab === "LIVE"}
        <LiveScreen />
      {:else if greipr.activeTab === "CTRL"}
        <CtrlScreen />
      {:else if greipr.activeTab === "FBCK"}
        <FdbkScreen />
      {:else if greipr.activeTab === "PRFL"}
        <PrflScreen />
      {/if}
    </main>

    <!-- BOTTOM NAVIGATION BAR (Hidden on Mapping Edit Screen to free space & prevent unsaved tab jumps) -->
    {#if showBottomBar}
      <div class="bottom-dock">
        <nav class="bottom-bar" aria-label="Primary navigation">
          {#each TABS as t}
            {@const active = !greipr.settingsOpen &&
              !greipr.manualOpen && greipr.activeTab === t.id}
            <button
              type="button"
              class="bottom-btn tab-{t.theme}"
              data-tour="tab-{t.id}"
              class:active
              onclick={() => greipr.setTab(t.id)}
            >
              <DitheredTabGlow {active} landscape={isLandscape} />
              <span class="bottom-btn-lbl">{t.label}</span>
            </button>
          {/each}
        </nav>
      </div>
    {/if}

    <!-- Slide-up Toast Overlay anchored to bottom of Body Stage (works with or without Bottom Bar) -->
    {#if greipr.toast}
      <button
        type="button"
        class="toast-overlay {greipr.toast.tone}"
        class:full-bleed={!showBottomBar}
        aria-label="Dismiss notification"
        onclick={() => greipr.dismissToast()}
        transition:fly={{ y: 64, duration: 210, opacity: 1, easing: cubicOut }}
      >
        <span class="toast-text truncate" role="status" aria-live="polite">
          {greipr.toast.text}
        </span>
      </button>
    {/if}

    {#if greipr.numpad}
      <OrthoNumpad
        title={greipr.numpad.title}
        value={greipr.numpad.value}
        min={greipr.numpad.min}
        max={greipr.numpad.max}
        digits={greipr.numpad.digits}
        guidedParam={greipr.numpad.guidedParam}
        formatValue={greipr.numpad.formatValue}
        onConfirm={(val) => {
          const cb = greipr.numpad?.onConfirm;
          greipr.closeNumpad();
          cb?.(val);
        }}
        onCancel={() => greipr.closeNumpad()}
      />
    {/if}

    {#if greipr.selectPicker}
      <OrthoSelect
        title={greipr.selectPicker.title}
        value={greipr.selectPicker.value}
        options={greipr.selectPicker.options}
        onSelect={(val) => {
          const cb = greipr.selectPicker?.onSelect;
          greipr.closeSelect();
          cb?.(val);
        }}
        onCancel={() => greipr.closeSelect()}
      />
    {/if}
  </div>

  <ConfirmDialog />
  <SyncOverlay
    active={snap?.sync.active ?? false}
    status={snap?.sync.status ?? ""}
  />
  {#if greipr.tourActive}
    <OnboardingTour />
  {/if}
</div>

<style>
  .app-shell {
    --topbar-seam: #4a4a4a;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    background: var(--bg-0);
  }

  .app-shell[data-section="cntr"] {
    --section-accent: var(--sec-cntr-accent);
    --section-on-accent: var(--sec-cntr-on-accent);
    --section-bg: var(--sec-cntr-bg);
    --section-tint: var(--sec-cntr-tint);
    --section-border: var(--sec-cntr-border);
    --btn-accent-bg: color-mix(in srgb, var(--sec-cntr-accent) 82%, #000000);
    --topbar-seam: var(--sec-cntr-accent);
    --stage-bg: #030814;
    --surface-panel: #081122;
    --surface-card: #0c172c;
    --surface-control: #13213d;
    --surface-control-hover: #1b2d52;
    --surface-hairline: #1d3158;
  }

  .app-shell[data-section="fdbk"] {
    --section-accent: var(--sec-fdbk-accent);
    --section-on-accent: var(--sec-fdbk-on-accent);
    --section-bg: var(--sec-fdbk-bg);
    --section-tint: var(--sec-fdbk-tint);
    --section-border: var(--sec-fdbk-border);
    --btn-accent-bg: color-mix(in srgb, var(--sec-fdbk-accent) 84%, #000000);
    --topbar-seam: var(--sec-fdbk-accent);
    --stage-bg: #110703;
    --surface-panel: #1b0d06;
    --surface-card: #221109;
    --surface-control: #2d180e;
    --surface-control-hover: #3b2013;
    --surface-hairline: #422416;
  }

  .app-shell[data-section="live"] {
    --section-accent: var(--sec-live-accent);
    --section-on-accent: var(--sec-live-on-accent);
    --section-bg: var(--sec-live-bg);
    --section-tint: var(--sec-live-tint);
    --section-border: var(--sec-live-border);
    --btn-accent-bg: color-mix(in srgb, var(--sec-live-accent) 78%, #000000);
    --topbar-seam: var(--sec-live-accent);
    --stage-bg: #070b02;
    --surface-panel: #0e1504;
    --surface-card: #131c06;
    --surface-control: #1a2609;
    --surface-control-hover: #24350d;
    --surface-hairline: #293b10;
  }

  .topbar {
    flex-shrink: 0;
    min-height: var(--topbar-h);
    padding: env(safe-area-inset-top, 0px) 0 0 0;
    background: var(--bg-0);
    border-bottom: 2px solid var(--topbar-seam);
    display: grid;
    grid-template-columns: minmax(0, 1fr) repeat(3, var(--subnav-btn-w));
    align-items: stretch;
    gap: 1px;
  }

  @media (max-width: 440px) {
    .topbar {
      --subnav-btn-w: var(--subnav-btn-w-sm);
    }
  }

  .profiles-top-btn {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: 2px;
    min-height: var(--topbar-h);
    min-width: 0;
    padding: 4px 12px;
    border: none;
    border-radius: 0;
    background: #111111;
    color: var(--fg-0);
    text-align: left;
  }

  @media (hover: hover) and (pointer: fine) {
    .profiles-top-btn:hover {
      background: #191919;
    }
  }

  .profiles-top-btn.active-prfl {
    background: var(--btn-white-bg);
    color: var(--bg-0);
  }

  .profiles-btn-title {
    font-size: var(--text-sm);
    font-weight: 700;
    letter-spacing: 0.12em;
    color: var(--fg-2);
    line-height: 1.1;
  }

  .profiles-top-btn.active-prfl .profiles-btn-title {
    color: var(--bg-2);
  }

  .profiles-btn-sub {
    width: 100%;
    font-size: clamp(12px, 1.8vw, 15px);
    font-weight: 800;
    color: var(--fg-0);
    line-height: 1.15;
    letter-spacing: 0.06em;
  }

  .profiles-top-btn.active-prfl .profiles-btn-sub {
    color: var(--bg-0);
  }

  .dirty-mark {
    color: var(--accent-amber);
    margin-left: 2px;
  }

  .profiles-top-btn.active-prfl .dirty-mark {
    color: var(--bg-0);
    font-weight: 900;
  }

  @media (max-width: 560px) {
    .profiles-top-btn {
      padding: 4px 12px;
    }
    .profiles-btn-title {
      font-size: var(--text-xs);
    }
    .profiles-btn-sub {
      font-size: clamp(13px, 3.5vw, 15px);
    }
  }

  .topbar-actions {
    display: contents;
  }

  :global(.topbar .top-action) {
    width: 100%;
    min-width: 0;
    min-height: var(--topbar-h);
    height: 100%;
    padding: 0 8px;
    border: none;
    border-radius: 0;
    font-size: var(--text-sm);
    font-weight: 700;
    letter-spacing: 0.1em;
    color: var(--fg-0);
    white-space: nowrap;
  }

  @media (max-width: 600px) {
    :global(.topbar .top-action) {
      padding: 0 4px;
      gap: 4px;
      font-size: var(--text-sm);
      letter-spacing: 0.07em;
    }
  }

  .sync-btn {
    background: #171717;
  }

  @media (hover: hover) and (pointer: fine) {
    .sync-btn:hover {
      background: #202020;
    }
  }

  .sync-btn.is-syncing {
    background: #0b2427;
    color: var(--accent-cyan);
  }

  :global(.topbar .arm-btn.is-armed) {
    background: #1c1c1c;
    color: var(--fg-0);
  }

  @media (hover: hover) and (pointer: fine) {
    :global(.topbar .arm-btn.is-armed:hover) {
      background: #252525;
    }
  }

  :global(.topbar .arm-btn.is-safe) {
    background: var(--btn-red-bg);
    color: #ffffff;
    font-weight: 700;
  }

  .stng-btn {
    background: #222222;
  }

  @media (hover: hover) and (pointer: fine) {
    .stng-btn:hover {
      background: #2c2c2c;
    }
  }

  .stng-btn.active-stng {
    background: var(--btn-white-bg);
    color: var(--bg-0);
    font-weight: 700;
  }

  .stng-btn.has-warn {
    color: var(--accent-red);
  }

  .diag-badge {
    background: var(--accent-red);
    color: #fff;
    border-radius: 0;
    font-size: var(--text-sm);
    padding: 1px 5px;
    font-weight: 800;
  }

  .dt2-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--fg-3);
  }

  .body-stage {
    position: relative;
    flex: 1;
    min-width: 0;
    min-height: 0;
    display: flex;
    flex-direction: column;
    gap: 0;
    overflow: hidden;
  }

  .screen-stage {
    position: relative;
    flex: 1;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    background: var(--stage-bg);
  }

  .bottom-dock {
    position: relative;
    flex-shrink: 0;
    overflow: hidden;
  }

  .bottom-bar {
    min-height: var(--bottombar-h);
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    align-items: stretch;
    gap: 0;
    padding: 0 0 env(safe-area-inset-bottom, 0px) 0;
    background: var(--stage-bg);
  }

  .bottom-btn {
    position: relative;
    overflow: hidden;
    min-height: var(--bottombar-h);
    height: var(--bottombar-h);
    border: none;
    border-radius: 0;
    background: transparent;
    color: var(--fg-2);
    font-weight: 800;
    font-size: clamp(15px, 2.6vw, 32px);
    letter-spacing: 0.12em;
    padding: 0 6px;
    transition: color 85ms ease-out;
  }

  .bottom-btn.tab-cntr {
    --tab-glow-color: var(--sec-cntr-accent);
    --tab-glow-core-color: #71efff;
    color: color-mix(in srgb, var(--sec-cntr-accent) 62%, var(--fg-3));
  }

  .bottom-btn.tab-fdbk {
    --tab-glow-color: var(--sec-fdbk-accent);
    --tab-glow-core-color: #ffce86;
    color: color-mix(in srgb, var(--sec-fdbk-accent) 58%, var(--fg-3));
  }

  .bottom-btn.tab-live {
    --tab-glow-color: var(--sec-live-accent);
    --tab-glow-core-color: #eeffa3;
    color: color-mix(in srgb, var(--sec-live-accent) 52%, var(--fg-3));
  }

  @media (hover: hover) and (pointer: fine) {
    .bottom-btn:hover:not(:disabled) {
      background: transparent;
      border-color: transparent;
    }
  }

  @media (hover: hover) and (pointer: fine) {
    .bottom-btn:hover:not(.active):not(:disabled) {
      background: transparent;
      border-color: transparent;
      color: var(--fg-1);
    }
  }

  .bottom-btn:active:not(:disabled) {
    background: transparent;
    border-color: transparent;
    transform: none;
  }

  .bottom-btn-lbl {
    position: relative;
    z-index: 1;
    display: inline-block;
    line-height: 1;
  }

  @media (orientation: landscape) {
    .body-stage {
      flex-direction: row;
      gap: 0;
    }

    .bottom-dock {
      order: -1;
      height: 100%;
      width: calc(var(--bottombar-h) + env(safe-area-inset-left, 0px));
    }

    .bottom-bar {
      height: 100%;
      min-height: 0;
      width: 100%;
      grid-template-columns: 1fr;
      grid-template-rows: repeat(3, minmax(0, 1fr));
      padding: 0 0 0 env(safe-area-inset-left, 0px);
    }

    .bottom-btn {
      min-height: 0;
      width: 100%;
      height: 100%;
      padding: 0;
      font-size: clamp(15px, 3.2vh, 30px);
    }

    .bottom-btn-lbl {
      writing-mode: vertical-rl;
      transform: rotate(180deg);
    }
  }

  .bottom-btn.active {
    color: #ffffff;
    transition-duration: 0ms;
  }

  .toast-overlay {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 20;
    width: auto;
    height: calc(var(--bottombar-h) + env(safe-area-inset-bottom, 0px));
    min-height: var(--bottombar-h);
    padding: 0 18px env(safe-area-inset-bottom, 0px);
    border: none;
    border-radius: 0;
    border-top: 2px solid var(--fg-1);
    background: #1b1b1b;
    color: var(--fg-0);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: var(--text-md);
    font-weight: 800;
    letter-spacing: 0.08em;
    cursor: pointer;
  }

  @media (orientation: landscape) {
    .toast-overlay {
      left: calc(var(--bottombar-h) + env(safe-area-inset-left, 0px));
    }

    .toast-overlay.full-bleed {
      left: 0;
    }
  }

  @media (hover: hover) and (pointer: fine) {
    .toast-overlay:hover {
      background: #242424;
      border-color: var(--fg-0);
    }
  }

  .toast-overlay:active {
    transform: none;
  }

  .toast-overlay.ok {
    background: #062918;
    border-top-color: var(--accent-green);
    color: #95f6c1;
  }

  .toast-overlay.warn {
    background: #2a2604;
    border-top-color: var(--accent-amber);
    color: #fff480;
  }

  .toast-overlay.err {
    background: #35080b;
    border-top-color: var(--accent-red);
    color: #ff8a8f;
  }

  .toast-text {
    max-width: 100%;
  }

  .boot-state {
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    padding: 24px;
    text-align: center;
    color: var(--fg-2);
  }

  .boot-state.err {
    color: var(--accent-red);
  }

  .boot-title {
    font-weight: 800;
    letter-spacing: 0.12em;
  }

  .truncate {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
</style>
