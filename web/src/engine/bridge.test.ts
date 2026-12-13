import { describe, it, expect, vi } from 'vitest';
import { ClockEstimator } from './clockEstimator';
import { WebMidiBridge } from './webMidiBridge';
import { GreiprStorage } from './storageIdb';

describe('ClockEstimator', () => {
  it('calculates BPM from 24 PPQN MIDI clock 0xF8 ticks', () => {
    const clk = new ClockEstimator();
    // 120 BPM = 2 beats/sec = 48 ticks/sec => 20.8333 ms per tick
    const dt = 60000 / (120 * 24);
    let t = 1000;
    for (let i = 0; i < 30; i++) {
      clk.onClockTick(t);
      t += dt;
    }
    expect(clk.isClockLocked(t)).toBe(true);
    expect(clk.getBpm(t)).toBeCloseTo(120, 0);
  });

  it('falls back to manual BPM when clock stops and supports tap tempo', () => {
    const clk = new ClockEstimator();
    clk.setManualBpm(128);
    expect(clk.getBpm(1000)).toBe(128);

    // 4 taps at 500ms apart => 120 BPM
    clk.tap(2000);
    clk.tap(2500);
    clk.tap(3000);
    const bpm = clk.tap(3500);
    expect(bpm).toBeCloseTo(120, 0);
  });
});

describe('WebMidiBridge', () => {
  it('pairs inputs/outputs by name, puts Digitakt II on slot 1, and routes clock separately', () => {
    const received: Array<{ slot: number; data: number[] }> = [];
    const clocks: number[] = [];
    const bridge = new WebMidiBridge({
      onMidiMessage: (slot, data) => received.push({ slot, data: Array.from(data) }),
      onClockTick: (ms) => clocks.push(ms),
      onPortsChanged: () => {},
      onStatusChanged: () => {},
    });

    const dt2Sent: number[][] = [];
    const dt2Input: any = { id: 'in-1', name: 'Elektron Digitakt II MIDI In', state: 'connected', onmidimessage: null };
    const dt2Output: any = { id: 'out-1', name: 'Elektron Digitakt II MIDI Out', state: 'connected', send: (d: any) => dt2Sent.push(Array.from(d)) };
    const k2Input: any = { id: 'in-2', name: 'XONE:K2', state: 'connected', onmidimessage: null };
    const k2Output: any = { id: 'out-2', name: 'XONE:K2', state: 'connected', send: vi.fn() };

    const mockAccess: any = {
      inputs: new Map([
        ['in-1', dt2Input],
        ['in-2', k2Input],
      ]),
      outputs: new Map([
        ['out-1', dt2Output],
        ['out-2', k2Output],
      ]),
      onstatechange: null,
    };

    bridge.attachAccess(mockAccess);
    const slots = bridge.getSlots();
    expect(slots).toHaveLength(2);
    expect(bridge.findDt2Slot()).toBe(1);
    expect(bridge.getPortName(1)).toBe('Elektron Digitakt II');
    expect(bridge.getPortName(2)).toBe('XONE:K2');

    // Clock tick 0xF8 goes to onClockTick, not router
    dt2Input.onmidimessage({ data: new Uint8Array([0xf8]) });
    expect(clocks).toHaveLength(1);
    expect(received).toHaveLength(0);

    // Regular CC goes to router on slot 2
    k2Input.onmidimessage({ data: new Uint8Array([0xbe, 16, 64]) });
    expect(received).toEqual([{ slot: 2, data: [0xbe, 16, 64] }]);

    // Short TX reaches DT2 output
    bridge.sendShort(1, 0xb0, 74, 100, 3);
    expect(dt2Sent).toEqual([[0xb0, 74, 100]]);
  });

  it('allows setting a MIDI device to NONE (unassigned) and persists across rescans', () => {
    const received: Array<{ slot: number; data: number[] }> = [];
    const bridge = new WebMidiBridge({
      onMidiMessage: (slot, data) => received.push({ slot, data: Array.from(data) }),
      onClockTick: () => {},
      onPortsChanged: () => {},
      onStatusChanged: () => {},
    });

    const iacInput: any = { id: 'in-iac', name: 'IAC Driver Bus 1', state: 'connected', onmidimessage: null };
    const k2Input: any = { id: 'in-k2', name: 'XONE:K2', state: 'connected', onmidimessage: null };
    const mockAccess: any = {
      inputs: new Map([
        ['in-iac', iacInput],
        ['in-k2', k2Input],
      ]),
      outputs: new Map(),
      onstatechange: null,
    };

    bridge.attachAccess(mockAccess);
    expect(bridge.getSlots().every((s) => s.slot !== null)).toBe(true);

    // Disable IAC Driver Bus 1 (NONE)
    bridge.reassignSlot('IAC Driver Bus 1', null);
    expect(iacInput.onmidimessage).toBeNull();
    const iacEntry = bridge.getSlots().find((s) => s.name === 'IAC Driver Bus 1');
    expect(iacEntry?.slot).toBeNull();
    expect(bridge.exportSavedBindings()['IAC Driver Bus 1']).toBe(0);

    // Rescan keeps it NONE
    bridge.rescanPorts();
    expect(bridge.getSlots().find((s) => s.name === 'IAC Driver Bus 1')?.slot).toBeNull();

    // Reassign back to P4
    bridge.reassignSlot('IAC Driver Bus 1', 4);
    expect(bridge.getSlots().find((s) => s.name === 'IAC Driver Bus 1')?.slot).toBe(4);
    expect(iacInput.onmidimessage).toBeTypeOf('function');
  });
});

describe('GreiprStorage (in-memory fallback in Node)', () => {
  it('saves, lists, sorts, and deletes profiles cleanly', async () => {
    const store = new GreiprStorage();
    await store.saveProfile('beta_set', { schema: 2, mappings: [], feedback_rules: [], snapshots: {} });
    await store.saveProfile('alpha_set', { schema: 2, mappings: [], feedback_rules: [], snapshots: {} });

    const byName = await store.listProfiles('name_asc');
    expect(byName.map((p) => p.name)).toEqual(['ALPHA_SET', 'BETA_SET']);

    const loaded = await store.loadProfile('alpha_set');
    expect(loaded?.schema).toBe(2);

    await store.deleteProfile('beta_set');
    const after = await store.listProfiles('name_asc');
    expect(after.map((p) => p.name)).toEqual(['ALPHA_SET']);

    await store.saveConfig({ auto_channel: 11 } as any);
    await store.clearAllData();
    expect(await store.listProfiles('name_asc')).toEqual([]);
    expect(await store.loadConfig()).toBeNull();
  });
});
