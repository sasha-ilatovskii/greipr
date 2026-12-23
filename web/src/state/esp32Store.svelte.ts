import { formatParamValue as formatParamWithCatalog } from '@/utils/formatParam';
import { triggerToastHaptic } from '@/utils/haptics';
import type { ManualSectionId } from '@/content/manualContent';
import type {
  DeviceId,
  Dt2ParamDef,
  FeedbackRule,
  GreiprCatalog,
  GreiprConfig,
  GreiprSnapshot,
  LearnCapture,
  LearnMode,
  Mapping,
  MidiPortSlot,
  ProfileData,
  StoredProfileMeta,
  ValidationReport,
} from '@/types/greipr';

export type NavTab = 'LIVE' | 'CTRL' | 'FBCK' | 'PRFL';
export type SettingsPanelId = 'ports' | 'dt2' | 'engine' | 'wifi' | 'logs' | 'clock' | 'guide';
export type ProfileSortMode = 'date_desc' | 'date_asc' | 'name_asc' | 'name_desc';

export interface ToastMessage {
  id: number;
  text: string;
  tone: 'info' | 'ok' | 'warn' | 'err';
}

export interface ConfirmDialogState {
  title: string;
  message: string;
  confirmLabel?: string;
  danger?: boolean;
  onConfirm: () => void | Promise<void>;
  secondaryLabel?: string;
  secondaryDanger?: boolean;
  onSecondary?: () => void | Promise<void>;
}

export interface NumpadState {
  title: string;
  value: number;
  min: number;
  max: number;
  digits?: number;
  guidedParam?: Dt2ParamDef | null;
  formatValue?: (val: number) => string;
  onConfirm: (val: number) => void;
}

export interface SelectOption {
  value: string;
  code: string;
  label: string;
}

export interface SelectPickerState {
  title: string;
  value: string;
  options: SelectOption[];
  onSelect: (value: string) => void;
}

export interface DraftLeaveGuard {
  title: string;
  message: string;
  onDiscard: () => void;
}

export interface EspUsbDevice {
  port: number;
  vid: string;
  pid: string;
  name: string;
}

export interface EspStatus {
  usb_digitakt: boolean;
  usb_devices: EspUsbDevice[];
  ble_enabled?: boolean;
  ble_mac: boolean;
  ble_port: number;
  digitakt_verified: boolean;
  profile_loaded: boolean;
  active_profile: string;
  armed: boolean;
  ws_clients: number;
  wifi_mode: 'ap' | 'sta' | 'connecting';
  ip: string;
  hostname: string;
}

export interface EspWifiInfo {
  mode: 'ap' | 'sta' | 'connecting';
  ap_ssid: string;
  ap_password: string;
  sta_ssid: string;
  sta_configured: boolean;
  ip: string;
  hostname: string;
  rssi: number;
}

export interface EspWifiNetwork {
  ssid: string;
  rssi: number;
  open: boolean;
}

type RpcWaiter = {
  resolve: (value: unknown) => void;
  reject: (err: Error) => void;
  timer: ReturnType<typeof setTimeout>;
};

const EMPTY_YAML = `schema: 2
mappings: []
feedback_rules: []
snapshots: {}
`;

function sanitizeName(name: string): string {
  const clean = (name || 'PROFILE')
    .replace(/[^a-zA-Z0-9 _+-]/g, '_')
    .trim()
    .toUpperCase()
    .slice(0, 32);
  return clean || 'PROFILE';
}

function sanitizeFilename(name: string): string {
  const clean = (name || 'PROFILE')
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .toUpperCase()
    .slice(0, 40);
  return clean || 'PROFILE';
}

function generateProfileName(existing: StoredProfileMeta[]): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  const base =
    String(d.getFullYear()).slice(-2) +
    pad(d.getMonth() + 1) +
    pad(d.getDate()) +
    pad(d.getHours()) +
    pad(d.getMinutes());
  const names = new Set(existing.map((p) => p.name));
  if (!names.has(base)) return base;
  let n = 2;
  while (names.has(`${base}_${n}`)) n++;
  return `${base}_${n}`;
}

class GreiprEsp32Store {
  // Boot & readiness
  ready = $state(false);
  bootError = $state<string | null>(null);

  // Core data from ESP32 Lua runtime
  catalog = $state<GreiprCatalog | null>(null);
  snapshot = $state<GreiprSnapshot | null>(null);

  // Ports & Clock
  midiStatus = $state<'idle' | 'ready' | 'unsupported' | 'denied' | 'error'>('ready');
  midiError = $state<string | null>(null);
  ports = $state<MidiPortSlot[]>([]);
  bpm = $state(120);
  clockLocked = $state(false);
  clockSource = $state<'auto' | 'manual'>('auto');
  wakeLockActive = $state(false);

  // ESP32 specific state
  wsConnected = $state(false);
  espStatus = $state<EspStatus | null>(null);
  wifiInfo = $state<EspWifiInfo | null>(null);
  wifiNetworks = $state<EspWifiNetwork[]>([]);
  wifiScanning = $state(false);
  espLogs = $state('');
  espLogsPaused = $state(false);

