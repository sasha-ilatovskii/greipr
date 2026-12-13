import type { MidiPortSlot } from '@/types/greipr';

export type MidiAccessStatus =
  | 'idle'
  | 'connecting'
  | 'ready'
  | 'unsupported'
  | 'denied'
  | 'error';

export interface WebMidiBridgeCallbacks {
  onMidiMessage: (slot: number, data: Uint8Array) => void;
  onClockTick: (nowMs: number) => void;
  onPortsChanged: (slots: MidiPortSlot[]) => void;
  onStatusChanged: (status: MidiAccessStatus, error?: string) => void;
}

function isDigitaktName(name: string): boolean {
  return name.toLowerCase().includes('digitakt');
}

function normalizeDeviceName(name: string | null | undefined): string {
  const raw = (name ?? '').trim();
  if (!raw) return 'Unnamed MIDI';
  // Strip common OS/driver directional suffixes so Input + Output pair cleanly
  return raw
    .replace(/\s+(in|out|input|output|midi\s*in|midi\s*out)$/i, '')
    .trim() || raw;
}

export class WebMidiBridge {
  private access: MIDIAccess | null = null;
  private status: MidiAccessStatus = 'idle';
  private errorMessage: string | null = null;
  private callbacks: WebMidiBridgeCallbacks;

  // Slot 1..16 -> actively assigned device
  private slotMap = new Map<number, MidiPortSlot>();
  // All connected devices (assigned 1..16 + explicitly unassigned `slot: null`)
  private allDevices: MidiPortSlot[] = [];
  private inputBySlot = new Map<number, MIDIInput>();
  private outputBySlot = new Map<number, MIDIOutput>();
  // Remember preferred slot per normalized name across hotplugs (1..16, or 0 = NONE)
  private savedNameToSlot = new Map<string, number>();

  constructor(callbacks: WebMidiBridgeCallbacks) {
    this.callbacks = callbacks;
  }

  getStatus(): { status: MidiAccessStatus; error: string | null } {
    return { status: this.status, error: this.errorMessage };
  }

  isSupported(): boolean {
    return typeof navigator !== 'undefined' && typeof navigator.requestMIDIAccess === 'function';
  }

  loadSavedBindings(bindings: Record<string, number> | null | undefined): void {
    this.savedNameToSlot.clear();
    if (!bindings) return;
    for (const [name, slot] of Object.entries(bindings)) {
      if (slot >= 0 && slot <= 16) {
        this.savedNameToSlot.set(name, slot);
      }
    }
  }

  exportSavedBindings(): Record<string, number> {
    const out: Record<string, number> = {};
    for (const [name, slot] of this.savedNameToSlot.entries()) {
      out[name] = slot;
    }
    return out;
  }

  async connect(): Promise<boolean> {
    if (!this.isSupported()) {
      this.setStatus(
        'unsupported',
        'Web MIDI API is not available in this browser. Use Chrome/Edge/Brave (Desktop or Android USB-OTG) or Web MIDI Browser on iOS/iPadOS.',
      );
      return false;
    }

    this.setStatus('connecting');
    try {
      this.access = await navigator.requestMIDIAccess({ sysex: true });
      this.access.onstatechange = () => {
        this.rescanPorts();
      };
      this.setStatus('ready');
      this.rescanPorts();
      return true;
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      const denied =
        err instanceof DOMException &&
        (err.name === 'SecurityError' || err.name === 'NotAllowedError');
      this.setStatus(denied ? 'denied' : 'error', msg);
      return false;
    }
  }

  /** Attach an existing MIDIAccess (useful for unit tests / mock harnesses). */
  attachAccess(access: MIDIAccess): void {
    this.access = access;
    this.access.onstatechange = () => this.rescanPorts();
    this.setStatus('ready');
    this.rescanPorts();
  }

  private setStatus(status: MidiAccessStatus, error?: string): void {
    this.status = status;
    this.errorMessage = error ?? null;
    this.callbacks.onStatusChanged(status, error);
  }

