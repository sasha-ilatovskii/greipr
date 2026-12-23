<script lang="ts">
  import { onDestroy } from "svelte";
  import { slide } from "svelte/transition";
  import {
    greipr,
    type SelectOption,
    type SettingsPanelId,
  } from "@/state/greiprStore.svelte";
  import OptionStepper from "@/components/OptionStepper.svelte";
  import NumberStepper from "@/components/NumberStepper.svelte";
  import ScrollArea from "@/components/ScrollArea.svelte";
  import type { DeviceId, GreiprConfig } from "@/types/greipr";

  const snap = $derived(greipr.snapshot);
  const cfg = $derived(snap?.config);
  const diag = $derived(snap?.diagnostics);
  const devInfo = $derived(snap?.dt2_device_info);
  const devShort = $derived(greipr.catalog?.device?.short_name ?? "DT2");
  const devName = $derived(greipr.catalog?.device?.name ?? "Digitakt II");
  const trackLabels = $derived(greipr.catalog?.device?.track_labels ?? null);

  const DEVICE_OPTIONS: SelectOption[] = [
    { value: "dt2", code: "DT2", label: "Digitakt II" },
    { value: "dt1", code: "DT1", label: "Digitakt" },
  ];

  type SettingsPanel = SettingsPanelId | null;
  let openPanel = $state<SettingsPanel>(null);
  let bodyEl = $state<HTMLDivElement | null>(null);

  $effect(() => {
    const req = greipr.settingsPanelRequest;
    if (req !== null) {
      openPanel = req === "none" ? null : req;
      greipr.settingsPanelRequest = null;
    }
  });

  $effect(() => {
    greipr.settingsActivePanel = openPanel;
  });

  onDestroy(() => {
    greipr.settingsActivePanel = null;
  });

  function togglePanel(panel: Exclude<SettingsPanel, null>) {
    openPanel = openPanel === panel ? null : panel;
  }

  $effect(() => {
    const panel = openPanel;
    const container = bodyEl;
    if (!panel || !container) return;
    const timer = setTimeout(() => {
      const el = container.querySelector<HTMLElement>(
        `[data-panel="${panel}"]`,
      );
      if (!el) return;
      const cRect = container.getBoundingClientRect();
      const eRect = el.getBoundingClientRect();
      if (eRect.top < cRect.top || eRect.bottom > cRect.bottom) {
        const targetTop = container.scrollTop + (eRect.top - cRect.top);
        container.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
      }
    }, 160);
    return () => clearTimeout(timer);
  });

  function pad2(n: number): string {
    return String(Math.max(0, Math.floor(n))).padStart(2, "0");
  }

  const PORT_SLOT_OPTIONS: SelectOption[] = [
    { value: "0", code: "NONE", label: "None (Unassigned / Disabled)" },
    ...Array.from({ length: 16 }, (_, i) => ({
      value: String(i + 1),
      code: `P${pad2(i + 1)}`,
      label: `Port Slot ${i + 1}`,
    })),
  ];

  const SYNC_MODE_OPTIONS: SelectOption[] = [
    { value: "smart", code: "SMRT", label: "Smart Sync (Active + Mapped)" },
    { value: "active", code: "ACTV", label: "Active Track Only" },
    { value: "full", code: "FULL", label: "Full Sync (All 16 Tracks)" },
  ];

  const BOOT_SYNC_OPTIONS: SelectOption[] = [
    { value: "needed", code: "NEED", label: "Needed (When Missing)" },
    { value: "always", code: "ALWS", label: "Always On Boot" },
    { value: "off", code: "OFF", label: "Off (Manual Only)" },
  ];

  const TRACK_POLL_OPTIONS: SelectOption[] = [
    { value: "off", code: "OFF", label: "Off" },
    { value: "1/4", code: "1/4", label: "1/4 Note" },
    { value: "1/8", code: "1/8", label: "1/8 Note" },
    { value: "1/16", code: "1/16", label: "1/16 Note" },
  ];

  const REL_INIT_OPTIONS: SelectOption[] = [
    { value: "center", code: "CNTR", label: "Center (64)" },
    { value: "wait", code: "WAIT", label: "Wait For Sync" },
  ];

  const PASSTHROUGH_OPTIONS: SelectOption[] = [
    { value: "off", code: "OFF", label: "Off (Block Unmapped)" },
    { value: "notes", code: "NOTE", label: "Notes Only" },
    { value: "all", code: "ALL", label: "All Messages" },
  ];

  const DT2_SEND_OPTIONS: SelectOption[] = [
    { value: "cc", code: "CC", label: "CC" },
    { value: "hybrid", code: "HYBR", label: "Hybrid (LFO Speed and Depth via NRPN)" },
  ];

  const SYNC_ON_PC_OPTIONS: SelectOption[] = [
    { value: "off", code: "OFF", label: "Off (Manual Sync)" },
    { value: "on", code: "ON", label: "On (Sync on Program Change)" },
  ];

  const CLOCK_SRC_OPTIONS: SelectOption[] = [
    { value: "auto", code: "AUTO", label: "Auto (MIDI Clock 0xF8)" },
    { value: "manual", code: "MANL", label: "Manual BPM" },
  ];

  function openPortSlotPicker(deviceName: string, currentSlot: number | null) {
    greipr.openSelect({
      title: deviceName.toUpperCase(),
      value: String(currentSlot ?? 0),
      options: PORT_SLOT_OPTIONS,
      onSelect: (val) => {
        const n = Number(val);
        greipr.reassignPortSlot(deviceName, n === 0 ? null : n);
      },
    });
  }

  const assignedPortsCount = $derived(
    greipr.ports.filter((p) => p.slot !== null).length,
  );

  const portsSummary = $derived.by(() => {
    if (
      greipr.midiStatus === "unsupported" ||
      greipr.midiStatus === "denied" ||
      greipr.midiStatus === "error"
    ) {
      return `MIDI ${greipr.midiStatus.toUpperCase()}`;
    }
    const dt2Tag = snap?.dt2_connected ? `${devShort} OK` : `NO ${devShort}`;
    return `${assignedPortsCount}/${greipr.ports.length} · ${dt2Tag}`;
  });

  const dt2Summary = $derived.by(() => {
    if (!diag) return "UNKNOWN";
    if (diag.issues.length > 0) return `${diag.issues.length} ISSUES`;
    if (diag.ready && diag.ok) return "VERIFIED OK";
    return "NOT READ";
  });

  const engineSummary = $derived.by(() => {
    if (!cfg) return "---";
    const sm =
      SYNC_MODE_OPTIONS.find((o) => o.value === cfg.sync_mode)?.code ??
      cfg.sync_mode.toUpperCase();
    const pc = cfg.sync_on_pc ? "PC ON" : "PC OFF";
    const pt =
      PASSTHROUGH_OPTIONS.find((o) => o.value === cfg.passthrough)?.code ??
      cfg.passthrough.toUpperCase();
    return `${devShort} · ${sm} · ${pc} · PT ${pt}`;
  });

  const clockSummary = $derived(
    `${Math.round(greipr.bpm)} BPM · ${greipr.clockLocked ? "0xF8" : greipr.clockSource === "auto" ? "AUTO" : "MANL"}`,
  );

  const appVersion = __APP_VERSION__;
  const buildMeta =
    __GIT_SHA__ && __GIT_SHA__ !== "dev"
      ? `${__GIT_SHA__} · ${__BUILD_DATE__}`
      : __BUILD_DATE__;
  const releasesUrl = "https://github.com/sasha-ilatovskii/greipr/releases";