  // Navigation & UI state
  activeTab = $state<NavTab>('LIVE');
  settingsOpen = $state(false);
  settingsActivePanel = $state<SettingsPanelId | null>(null);
  settingsPanelRequest = $state<SettingsPanelId | 'none' | null>(null);
  manualOpen = $state(false);
  manualSection = $state<ManualSectionId>('setup');
  tourActive = $state(false);
  tourStep = $state(0);
  onboardingDone = $state(true);
  hideBottomBar = $state(false);
  liveTouchMode = $state(false);
  morphStripOpen = $state(false);

  // Profiles list
  profiles = $state<StoredProfileMeta[]>([]);
  profileSort = $state<ProfileSortMode>('date_desc');

  // Selected indices in CTRL / FDBK
  selectedMappingIdx = $state<number | null>(null);
  selectedFeedbackIdx = $state<number | null>(null);

  // Overlays / toasts
  toast = $state<ToastMessage | null>(null);
  confirmDialog = $state<ConfirmDialogState | null>(null);
  numpad = $state<NumpadState | null>(null);
  selectPicker = $state<SelectPickerState | null>(null);
  draftLeaveGuard: (() => DraftLeaveGuard | null) | null = null;

  // Internal networking
  private started = false;
  private ws: WebSocket | null = null;
  private wsRetryMs = 1500;
  private wsRetryTimer: ReturnType<typeof setTimeout> | null = null;
  private rpcSeq = 1;
  private pendingRpcs = new Map<number, RpcWaiter>();
  private pollTimer: ReturnType<typeof setInterval> | null = null;
  private toastTimer: ReturnType<typeof setTimeout> | null = null;
  private toastSeq = 0;
  private learnHandler: ((cap: LearnCapture) => void) | null = null;
  private lastMetaSeq = 0;
  private morphTimer: ReturnType<typeof setTimeout> | null = null;
  private queuedMorph: { pos: number; slot: number } | null = null;
  private touchTimer: ReturnType<typeof setTimeout> | null = null;
  private queuedTouch: { index0: number; norm: number } | null = null;

  async init(): Promise<void> {
    if (this.started) return;
    this.started = true;
    try {
      const [catRes, snapRes] = await Promise.all([
        fetch('/api/catalog'),
        fetch('/api/snapshot'),
      ]);
      if (!catRes.ok) throw new Error(`Catalog HTTP ${catRes.status}`);
      if (!snapRes.ok) throw new Error(`Snapshot HTTP ${snapRes.status}`);
      this.catalog = (await catRes.json()) as GreiprCatalog;
      this.applySnapshot((await snapRes.json()) as GreiprSnapshot);

      await Promise.allSettled([
        this.refreshStatus(),
        this.refreshProfiles(),
        this.refreshWifi(),
      ]);

      this.connectWs();
      this.pollTimer = setInterval(() => {
        void this.refreshStatus();
        if (this.settingsOpen && this.settingsActivePanel === 'logs' && !this.espLogsPaused) {
          void this.refreshEspLogs();
        }
      }, 2500);

      this.ready = true;
    } catch (err) {
      this.bootError = err instanceof Error ? err.message : String(err);
    }
  }

  private applySnapshot(snap: GreiprSnapshot): void {
    this.snapshot = snap;
    if (snap.last_meta_seq > this.lastMetaSeq) {
      this.lastMetaSeq = snap.last_meta_seq;
      const ev = snap.last_meta_event;
      if (ev?.toast) {
        this.showToast(ev.toast, ev.ok === false ? 'warn' : 'ok', 1800);
      }
    }
  }

  get deviceId(): DeviceId {
    return (this.snapshot?.config.device ?? this.catalog?.device?.id ?? 'dt2') as DeviceId;
  }

  get deviceName(): string {
    return this.catalog?.device?.name ?? 'Digitakt II';
  }

  get deviceShortName(): string {
    return this.catalog?.device?.short_name ?? 'DT2';
  }

  private rebuildPorts(status: EspStatus): void {
    const slots: MidiPortSlot[] = [];
    for (const dev of status.usb_devices ?? []) {
      const vid = dev.vid.toLowerCase();
      const pid = dev.pid.toLowerCase();
      const isDt2 = dev.port === 1 || vid === '1935';
      const slot = dev.port > 0 ? dev.port : null;
      const id = `usb:${vid}:${pid}`;
      slots.push({
        slot,
        name: dev.name || (isDt2 ? this.deviceName : 'USB MIDI'),
        inputId: id,
        outputId: id,
        connected: true,
        isDt2,
        lastActivityMs: slot !== null ? (this.snapshot?.port_activity?.[slot] ?? 0) : 0,
      });
    }
    if (status.ble_enabled === true) {
      slots.push({
        slot: status.ble_port,
        name: 'Greipr BLE MIDI',
        inputId: 'ble',
        outputId: 'ble',
        connected: status.ble_mac,
        isDt2: false,
        lastActivityMs: this.snapshot?.port_activity?.[status.ble_port] ?? 0,
      });
    }
    slots.sort((a, b) => {
      if (a.slot === 1) return -1;
      if (b.slot === 1) return 1;
      if (a.slot !== null && b.slot !== null) return a.slot - b.slot;
      if (a.slot !== null) return -1;
      if (b.slot !== null) return 1;
      return a.name.localeCompare(b.name);
    });
    this.ports = slots;
    this.midiStatus = 'ready';
  }