  rescanPorts(): void {
    if (!this.access) return;

    // Detach previous listeners
    for (const inp of this.inputBySlot.values()) {
      inp.onmidimessage = null;
    }
    this.inputBySlot.clear();
    this.outputBySlot.clear();

    // Group connected inputs and outputs by normalized device name
    interface PairedRaw {
      name: string;
      input: MIDIInput | null;
      output: MIDIOutput | null;
      isDt2: boolean;
    }
    const grouped = new Map<string, PairedRaw>();

    for (const inp of this.access.inputs.values()) {
      if (inp.state !== 'connected') continue;
      const key = normalizeDeviceName(inp.name);
      const existing = grouped.get(key) ?? {
        name: key,
        input: null,
        output: null,
        isDt2: isDigitaktName(key),
      };
      if (!existing.input) existing.input = inp;
      grouped.set(key, existing);
    }

    for (const out of this.access.outputs.values()) {
      if (out.state !== 'connected') continue;
      const key = normalizeDeviceName(out.name);
      const existing = grouped.get(key) ?? {
        name: key,
        input: null,
        output: null,
        isDt2: isDigitaktName(key),
      };
      if (!existing.output) existing.output = out;
      grouped.set(key, existing);
    }

    const usedSlots = new Set<number>();
    const nextSlots = new Map<number, MidiPortSlot>();
    const disabledDevices: MidiPortSlot[] = [];

    const assign = (dev: PairedRaw, slot: number) => {
      usedSlots.add(slot);
      this.savedNameToSlot.set(dev.name, slot);
      const prev = this.slotMap.get(slot);
      nextSlots.set(slot, {
        slot,
        name: dev.name,
        inputId: dev.input?.id ?? null,
        outputId: dev.output?.id ?? null,
        connected: true,
        isDt2: dev.isDt2,
        lastActivityMs: prev?.lastActivityMs ?? 0,
      });
      if (dev.input) {
        this.inputBySlot.set(slot, dev.input);
        dev.input.onmidimessage = (evt: MIDIMessageEvent) => {
          const data = evt.data;
          if (!data || data.length === 0) return;
          // MIDI Clock 0xF8 -> feed BPM estimator without clogging router
          if (data.length === 1 && data[0] === 0xf8) {
            this.callbacks.onClockTick(performance.now());
            return;
          }
          // Ignore Active Sensing (0xFE)
          if (data.length === 1 && data[0] === 0xfe) return;

          const s = this.slotMap.get(slot);
          if (s) s.lastActivityMs = performance.now();
          this.callbacks.onMidiMessage(slot, data);
        };
      }
      if (dev.output) {
        this.outputBySlot.set(slot, dev.output);
      }
    };

    const markUnassigned = (dev: PairedRaw) => {
      if (dev.input) {
        dev.input.onmidimessage = null;
      }
      disabledDevices.push({
        slot: null,
        name: dev.name,
        inputId: dev.input?.id ?? null,
        outputId: dev.output?.id ?? null,
        connected: true,
        isDt2: dev.isDt2,
        lastActivityMs: 0,
      });
    };

    const devices = Array.from(grouped.values()).sort((a, b) => {
      if (a.isDt2 !== b.isDt2) return a.isDt2 ? -1 : 1;
      return a.name.localeCompare(b.name);
    });

    const unassigned: PairedRaw[] = [];
    // Pass 1: honor explicit NONE (0) and saved slots (1..16); auto-assign new DT2 to Slot 1
    for (const dev of devices) {
      const saved = this.savedNameToSlot.get(dev.name);
      if (saved === 0) {
        markUnassigned(dev);
      } else if (saved !== undefined && saved >= 1 && saved <= 16 && !usedSlots.has(saved)) {
        assign(dev, saved);
      } else if (saved === undefined && dev.isDt2 && !usedSlots.has(1)) {
        assign(dev, 1);
      } else {
        unassigned.push(dev);
      }
    }

    // Pass 2: assign remaining new devices to free slots (prefer 2..16 for controllers)
    for (const dev of unassigned) {
      const start = dev.isDt2 ? 1 : 2;
      let chosen: number | null = null;
      for (let s = start; s <= 16; s++) {
        if (!usedSlots.has(s)) {
          chosen = s;
          break;
        }
      }
      if (chosen === null && !usedSlots.has(1)) chosen = 1;
      if (chosen !== null) {
        assign(dev, chosen);
      } else {
        markUnassigned(dev);
      }
    }

    this.slotMap = nextSlots;
    const activeSorted = Array.from(nextSlots.values()).sort(
      (a, b) => (a.slot ?? 99) - (b.slot ?? 99),
    );
    disabledDevices.sort((a, b) => a.name.localeCompare(b.name));
    this.allDevices = [...activeSorted, ...disabledDevices];
    this.callbacks.onPortsChanged(this.getSlots());
  }

  reassignSlot(deviceName: string, targetSlot: number | null): void {
    if (targetSlot === null || targetSlot === 0) {
      this.savedNameToSlot.set(deviceName, 0);
      this.rescanPorts();
      return;
    }
    if (targetSlot < 1 || targetSlot > 16) return;
    // If another device currently holds targetSlot, swap them (or let it pick a free slot)
    const occupant = this.slotMap.get(targetSlot);
    const currentSlot = this.savedNameToSlot.get(deviceName);
    this.savedNameToSlot.set(deviceName, targetSlot);
    if (occupant && occupant.name !== deviceName) {
      if (currentSlot && currentSlot >= 1 && currentSlot <= 16) {
        this.savedNameToSlot.set(occupant.name, currentSlot);
      } else {
        this.savedNameToSlot.delete(occupant.name);
      }
    }
    this.rescanPorts();
  }

  getSlots(): MidiPortSlot[] {
    return this.allDevices;
  }

  getPortName(slot: number): string {
    return this.slotMap.get(slot)?.name ?? 'none';
  }

  findDt2Slot(): number | null {
    for (const dev of this.slotMap.values()) {
      if (dev.isDt2 && dev.connected && dev.slot !== null) return dev.slot;
    }
    return null;
  }

  sendShort(slot: number, b1: number, b2: number, b3: number, len: number): void {
    const out = this.outputBySlot.get(slot);
    if (!out) return;
    const msg = len === 1 ? [b1] : len === 2 ? [b1, b2] : [b1, b2, b3];
    try {
      out.send(msg);
      const s = this.slotMap.get(slot);
      if (s) s.lastActivityMs = performance.now();
    } catch (err) {
      console.warn(`MIDI TX short failed on slot ${slot}`, err);
    }
  }

  sendBytes(slot: number, bytes: Uint8Array): void {
    const out = this.outputBySlot.get(slot);
    if (!out) return;
    try {
      out.send(bytes);
      const s = this.slotMap.get(slot);
      if (s) s.lastActivityMs = performance.now();
    } catch (err) {
      console.warn(`MIDI TX sysex failed on slot ${slot}`, err);
    }
  }

  destroy(): void {
    for (const inp of this.inputBySlot.values()) {
      inp.onmidimessage = null;
    }
    if (this.access) {
      this.access.onstatechange = null;
    }
    this.inputBySlot.clear();
    this.outputBySlot.clear();
    this.slotMap.clear();
    this.allDevices = [];
  }
}
