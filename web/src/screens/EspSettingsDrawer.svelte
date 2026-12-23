<script lang="ts">
  import { onDestroy } from "svelte";
  import { slide } from "svelte/transition";
  import {
    greipr,
    type SelectOption,
    type SettingsPanelId,
  } from "@/state/esp32Store.svelte";
  import OptionStepper from "@/components/OptionStepper.svelte";
  import ScrollArea from "@/components/ScrollArea.svelte";
  import type { DeviceId, GreiprConfig } from "@/types/greipr";

  const snap = $derived(greipr.snapshot);
  const cfg = $derived(snap?.config);
  const diag = $derived(snap?.diagnostics);
  const devInfo = $derived(snap?.dt2_device_info);
  const wifi = $derived(greipr.wifiInfo);
  const devShort = $derived(greipr.catalog?.device?.short_name ?? "DT2");
  const devName = $derived(greipr.catalog?.device?.name ?? "Digitakt II");

  const DEVICE_OPTIONS: SelectOption[] = [
    { value: "dt2", code: "DT2", label: "Digitakt II" },
    { value: "dt1", code: "DT1", label: "Digitakt" },
  ];

  type SettingsPanel = SettingsPanelId | null;
  let openPanel = $state<SettingsPanel>("ports");
  let wifiSsidInput = $state("");
  let wifiPassInput = $state("");
  let logEl = $state<HTMLPreElement | null>(null);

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

  $effect(() => {
    if (openPanel === "logs" && !greipr.espLogsPaused && logEl) {
      void greipr.refreshEspLogs();
    }
  });

  $effect(() => {
    if (wifi && !wifiSsidInput && wifi.sta_ssid) {
      wifiSsidInput = wifi.sta_ssid;
    }
  });

  onDestroy(() => {
    greipr.settingsActivePanel = null;
  });

  function togglePanel(panel: Exclude<SettingsPanel, null>) {
    openPanel = openPanel === panel ? null : panel;
    if (openPanel === "logs") void greipr.refreshEspLogs();
    if (openPanel === "wifi") void greipr.refreshWifi();
  }

  function pad2(n: number): string {
    return String(Math.max(0, Math.floor(n))).padStart(2, "0");
  }

  const BLE_SLOT_OPTIONS: SelectOption[] = Array.from({ length: 7 }, (_, i) => ({
    value: String(i + 2),
    code: `P${pad2(i + 2)}`,
    label: `Port Slot ${i + 2}`,
  }));

  const USB_SLOT_OPTIONS: SelectOption[] = [
    { value: "0", code: "OFF", label: "Unassigned (Disabled)" },
    ...BLE_SLOT_OPTIONS,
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
    { value: "hybrid", code: "HYBR", label: "Hybrid (NRPN LFO)" },
  ];

  function patchCfg(patch: Partial<GreiprConfig>) {
    greipr.updateConfig(patch);
  }

  function pickBleSlot() {
    greipr.openSelect({
      title: "BLE MIDI PORT",
      value: String(greipr.espStatus?.ble_port ?? 2),
      options: BLE_SLOT_OPTIONS,
      onSelect: (v) => greipr.reassignPortSlot("Greipr BLE MIDI", Number(v)),
    });
  }

  function pickUsbSlot(p: { name: string; slot: number | null }) {
    greipr.openSelect({
      title: p.name.toUpperCase(),
      value: String(p.slot ?? 0),
      options: USB_SLOT_OPTIONS,
      onSelect: (v) => {
        const n = Number(v);
        greipr.reassignPortSlot(p.name, n === 0 ? null : n);
      },
    });
  }

  async function copyLogs() {
    const text = greipr.espLogs;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const a = document.createElement("textarea");
      a.value = text;
      a.style.position = "fixed";
      a.style.opacity = "0";
      document.body.appendChild(a);
      a.select();
      document.execCommand("copy");
      document.body.removeChild(a);
    }
    greipr.showToast("Logs copied", "ok", 1400);
  }

  const portsSummary = $derived(
    `${greipr.ports.filter((p) => p.slot !== null).length}/${greipr.ports.length} · ${greipr.wsConnected ? "WS OK" : "WS OFF"}`,
  );
  const dt2Summary = $derived(
    snap?.diagnostics?.ready && snap?.diagnostics?.ok
      ? "VERIFIED OK"
      : snap?.dt2_connected
        ? "CONNECTED"
        : "OFFLINE",
  );
  const wifiSummary = $derived(
    wifi ? `${wifi.mode.toUpperCase()} · ${wifi.ip || "..."}` : "---",
  );