  private connectWs(): void {
    if (this.wsRetryTimer) {
      clearTimeout(this.wsRetryTimer);
      this.wsRetryTimer = null;
    }
    if (typeof WebSocket === 'undefined') return;
    const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
    const ws = new WebSocket(`${proto}//${location.host}/ws`);
    this.ws = ws;

    ws.onopen = () => {
      this.wsConnected = true;
      this.wsRetryMs = 1500;
    };

    ws.onclose = () => {
      this.wsConnected = false;
      this.ws = null;
      for (const [, w] of this.pendingRpcs) {
        clearTimeout(w.timer);
        w.reject(new Error('WebSocket disconnected'));
      }
      this.pendingRpcs.clear();
      this.wsRetryTimer = setTimeout(() => this.connectWs(), this.wsRetryMs);
      this.wsRetryMs = Math.min(this.wsRetryMs * 1.5, 4000);
    };

    ws.onerror = () => {
      ws.close();
    };

    ws.onmessage = (ev) => {
      if (typeof ev.data !== 'string') return;
      try {
        const msg = JSON.parse(ev.data) as {
          type?: string;
          id?: number;
          ok?: boolean;
          result?: unknown;
          error?: string;
          data?: unknown;
        };
        if (msg.type === 'snapshot' && msg.data) {
          this.applySnapshot(msg.data as GreiprSnapshot);
        } else if (msg.type === 'learn' && msg.data) {
          this.learnHandler?.(msg.data as LearnCapture);
        } else if (msg.type === 'rpc' && typeof msg.id === 'number') {
          const waiter = this.pendingRpcs.get(msg.id);
          if (waiter) {
            this.pendingRpcs.delete(msg.id);
            clearTimeout(waiter.timer);
            if (msg.ok) waiter.resolve(msg.result);
            else waiter.reject(new Error(msg.error || 'RPC failed'));
          }
        }
      } catch {
        // Ignore malformed frames
      }
    };
  }

