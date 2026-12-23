import { GreiprWasmEngine } from '@/engine/wasmEngine';
import { WebMidiBridge, type MidiAccessStatus } from '@/engine/webMidiBridge';
import { ClockEstimator } from '@/engine/clockEstimator';
import { WakeLockManager } from '@/engine/wakeLock';
import { GreiprStorage } from '@/engine/storageIdb';
import { triggerToastHaptic } from '@/utils/haptics';
import { isManualSectionId, type ManualSectionId } from '@/content/manualContent';
import { buildDemoProfile, demoProfileName } from '@/content/demoProfile';
import TickerWorker from '@/engine/ticker.worker?worker';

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
export type SettingsPanelId = 'ports' | 'dt2' | 'engine' | 'clock' | 'guide';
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

class GreiprAppStore {
  // Boot & readiness
  ready = $state(false);
  bootError = $state<string | null>(null);

  // Core data from WASM Lua engine
  catalog = $state<GreiprCatalog | null>(null);
  snapshot = $state<GreiprSnapshot | null>(null);

  // Web MIDI & Clock
  midiStatus = $state<MidiAccessStatus>('idle');
  midiError = $state<string | null>(null);
  ports = $state<MidiPortSlot[]>([]);
  bpm = $state(120);
  clockLocked = $state(false);
  clockSource = $state<'auto' | 'manual'>('auto');
  wakeLockActive = $state(false);

  // Navigation & UI state
  activeTab = $state<NavTab>('LIVE');
  settingsOpen = $state(false);
  settingsActivePanel = $state<SettingsPanelId | null>(null);
  settingsPanelRequest = $state<SettingsPanelId | 'none' | null>(null);
  manualOpen = $state(false);
  manualSection = $state<ManualSectionId>('setup');
  tourActive = $state(false);
  tourStep = $state(0);
  onboardingDone = $state(false);
  hideBottomBar = $state(false);
  liveTouchMode = $state(false);
  morphStripOpen = $state(false);

  // Profiles list
  profiles = $state<StoredProfileMeta[]>([]);
  profileSort = $state<ProfileSortMode>('date_desc');

  // Selected indices in CTRL / FDBK (synced across mobile/desktop)
  selectedMappingIdx = $state<number | null>(null);
  selectedFeedbackIdx = $state<number | null>(null);

  // Overlays / toasts
  toast = $state<ToastMessage | null>(null);
  confirmDialog = $state<ConfirmDialogState | null>(null);
  numpad = $state<NumpadState | null>(null);
  selectPicker = $state<SelectPickerState | null>(null);
  draftLeaveGuard: (() => DraftLeaveGuard | null) | null = null;

  // Internal services
  private engine: GreiprWasmEngine | null = null;
  private midi: WebMidiBridge | null = null;
  private clock = new ClockEstimator();
  private wakeLock = new WakeLockManager();
  private storage = new GreiprStorage();
  private worker: Worker | null = null;
  private fallbackTimer: ReturnType<typeof setInterval> | null = null;
  private rafPending = false;
  private saveTimer: ReturnType<typeof setTimeout> | null = null;
  private toastTimer: ReturnType<typeof setTimeout> | null = null;
  private toastSeq = 0;
  private learnHandler: ((cap: LearnCapture) => void) | null = null;
  private lastMetaSeq = 0;
  private resetting = false;
  private manualReturnTarget: { settingsOpen: boolean; tab: NavTab } = {
    settingsOpen: false,
    tab: 'LIVE',
  };

  get deviceId(): DeviceId {
    return (this.snapshot?.config.device ?? this.catalog?.device?.id ?? 'dt2') as DeviceId;
  }

  get deviceName(): string {
    return this.catalog?.device?.name ?? 'Digitakt II';
  }

  get deviceShortName(): string {
    return this.catalog?.device?.short_name ?? 'DT2';
  }