</script>

<div class="settings-page">
  <!-- Unified 1-Row Flush Neutral Subnav -->
  <header class="subnav">
    <div class="subnav-primary">
      <div class="subnav-left">
        <span class="subnav-title subnav-title-pad truncate">SETTINGS</span>
        {#if (diag?.issues.length ?? 0) > 0}
          <span class="header-warn-tag">{diag?.issues.length} ISSUES</span>
        {/if}
      </div>
      <div class="subnav-actions">
        <button
          type="button"
          class="subnav-btn step-0"
          onclick={() => greipr.openManual("setup")}
          title="Open Greipr Web Manual"
        >
          MANUAL
        </button>
        <button
          type="button"
          class="subnav-btn step-1"
          onclick={() => greipr.reconnectMidi()}
          title="Rescan USB MIDI ports"
        >
          RESCAN
        </button>
        <button
          type="button"
          class="subnav-btn svc-danger"
          onclick={() => greipr.panicReset()}
          title="Send MIDI Panic / Reset router state"
        >
          PANIC
        </button>
      </div>
    </div>
  </header>

  <!-- Exclusive Accordion Settings Body -->
  <ScrollArea class="settings-body-scroll" bind:viewport={bodyEl}>
    <div class="settings-body">
      <div class="settings-stack">
      <!-- 1. GREIPR ENGINE -->
      <section
        class="collapse-group"
        data-panel="engine"
        class:open={openPanel === "engine"}
      >
        <button
          type="button"
          class="collapse-head"
          disabled={!cfg}
          aria-expanded={openPanel === "engine"}
          onclick={() => togglePanel("engine")}
        >
          <span class="collapse-title">ENGINE</span>
          <span class="collapse-right">
            <span class="collapse-summary tabular truncate">
              {engineSummary}
            </span>
            <svg
              class="collapse-chevron"
              class:open={openPanel === "engine"}
              viewBox="0 0 12 8"
              width="12"
              height="8"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1.5 1.5L6 6L10.5 1.5"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="square"
                stroke-linejoin="miter"
              />
            </svg>
          </span>
        </button>

        {#if openPanel === "engine" && cfg}
          <div class="collapse-body" transition:slide={{ duration: 140 }}>
            <div class="panel-stack">
              <div class="steppers-grid engine-steppers-grid">
                <OptionStepper
                  label="DEVICE"
                  value={cfg.device ?? "dt2"}
                  options={DEVICE_OPTIONS}
                  onchange={(val) =>
                    greipr.switchDevice(val as DeviceId)}
                />
                <OptionStepper
                  label="SYNC MODE"
                  value={cfg.sync_mode}
                  options={SYNC_MODE_OPTIONS}
                  onchange={(val) =>
                    greipr.updateConfig({
                      sync_mode: val as GreiprConfig["sync_mode"],
                    })}
                />
                <OptionStepper
                  label="BOOT SYNC"
                  value={cfg.startup_sync}
                  options={BOOT_SYNC_OPTIONS}
                  onchange={(val) =>
                    greipr.updateConfig({
                      startup_sync: val as GreiprConfig["startup_sync"],
                    })}
                />
                <OptionStepper
                  label="TRK POLL"
                  value={cfg.active_track_poll}
                  options={TRACK_POLL_OPTIONS}
                  onchange={(val) =>
                    greipr.updateConfig({
                      active_track_poll:
                        val as GreiprConfig["active_track_poll"],
                    })}
                />
                <OptionStepper
                  label="REL INIT"
                  value={cfg.rel_fallback}
                  options={REL_INIT_OPTIONS}
                  onchange={(val) =>
                    greipr.updateConfig({
                      rel_fallback: val as GreiprConfig["rel_fallback"],
                    })}
                />
                <OptionStepper
                  label="PASSTHRU"
                  value={cfg.passthrough}
                  options={PASSTHROUGH_OPTIONS}
                  onchange={(val) =>
                    greipr.updateConfig({
                      passthrough: val as GreiprConfig["passthrough"],
                    })}
                />
                <OptionStepper
                  label="TX MODE"
                  value={cfg.dt2_send_mode}
                  options={DT2_SEND_OPTIONS}
                  onchange={(val) =>
                    greipr.updateConfig({
                      dt2_send_mode: val as GreiprConfig["dt2_send_mode"],
                    })}
                />
                <OptionStepper
                  label="SYNC ON PC"
                  value={cfg.sync_on_pc ? "on" : "off"}
                  options={SYNC_ON_PC_OPTIONS}
                  onchange={(val) =>
                    greipr.updateConfig({
                      sync_on_pc: val === "on",
                    })}
                />
              </div>

              <div class="info-bar" class:ok={greipr.wakeLockActive}>
                <span>KEEP AWAKE</span>
                <span>{greipr.wakeLockActive ? "ACTIVE" : "OFF"}</span>
              </div>

              <button
                type="button"
                class="flush-row-btn danger"
                onclick={() =>
                  greipr.askConfirm({
                    title: "RESET ALL APP DATA?",
                    message:
                      "This will permanently delete all saved profiles, settings, MIDI port bindings, and the current session, then reload the app.",
                    confirmLabel: "WIPE ALL",
                    danger: true,
                    onConfirm: () => greipr.resetAllAppData(),
                  })}
              >
                <span>RESET ALL DATA</span>
                <span class="row-sub">WIPE STORAGE</span>
              </button>
            </div>
          </div>
        {/if}
      </section>

      <!-- 2. DIGITAKT 0x54 DIAGNOSTICS -->
      <section
        class="collapse-group"
        data-panel="dt2"
        data-tour="stng-dt2"
        class:open={openPanel === "dt2"}
      >
        <button
          type="button"
          class="collapse-head"
          data-tour="stng-dt2-head"
          aria-expanded={openPanel === "dt2"}
          onclick={() => togglePanel("dt2")}
        >
          <span class="collapse-title">{devShort} CONFIG (0x54)</span>
          <span class="collapse-right">
            <span
              class="collapse-summary tabular truncate"
              class:is-ok={Boolean(diag?.ready && diag?.ok)}
              class:is-warn={(diag?.issues.length ?? 0) > 0}
            >
              {dt2Summary}
            </span>
            <svg
              class="collapse-chevron"
              class:open={openPanel === "dt2"}
              viewBox="0 0 12 8"
              width="12"
              height="8"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1.5 1.5L6 6L10.5 1.5"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="square"
                stroke-linejoin="miter"
              />
            </svg>
          </span>
        </button>

        {#if openPanel === "dt2"}
          <div class="collapse-body" transition:slide={{ duration: 140 }}>
            <div class="panel-stack">
              <button
                type="button"
                class="flush-row-btn accent"
                disabled={!snap?.dt2_connected}
                onclick={() => greipr.requestSettings(true)}
              >
                <span>
                  {snap?.sync.reading_settings
                    ? "READING 0x54..."
                    : "GET 0x54 + SYNC"}
                </span>
                <span class="row-sub">READ {devShort}</span>
              </button>

              {#if diag}
                {#if diag.wrong_device}
                  <div class="status-box err">
                    <div class="status-title">WRONG DEVICE</div>
                    <ul class="issue-list">
                      {#each diag.issues as issue}
                        <li>{issue}</li>
                      {/each}
                    </ul>
                    <div class="status-desc">
                      Switch <strong>ENGINE → DEVICE</strong> to match your connected hardware.
                    </div>
                  </div>
                {:else if diag.ready && diag.ok}
                  <div class="status-box ok">
                    {devShort} MIDI OK — USB I/O, Encoder Dest, Trig Key Dest & Mute
                    Dest verified.
                  </div>
                {:else if diag.issues.length > 0}
                  <div class="status-box err">
                    <div class="status-title">
                      {devShort} MIDI CONFIG ISSUES ({diag.issues.length})
                    </div>
                    <ul class="issue-list">
                      {#each diag.issues as issue}
                        <li>{issue}</li>
                      {/each}
                    </ul>
                    <div class="status-desc">
                      Check {devName}: <strong>
                        SETTINGS → MIDI CONFIG → PORT CONFIG
                      </strong>
                    </div>
                  </div>
                {:else if !diag.ready}
                  <div class="empty-bar">
                    0x54 PROJECT SETTINGS NOT READ YET — TAP GET 0x54 + SYNC
                  </div>
                {/if}

                {#if diag.port_config || cfg}
                  <div class="meta-grid">
                    <div class="meta-cell">
                      <span class="meta-val tabular">
                        {cfg?.auto_channel ? pad2(cfg.auto_channel) : "--"}
                      </span>
                      <span class="meta-lbl">AUTO CH</span>
                    </div>
                    <div class="meta-cell">
                      <span class="meta-val tabular">
                        {cfg?.fx_channel ? pad2(cfg.fx_channel) : "--"}
                      </span>
                      <span class="meta-lbl">FX CH</span>
                    </div>
                    <div class="meta-cell">
                      <span class="meta-val">
                        {(diag.port_config?.output_ch ?? "--").toUpperCase()}
                      </span>
                      <span class="meta-lbl">OUT CH</span>
                    </div>
                    <div class="meta-cell">
                      <span class="meta-val">
                        {(diag.port_config?.output_to ?? "--").toUpperCase()}
                      </span>
                      <span class="meta-lbl">USB I/O</span>
                    </div>
                  </div>

                  {#if cfg?.track_channels}
                    <div class="trk-grid">
                      {#each cfg.track_channels as ch, i}
                        <div class="trk-cell">
                          <span class="trk-num">{trackLabels?.[i] ?? `T${pad2(i + 1)}`}</span>
                          <span class="trk-ch tabular">
                            {ch > 0 ? pad2(ch) : "--"}
                          </span>
                        </div>
                      {/each}
                    </div>
                  {/if}
                {/if}
              {/if}
            </div>
          </div>
        {/if}
      </section>

      <!-- 3. MIDI PORTS -->
      <section
        class="collapse-group"
        data-panel="ports"
        class:open={openPanel === "ports"}
      >
        <button
          type="button"
          class="collapse-head"
          aria-expanded={openPanel === "ports"}
          onclick={() => togglePanel("ports")}
        >
          <span class="collapse-title">MIDI PORTS</span>
          <span class="collapse-right">
            <span
              class="collapse-summary tabular truncate"
              class:is-warn={greipr.midiStatus === "denied" ||
                greipr.midiStatus === "unsupported" ||
                greipr.midiStatus === "error"}
            >
              {portsSummary}
            </span>
            <svg
              class="collapse-chevron"
              class:open={openPanel === "ports"}
              viewBox="0 0 12 8"
              width="12"
              height="8"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1.5 1.5L6 6L10.5 1.5"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="square"
                stroke-linejoin="miter"
              />
            </svg>
          </span>
        </button>

        {#if openPanel === "ports"}
          <div class="collapse-body" transition:slide={{ duration: 140 }}>
            <div class="panel-stack">
              {#if greipr.midiStatus === "unsupported" || greipr.midiStatus === "denied" || greipr.midiStatus === "error"}
                <div class="status-box warn">
                  <div class="status-title">
                    WEB MIDI: {greipr.midiStatus.toUpperCase()}
                  </div>
                  <div class="status-desc">
                    {greipr.midiError ||
                      "MIDI permissions required with SysEx enabled."}
                  </div>
                </div>
                <button
                  type="button"
                  class="flush-row-btn amber"
                  onclick={() => greipr.reconnectMidi()}
                >
                  <span>RETRY MIDI ACCESS</span>
                  <span class="row-sub">RECONNECT</span>
                </button>
              {/if}

              {#if devInfo?.name || devInfo?.os}
                <div class="info-bar" class:ok={!devInfo.mismatch} class:warn={devInfo.mismatch}>
                  <span>{devInfo.name ?? devName.toUpperCase()}</span>
                  <span class="tabular">
                    {devInfo.mismatch ? "WRONG DEVICE" : `OS ${devInfo.os ?? "?"}${devInfo.build ? ` (${devInfo.build})` : ""}`}
                  </span>
                </div>
              {/if}

              {#if greipr.ports.length === 0}
                <div class="empty-bar">
                  NO USB MIDI DEVICES DETECTED — CONNECT {devName.toUpperCase()} /
                  CONTROLLERS VIA USB
                </div>
              {:else}
                <div class="ports-list">
                  {#each greipr.ports as p (p.name)}
                    <div class="port-row" class:unassigned={p.slot === null}>
                      <div class="port-meta">
                        <span class="port-name truncate">{p.name}</span>
                        <span class="port-tags">
                          {#if p.isDt2}<span class="ptag cyan">{devShort}</span>{/if}
                          {#if p.inputId}<span class="ptag">IN</span>{/if}
                          {#if p.outputId}<span class="ptag">OUT</span>{/if}
                          {#if p.slot === null}<span class="ptag dim">
                              OFF
                            </span>{/if}
                        </span>
                      </div>
                      <button
                        type="button"
                        class="slot-pick-btn tabular"
                        class:is-none={p.slot === null}
                        onclick={() => openPortSlotPicker(p.name, p.slot)}
                        aria-label="Port slot for {p.name}"
                      >
                        {p.slot === null ? "NONE" : `P${pad2(p.slot)}`}
                      </button>
                    </div>
                  {/each}
                </div>
              {/if}

              <button
                type="button"
                class="flush-row-btn"
                disabled={!snap?.dt2_connected}
                onclick={() => greipr.requestIdentify()}
              >
                <span>IDENTIFY {devShort}</span>
                <span class="row-sub">SYSEX ID</span>
              </button>
            </div>
          </div>
        {/if}
      </section>

      <!-- 4. CLOCK -->
      <section
        class="collapse-group"
        data-panel="clock"
        class:open={openPanel === "clock"}
      >
        <button
          type="button"
          class="collapse-head"
          aria-expanded={openPanel === "clock"}
          onclick={() => togglePanel("clock")}
        >
          <span class="collapse-title">CLOCK</span>
          <span class="collapse-right">
            <span class="collapse-summary tabular truncate">
              {clockSummary}
            </span>
            <svg
              class="collapse-chevron"
              class:open={openPanel === "clock"}
              viewBox="0 0 12 8"
              width="12"
              height="8"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1.5 1.5L6 6L10.5 1.5"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="square"
                stroke-linejoin="miter"
              />
            </svg>
          </span>
        </button>

        {#if openPanel === "clock"}
          <div class="collapse-body" transition:slide={{ duration: 140 }}>
            <div class="panel-stack">
              <div class="steppers-grid">
                <OptionStepper
                  label="CLOCK SRC"
                  value={greipr.clockSource}
                  options={CLOCK_SRC_OPTIONS}
                  onchange={(val) =>
                    greipr.setClockSource(val as "auto" | "manual")}
                />
                <NumberStepper
                  label="BPM"
                  value={Math.round(greipr.bpm)}
                  min={40}
                  max={240}
                  digits={3}
                  onchange={(v) => {
                    greipr.setClockSource("manual");
                    greipr.setManualBpm(v);
                  }}
                />
              </div>

              <button
                type="button"
                class="flush-row-btn tap-tempo-btn"
                onclick={() => greipr.tapTempo()}
              >
                <span>TAP TEMPO</span>
                <span class="row-sub tabular">{greipr.bpm.toFixed(1)} BPM</span>
              </button>
            </div>
          </div>
        {/if}
      </section>

      <!-- 5. GUIDE, MANUAL & DEMO -->
      <section
        class="collapse-group"
        data-panel="guide"
        class:open={openPanel === "guide"}
      >
        <button
          type="button"
          class="collapse-head"
          aria-expanded={openPanel === "guide"}
          onclick={() => togglePanel("guide")}
        >
          <span class="collapse-title">GUIDE & DEMO</span>
          <span class="collapse-right">
            <span class="collapse-summary tabular truncate">
              MANUAL · TOUR · DEMO
            </span>
            <svg
              class="collapse-chevron"
              class:open={openPanel === "guide"}
              viewBox="0 0 12 8"
              width="12"
              height="8"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1.5 1.5L6 6L10.5 1.5"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="square"
                stroke-linejoin="miter"
              />
            </svg>
          </span>
        </button>

        {#if openPanel === "guide"}
          <div class="collapse-body" transition:slide={{ duration: 140 }}>
            <div class="panel-stack">
              <button
                type="button"
                class="flush-row-btn accent"
                onclick={() => greipr.openManual("setup")}
              >
                <span>OPEN WEB MANUAL</span>
                <span class="row-sub">?MANUAL</span>
              </button>

              <button
                type="button"
                class="flush-row-btn"
                onclick={() => greipr.startTour(0)}
              >
                <span>REPLAY ONBOARDING TOUR</span>
                <span class="row-sub">INTERACTIVE</span>
              </button>

              <button
                type="button"
                class="flush-row-btn"
                onclick={() =>
                  void greipr.loadDemoProfile({
                    onLoaded: () => greipr.setTab("CTRL"),
                  })}
              >
                <span>LOAD DEMO PROFILE</span>
                <span class="row-sub">DEMO SHOWCASE</span>
              </button>
            </div>
          </div>
        {/if}
      </section>

      <!-- VERSION / BUILD INFO -->
      <div class="version-bar" data-panel="version">
        <div class="version-left">
          <span class="version-name">GREIPR</span>
          <span class="version-tag tabular">v{appVersion}</span>
        </div>
        <div class="version-right">
          <span class="version-meta tabular">{buildMeta}</span>
          <a
            class="version-link"
            href={releasesUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="View Greipr releases and changelog on GitHub"
          >
            RELEASES ↗
          </a>
        </div>
      </div>
      </div>
    </div>
  </ScrollArea>
</div>

<style>
  .settings-page {
    width: 100%;
    height: 100%;
    background: var(--bg-0);
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  @media (max-width: 440px) {
    .settings-page {
      --subnav-btn-w: var(--subnav-btn-w-sm);
    }
  }

  /* Unified Flush Neutral 1-Row Subnav */
  .subnav {
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
  }

  .subnav button:active:not(:disabled) {
    transform: none;
    filter: brightness(1.16);
  }

  .subnav-primary {
    min-height: var(--subnav-row-h);
    background: #0c0c0c;
    display: flex;
    align-items: stretch;
    justify-content: space-between;
    gap: 0;
  }

  .subnav-left {
    display: flex;
    align-items: center;
    gap: 8px;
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
    padding: 0 0 0 12px;
  }

  .header-warn-tag {
    font-size: var(--text-sm);
    font-weight: 900;
    letter-spacing: 0.08em;
    padding: 2px 6px;
    background: #2a2604;
    color: var(--accent-amber);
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

  .subnav-btn.step-0 {
    background: #141414;
    color: var(--fg-0);
  }

  .subnav-btn.step-1 {
    background: #181818;
    color: var(--fg-1);
  }

  .subnav-btn.svc-danger {
    background: #35080b;
    color: #ff8a8f;
    font-weight: 800;
  }

  /* Body & Exclusive Neutral Accordion */
  :global(.settings-body-scroll) {
    border-top: 6px solid var(--bg-0);
  }

  .settings-body {
    flex: 1 0 auto;
    padding: 0;
    display: flex;
    flex-direction: column;
  }

  .settings-stack {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .collapse-group {
    width: 100%;
    background: var(--surface-panel);
    border-top: 1px solid var(--surface-hairline);
    display: flex;
    flex-direction: column;
  }

  .collapse-head {
    width: 100%;
    height: var(--inspector-row-h);
    min-height: var(--inspector-row-h);
    padding: 0 14px;
    background: #161616;
    border: none;
    border-radius: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    cursor: pointer;
    transition: background 0.12s ease;
  }

  @media (hover: hover) and (pointer: fine) {
    .collapse-head:hover:not(:disabled) {
      background: #202020;
      border-color: transparent;
    }
  }

  .collapse-head:active {
    transform: none;
  }

  .collapse-title {
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.14em;
    color: var(--fg-0);
    text-transform: uppercase;
    flex-shrink: 0;
  }

  .collapse-right {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }

  .collapse-summary {
    font-size: var(--text-sm);
    font-weight: 700;
    letter-spacing: 0.08em;
    color: var(--fg-2);
    text-align: right;
    min-width: 0;
  }

  .collapse-summary.is-ok {
    color: var(--accent-green);
  }

  .collapse-summary.is-warn {
    color: var(--accent-amber);
  }

  .collapse-chevron {
    color: var(--fg-1);
    flex-shrink: 0;
    transition: transform 0.16s ease;
  }

  .collapse-chevron.open {
    transform: rotate(180deg);
  }

  .collapse-body {
    overflow: hidden;
    padding: 6px;
  }

  .panel-stack {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  /* Recessed Status & Empty Bars */
  .status-box {
    padding: 10px 12px;
    background: #141414;
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: var(--text-sm);
    color: var(--fg-1);
  }

  .status-box.ok {
    background: #062918;
    color: #95f6c1;
  }

  .status-box.warn {
    background: #2a2604;
    color: #fff480;
  }

  .status-box.err {
    background: #35080b;
    color: #ff8a8f;
  }

  .status-title {
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.1em;
  }

  .status-desc {
    font-size: var(--text-sm);
    color: var(--fg-1);
    line-height: 1.45;
  }

  .issue-list {
    margin: 0;
    padding-left: 16px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: var(--text-sm);
  }

  .info-bar {
    min-height: var(--inspector-row-h);
    padding: 0 14px;
    background: #141414;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    font-size: var(--text-sm);
    font-weight: 700;
    letter-spacing: 0.08em;
    color: var(--fg-2);
  }

  .info-bar.ok {
    background: #062918;
    color: #95f6c1;
  }

  .empty-bar {
    min-height: var(--inspector-row-h);
    padding: 10px 14px;
    background: #141414;
    display: flex;
    align-items: center;
    font-size: var(--text-sm);
    font-weight: 700;
    letter-spacing: 0.08em;
    color: var(--fg-2);
  }

  /* MIDI Ports List */
  .ports-list {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .port-row {
    min-height: var(--inspector-row-h);
    background: #141414;
    display: flex;
    align-items: stretch;
    justify-content: space-between;
    gap: 0;
  }

  .port-row.unassigned .port-meta {
    opacity: 0.55;
  }

  .port-meta {
    flex: 1;
    min-width: 0;
    padding: 6px 12px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 3px;
  }

  .port-name {
    font-size: var(--text-sm);
    font-weight: 700;
    color: var(--fg-0);
  }

  .port-tags {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .ptag {
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.08em;
    color: var(--fg-2);
  }

  .ptag.cyan {
    color: var(--accent-cyan);
  }

  .ptag.dim {
    color: var(--fg-3);
  }

  .slot-pick-btn {
    position: relative;
    width: var(--subnav-btn-w);
    min-height: var(--inspector-row-h);
    padding: 0 4px;
    background: #242424;
    border: none;
    border-radius: 0;
    font-size: var(--text-sm);
    font-weight: 900;
    letter-spacing: 0.1em;
    color: var(--fg-0);
    flex-shrink: 0;
  }

  .slot-pick-btn::after {
    content: "";
    position: absolute;
    right: 4px;
    bottom: 4px;
    width: 0;
    height: 0;
    border-style: solid;
    border-width: 0 0 5px 5px;
    border-color: transparent transparent #666666 transparent;
    pointer-events: none;
  }

  .slot-pick-btn.is-none {
    background: #181818;
    color: var(--fg-2);
  }

  @media (hover: hover) and (pointer: fine) {
    .slot-pick-btn:hover {
      filter: brightness(1.15);
    }
  }

  .slot-pick-btn:active {
    transform: none;
  }

  /* DT2 Diagnostics Grids */
  .meta-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 4px;
  }

  .meta-cell {
    background: #141414;
    padding: 10px 6px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
  }

  .meta-val {
    font-size: var(--text-md);
    font-weight: 900;
    letter-spacing: 0.08em;
    color: var(--fg-0);
  }

  .meta-lbl {
    font-size: var(--text-xs);
    font-weight: 800;
    letter-spacing: 0.1em;
    color: var(--fg-2);
  }

  .trk-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 4px;
  }

  @media (min-width: 640px) {
    .trk-grid {
      grid-template-columns: repeat(8, minmax(0, 1fr));
    }
  }

  .trk-cell {
    background: #141414;
    padding: 6px 8px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: var(--text-sm);
  }

  .trk-num {
    color: var(--fg-2);
    font-weight: 700;
  }

  .trk-ch {
    color: var(--fg-0);
    font-weight: 800;
  }

  /* Engine & Clock Steppers + Flush Rows */
  .steppers-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 6px;
  }

  @media (orientation: landscape), (min-width: 640px) {
    .engine-steppers-grid {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }

  @media (min-width: 1200px) {
    .engine-steppers-grid {
      grid-template-columns: repeat(8, minmax(0, 1fr));
    }
  }

  .flush-row-btn {
    width: 100%;
    height: var(--inspector-row-h);
    min-height: var(--inspector-row-h);
    padding: 0 14px;
    background: var(--surface-control);
    border: none;
    border-radius: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.12em;
    color: var(--fg-0);
    text-transform: uppercase;
  }

  @media (hover: hover) and (pointer: fine) {
    .flush-row-btn:hover:not(:disabled) {
      background: var(--surface-control-hover);
    }
  }

  .flush-row-btn:active:not(:disabled) {
    transform: none;
    filter: brightness(1.16);
  }

  .flush-row-btn.accent {
    background: #262626;
    color: var(--fg-0);
  }

  .flush-row-btn.amber {
    background: #2a2604;
    color: var(--accent-amber);
  }

  .flush-row-btn.danger {
    background: #35080b;
    color: #ff8a8f;
  }

  .flush-row-btn.tap-tempo-btn:active {
    background: var(--fg-0);
    color: #000000;
  }

  .row-sub {
    font-size: var(--text-sm);
    font-weight: 700;
    letter-spacing: 0.1em;
    opacity: 0.72;
  }

  .truncate {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* Version / Build Footer Bar */
  .version-bar {
    width: 100%;
    min-height: var(--inspector-row-h);
    padding: 8px 14px;
    background: #101010;
    border-top: 1px solid var(--surface-hairline);
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 8px 12px;
  }

  .version-left {
    display: inline-flex;
    align-items: baseline;
    gap: 8px;
  }

  .version-name {
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.14em;
    color: var(--fg-2);
  }

  .version-tag {
    font-size: var(--text-sm);
    font-weight: 800;
    letter-spacing: 0.08em;
    color: var(--fg-0);
  }

  .version-right {
    display: inline-flex;
    align-items: center;
    gap: 12px;
  }

  .version-meta {
    font-size: var(--text-xs);
    font-weight: 700;
    letter-spacing: 0.08em;
    color: var(--fg-3);
  }

  .version-link {
    font-size: var(--text-xs);
    font-weight: 800;
    letter-spacing: 0.1em;
    color: var(--fg-1);
    text-decoration: none;
    padding: 3px 6px;
    background: #1b1b1b;
  }

  @media (hover: hover) and (pointer: fine) {
    .version-link:hover {
      background: #282828;
      color: var(--fg-0);
    }
  }
</style>