  private async rpc<T = unknown>(method: string, args: unknown[] = []): Promise<T> {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      const id = this.rpcSeq++;
      return new Promise<T>((resolve, reject) => {
        const timer = setTimeout(() => {
          this.pendingRpcs.delete(id);
          reject(new Error(`RPC timeout: ${method}`));
        }, 6000);
        this.pendingRpcs.set(id, {
          resolve: resolve as (v: unknown) => void,
          reject,
          timer,
        });
        this.ws?.send(JSON.stringify({ id, method, args }));
      });
    }
    const r = await fetch('/api/rpc', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ method, args }),
    });
    const data = (await r.json()) as { ok: boolean; result?: T; error?: string };
    if (!data.ok) throw new Error(data.error || `RPC ${method} failed`);
    return data.result as T;
  }

  private fireRpc(method: string, args: unknown[] = []): void {
    this.rpc(method, args).catch((err) => {
      this.showToast(err instanceof Error ? err.message : String(err), 'warn', 2400);
    });
  }

  async refreshStatus(): Promise<void> {
    try {
      const r = await fetch('/api/status');
      if (!r.ok) return;
      const st = (await r.json()) as EspStatus;
      this.espStatus = st;
      this.rebuildPorts(st);
    } catch {
      // Transient drop while reconnecting
    }
  }

  async refreshSnapshotNow(): Promise<void> {
    try {
      const r = await fetch('/api/snapshot');
      if (!r.ok) return;
      this.applySnapshot((await r.json()) as GreiprSnapshot);
    } catch {
      // Ignore
    }
  }

  // ---------------------------------------------------------------------------
  // ESP32 Wi-Fi & Logs
  // ---------------------------------------------------------------------------

  async refreshWifi(): Promise<void> {
    try {
      const r = await fetch('/api/wifi');
      if (!r.ok) return;
      this.wifiInfo = (await r.json()) as EspWifiInfo;
    } catch {
      // Ignore
    }
  }

  async scanWifi(): Promise<void> {
    this.wifiScanning = true;
    try {
      const r = await fetch('/api/wifi/scan');
      if (!r.ok) throw new Error(`Scan failed (${r.status})`);
      const data = (await r.json()) as { networks?: EspWifiNetwork[] };
      this.wifiNetworks = data.networks ?? [];
      this.showToast(`Found ${this.wifiNetworks.length} networks`, 'ok', 1800);
    } catch (err) {
      this.showToast(err instanceof Error ? err.message : 'Scan failed', 'warn');
    } finally {
      this.wifiScanning = false;
    }
  }

  async connectWifi(ssid: string, password: string): Promise<void> {
    try {
      const r = await fetch('/api/wifi/connect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ssid, password }),
      });
      const data = (await r.json()) as { ok?: boolean; error?: string };
      if (!data.ok) throw new Error(data.error || 'Connect failed');
      this.showToast(`Connecting to ${ssid}… open http://greipr.local`, 'ok', 4500);
    } catch (err) {
      this.showToast(err instanceof Error ? err.message : 'Connect failed', 'err');
    }
  }

  async switchWifiToAp(clearSta: boolean): Promise<void> {
    const endpoint = clearSta ? '/api/wifi/clear' : '/api/wifi/ap';
    try {
      await fetch(endpoint, { method: 'POST' });
      this.showToast(
        clearSta ? 'Wi-Fi cleared — switching to SoftAP' : 'Switching to SoftAP (192.168.4.1)',
        'info',
        3500,
      );
    } catch {
      // Expected if connection drops immediately
    }
  }

  async refreshEspLogs(): Promise<void> {
    try {
      const r = await fetch('/api/logs');
      if (r.ok) this.espLogs = await r.text();
    } catch {
      // Ignore
    }
  }

  async clearEspLogs(): Promise<void> {
    try {
      await fetch('/api/logs/clear', { method: 'POST' });
      this.espLogs = '';
    } catch {
      // Ignore
    }
  }

  // ---------------------------------------------------------------------------
  // Navigation & Overlays
  // ---------------------------------------------------------------------------

  private runWithDraftGuard(action: () => void): void {
    const guard = this.draftLeaveGuard?.();
    if (guard) {
      this.askConfirm({
        title: guard.title,
        message: guard.message,
        confirmLabel: 'DISCARD',
        danger: true,
        onConfirm: () => {
          guard.onDiscard();
          action();
        },
      });
      return;
    }
    action();
  }

  setTab(tab: NavTab): void {
    if (this.activeTab === tab && !this.settingsOpen && !this.manualOpen) return;
    const go = () => {
      this.settingsOpen = false;
      this.manualOpen = false;
      this.activeTab = tab;
      if (tab === 'PRFL') void this.refreshProfiles();
    };
    this.runWithDraftGuard(go);
  }

  toggleSettings(): void {
    this.manualOpen = false;
    this.settingsOpen = !this.settingsOpen;
    if (this.settingsOpen) {
      void this.refreshStatus();
      void this.refreshWifi();
    }
  }

  openSettingsPanel(panel: SettingsPanelId): void {
    this.manualOpen = false;
    this.settingsOpen = true;
    this.settingsPanelRequest = panel;
    void this.refreshStatus();
    void this.refreshWifi();
    if (panel === 'logs') void this.refreshEspLogs();
  }

  openManual(_section?: ManualSectionId): void {
    this.showToast('Manual is available in the desktop/PWA web app', 'info', 2200);
  }

  closeManual(): void {
    this.manualOpen = false;
  }

  setManualSection(section: ManualSectionId): void {
    this.manualSection = section;
  }

  startTour(): void {
    this.tourActive = false;
  }

  finishTour(_save = true): void {
    this.tourActive = false;
  }

  showToast(text: string, tone: ToastMessage['tone'] = 'info', durationMs = 2200): void {
    if (this.toastTimer) clearTimeout(this.toastTimer);
    const id = ++this.toastSeq;
    this.toast = { id, text, tone };
    triggerToastHaptic(tone);
    this.toastTimer = setTimeout(() => {
      if (this.toast?.id === id) this.toast = null;
    }, durationMs);
  }

  dismissToast(): void {
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toast = null;
  }

  askConfirm(state: ConfirmDialogState): void {
    this.confirmDialog = state;
  }

  closeConfirm(): void {
    this.confirmDialog = null;
  }

  openNumpad(state: NumpadState): void {
    this.numpad = state;
  }

  closeNumpad(): void {
    this.numpad = null;
  }

  openSelect(state: SelectPickerState): void {
    this.selectPicker = state;
  }

  closeSelect(): void {
    this.selectPicker = null;
  }

  // ---------------------------------------------------------------------------
  // System, Ports, Config & Clock
  // ---------------------------------------------------------------------------

  setArmed(armed: boolean): void {
    if (armed && !this.snapshot?.diagnostics?.connected) {
      this.showToast(`${this.deviceName} not connected`, 'warn');
      return;
    }
    if (armed && this.snapshot?.dt2_device_info?.mismatch) {
      this.showToast('Wrong hardware connected — switch device in Settings', 'err', 3200);
      return;
    }
    this.rpc<boolean>('set_armed', [armed])
      .then((res) => {
        if (armed && !res) {
          this.showToast(`Verify ${this.deviceName} identity before arming`, 'warn', 2600);
        } else {
          this.showToast(res ? 'ARMD' : 'SAFE MODE', res ? 'ok' : 'info', 1400);
        }
      })
      .catch((err) => this.showToast(String(err), 'warn'));
  }

  requestIdentify(): void {
    this.fireRpc('request_identify');
    this.showToast(`Identifying ${this.deviceName}…`, 'info', 1500);
  }

  requestSettings(runSync = false): void {
    this.fireRpc('request_settings', [runSync]);
    this.showToast(`Reading ${this.deviceShortName} settings…`, 'info', 1500);
  }

  requestSync(mode?: 'smart' | 'active' | 'full'): void {
    if (!this.snapshot?.dt2_connected) {
      this.showToast(`${this.deviceName} not connected`, 'warn');
      return;
    }
    this.fireRpc('request_snapshot', [mode ?? '']);
  }

  panicReset(): void {
    this.fireRpc('panic_reset');
    this.showToast('PANIC RESET', 'warn');
  }

  updateConfig(patch: Partial<GreiprConfig>): void {
    if (patch.device !== undefined) {
      this.switchDevice(patch.device);
      return;
    }
    const body = JSON.stringify(patch);
    fetch('/api/config', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body,
    }).catch(() => {
      this.fireRpc('apply_config_json', [body]);
    });
  }

  switchDevice(nextDevice: DeviceId): void {
    if (nextDevice === this.deviceId) return;
    const applySwitch = async () => {
      const body = JSON.stringify({ device: nextDevice });
      try {
        await fetch('/api/config', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body,
        });
      } catch {
        this.fireRpc('apply_config_json', [body]);
      }
      try {
        const catRes = await fetch('/api/catalog');
        if (catRes.ok) this.catalog = (await catRes.json()) as GreiprCatalog;
      } catch {
        // Ignore
      }
      await this.rpc('load_profile_json', [
        JSON.stringify({ schema: 2, device: nextDevice, mappings: [], feedback_rules: [], snapshots: {} }),
        '',
        false,
      ]).catch(() => {});
      await Promise.all([this.refreshProfiles(), this.refreshSnapshotNow()]);
      this.showToast(`Device: ${this.deviceName}`, 'ok');
    };
    const guard = this.draftLeaveGuard?.();
    if (guard) {
      this.askConfirm({
        title: guard.title,
        message: guard.message,
        confirmLabel: 'SWITCH',
        danger: true,
        onConfirm: () => {
          guard.onDiscard();
          void applySwitch();
        },
      });
      return;
    }
    if (this.snapshot?.dirty) {
      this.askConfirm({
        title: 'SWITCH DEVICE?',
        message: `Current profile has unsaved changes. Switch to ${nextDevice.toUpperCase()}?`,
        confirmLabel: 'SWITCH',
        danger: true,
        onConfirm: () => {
          void applySwitch();
        },
      });
      return;
    }
    void applySwitch();
  }

  reassignPortSlot(deviceName: string, slot: number | null): void {
    if (deviceName === 'Greipr BLE MIDI') {
      if (slot === null || slot < 2 || slot > 8) {
        this.showToast('BLE MIDI slot must be P02..P08', 'warn');
        return;
      }
      fetch('/api/ble-port', { method: 'POST', body: String(slot) })
        .then(async (r) => {
          this.showToast(await r.text(), r.ok ? 'ok' : 'warn');
          void this.refreshStatus();
        })
        .catch((err) => this.showToast(String(err), 'warn'));
      return;
    }
    const dev = (this.espStatus?.usb_devices ?? []).find(
      (d) =>
        d.name === deviceName ||
        `usb:${d.vid.toLowerCase()}:${d.pid.toLowerCase()}` === deviceName,
    );
    if (!dev) {
      this.showToast('USB controller not found', 'warn');
      return;
    }
    if (dev.vid.toLowerCase() === '1935') {
      this.showToast('Digitakt II is locked to P01', 'info', 2000);
      return;
    }
    const port = slot === null ? 0 : slot;
    if (port !== 0 && (port < 2 || port > 8)) {
      this.showToast('Controller slot must be NONE or P02..P08', 'warn');
      return;
    }
    fetch('/api/usb-port', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ vid: dev.vid, pid: dev.pid, port }),
    })
      .then(async (r) => {
        this.showToast(await r.text(), r.ok ? 'ok' : 'warn');
        await this.refreshStatus();
        void this.refreshSnapshotNow();
      })
      .catch((err) => this.showToast(String(err), 'warn'));
  }

  reconnectMidi(): void {
    void this.refreshStatus();
    void this.refreshSnapshotNow();
  }

  setClockSource(src: 'auto' | 'manual'): void {
    this.clockSource = src;
  }

  setManualBpm(bpm: number): void {
    this.bpm = Math.max(40, Math.min(300, Math.round(bpm)));
  }

  tapTempo(): void {
    // Minimal tap stub for parity
  }

  // ---------------------------------------------------------------------------
  // Snapshots & Live Telemetry
  // ---------------------------------------------------------------------------

  selectSnapSlot(slot: number): void {
    this.fireRpc('set_active_snap_slot', [slot]);
  }

  recallSnapshot(slot: number): void {
    this.rpc<number>('recall_snapshot', [slot])
      .then((count) => {
        if ((count ?? 0) <= 0) {
          this.showToast(`${slot === 0 ? 'LS' : `S${slot}`} empty`, 'warn');
        }
      })
      .catch(() => {});
  }

  captureSnapshot(slot: number): void {
    if (slot < 1 || slot > 4) return;
    this.rpc<number>('capture_snapshot', [slot])
      .then((count) => {
        if ((count ?? 0) > 0) this.showToast(`SAVED S${slot} (${count} params)`, 'ok');
        else this.showToast(`S${slot} empty (0 params — SYNC DT2 first)`, 'warn', 2600);
      })
      .catch(() => {});
  }

  clearSnapshot(slot: number): void {
    if (slot < 1 || slot > 4) return;
    this.fireRpc('clear_snapshot', [slot]);
    this.showToast(`CLEARED S${slot}`, 'info');
  }

  toggleSnapshotKeyExcluded(slot: number, key: string): boolean {
    if (slot < 1 || slot > 4) return false;
    this.fireRpc('toggle_snapshot_key_excluded', [slot, key]);
    return true;
  }

  setSnapshotKeyExcluded(slot: number, key: string, excluded: boolean): boolean {
    if (slot < 1 || slot > 4) return false;
    this.fireRpc('set_snapshot_key_excluded', [slot, key, excluded]);
    return true;
  }

  removeSnapshotKey(slot: number, key: string): boolean {
    if (slot < 1 || slot > 4) return false;
    this.fireRpc('remove_snapshot_key', [slot, key]);
    return true;
  }

  toggleSnapExcluded(key: string): boolean {
    this.fireRpc('toggle_snap_excluded', [key]);
    return true;
  }

  setMorph(pos: number, slot?: number): void {
    this.queuedMorph = { pos, slot: slot ?? this.snapshot?.active_snap_slot ?? 1 };
    if (this.morphTimer) return;
    this.morphTimer = setTimeout(() => {
      this.morphTimer = null;
      const q = this.queuedMorph;
      this.queuedMorph = null;
      if (q) this.fireRpc('set_morph', [q.pos, q.slot]);
    }, 33);
  }

  resetMorph(): void {
    this.fireRpc('reset_morph');
  }

  touchSetMappingNorm(index0: number, norm: number): void {
    this.queuedTouch = { index0, norm };
    if (this.touchTimer) return;
    this.touchTimer = setTimeout(() => {
      this.touchTimer = null;
      const q = this.queuedTouch;
      this.queuedTouch = null;
      if (q) this.fireRpc('touch_set_mapping_norm', [q.index0, q.norm]);
    }, 33);
  }

  formatParamValue(paramId: string, rawVal: number | null, machineId?: string | null): string {
    return formatParamWithCatalog(this.catalog, paramId, rawVal, machineId);
  }

  // ---------------------------------------------------------------------------
  // CTRL Mappings
  // ---------------------------------------------------------------------------

  addMapping(spec: Partial<Mapping>): { mapping: Mapping; auto_excluded: string[] } | null {
    this.rpc<{ mapping: Mapping; auto_excluded: string[] }>('add_mapping_json', [
      JSON.stringify(spec),
    ])
      .then(() => {
        if (this.snapshot) {
          this.selectedMappingIdx = Math.max(0, this.snapshot.mappings.length - 1);
        }
      })
      .catch((err) => this.showToast(String(err), 'warn'));
    return {
      mapping: {
        id: 0,
        name: spec.name ?? '',
        enabled: spec.enabled ?? true,
        snap_include: spec.snap_include ?? true,
        source: spec.source as Mapping['source'],
        targets: (spec.targets ?? []) as Mapping['targets'],
      },
      auto_excluded: [],
    };
  }

  replaceMapping(
    index0: number,
    spec: Partial<Mapping>,
  ): { mapping: Mapping; auto_excluded: string[] } | null {
    this.fireRpc('replace_mapping_json', [index0, JSON.stringify(spec)]);
    return {
      mapping: {
        id: 0,
        name: spec.name ?? '',
        enabled: spec.enabled ?? true,
        snap_include: spec.snap_include ?? true,
        source: spec.source as Mapping['source'],
        targets: (spec.targets ?? []) as Mapping['targets'],
      },
      auto_excluded: [],
    };
  }

  deleteMapping(index0: number): void {
    this.fireRpc('delete_mapping', [index0]);
    if (this.selectedMappingIdx === index0) this.selectedMappingIdx = null;
    this.showToast('Mapping deleted', 'info');
  }

  deleteMappings(indices: number[]): void {
    const sortedDesc = Array.from(new Set(indices)).sort((a, b) => b - a);
    for (const idx of sortedDesc) {
      this.fireRpc('delete_mapping', [idx]);
    }
    this.selectedMappingIdx = null;
    this.showToast(`Deleted ${sortedDesc.length} mappings`, 'info');
  }

  setMappingsEnabled(indices: number[], enabled: boolean): void {
    if (!this.snapshot) return;
    for (const idx of Array.from(new Set(indices))) {
      const m = this.snapshot.mappings[idx];
      if (m && m.enabled !== enabled) this.fireRpc('toggle_mapping', [idx]);
    }
  }

  toggleMapping(index0: number): void {
    this.fireRpc('toggle_mapping', [index0]);
  }

  reorderMapping(from0: number, to0: number): void {
    this.fireRpc('reorder_mapping', [from0, to0]);
    if (this.selectedMappingIdx === from0) this.selectedMappingIdx = to0;
  }

  dupMappingNextTrack(index0: number): void {
    this.fireRpc('dup_mapping_next_track', [index0]);
  }

  mirrorMappingToFdbk(index0: number): void {
    this.fireRpc('mirror_mapping_to_fdbk', [index0]);
    this.showToast('Mirrored to FDBK', 'ok');
  }

  // ---------------------------------------------------------------------------
  // FDBK Rules
  // ---------------------------------------------------------------------------

  addFeedback(spec: Partial<FeedbackRule>): FeedbackRule | null {
    this.fireRpc('add_feedback_json', [JSON.stringify(spec)]);
    return {
      id: 0,
      name: spec.name ?? '',
      enabled: spec.enabled ?? true,
      source: spec.source as FeedbackRule['source'],
      dests: (spec.dests ?? []) as FeedbackRule['dests'],
    };
  }

  replaceFeedback(index0: number, spec: Partial<FeedbackRule>): FeedbackRule | null {
    this.fireRpc('replace_feedback_json', [index0, JSON.stringify(spec)]);
    return {
      id: 0,
      name: spec.name ?? '',
      enabled: spec.enabled ?? true,
      source: spec.source as FeedbackRule['source'],
      dests: (spec.dests ?? []) as FeedbackRule['dests'],
    };
  }

  deleteFeedback(index0: number): void {
    this.fireRpc('delete_feedback', [index0]);
    if (this.selectedFeedbackIdx === index0) this.selectedFeedbackIdx = null;
    this.showToast('Feedback rule deleted', 'info');
  }

  deleteFeedbacks(indices: number[]): void {
    const sortedDesc = Array.from(new Set(indices)).sort((a, b) => b - a);
    for (const idx of sortedDesc) {
      this.fireRpc('delete_feedback', [idx]);
    }
    this.selectedFeedbackIdx = null;
    this.showToast(`Deleted ${sortedDesc.length} rules`, 'info');
  }

  setFeedbacksEnabled(indices: number[], enabled: boolean): void {
    if (!this.snapshot) return;
    for (const idx of Array.from(new Set(indices))) {
      const r = this.snapshot.feedback_rules[idx];
      if (r && r.enabled !== enabled) this.fireRpc('toggle_feedback', [idx]);
    }
  }

  toggleFeedback(index0: number): void {
    this.fireRpc('toggle_feedback', [index0]);
  }

  dupFeedbackNextTrack(index0: number): void {
    this.fireRpc('dup_feedback_next_track', [index0]);
  }

  previewFeedback(rule: Partial<FeedbackRule>, testVal = 127): void {
    this.fireRpc('preview_feedback_json', [JSON.stringify(rule), testVal]);
  }

  refreshAllFeedback(): void {
    this.rpc<number>('refresh_all_feedback')
      .then((n) => this.showToast(`Refreshed ${n ?? 0} feedback msgs`, 'ok', 1500))
      .catch(() => {});
  }

  // ---------------------------------------------------------------------------
  // Learn
  // ---------------------------------------------------------------------------

  startLearn(mode: LearnMode, cb: (cap: LearnCapture) => void): void {
    this.learnHandler = cb;
    this.fireRpc('start_learn', [mode]);
  }

  stopLearn(): void {
    this.learnHandler = null;
    this.fireRpc('stop_learn');
  }

  // ---------------------------------------------------------------------------
  // Profiles (ESP32 LittleFS REST API)
  // ---------------------------------------------------------------------------

  async refreshProfiles(): Promise<void> {
    try {
      const r = await fetch('/api/profiles');
      if (!r.ok) return;
      const data = (await r.json()) as {
        active: string;
        profiles: Array<{ name: string; device?: DeviceId; size: number; updated_at: number }>;
      };
      const curDev = this.deviceId;
      const items: StoredProfileMeta[] = (data.profiles ?? [])
        .filter((p) => (p.device ?? 'dt2') === curDev)
        .map((p) => ({
          name: p.name,
          device: (p.device ?? 'dt2') as DeviceId,
          updated_at: p.updated_at || 0,
          mapping_count: 0,
          feedback_count: 0,
          snapshot_count: 0,
        }));
      this.sortProfilesList(items);
      this.profiles = items;
    } catch {
      // Ignore
    }
  }

  private sortProfilesList(list: StoredProfileMeta[]): void {
    const mode = this.profileSort;
    list.sort((a, b) => {
      if (mode === 'date_desc') return b.updated_at - a.updated_at || b.name.localeCompare(a.name);
      if (mode === 'date_asc') return a.updated_at - b.updated_at || a.name.localeCompare(b.name);
      if (mode === 'name_desc') return b.name.localeCompare(a.name);
      return a.name.localeCompare(b.name);
    });
  }

  setProfileSort(mode: ProfileSortMode): void {
    this.profileSort = mode;
    const copy = [...this.profiles];
    this.sortProfilesList(copy);
    this.profiles = copy;
  }

  async createNewProfile(customName?: string): Promise<string | null> {
    const name = customName?.trim()
      ? sanitizeName(customName.trim())
      : generateProfileName(this.profiles);
    const put = await fetch(`/api/profiles/${encodeURIComponent(name)}`, {
      method: 'PUT',
      body: EMPTY_YAML,
    });
    const res = (await put.json()) as { ok: boolean; name?: string; error?: string };
    if (!res.ok) {
      this.showToast(res.error || 'Create failed', 'err');
      return null;
    }
    const safe = res.name || name;
    await this.loadProfileByName(safe);
    return safe;
  }

  async loadProfileByName(name: string): Promise<boolean> {
    const r = await fetch(`/api/profiles/${encodeURIComponent(name)}/activate`, {
      method: 'POST',
    });
    const res = (await r.json()) as { ok: boolean; error?: string };
    if (!res.ok) {
      this.showToast(res.error || 'Load failed', 'err');
      return false;
    }
    await Promise.all([this.refreshProfiles(), this.refreshSnapshotNow(), this.refreshStatus()]);
    this.showToast(`Loaded: ${name}`, 'ok');
    return true;
  }

  async saveActiveProfile(customName?: string): Promise<string | null> {
    const targetName = customName?.trim()
      ? sanitizeName(customName.trim())
      : this.snapshot?.config.active_profile || generateProfileName(this.profiles);
    try {
      const data = await this.rpc<ProfileData>('export_profile_json');
      const yaml = await this.rpc<string>('serialize_yaml_profile', [JSON.stringify(data)]);
      const put = await fetch(`/api/profiles/${encodeURIComponent(targetName)}`, {
        method: 'PUT',
        body: yaml,
      });
      const res = (await put.json()) as { ok: boolean; name?: string; error?: string };
      if (!res.ok) {
        this.showToast(res.error || 'Save failed', 'err');
        return null;
      }
      const safe = res.name || targetName;
      await this.rpc('set_active_profile_name', [safe]);
      await this.rpc('clear_dirty');
      await this.refreshProfiles();
      this.showToast(`Saved: ${safe}`, 'ok');
      return safe;
    } catch (err) {
      this.showToast(err instanceof Error ? err.message : 'Save failed', 'err');
      return null;
    }
  }

  async cloneProfile(sourceName: string | null, newName?: string): Promise<string | null> {
    let yaml = '';
    if (sourceName) {
      const r = await fetch(`/api/profiles/${encodeURIComponent(sourceName)}`);
      if (!r.ok) {
        this.showToast('Source profile not found', 'err');
        return null;
      }
      yaml = await r.text();
    } else {
      const data = await this.rpc<ProfileData>('export_profile_json');
      yaml = await this.rpc<string>('serialize_yaml_profile', [JSON.stringify(data)]);
    }
    const target = newName?.trim()
      ? sanitizeName(newName.trim())
      : generateProfileName(this.profiles);
    const put = await fetch(`/api/profiles/${encodeURIComponent(target)}`, {
      method: 'PUT',
      body: yaml,
    });
    const res = (await put.json()) as { ok: boolean; name?: string; error?: string };
    if (!res.ok) {
      this.showToast(res.error || 'Clone failed', 'err');
      return null;
    }
    await this.refreshProfiles();
    this.showToast(`Cloned: ${res.name || target}`, 'ok');
    return res.name || target;
  }

  async renameProfile(oldName: string, newName: string): Promise<string | null> {
    const r = await fetch(`/api/profiles/${encodeURIComponent(oldName)}/rename`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newName }),
    });
    const res = (await r.json()) as { ok: boolean; name?: string; error?: string };
    if (!res.ok) {
      this.showToast(res.error || 'Rename failed', 'err');
      return null;
    }
    const safe = res.name || sanitizeName(newName);
    if (this.snapshot?.config.active_profile === oldName) {
      await this.rpc('set_active_profile_name', [safe]);
    }
    await this.refreshProfiles();
    this.showToast(`Renamed: ${safe}`, 'ok');
    return safe;
  }

  async deleteProfileByName(name: string): Promise<void> {
    const r = await fetch(`/api/profiles/${encodeURIComponent(name)}`, { method: 'DELETE' });
    if (!r.ok) {
      this.showToast('Delete failed', 'err');
      return;
    }
    await this.refreshProfiles();
    this.showToast(`Deleted: ${name}`, 'info');
  }

  async deleteProfilesByNames(names: string[]): Promise<void> {
    for (const n of names) {
      await fetch(`/api/profiles/${encodeURIComponent(n)}`, { method: 'DELETE' });
    }
    await this.refreshProfiles();
    this.showToast(`Deleted ${names.length} profiles`, 'info');
  }

  async importYamlProfile(
    yamlSource: string,
    fileName?: string,
  ): Promise<ValidationReport & { savedName?: string }> {
    const baseName = sanitizeName(
      (fileName || 'IMPORTED').replace(/\.(yaml|yml)$/i, ''),
    );
    const put = await fetch(`/api/profiles/${encodeURIComponent(baseName)}`, {
      method: 'PUT',
      body: yamlSource,
    });
    const res = (await put.json()) as { ok: boolean; name?: string; error?: string };
    if (!res.ok) {
      const msg = res.error || 'Invalid YAML profile';
      this.showToast(msg, 'err', 3500);
      return { ok: false, errors: [msg], warnings: [] };
    }
    const safe = res.name || baseName;
    await this.loadProfileByName(safe);
    return { ok: true, errors: [], warnings: [], savedName: safe };
  }

  async exportProfileAsYaml(
    name?: string,
  ): Promise<{ filename: string; content: string } | null> {
    const targetName = name || this.snapshot?.config.active_profile || 'PROFILE';
    let content = '';
    if (name) {
      const r = await fetch(`/api/profiles/${encodeURIComponent(name)}`);
      if (!r.ok) return null;
      content = await r.text();
    } else {
      const data = await this.rpc<ProfileData>('export_profile_json');
      content = await this.rpc<string>('serialize_yaml_profile', [JSON.stringify(data)]);
    }
    return { filename: `${sanitizeFilename(targetName)}.yaml`, content };
  }

  async exportFullBackup(): Promise<string> {
    await this.refreshProfiles();
    const cfgRes = await fetch('/api/config');
    const config = cfgRes.ok ? await cfgRes.json() : {};
    const profiles: Record<string, string> = {};
    for (const p of this.profiles) {
      const r = await fetch(`/api/profiles/${encodeURIComponent(p.name)}`);
      if (r.ok) profiles[p.name] = await r.text();
    }
    return JSON.stringify(
      {
        app: 'greipr-esp32',
        schema: 1,
        exported_at: new Date().toISOString(),
        config,
        profiles,
      },
      null,
      2,
    );
  }

  async loadDemoProfile(): Promise<void> {
    this.showToast('Import a YAML profile in PROFILES tab', 'info');
  }

  async resetAllAppData(): Promise<void> {
    this.showToast('Delete profiles individually in PROFILES', 'info');
  }
}

export const greipr = new GreiprEsp32Store();