  async init(): Promise<void> {
    if (this.engine) return;

    try {
      this.midi = new WebMidiBridge({
        onMidiMessage: (slot, data) => {
          this.engine?.onMidi(slot, data);
        },
        onClockTick: (ms) => {
          this.clock.onClockTick(ms);
        },
        onPortsChanged: (slots) => {
          this.ports = slots;
          this.engine?.onPortsChanged();
          this.scheduleSnapshot();
          this.scheduleSave();
        },
        onStatusChanged: (status, err) => {
          this.midiStatus = status;
          this.midiError = err ?? null;
        },
      });

      this.engine = await GreiprWasmEngine.create({
        sendMidiShort: (portId, b1, b2, b3, len) => {
          this.midi?.sendShort(portId, b1, b2, b3, len);
        },
        sendMidiBytes: (portId, bytes) => {
          this.midi?.sendBytes(portId, bytes);
        },
        portName: (portId) => this.midi?.getPortName(portId) ?? 'none',
        nowMs: () => Math.floor(performance.now()),
        getBpm: () => this.clock.getBpm(performance.now()),
        onChange: (reason) => {
          this.scheduleSnapshot();
          if (
            reason === 'sync_ok' ||
            reason === 'mapping_added' ||
            reason === 'mapping_replaced' ||
            reason === 'mapping_deleted' ||
            reason === 'mapping_toggled' ||
            reason === 'mapping_reordered' ||
            reason === 'feedback_added' ||
            reason === 'feedback_replaced' ||
            reason === 'feedback_deleted' ||
            reason === 'feedback_toggled' ||
            reason === 'snapshot_captured' ||
            reason === 'snapshot_cleared' ||
            reason === 'snapshot_updated' ||
            reason === 'snap_exclude_changed' ||
            reason === 'config_applied' ||
            reason === 'profile_loaded'
          ) {
            this.scheduleSave();
          }
        },
        onLearnCapture: (cap) => {
          if (this.learnHandler) {
            this.learnHandler(cap);
          }
          this.scheduleSnapshot();
        },
      });

      // Load saved config, session & onboarding flag from IndexedDB
      const [cfg, session, onboardingDone] = await Promise.all([
        this.storage.loadConfig(),
        this.storage.loadSession(),
        this.storage.loadOnboardingDone(),
      ]);
      this.onboardingDone = onboardingDone;

      if (session?.port_bindings) {
        this.midi.loadSavedBindings(session.port_bindings);
      }
      if (cfg) {
        this.engine.applyConfig(cfg);
      }
      this.catalog = this.engine.getCatalog();
      const activeDevId: DeviceId = (cfg?.device ?? this.catalog?.device?.id ?? 'dt2') as DeviceId;

      // First boot: initialize an empty date-time profile (matches norns lib/runtime.lua)
      let existing = await this.storage.listProfiles(this.profileSort, activeDevId);
      if (existing.length === 0 && !session?.profile_data) {
        const firstName = await this.storage.generateProfileName();
        const emptyData: ProfileData = {
          schema: 2,
          device: activeDevId,
          mappings: [],
          feedback_rules: [],
          snapshots: {},
        };
        const safe = await this.storage.saveProfile(firstName, emptyData);
        this.engine.loadProfile(emptyData, safe, false);
        existing = await this.storage.listProfiles(this.profileSort, activeDevId);
        await this.persistSession();
      }
      this.profiles = existing;

      if (session?.profile_data) {
        const sessDev = session.profile_data.device ?? 'dt2';
        if (sessDev === activeDevId) {
          this.engine.loadProfile(session.profile_data, session.active_profile, session.dirty);
        } else {
          this.engine.loadProfile(
            { schema: 2, device: activeDevId, mappings: [], feedback_rules: [], snapshots: {} },
            null,
            false,
          );
        }
        if (session.ui?.tab && ['LIVE', 'CTRL', 'FBCK', 'PRFL'].includes(session.ui.tab)) {
          this.activeTab = session.ui.tab as NavTab;
        }
        if (typeof session.ui?.touchMode === 'boolean') {
          this.liveTouchMode = session.ui.touchMode;
        }
      }

      // Connect Web MIDI API (never block app boot if permission dialog stalls)
      let startupCheckRan = false;
      const runStartupIfReady = () => {
        if (startupCheckRan || !this.engine || !this.snapshot?.dt2_connected) return;
        startupCheckRan = true;
        this.engine.runStartupCheck();
      };

      const midiConnectPromise = this.midi.connect().then((ok) => {
        if (!ok || !this.midi || !this.engine) return;
        this.ports = this.midi.getSlots();
        this.engine.onPortsChanged();
        this.refreshSnapshotNow();
        runStartupIfReady();
      });
      await Promise.race([
        midiConnectPromise,
        new Promise<void>((resolve) => setTimeout(resolve, 1800)),
      ]);

      // Start 40 Hz Web Worker ticker for SyncChannel timeouts & glides
      this.startTicker();

      // Initial snapshot & startup check
      this.refreshSnapshotNow();
      runStartupIfReady();

      // Request Wake Lock if armed
      void this.syncWakeLock();

      // Handle deep-link query params (?manual / ?manual=<section> / ?tour=1)
      // or first-run onboarding tour for brand-new empty sessions.
      this.applyStartupQueryOrOnboarding();

      this.ready = true;
      if (this.storage.usingMemoryFallback) {
        this.showToast(
          'Storage busy — close other Greipr tabs & reload',
          'warn',
          4000,
        );
      }
    } catch (err) {
      this.bootError = err instanceof Error ? err.message : String(err);
      console.error('Greipr Web boot failed:', err);
    }
  }

  private startTicker(): void {
    let clockUiCounter = 0;
    const onTick = () => {
      this.engine?.tick();
      clockUiCounter++;
      if (clockUiCounter >= 8) {
        // ~5 Hz BPM / port activity / MRU decay refresh
        clockUiCounter = 0;
        const now = performance.now();
        this.bpm = this.clock.getBpm(now);
        this.clockLocked = this.clock.isClockLocked(now);
        this.wakeLockActive = this.wakeLock.isActive;
        if (this.snapshot?.sync.active || this.activeTab === 'LIVE') {
          this.scheduleSnapshot();
        }
      }
    };

    try {
      this.worker = new TickerWorker();
      this.worker.onmessage = onTick;
      this.worker.postMessage({ type: 'start', intervalMs: 25 });
    } catch {
      this.fallbackTimer = setInterval(onTick, 25);
    }
  }

