<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { greipr, type NavTab } from '@/state/greiprStore.svelte';
  import HoldButton from '@/components/HoldButton.svelte';
  import ConfirmDialog from '@/components/ConfirmDialog.svelte';
  import SyncOverlay from '@/components/SyncOverlay.svelte';
  import LiveScreen from '@/screens/LiveScreen.svelte';
  import CtrlScreen from '@/screens/CtrlScreen.svelte';
  import FdbkScreen from '@/screens/FdbkScreen.svelte';
  import PrflScreen from '@/screens/PrflScreen.svelte';
  import SettingsDrawer from '@/screens/SettingsDrawer.svelte';

  const TABS: Array<{ id: NavTab; short: string; label: string }> = [
    { id: 'LIVE', short: 'L', label: 'LIVE' },
    { id: 'CTRL', short: 'C', label: 'CTRL' },
    { id: 'FBCK', short: 'F', label: 'FDBK' },
    { id: 'PRFL', short: 'P', label: 'PRFL' },
  ];

  const snap = $derived(greipr.snapshot);
  const armed = $derived(snap?.config.armed ?? true);
  const diagIssueCount = $derived(snap?.diagnostics.issues?.length ?? 0);

  function onKeydown(e: KeyboardEvent) {
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (e.key === 'Escape') {
      if (greipr.confirmDialog) greipr.closeConfirm();
      else if (snap?.learn.active) greipr.stopLearn();
      else if (greipr.settingsOpen) greipr.toggleSettings();
      return;
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
      e.preventDefault();
      void greipr.saveActiveProfile();
      return;
    }
    if (!e.metaKey && !e.ctrlKey && !e.altKey) {
      if (e.key === '1') greipr.setTab('LIVE');
      else if (e.key === '2') greipr.setTab('CTRL');
      else if (e.key === '3') greipr.setTab('FBCK');
      else if (e.key === '4') greipr.setTab('PRFL');
    }
  }

  onMount(() => {
    void greipr.init();
    window.addEventListener('keydown', onKeydown);
  });

  onDestroy(() => {
    window.removeEventListener('keydown', onKeydown);
  });
</script>