</script>

<section class="settings-screen">
  <ScrollArea class="settings-body">
    <div class="settings-stack">
      <!-- 1. ENGINE -->
      <div class="acc-item" class:is-open={openPanel === "engine"}>
        <button type="button" class="acc-head" onclick={() => togglePanel("engine")}>
          <span class="acc-title">ENGINE</span>
          <span class="acc-meta">{cfg?.sync_mode?.toUpperCase() ?? "---"}</span>
        </button>
        {#if openPanel === "engine" && cfg}
          <div class="acc-body" transition:slide={{ duration: 140 }}>
            <div class="engine-steppers-grid">
              <OptionStepper
                label="DEVICE"
                value={cfg.device ?? "dt2"}
                options={DEVICE_OPTIONS}
                onchange={(v) => greipr.switchDevice(v as DeviceId)}
              />
              <OptionStepper
                label="SYNC MODE"
                value={cfg.sync_mode}
                options={SYNC_MODE_OPTIONS}
                onchange={(v) => patchCfg({ sync_mode: v as GreiprConfig["sync_mode"] })}
              />
              <OptionStepper
                label="BOOT SYNC"
                value={cfg.startup_sync}
                options={BOOT_SYNC_OPTIONS}
                onchange={(v) => patchCfg({ startup_sync: v as GreiprConfig["startup_sync"] })}
              />
              <OptionStepper
                label="TRACK POLL"
                value={cfg.active_track_poll}
                options={TRACK_POLL_OPTIONS}
                onchange={(v) => patchCfg({ active_track_poll: v as GreiprConfig["active_track_poll"] })}
              />
              <OptionStepper
                label="REL INIT"
                value={cfg.rel_fallback}
                options={REL_INIT_OPTIONS}
                onchange={(v) => patchCfg({ rel_fallback: v as GreiprConfig["rel_fallback"] })}
              />
              <OptionStepper
                label="PASSTHROUGH"
                value={cfg.passthrough}
                options={PASSTHROUGH_OPTIONS}
                onchange={(v) => patchCfg({ passthrough: v as GreiprConfig["passthrough"] })}
              />
              <OptionStepper
                label="TX MODE"
                value={cfg.dt2_send_mode}
                options={DT2_SEND_OPTIONS}
                onchange={(v) => patchCfg({ dt2_send_mode: v as GreiprConfig["dt2_send_mode"] })}
              />
            </div>
          </div>
        {/if}
      </div>

      <!-- 2. DIGITAKT -->
      <div class="acc-item" class:is-open={openPanel === "dt2"}>
        <button type="button" class="acc-head" onclick={() => togglePanel("dt2")}>
          <span class="acc-title">{devName.toUpperCase()}</span>
          <span class="acc-meta">{dt2Summary}</span>
        </button>
        {#if openPanel === "dt2"}
          <div class="acc-body" transition:slide={{ duration: 140 }}>
            <div class="kv-grid">
              <span class="k">DEVICE</span><span class="v">{devInfo?.name || "Unknown"}</span>
              <span class="k">OS</span><span class="v">{devInfo?.os || "--"}</span>
              <span class="k">STATUS</span><span class="v">{diag?.ok ? "OK" : diag?.error || "Pending"}</span>
            </div>
            {#if diag?.issues && diag.issues.length > 0}
              <ul class="issues-list">
                {#each diag.issues as iss}
                  <li>{iss}</li>
                {/each}
              </ul>
            {/if}
            <div class="row-actions wrap">
              <button type="button" class="mini-btn" onclick={() => greipr.requestIdentify()}>IDENTIFY</button>
              <button type="button" class="mini-btn" onclick={() => greipr.requestSettings(false)}>READ CFG</button>
              <button type="button" class="mini-btn" onclick={() => greipr.requestSync()}>SYNC NOW</button>
              <button type="button" class="mini-btn warn" onclick={() => greipr.panicReset()}>PANIC</button>
            </div>
          </div>
        {/if}
      </div>

      <!-- 3. PORTS -->
      <div class="acc-item" class:is-open={openPanel === "ports"}>
        <button type="button" class="acc-head" onclick={() => togglePanel("ports")}>
          <span class="acc-title">{greipr.espStatus?.ble_enabled ? "PORTS · USB & BLE" : "PORTS · USB"}</span>
          <span class="acc-meta">{portsSummary}</span>
        </button>
        {#if openPanel === "ports"}
          <div class="acc-body" transition:slide={{ duration: 140 }}>
            {#each greipr.ports as p (p.inputId ?? p.name)}
              <div class="row-line">
                <div class="row-info">
                  <span class="badge" class:ok={p.connected && p.slot !== null}>{p.slot ? `P${pad2(p.slot)}` : "OFF"}</span>
                  <span class="row-name">{p.name}</span>
                </div>
                {#if p.isDt2}
                  <span class="row-tag">LOCKED · {devShort}</span>
                {:else if p.name === "Greipr BLE MIDI"}
                  <button type="button" class="mini-btn" onclick={pickBleSlot}>
                    SLOT P{pad2(p.slot ?? 2)}
                  </button>
                {:else}
                  <button
                    type="button"
                    class="mini-btn"
                    class:ok={p.slot !== null}
                    onclick={() => pickUsbSlot(p)}
                  >
                    {p.slot ? `SLOT P${pad2(p.slot)}` : "ASSIGN"}
                  </button>
                {/if}
              </div>
            {/each}
            <div class="row-actions">
              <button type="button" class="mini-btn" onclick={() => greipr.reconnectMidi()}>
                REFRESH
              </button>
              <span class="row-tag">WS: {greipr.wsConnected ? "LIVE" : "RECONNECTING"}</span>
            </div>
          </div>
        {/if}
      </div>

      <!-- 4. WI-FI -->
      <div class="acc-item" class:is-open={openPanel === "wifi"}>
        <button type="button" class="acc-head" onclick={() => togglePanel("wifi")}>
          <span class="acc-title">WI-FI</span>
          <span class="acc-meta">{wifiSummary}</span>
        </button>
        {#if openPanel === "wifi"}
          <div class="acc-body" transition:slide={{ duration: 140 }}>
            {#if wifi}
              <div class="kv-grid">
                <span class="k">MODE</span><span class="v">{wifi.mode.toUpperCase()}</span>
                <span class="k">URL</span><span class="v">http://{wifi.ip || "192.168.4.1"}</span>
                <span class="k">MDNS</span><span class="v">http://{wifi.hostname}</span>
                <span class="k">AP SSID</span><span class="v">{wifi.ap_ssid}</span>
                <span class="k">AP PASS</span><span class="v">{wifi.ap_password}</span>
              </div>
            {/if}

            <div class="row-actions">
              <button
                type="button"
                class="mini-btn"
                disabled={greipr.wifiScanning}
                onclick={() => void greipr.scanWifi()}
              >
                {greipr.wifiScanning ? "SCANNING…" : "SCAN NETWORKS"}
              </button>
            </div>

            {#if greipr.wifiNetworks.length > 0}
              <div class="net-list">
                {#each greipr.wifiNetworks as net (net.ssid)}
                  <button
                    type="button"
                    class="net-item"
                    class:selected={wifiSsidInput === net.ssid}
                    onclick={() => { wifiSsidInput = net.ssid; }}
                  >
                    <span>{net.ssid}</span>
                    <span class="row-tag">{net.rssi} dBm {net.open ? "OPEN" : "WPA"}</span>
                  </button>
                {/each}
              </div>
            {/if}

            <div class="wifi-form">
              <input class="txt-in" type="text" placeholder="SSID" bind:value={wifiSsidInput} />
              <input class="txt-in" type="password" placeholder="Password" bind:value={wifiPassInput} />
              <div class="row-actions wrap">
                <button
                  type="button"
                  class="mini-btn ok"
                  onclick={() => void greipr.connectWifi(wifiSsidInput.trim(), wifiPassInput)}
                >
                  CONNECT
                </button>
                <button type="button" class="mini-btn" onclick={() => void greipr.switchWifiToAp(false)}>
                  SOFTAP
                </button>
                <button type="button" class="mini-btn warn" onclick={() => void greipr.switchWifiToAp(true)}>
                  FORGET
                </button>
              </div>
              <p class="hint">Hold BOOT button on ESP32 for 3s to force SoftAP anytime.</p>
            </div>
          </div>
        {/if}
      </div>

      <!-- 5. LOGS -->
      <div class="acc-item" class:is-open={openPanel === "logs"}>
        <button type="button" class="acc-head" onclick={() => togglePanel("logs")}>
          <span class="acc-title">LOGS</span>
          <span class="acc-meta">{greipr.espLogsPaused ? "PAUSED" : "LIVE"}</span>
        </button>
        {#if openPanel === "logs"}
          <div class="acc-body" transition:slide={{ duration: 140 }}>
            <div class="row-actions wrap">
              <button
                type="button"
                class="mini-btn"
                onclick={() => { greipr.espLogsPaused = !greipr.espLogsPaused; }}
              >
                {greipr.espLogsPaused ? "RESUME" : "PAUSE"}
              </button>
              <button type="button" class="mini-btn" onclick={() => void greipr.refreshEspLogs()}>
                REFRESH
              </button>
              <button type="button" class="mini-btn" onclick={() => void copyLogs()}>
                COPY
              </button>
              <button type="button" class="mini-btn warn" onclick={() => void greipr.clearEspLogs()}>
                CLEAR
              </button>
            </div>
            <pre class="log-box" bind:this={logEl}>{greipr.espLogs || "No logs yet…"}</pre>
          </div>
        {/if}
      </div>
    </div>
  </ScrollArea>
</section>

<style>
  .settings-screen {
    height: 100%;
    display: flex;
    flex-direction: column;
    min-height: 0;
  }
  .settings-stack {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 8px 10px 24px;
  }
  .acc-item {
    border: 1px solid var(--border, #333);
    background: var(--surface, #0c0c0c);
  }
  .acc-item.is-open {
    border-color: var(--accent, #888);
  }
  .acc-head {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px;
    background: transparent;
    border: 0;
    color: var(--text, #eee);
    font: inherit;
    font-size: 12px;
    letter-spacing: 0.08em;
    cursor: pointer;
  }
  .acc-meta {
    color: var(--text-dim, #888);
    font-size: 11px;
  }
  .acc-body {
    border-top: 1px solid var(--border, #222);
    padding: 10px 12px 12px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .row-line {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    font-size: 12px;
  }
  .row-info {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  .row-name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .badge {
    padding: 2px 6px;
    border: 1px solid #444;
    font-size: 10px;
    color: #999;
  }
  .badge.ok {
    border-color: #4ade80;
    color: #4ade80;
  }
  .row-tag {
    font-size: 10px;
    color: var(--text-dim, #888);
  }
  .row-actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .row-actions.wrap {
    flex-wrap: wrap;
  }
  .mini-btn {
    background: #171717;
    border: 1px solid #444;
    color: #eee;
    font: inherit;
    font-size: 11px;
    padding: 6px 10px;
    letter-spacing: 0.06em;
    cursor: pointer;
  }
  .mini-btn.ok {
    border-color: #4ade80;
    color: #4ade80;
  }
  .mini-btn.warn {
    border-color: #f87171;
    color: #f87171;
  }
  .mini-btn:disabled {
    opacity: 0.5;
  }
  .kv-grid {
    display: grid;
    grid-template-columns: 76px 1fr;
    gap: 4px 10px;
    font-size: 11px;
  }
  .k {
    color: var(--text-dim, #888);
  }
  .v {
    color: var(--text, #eee);
    word-break: break-all;
  }
  .issues-list {
    margin: 0;
    padding-left: 16px;
    font-size: 11px;
    color: #fbbf24;
  }
  .net-list {
    display: flex;
    flex-direction: column;
    gap: 4px;
    max-height: 150px;
    overflow: auto;
  }
  .net-item {
    display: flex;
    justify-content: space-between;
    padding: 6px 8px;
    background: #121212;
    border: 1px solid #2c2c2c;
    color: #eee;
    font: inherit;
    font-size: 11px;
    cursor: pointer;
  }
  .net-item.selected {
    border-color: #4ade80;
  }
  .wifi-form {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .txt-in {
    background: #0a0a0a;
    border: 1px solid #444;
    color: #eee;
    font: inherit;
    font-size: 12px;
    padding: 8px;
  }
  .hint {
    margin: 0;
    font-size: 10px;
    color: var(--text-dim, #888);
  }
  .engine-steppers-grid {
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
      grid-template-columns: repeat(7, minmax(0, 1fr));
    }
  }
  .log-box {
    margin: 0;
    padding: 8px;
    background: #050505;
    border: 1px solid #222;
    max-height: 40vh;
    overflow: auto;
    font: 11px/1.35 ui-monospace, monospace;
    white-space: pre-wrap;
    color: #cbd5e1;
  }
</style>