  private scheduleSnapshot(): void {
    if (this.rafPending) return;
    this.rafPending = true;
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => {
        this.rafPending = false;
        this.refreshSnapshotNow();
      });
    } else {
      setTimeout(() => {
        this.rafPending = false;
        this.refreshSnapshotNow();
      }, 16);
    }
  }

  refreshSnapshotNow(): void {
    if (!this.engine) return;
    const snap = this.engine.getSnapshot();
    this.snapshot = snap;

    // Surface meta action toasts from hardware controllers
    if (snap.last_meta_seq > this.lastMetaSeq) {
      this.lastMetaSeq = snap.last_meta_seq;
      const onLiveSnapLoad =
        snap.last_meta_event?.action_id === 'meta.snap_load' &&
        snap.last_meta_event.ok !== false &&
        this.activeTab === 'LIVE' &&
        !this.settingsOpen;
      if (snap.last_meta_event?.toast && !onLiveSnapLoad) {
        this.showToast(
          snap.last_meta_event.toast,
          snap.last_meta_event.ok === false ? 'warn' : 'ok',
        );
      }
    }
  }

  private scheduleSave(): void {
    if (this.resetting) return;
    if (this.saveTimer) clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => {
      void this.persistSession();
    }, 400);
  }

  async persistSession(): Promise<void> {
    if (!this.engine || this.resetting) return;
    const cfg = this.engine.exportConfig();
    const profileData = this.engine.exportProfile();
    await this.storage.saveConfig(cfg);
    await this.storage.saveSession({
      schema: 1,
      active_profile: cfg.active_profile,
      dirty: this.snapshot?.dirty ?? false,
      profile_data: profileData,
      port_bindings: this.midi?.exportSavedBindings(),
      ui: {
        tab: this.activeTab,
        touchMode: this.liveTouchMode,
      },
    });
  }

  private async syncWakeLock(): Promise<void> {
    const armed = this.snapshot?.config.armed ?? false;
    await this.wakeLock.setWanted(armed);
    this.wakeLockActive = this.wakeLock.isActive;
  }

  // ---------------------------------------------------------------------------
  // Toasts & Confirms
  // ---------------------------------------------------------------------------

  showToast(text: string, tone: ToastMessage['tone'] = 'info', durationMs = 2200): void {
    this.toastSeq += 1;
    this.toast = { id: this.toastSeq, text, tone };
    triggerToastHaptic(tone);
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.toast = null;
    }, durationMs);
  }

  dismissToast(): void {
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
      this.toastTimer = null;
    }
    this.toast = null;
  }

  askConfirm(dialog: ConfirmDialogState): void {
    this.confirmDialog = dialog;
  }

  closeConfirm(): void {
    this.confirmDialog = null;
  }

  openNumpad(cfg: NumpadState): void {
    this.selectPicker = null;
    this.numpad = cfg;
  }

  closeNumpad(): void {
    this.numpad = null;
  }

  openSelect(cfg: SelectPickerState): void {
    this.numpad = null;
    this.selectPicker = cfg;
  }

  closeSelect(): void {
    this.selectPicker = null;
  }

  // ---------------------------------------------------------------------------
  // Navigation & Global Actions
  // ---------------------------------------------------------------------------

  private syncQueryParam(key: string, value: string | null): void {
    if (typeof window === 'undefined' || !window.history?.replaceState) return;
    try {
      const url = new URL(window.location.href);
      if (value === null) {
        if (!url.searchParams.has(key)) return;
        url.searchParams.delete(key);
      } else {
        url.searchParams.set(key, value);
      }
      window.history.replaceState(window.history.state, '', url.toString());
    } catch {
      // Ignore restricted URL contexts (e.g. opaque origins)
    }
  }

  private applyStartupQueryOrOnboarding(): void {
    if (typeof window !== 'undefined') {
      try {
        const params = new URLSearchParams(window.location.search);
        if (params.has('manual')) {
          const requested = params.get('manual');
          this.manualSection = isManualSectionId(requested) ? requested : 'setup';
          this.manualReturnTarget = { settingsOpen: false, tab: 'LIVE' };
          this.activeTab = 'LIVE';
          this.manualOpen = true;
          this.settingsOpen = false;
          this.tourActive = false;
          return;
        }
        if (params.get('tour') === '1' || params.get('tour') === 'true') {
          this.tourStep = 0;
          this.tourActive = true;
          return;
        }
      } catch {
        // Ignore invalid URL contexts
      }
    }

    const snap = this.snapshot;
    const isFreshSession =
      !this.onboardingDone &&
      (snap?.mappings.length ?? 0) === 0 &&
      (snap?.feedback_rules.length ?? 0) === 0;
    if (isFreshSession) {
      this.tourStep = 0;
      this.tourActive = true;
    }
  }

  setTab(tab: NavTab): void {
    if (!this.settingsOpen && !this.manualOpen && this.activeTab === tab) return;
    const apply = () => {
      this.numpad = null;
      this.selectPicker = null;
      this.settingsOpen = false;
      if (this.manualOpen) {
        this.manualOpen = false;
        this.syncQueryParam('manual', null);
      }
      this.activeTab = tab;
      this.scheduleSave();
    };
    const guard = this.draftLeaveGuard?.() ?? null;
    if (guard) {
      this.askConfirm({
        title: guard.title,
        message: guard.message,
        confirmLabel: 'DISCARD',
        danger: true,
        onConfirm: () => {
          guard.onDiscard();
          this.draftLeaveGuard = null;
          apply();
        },
      });
      return;
    }
    apply();
  }

  toggleSettings(): void {
    if (this.manualOpen) {
      this.manualOpen = false;
      this.syncQueryParam('manual', null);
      this.numpad = null;
      this.selectPicker = null;
      this.settingsOpen = true;
      return;
    }
    if (!this.settingsOpen) {
      const guard = this.draftLeaveGuard?.() ?? null;
      if (guard) {
        this.askConfirm({
          title: guard.title,
          message: guard.message,
          confirmLabel: 'DISCARD',
          danger: true,
          onConfirm: () => {
            guard.onDiscard();
            this.draftLeaveGuard = null;
            this.numpad = null;
            this.selectPicker = null;
            this.settingsOpen = true;
          },
        });
        return;
      }
    }
    this.numpad = null;
    this.selectPicker = null;
    this.settingsOpen = !this.settingsOpen;
  }

  openSettingsPanel(panel: SettingsPanelId): void {
    const apply = () => {
      this.numpad = null;
      this.selectPicker = null;
      if (this.manualOpen) {
        this.manualOpen = false;
        this.syncQueryParam('manual', null);
      }
      this.settingsOpen = true;
      this.settingsPanelRequest = panel;
    };
    const guard = this.draftLeaveGuard?.() ?? null;
    if (guard) {
      this.askConfirm({
        title: guard.title,
        message: guard.message,
        confirmLabel: 'DISCARD',
        danger: true,
        onConfirm: () => {
          guard.onDiscard();
          this.draftLeaveGuard = null;
          apply();
        },
      });
      return;
    }
    apply();
  }

  openManual(section: ManualSectionId = 'setup'): void {
    const apply = () => {
      if (!this.manualOpen) {
        this.manualReturnTarget = {
          settingsOpen: this.settingsOpen,
          tab: this.activeTab,
        };
      }
      this.numpad = null;
      this.selectPicker = null;
      this.tourActive = false;
      this.settingsOpen = false;
      this.manualSection = section;
      this.manualOpen = true;
      this.syncQueryParam('manual', section);
    };
    const guard = this.draftLeaveGuard?.() ?? null;
    if (guard) {
      this.askConfirm({
        title: guard.title,
        message: guard.message,
        confirmLabel: 'DISCARD',
        danger: true,
        onConfirm: () => {
          guard.onDiscard();
          this.draftLeaveGuard = null;
          apply();
        },
      });
      return;
    }
    apply();
  }

  setManualSection(section: ManualSectionId): void {
    this.manualSection = section;
    if (this.manualOpen) {
      this.syncQueryParam('manual', section);
    }
  }

  closeManual(): void {
    if (!this.manualOpen) return;
    this.manualOpen = false;
    this.syncQueryParam('manual', null);
    this.settingsOpen = this.manualReturnTarget.settingsOpen;
    this.activeTab = this.manualReturnTarget.tab;
  }

  startTour(fromStep = 0): void {
    const apply = () => {
      this.numpad = null;
      this.selectPicker = null;
      if (this.manualOpen) {
        this.manualOpen = false;
        this.syncQueryParam('manual', null);
      }
      this.settingsOpen = false;
      this.settingsActivePanel = null;
      this.settingsPanelRequest = null;
      this.activeTab = 'LIVE';
      this.tourStep = fromStep;
      this.tourActive = true;
    };
    const guard = this.draftLeaveGuard?.() ?? null;
    if (guard) {
      this.askConfirm({
        title: guard.title,
        message: guard.message,
        confirmLabel: 'DISCARD',
        danger: true,
        onConfirm: () => {
          guard.onDiscard();
          this.draftLeaveGuard = null;
          apply();
        },
      });
      return;
    }
    apply();
  }

  finishTour(markDone = true): void {
    this.tourActive = false;
    this.syncQueryParam('tour', null);
    if (markDone && !this.onboardingDone) {
      this.onboardingDone = true;
      void this.storage.saveOnboardingDone(true);
    }
  }

  async loadDemoProfile(opts?: {
    silentConfirm?: boolean;
    onLoaded?: () => void;
  }): Promise<void> {
    if (!this.engine) return;
    const demoName = demoProfileName(this.deviceId);
    const execute = async () => {
      if (!this.engine) return;
      const demoData = buildDemoProfile(this.deviceId);
      const safe = await this.storage.saveProfile(demoName, demoData);
      this.engine.loadProfile(demoData, safe, false);
      this.selectedMappingIdx = demoData.mappings.length > 0 ? 0 : null;
      this.selectedFeedbackIdx = demoData.feedback_rules.length > 0 ? 0 : null;
      await this.refreshProfilesList();
      this.refreshSnapshotNow();
      await this.persistSession();
      this.showToast(`Loaded ${safe}`, 'ok');
      opts?.onLoaded?.();
    };

    if (!opts?.silentConfirm && this.snapshot?.dirty) {
      this.askConfirm({
        title: 'UNSAVED CHANGES',
        message: `Active profile "${this.snapshot.config.active_profile ?? 'Untitled'}" has unsaved changes. Load ${demoName} anyway?`,
        confirmLabel: 'LOAD DEMO',
        danger: true,
        onConfirm: execute,
      });
      return;
    }

    await execute();
  }

  setLiveTouchMode(on: boolean): void {
    this.liveTouchMode = on;
    this.scheduleSave();
  }

  async reconnectMidi(): Promise<void> {
    if (!this.midi) return;
    const ok = await this.midi.connect();
    if (ok) {
      this.ports = this.midi.getSlots();
      this.engine?.onPortsChanged();
      this.refreshSnapshotNow();
      this.showToast('MIDI Connected', 'ok');
    } else {
      this.showToast(this.midiError || 'MIDI access unavailable', 'err', 3500);
    }
  }

  reassignPortSlot(deviceName: string, targetSlot: number | null): void {
    this.midi?.reassignSlot(deviceName, targetSlot && targetSlot >= 1 ? targetSlot : null);
    this.scheduleSave();
  }

  setClockSource(src: 'auto' | 'manual'): void {
    this.clock.setSource(src);
    this.clockSource = src;
    this.bpm = this.clock.getBpm(performance.now());
    this.clockLocked = this.clock.isClockLocked(performance.now());
  }

  setManualBpm(val: number): void {
    this.clock.setManualBpm(val);
    this.bpm = this.clock.getBpm(performance.now());
  }

  tapTempo(): void {
    const b = this.clock.tap(performance.now());
    this.clock.setSource('manual');
    this.clockSource = 'manual';
    this.bpm = b;
    this.clockLocked = false;
  }

  // ---------------------------------------------------------------------------
  // Engine Commands: System, Sync, Snapshots, Morph, Live Touch
  // ---------------------------------------------------------------------------

  setArmed(val: boolean): void {
    if (val && this.snapshot?.dt2_device_info?.mismatch) {
      this.engine?.setArmed(true);
      this.refreshSnapshotNow();
      this.showToast('Wrong hardware connected — switch device in Settings', 'err', 3200);
      return;
    }
    this.engine?.setArmed(val);
    this.refreshSnapshotNow();
    void this.syncWakeLock();
    this.scheduleSave();
    this.showToast(val ? 'OUTPUT ARMED' : 'SAFE MODE (MUTED)', val ? 'ok' : 'warn');
  }

  updateConfig(partial: Partial<GreiprConfig>): void {
    if (partial.device !== undefined) {
      this.switchDevice(partial.device);
      return;
    }
    this.engine?.applyConfig(partial);
    this.refreshSnapshotNow();
    this.scheduleSave();
  }

  switchDevice(nextDevice: DeviceId): void {
    if (!this.engine || nextDevice === this.deviceId) return;
    const applySwitch = async () => {
      if (!this.engine) return;
      this.engine.applyConfig({ device: nextDevice });
      this.catalog = this.engine.getCatalog();
      const empty: ProfileData = {
        schema: 2,
        device: nextDevice,
        mappings: [],
        feedback_rules: [],
        snapshots: {},
      };
      this.engine.loadProfile(empty, null, false);
      this.selectedMappingIdx = null;
      this.selectedFeedbackIdx = null;
      this.profiles = await this.storage.listProfiles(this.profileSort, nextDevice);
      this.refreshSnapshotNow();
      await this.persistSession();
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
        message: `Current profile has unsaved changes. Switch to ${nextDevice.toUpperCase()} and clear the active session?`,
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

  requestIdentify(): void {
    this.engine?.requestIdentify();
    this.showToast(`Identifying ${this.deviceName}...`, 'info');
  }

  requestSettings(runSync = false): void {
    this.engine?.requestSettings(runSync);
    this.showToast(`Reading ${this.deviceShortName} 0x54 Settings...`, 'info');
  }

  requestSync(mode?: 'smart' | 'active' | 'full'): void {
    if (!this.snapshot?.dt2_connected) {
      this.showToast(`${this.deviceName} not connected`, 'warn');
      return;
    }
    this.engine?.requestSnapshot(mode);
    this.refreshSnapshotNow();
  }

  panicReset(): void {
    this.engine?.panicReset();
    this.refreshSnapshotNow();
    this.showToast('PANIC RESET', 'warn');
  }

  selectSnapSlot(slot: number): void {
    this.engine?.setActiveSnapSlot(slot);
    this.refreshSnapshotNow();
  }

  recallSnapshot(slot: number): void {
    if (!this.engine) return;
    const count = this.engine.recallSnapshot(slot);
    this.refreshSnapshotNow();
    if (count <= 0) {
      const label = slot === 0 ? 'LS' : `S${slot}`;
      this.showToast(`${label} empty`, 'warn');
    }
  }

  captureSnapshot(slot: number): void {
    if (!this.engine || slot < 1 || slot > 4) return;
    const count = this.engine.captureSnapshot(slot);
    this.refreshSnapshotNow();
    this.scheduleSave();
    if (count > 0) {
      this.showToast(`SAVED S${slot} (${count} params)`, 'ok');
    } else {
      this.showToast(`S${slot} empty (0 params — SYNC DT2 first)`, 'warn', 2600);
    }
  }

  clearSnapshot(slot: number): void {
    if (!this.engine || slot < 1 || slot > 4) return;
    this.engine.clearSnapshot(slot);
    this.refreshSnapshotNow();
    this.scheduleSave();
    this.showToast(`CLEARED S${slot}`, 'info');
  }

  toggleSnapshotKeyExcluded(slot: number, key: string): boolean {
    if (!this.engine || slot < 1 || slot > 4) return false;
    const res = this.engine.toggleSnapshotKeyExcluded(slot, key);
    this.refreshSnapshotNow();
    if (res.ok) this.scheduleSave();
    return res.ok;
  }

  setSnapshotKeyExcluded(slot: number, key: string, excluded: boolean): boolean {
    if (!this.engine || slot < 1 || slot > 4) return false;
    const res = this.engine.setSnapshotKeyExcluded(slot, key, excluded);
    this.refreshSnapshotNow();
    if (res.ok) this.scheduleSave();
    return res.ok;
  }

  removeSnapshotKey(slot: number, key: string): boolean {
    if (!this.engine || slot < 1 || slot > 4) return false;
    const ok = this.engine.removeSnapshotKey(slot, key);
    this.refreshSnapshotNow();
    if (ok) this.scheduleSave();
    return ok;
  }

  toggleSnapExcluded(key: string): boolean {
    if (!this.engine) return false;
    const res = this.engine.toggleSnapExcluded(key);
    this.refreshSnapshotNow();
    this.scheduleSave();
    return res.ok;
  }

  setMorph(pos: number, slot?: number): void {
    this.engine?.setMorph(pos, slot ?? this.snapshot?.active_snap_slot ?? 1);
    this.scheduleSnapshot();
  }

  resetMorph(): void {
    this.engine?.resetMorph();
    this.refreshSnapshotNow();
  }

  touchSetMappingNorm(index0: number, norm: number): void {
    this.engine?.touchSetMappingNorm(index0, norm);
    this.scheduleSnapshot();
  }

  formatParamValue(paramId: string, rawVal: number | null, machineId?: string | null): string {
    return this.engine?.formatParamValue(paramId, rawVal, machineId) ?? String(rawVal ?? '--');
  }

  // ---------------------------------------------------------------------------
  // Engine Commands: CTRL Mappings
  // ---------------------------------------------------------------------------

  addMapping(spec: Partial<Mapping>): { mapping: Mapping; auto_excluded: string[] } | null {
    if (!this.engine) return null;
    const res = this.engine.addMapping(spec);
    this.refreshSnapshotNow();
    this.selectedMappingIdx = (this.snapshot?.mappings.length ?? 1) - 1;
    this.scheduleSave();
    return res;
  }

  replaceMapping(
    index0: number,
    spec: Partial<Mapping>,
  ): { mapping: Mapping; auto_excluded: string[] } | null {
    if (!this.engine) return null;
    const res = this.engine.replaceMapping(index0, spec);
    this.refreshSnapshotNow();
    this.scheduleSave();
    return res;
  }

  deleteMapping(index0: number): void {
    if (!this.engine) return;
    this.engine.deleteMapping(index0);
    this.refreshSnapshotNow();
    const len = this.snapshot?.mappings.length ?? 0;
    if (len === 0 || this.selectedMappingIdx === index0) {
      this.selectedMappingIdx = null;
    } else if (this.selectedMappingIdx !== null && this.selectedMappingIdx > index0) {
      this.selectedMappingIdx = Math.min(this.selectedMappingIdx - 1, len - 1);
    } else if (this.selectedMappingIdx !== null && this.selectedMappingIdx >= len) {
      this.selectedMappingIdx = len - 1;
    }
    this.scheduleSave();
    this.showToast('Mapping deleted', 'info');
  }

  deleteMappings(indices: number[]): void {
    if (!this.engine || indices.length === 0) return;
    const sortedDesc = Array.from(new Set(indices)).sort((a, b) => b - a);
    let removed = 0;
    for (const idx of sortedDesc) {
      if (this.engine.deleteMapping(idx)) removed += 1;
    }
    this.refreshSnapshotNow();
    const len = this.snapshot?.mappings.length ?? 0;
    if (len === 0) {
      this.selectedMappingIdx = null;
    } else if (this.selectedMappingIdx !== null && this.selectedMappingIdx >= len) {
      this.selectedMappingIdx = len - 1;
    }
    this.scheduleSave();
    this.showToast(`Deleted ${removed} mapping${removed === 1 ? '' : 's'}`, 'info');
  }

  setMappingsEnabled(indices: number[], enabled: boolean): void {
    if (!this.engine || !this.snapshot || indices.length === 0) return;
    let changed = 0;
    for (const idx of Array.from(new Set(indices))) {
      const m = this.snapshot.mappings[idx];
      if (m && m.enabled !== enabled) {
        this.engine.toggleMapping(idx);
        changed += 1;
      }
    }
    this.refreshSnapshotNow();
    this.scheduleSave();
    if (changed > 0) {
      this.showToast(
        `${enabled ? 'Enabled' : 'Disabled'} ${changed} mapping${changed === 1 ? '' : 's'}`,
        'ok',
      );
    }
  }

  toggleMapping(index0: number): void {
    this.engine?.toggleMapping(index0);
    this.refreshSnapshotNow();
    this.scheduleSave();
  }

  reorderMapping(from0: number, to0: number): void {
    if (!this.engine) return;
    if (this.engine.reorderMapping(from0, to0)) {
      if (this.selectedMappingIdx === from0) {
        this.selectedMappingIdx = to0;
      }
      this.refreshSnapshotNow();
      this.scheduleSave();
    }
  }

  dupMappingNextTrack(index0: number): void {
    if (!this.engine) return;
    const copy = this.engine.dupMappingNextTrack(index0);
    if (copy) {
      this.refreshSnapshotNow();
      this.selectedMappingIdx = (this.snapshot?.mappings.length ?? 1) - 1;
      this.scheduleSave();
      this.showToast(`Duplicated: ${copy.name}`, 'ok');
    }
  }

  mirrorMappingToFdbk(index0: number): void {
    if (!this.engine) return;
    const rule = this.engine.mirrorMappingToFdbk(index0);
    if (rule) {
      this.refreshSnapshotNow();
      this.selectedFeedbackIdx = (this.snapshot?.feedback_rules.length ?? 1) - 1;
      this.scheduleSave();
      this.showToast(`Mirrored to FDBK: ${rule.name}`, 'ok');
    } else {
      this.showToast('Cannot mirror this mapping to FDBK', 'warn');
    }
  }

  // ---------------------------------------------------------------------------
  // Engine Commands: FDBK Rules
  // ---------------------------------------------------------------------------

  addFeedback(spec: Partial<FeedbackRule>): FeedbackRule | null {
    if (!this.engine) return null;
    const added = this.engine.addFeedback(spec);
    this.refreshSnapshotNow();
    this.selectedFeedbackIdx = (this.snapshot?.feedback_rules.length ?? 1) - 1;
    this.scheduleSave();
    return added;
  }

  replaceFeedback(index0: number, spec: Partial<FeedbackRule>): FeedbackRule | null {
    if (!this.engine) return null;
    const updated = this.engine.replaceFeedback(index0, spec);
    this.refreshSnapshotNow();
    this.scheduleSave();
    return updated;
  }

  deleteFeedback(index0: number): void {
    if (!this.engine) return;
    this.engine.deleteFeedback(index0);
    this.refreshSnapshotNow();
    const len = this.snapshot?.feedback_rules.length ?? 0;
    if (len === 0 || this.selectedFeedbackIdx === index0) {
      this.selectedFeedbackIdx = null;
    } else if (this.selectedFeedbackIdx !== null && this.selectedFeedbackIdx > index0) {
      this.selectedFeedbackIdx = Math.min(this.selectedFeedbackIdx - 1, len - 1);
    } else if (this.selectedFeedbackIdx !== null && this.selectedFeedbackIdx >= len) {
      this.selectedFeedbackIdx = len - 1;
    }
    this.scheduleSave();
    this.showToast('Feedback rule deleted', 'info');
  }

  deleteFeedbacks(indices: number[]): void {
    if (!this.engine || indices.length === 0) return;
    const sortedDesc = Array.from(new Set(indices)).sort((a, b) => b - a);
    let removed = 0;
    for (const idx of sortedDesc) {
      if (this.engine.deleteFeedback(idx)) removed += 1;
    }
    this.refreshSnapshotNow();
    const len = this.snapshot?.feedback_rules.length ?? 0;
    if (len === 0) {
      this.selectedFeedbackIdx = null;
    } else if (this.selectedFeedbackIdx !== null && this.selectedFeedbackIdx >= len) {
      this.selectedFeedbackIdx = len - 1;
    }
    this.scheduleSave();
    this.showToast(`Deleted ${removed} feedback rule${removed === 1 ? '' : 's'}`, 'info');
  }

  setFeedbacksEnabled(indices: number[], enabled: boolean): void {
    if (!this.engine || !this.snapshot || indices.length === 0) return;
    let changed = 0;
    for (const idx of Array.from(new Set(indices))) {
      const r = this.snapshot.feedback_rules[idx];
      if (r && r.enabled !== enabled) {
        this.engine.toggleFeedback(idx);
        changed += 1;
      }
    }
    this.refreshSnapshotNow();
    this.scheduleSave();
    if (changed > 0) {
      this.showToast(
        `${enabled ? 'Enabled' : 'Disabled'} ${changed} rule${changed === 1 ? '' : 's'}`,
        'ok',
      );
    }
  }

  dupFeedbackNextTrack(index0: number): void {
    if (!this.engine) return;
    const copy = this.engine.dupFeedbackNextTrack(index0);
    if (copy) {
      this.refreshSnapshotNow();
      this.selectedFeedbackIdx = (this.snapshot?.feedback_rules.length ?? 1) - 1;
      this.scheduleSave();
      this.showToast(`Duplicated: ${copy.name || 'Feedback Rule'}`, 'ok');
    }
  }

  toggleFeedback(index0: number): void {
    this.engine?.toggleFeedback(index0);
    this.refreshSnapshotNow();
    this.scheduleSave();
  }

  previewFeedback(rule: Partial<FeedbackRule>, testVal = 127): void {
    this.engine?.previewFeedback(rule, testVal);
  }

  pushAllFeedback(): void {
    if (!this.engine) return;
    const n = this.engine.refreshAllFeedback();
    this.showToast(`PUSHED ${n} FDBK`, 'ok');
  }

  // ---------------------------------------------------------------------------
  // MIDI Learn
  // ---------------------------------------------------------------------------

  startLearn(
    mode: LearnMode,
    handler: (cap: LearnCapture) => void,
  ): void {
    this.learnHandler = handler;
    this.engine?.startLearn(mode);
    this.refreshSnapshotNow();
  }

  stopLearn(): void {
    this.learnHandler = null;
    this.engine?.stopLearn();
    this.refreshSnapshotNow();
  }

  // ---------------------------------------------------------------------------
  // Profiles (PRFL)
  // ---------------------------------------------------------------------------

  async refreshProfilesList(): Promise<void> {
    this.profiles = await this.storage.listProfiles(this.profileSort, this.deviceId);
  }

  async setProfileSort(sort: ProfileSortMode): Promise<void> {
    this.profileSort = sort;
    await this.refreshProfilesList();
  }

  async createNewProfile(customName?: string): Promise<void> {
    if (!this.engine) return;
    const name = customName?.trim()
      ? this.storage.sanitizeName(customName.trim())
      : await this.storage.generateProfileName();
    const empty: ProfileData = { schema: 2, device: this.deviceId, mappings: [], feedback_rules: [], snapshots: {} };
    const safe = await this.storage.saveProfile(name, empty);
    this.engine.loadProfile(empty, safe, false);
    this.selectedMappingIdx = null;
    this.selectedFeedbackIdx = null;
    await this.refreshProfilesList();
    this.refreshSnapshotNow();
    await this.persistSession();
    this.showToast(`Created ${safe}`, 'ok');
  }

  async loadProfileByName(name: string): Promise<void> {
    if (!this.engine) return;
    const data = await this.storage.loadProfile(name);
    if (!data) {
      this.showToast(`Profile "${name}" not found`, 'err');
      return;
    }
    this.engine.loadProfile(data, name, false);
    this.selectedMappingIdx = data.mappings.length > 0 ? 0 : null;
    this.selectedFeedbackIdx = data.feedback_rules.length > 0 ? 0 : null;
    this.refreshSnapshotNow();
    await this.persistSession();
    this.showToast(`Loaded ${name}`, 'ok');
  }

  async saveActiveProfile(): Promise<void> {
    if (!this.engine) return;
    const name =
      this.snapshot?.config.active_profile || (await this.storage.generateProfileName());
    const data = this.engine.exportProfile();
    const safe = await this.storage.saveProfile(name, data);
    this.engine.setActiveProfileName(safe);
    this.engine.clearDirty();
    await this.refreshProfilesList();
    this.refreshSnapshotNow();
    await this.persistSession();
    this.showToast(`Saved ${safe}`, 'ok');
  }

  async cloneProfile(sourceName?: string, newName?: string): Promise<void> {
    if (!this.engine) return;
    const baseData = sourceName
      ? await this.storage.loadProfile(sourceName)
      : this.engine.exportProfile();
    if (!baseData) return;
    const targetName = newName?.trim()
      ? this.storage.sanitizeName(newName.trim())
      : await this.storage.generateProfileName();
    const safe = await this.storage.saveProfile(targetName, baseData);
    await this.refreshProfilesList();
    this.showToast(`Cloned -> ${safe}`, 'ok');
  }

  async renameProfile(oldName: string, newName: string): Promise<void> {
    if (!this.engine) return;
    const safeNew = this.storage.sanitizeName(newName.trim());
    if (!safeNew || safeNew === oldName) return;
    const data = await this.storage.loadProfile(oldName);
    if (!data) return;
    await this.storage.saveProfile(safeNew, data);
    await this.storage.deleteProfile(oldName);
    if (this.snapshot?.config.active_profile === oldName) {
      this.engine.setActiveProfileName(safeNew);
      this.refreshSnapshotNow();
      await this.persistSession();
    }
    await this.refreshProfilesList();
    this.showToast(`Renamed -> ${safeNew}`, 'ok');
  }

  async deleteProfileByName(name: string): Promise<void> {
    if (this.snapshot?.config.active_profile === name) {
      this.showToast('Active profile is locked', 'warn');
      return;
    }
    await this.storage.deleteProfile(name);
    await this.refreshProfilesList();
    this.showToast(`Deleted ${name}`, 'info');
  }

  async deleteProfilesByNames(names: string[]): Promise<void> {
    const active = this.snapshot?.config.active_profile;
    const targets = Array.from(new Set(names)).filter((n) => n && n !== active);
    if (targets.length === 0) return;
    for (const name of targets) {
      await this.storage.deleteProfile(name);
    }
    await this.refreshProfilesList();
    this.showToast(
      `Deleted ${targets.length} profile${targets.length === 1 ? '' : 's'}`,
      'info',
    );
  }

  async importYamlProfile(
    fileName: string,
    yamlSource: string,
  ): Promise<ValidationReport & { savedName?: string }> {
    if (!this.engine) {
      return { ok: false, errors: ['Engine not ready'], warnings: [] };
    }
    const res = this.engine.parseYamlProfile(yamlSource);
    if (!res.ok || !res.data) {
      return { ok: false, errors: res.errors, warnings: res.warnings };
    }
    const pdev = res.data.device ?? 'dt2';
    if (pdev !== this.deviceId) {
      const msg = `Profile is for ${pdev.toUpperCase()}; switch device in Settings to import it.`;
      return { ok: false, errors: [msg], warnings: res.warnings };
    }
    const baseName = fileName.replace(/\.ya?ml$/i, '');
    const safe = await this.storage.saveProfile(baseName, res.data);
    await this.refreshProfilesList();
    this.showToast(`Imported ${safe}.yaml`, 'ok');
    return { ok: true, errors: [], warnings: res.warnings, savedName: safe };
  }

  async exportProfileAsYaml(name?: string): Promise<{ filename: string; content: string } | null> {
    if (!this.engine) return null;
    const targetName = name || this.snapshot?.config.active_profile || 'greipr_profile';
    const data = name ? await this.storage.loadProfile(name) : this.engine.exportProfile();
    if (!data) return null;
    const content = this.engine.serializeYamlProfile(data);
    return { filename: `${this.storage.sanitizeFilename(targetName)}.yaml`, content };
  }

  async exportFullBackup(): Promise<string> {
    return this.storage.exportBackupBundle();
  }

  async resetAllAppData(): Promise<void> {
    this.resetting = true;
    if (this.saveTimer) {
      clearTimeout(this.saveTimer);
      this.saveTimer = null;
    }
    this.midi?.destroy();
    await this.storage.clearAllData();
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  }

  // Test/Demo helper: inject synthetic MIDI from UI when no hardware is plugged in
  injectDemoMidi(slot: number, bytes: number[]): void {
    this.engine?.onMidi(slot, new Uint8Array(bytes));
    this.refreshSnapshotNow();
  }

  destroy(): void {
    if (this.worker) {
      this.worker.postMessage({ type: 'stop' });
      this.worker.terminate();
      this.worker = null;
    }
    if (this.fallbackTimer) {
      clearInterval(this.fallbackTimer);
      this.fallbackTimer = null;
    }
    this.wakeLock.destroy();
    this.midi?.destroy();
    this.engine?.destroy();
    this.engine = null;
  }
}

export const greipr = new GreiprAppStore();