<div class="app-shell">
  <!-- TOP STATUS BAR -->
  <header class="topbar">
    <div class="topbar-left">
      <div class="brand" title="Greipr Digitakt II MIDI Mediator">
        <span class="brand-mark">GR</span>
        <span class="brand-profile truncate">
          {snap?.config.active_profile ?? 'GREIPR'}{#if snap?.dirty}<span class="dirty-dot">*</span>{/if}
        </span>
      </div>

      <!-- Live MIDI Port Pills -->
      <div class="port-strip">
        <button
          type="button"
          class="port-pill"
          class:connected={snap?.dt2_connected}
          onclick={() => greipr.toggleSettings()}
          title="Digitakt II USB MIDI status"
        >
          <span class="led" class:on={snap?.dt2_connected}></span>
          <span>DT2</span>
        </button>
        {#each greipr.ports.filter((p) => !p.isDt2).slice(0, 3) as p (p.slot)}
          {@const hot = (snap?.now_ms ?? 0) - (snap?.port_activity[p.slot] ?? 0) < 260}
          <button
            type="button"
            class="port-pill connected"
            class:hot
            onclick={() => greipr.toggleSettings()}
            title="P{p.slot}: {p.name}"
          >
            <span class="led on" class:hot></span>
            <span>P{p.slot}</span>
          </button>
        {/each}
      </div>
    </div>

    <div class="topbar-right">
      <!-- BPM Tap Pill -->
      <button
        type="button"
        class="compact bpm-pill tabular"
        onclick={() => greipr.tapTempo()}
        title="Tap tempo (auto-locks to MIDI Clock 0xF8 when received)"
      >
        <span class="clk-dot" class:locked={greipr.clockLocked}></span>
        {Math.round(greipr.bpm)}
      </button>

      <!-- One-tap SysEx SYNC -->
      <button
        type="button"
        class="compact"
        class:cyan={snap?.sync.active}
        onclick={() => greipr.requestSync()}
        title="Read-only SysEx sync from Digitakt II"
      >
        {snap?.sync.active ? 'SYNC...' : 'SYNC'}
      </button>

      <!-- Stage-safe Hold to toggle ARM / SAFE -->
      <HoldButton
        class="compact arm-btn {armed ? 'is-armed' : 'is-safe'}"
        holdMs={340}
        onTrigger={() => greipr.setArmed(!armed)}
        onTap={() => greipr.showToast('Hold to toggle ARM / SAFE', 'info', 1400)}
        title="Hold briefly to switch ARM / SAFE MODE"
      >
        {armed ? 'ARM' : 'SAFE'}
      </HoldButton>

      <!-- Settings & 0x54 Diagnostics Trigger -->
      <button
        type="button"
        class="compact stng-btn"
        class:has-warn={diagIssueCount > 0 || greipr.midiStatus === 'unsupported' || greipr.midiStatus === 'denied'}
        onclick={() => greipr.toggleSettings()}
        aria-label="Settings and Diagnostics"
      >
        STNG
        {#if diagIssueCount > 0}
          <span class="diag-badge">{diagIssueCount}</span>
        {/if}
      </button>
    </div>
  </header>

  <!-- BODY: Left Rail (Desktop/Tablet) + Active Screen -->
  <div class="workspace">
    <nav class="left-rail" aria-label="Primary navigation">
      {#each TABS as t}
        <button
          type="button"
          class="rail-btn"
          class:active={greipr.activeTab === t.id}
          onclick={() => greipr.setTab(t.id)}
        >
          <span class="rail-short">{t.short}</span>
          <span class="rail-lbl">{t.label}</span>
        </button>
      {/each}
    </nav>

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
      {:else if greipr.activeTab === 'LIVE'}
        <LiveScreen />
      {:else if greipr.activeTab === 'CTRL'}
        <CtrlScreen />
      {:else if greipr.activeTab === 'FBCK'}
        <FdbkScreen />
      {:else if greipr.activeTab === 'PRFL'}
        <PrflScreen />
      {/if}
    </main>
  </div>

  <!-- BOTTOM TAB BAR (Mobile Portrait / Narrow Screens) -->
  <nav class="bottom-bar" aria-label="Mobile navigation">
    {#each TABS as t}
      <button
        type="button"
        class="bottom-btn"
        class:active={greipr.activeTab === t.id}
        onclick={() => greipr.setTab(t.id)}
      >
        <span class="bottom-lbl">{t.label}</span>
      </button>
    {/each}
  </nav>

  <!-- Floating Toast -->
  {#if greipr.toast}
    <div class="toast-wrap" role="status" aria-live="polite">
      <div class="toast {greipr.toast.tone}">{greipr.toast.text}</div>
    </div>
  {/if}

  <SettingsDrawer />
  <ConfirmDialog />
  <SyncOverlay active={snap?.sync.active ?? false} status={snap?.sync.status ?? ''} />
</div>

<style>
  .app-shell {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    background: var(--bg-0);
  }

  .topbar {
    flex-shrink: 0;
    height: var(--topbar-h);
    padding: 0 10px;
    padding-top: env(safe-area-inset-top, 0px);
    background: var(--bg-1);
    border-bottom: 1px solid var(--border-subtle);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .topbar-left,
  .topbar-right {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
  }

  .brand-mark {
    flex-shrink: 0;
    background: var(--fg-0);
    color: var(--bg-0);
    font-weight: 900;
    font-size: 11px;
    letter-spacing: 0.06em;
    padding: 4px 6px;
    border-radius: var(--radius-xs);
  }

  .brand-profile {
    font-size: 12px;
    font-weight: 700;
    color: var(--fg-0);
    max-width: 120px;
  }

  @media (min-width: 640px) {
    .brand-profile {
      max-width: 220px;
    }
  }

  .dirty-dot {
    color: var(--accent-amber);
    margin-left: 2px;
  }

  .port-strip {
    display: none;
    align-items: center;
    gap: 4px;
  }

  @media (min-width: 560px) {
    .port-strip {
      display: flex;
    }
  }

  .port-pill {
    min-height: 28px;
    padding: 2px 7px;
    font-size: 10px;
    font-weight: 700;
    background: var(--bg-0);
    border-color: var(--border-subtle);
    color: var(--fg-3);
  }

  .port-pill.connected {
    color: var(--fg-1);
    border-color: var(--border-mid);
  }

  .port-pill.hot {
    border-color: var(--accent-cyan);
    color: var(--fg-0);
  }

  .led {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--border-mid);
  }

  .led.on {
    background: var(--accent-green);
  }

  .led.hot {
    background: var(--accent-cyan);
    box-shadow: 0 0 6px var(--accent-cyan);
  }

  .bpm-pill {
    display: none;
  }

  @media (min-width: 440px) {
    .bpm-pill {
      display: inline-flex;
    }
  }

  .clk-dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--fg-3);
  }

  .clk-dot.locked {
    background: var(--accent-green);
  }

  :global(.arm-btn.is-armed) {
    border-color: var(--fg-1);
    color: var(--fg-0);
    font-weight: 800;
  }

  :global(.arm-btn.is-safe) {
    background: var(--accent-red);
    border-color: var(--accent-red);
    color: #fff;
    font-weight: 800;
  }

  .stng-btn.has-warn {
    border-color: var(--accent-red);
    color: var(--accent-red);
  }

  .diag-badge {
    background: var(--accent-red);
    color: #fff;
    border-radius: 999px;
    font-size: 9px;
    padding: 1px 5px;
    font-weight: 800;
  }

  .workspace {
    flex: 1;
    display: flex;
    overflow: hidden;
    min-height: 0;
  }

  .left-rail {
    display: none;
    width: var(--rail-w);
    flex-shrink: 0;
    background: var(--bg-1);
    border-right: 1px dashed var(--border-mid);
    padding: 10px 8px;
    flex-direction: column;
    gap: 8px;
  }

  @media (min-width: 768px) {
    .left-rail {
      display: flex;
    }
  }

  .rail-btn {
    width: 100%;
    min-height: 58px;
    flex-direction: column;
    gap: 2px;
    padding: 8px 4px;
    background: transparent;
    border: 1px solid transparent;
    color: var(--fg-2);
  }

  .rail-btn.active {
    background: var(--fg-0);
    color: var(--bg-0);
    border-color: var(--fg-0);
  }

  .rail-short {
    font-size: 15px;
    font-weight: 900;
    line-height: 1;
  }

  .rail-lbl {
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.08em;
  }

  .screen-stage {
    flex: 1;
    min-width: 0;
    height: 100%;
    overflow: hidden;
  }

  .bottom-bar {
    flex-shrink: 0;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 4px;
    padding: 6px 8px calc(6px + env(safe-area-inset-bottom, 0px));
    background: var(--bg-1);
    border-top: 1px solid var(--border-subtle);
  }

  @media (min-width: 768px) {
    .bottom-bar {
      display: none;
    }
  }

  .bottom-btn {
    min-height: 44px;
    background: transparent;
    border-color: transparent;
    color: var(--fg-2);
    font-weight: 700;
    font-size: 11px;
    letter-spacing: 0.08em;
  }

  .bottom-btn.active {
    background: var(--fg-0);
    color: var(--bg-0);
  }

  .toast-wrap {
    position: fixed;
    left: 50%;
    bottom: calc(var(--bottombar-h) + 14px);
    transform: translateX(-50%);
    z-index: 180;
    pointer-events: none;
  }

  @media (min-width: 768px) {
    .toast-wrap {
      bottom: 20px;
    }
  }

  .toast {
    background: var(--bg-2);
    border: 1px solid var(--fg-1);
    color: var(--fg-0);
    padding: 8px 16px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.04em;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.7);
    white-space: nowrap;
  }

  .toast.ok {
    border-color: var(--accent-green);
    color: var(--accent-green);
  }

  .toast.warn {
    border-color: var(--accent-amber);
    color: var(--accent-amber);
  }

  .toast.err {
    border-color: var(--accent-red);
    color: var(--accent-red);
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
    letter-spacing: 0.1em;
  }

  .truncate {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
</style>
