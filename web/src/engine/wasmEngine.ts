import { LuaFactory, type LuaEngine } from 'wasmoon';
import glueWasmUrl from 'wasmoon/dist/glue.wasm?url';

import paramSchemaLua from '@greipr-lib/param_schema.lua?raw';
import deviceDt2Lua from '@greipr-lib/device_dt2.lua?raw';
import deviceDt1Lua from '@greipr-lib/device_dt1.lua?raw';
import devicesLua from '@greipr-lib/devices.lua?raw';
import dt2ParamsLua from '@greipr-lib/dt2_params.lua?raw';
import midiCoreLua from '@greipr-lib/midi_core.lua?raw';
import sysexLua from '@greipr-lib/sysex.lua?raw';
import syncChannelLua from '@greipr-lib/sync_channel.lua?raw';
import syncEngineLua from '@greipr-lib/sync_engine.lua?raw';
import dt2SyncLua from '@greipr-lib/dt2_sync.lua?raw';
import feedbackEngineLua from '@greipr-lib/feedback_engine.lua?raw';
import modeEngineLua from '@greipr-lib/mode_engine.lua?raw';
import metaEngineLua from '@greipr-lib/meta_engine.lua?raw';
import profileValidatorLua from '@greipr-lib/profile_validator.lua?raw';
import yamlLua from '@greipr-lib/yaml.lua?raw';
import storageLua from '@greipr-lib/storage.lua?raw';
import routerLua from '@greipr-lib/router.lua?raw';
import webRuntimeLua from '@/lua/web_runtime.lua?raw';

import type {
  FeedbackRule,
  GreiprCatalog,
  GreiprConfig,
  GreiprSnapshot,
  LearnCapture,
  LearnMode,
  Mapping,
  ProfileData,
  ValidationReport,
} from '@/types/greipr';

export interface WasmHostCallbacks {
  sendMidiShort: (portId: number, b1: number, b2: number, b3: number, len: number) => void;
  sendMidiBytes: (portId: number, bytes: Uint8Array) => void;
  portName: (portId: number) => string;
  nowMs: () => number;
  getBpm: () => number;
  onChange: (reason: string) => void;
  onLearnCapture: (capture: LearnCapture) => void;
}

const PRELOAD_MODULES: Array<[string, string]> = [
  ['lib.param_schema', paramSchemaLua],
  ['lib.device_dt2', deviceDt2Lua],
  ['lib.device_dt1', deviceDt1Lua],
  ['lib.devices', devicesLua],
  ['lib.dt2_params', dt2ParamsLua],
  ['lib.midi_core', midiCoreLua],
  ['lib.sysex', sysexLua],
  ['lib.sync_channel', syncChannelLua],
  ['lib.sync_engine', syncEngineLua],
  ['lib.dt2_sync', dt2SyncLua],
  ['lib.feedback_engine', feedbackEngineLua],
  ['lib.mode_engine', modeEngineLua],
  ['lib.meta_engine', metaEngineLua],
  ['lib.profile_validator', profileValidatorLua],
  ['lib.yaml', yamlLua],
  ['lib.storage', storageLua],
  ['lib.router', routerLua],
  ['web_runtime', webRuntimeLua],
];

const HEX_TABLE: string[] = Array.from({ length: 256 }, (_, i) =>
  i.toString(16).padStart(2, '0').toUpperCase(),
);

function bytesToHex(bytes: Uint8Array): string {
  const parts = new Array<string>(bytes.length);
  for (let i = 0; i < bytes.length; i++) {
    parts[i] = HEX_TABLE[bytes[i]];
  }
  return parts.join('');
}

function hexToBytes(hex: string): Uint8Array {
  const len = Math.floor(hex.length / 2);
  const out = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16) & 0xff;
  }
  return out;
}

export class GreiprWasmEngine {
  private lua: LuaEngine;
  private api: Record<string, (...args: any[]) => any>;
  private catalogCache: GreiprCatalog | null = null;

  private constructor(lua: LuaEngine, api: Record<string, (...args: any[]) => any>) {
    this.lua = lua;
    this.api = api;
  }

  static async create(callbacks: WasmHostCallbacks): Promise<GreiprWasmEngine> {
    const wasmUri = typeof window !== 'undefined' ? glueWasmUrl : undefined;
    const factory = new LuaFactory(wasmUri);
    const lua = await factory.createEngine();

    // Register all shared `lib/*.lua` sources in package.preload without duplicating files
    for (const [modName, source] of PRELOAD_MODULES) {
      lua.global.set('__mod_src', source);
      lua.doStringSync(`
        local src = __mod_src
        package.preload[${JSON.stringify(modName)}] = function()
          local fn, err = load(src, ${JSON.stringify(modName)})
          if not fn then error("Failed compiling " .. ${JSON.stringify(modName)} .. ": " .. tostring(err)) end
          return fn()
        end
      `);
    }
    lua.doStringSync('__mod_src = nil');

    let engineRef: GreiprWasmEngine | null = null;
    // Wire host callbacks (avoid returning JS null to wasmoon; use undefined for Lua nil)
    lua.global.set('__greipr_host', {
      send_midi_short: (portId: number, b1: number, b2: number, b3: number, len: number) => {
        callbacks.sendMidiShort(portId, b1, b2, b3, len);
      },
      send_midi_hex: (portId: number, hexStr: string) => {
        callbacks.sendMidiBytes(portId, hexToBytes(hexStr));
      },
      port_name: (portId: number) => callbacks.portName(portId),
      now_ms: () => callbacks.nowMs(),
      get_bpm: () => callbacks.getBpm(),
      on_change: (reason: string) => {
        if (reason === 'device_changed') {
          engineRef?.invalidateCatalog();
        }
        callbacks.onChange(reason);
      },
      on_learn_capture: (jsonStr: string) => {
        try {
          callbacks.onLearnCapture(JSON.parse(jsonStr) as LearnCapture);
        } catch (err) {
          console.error('Failed parsing learn capture', err);
        }
      },
    });

    lua.doStringSync(`
      local web_runtime = require("web_runtime")
      __greipr_api = web_runtime.create(__greipr_host)
    `);

    const api = lua.global.get('__greipr_api') as Record<string, (...args: any[]) => any>;
    engineRef = new GreiprWasmEngine(lua, api);
    return engineRef;
  }

  invalidateCatalog(): void {
    this.catalogCache = null;
  }

  destroy(): void {
    this.lua.global.close();
  }

  getCatalog(): GreiprCatalog {
    if (!this.catalogCache) {
      const raw = this.api.get_catalog_json() as string;
      this.catalogCache = JSON.parse(raw) as GreiprCatalog;
    }
    return this.catalogCache;
  }

  getSnapshot(): GreiprSnapshot {
    const raw = this.api.get_snapshot_json() as string;
    return JSON.parse(raw) as GreiprSnapshot;
  }

  formatParamValue(paramId: string, rawVal: number | null, machineId?: string | null): string {
    return this.api.format_param_value(paramId, rawVal ?? undefined, machineId ?? '') as string;
  }

  onMidi(portId: number, data: Uint8Array): boolean {
    if (data.length === 0) return false;
    if (data.length <= 3) {
      return Boolean(
        this.api.on_midi_short(portId, data[0] ?? 0, data[1] ?? 0, data[2] ?? 0, data.length),
      );
    }
    return Boolean(this.api.on_midi_hex(portId, bytesToHex(data)));
  }

  tick(): void {
    this.api.tick();
  }

  // Config & system
  applyConfig(cfg: Partial<GreiprConfig>): void {
    if (cfg.device !== undefined) {
      this.catalogCache = null;
    }
    this.api.apply_config_json(JSON.stringify(cfg));
  }

  exportConfig(): GreiprConfig {
    return JSON.parse(this.api.export_config_json() as string) as GreiprConfig;
  }

  setArmed(armed: boolean): void {
    this.api.set_armed(armed);
  }

  setActiveSnapSlot(slot: number): void {
    this.api.set_active_snap_slot(slot);
  }

  captureSnapshot(slot: number): number {
    return Number(this.api.capture_snapshot(slot) ?? 0);
  }

  recallSnapshot(slot: number): number {
    return Number(this.api.recall_snapshot(slot) ?? 0);
  }

  clearSnapshot(slot: number): void {
    this.api.clear_snapshot(slot);
  }

  setSnapshotKeyExcluded(
    slot: number,
    key: string,
    excluded: boolean,
  ): { ok: boolean; reason: string } {
    return JSON.parse(
      this.api.set_snapshot_key_excluded(slot, key, excluded) as string,
    ) as { ok: boolean; reason: string };
  }

  toggleSnapshotKeyExcluded(slot: number, key: string): { ok: boolean; reason: string } {
    return JSON.parse(
      this.api.toggle_snapshot_key_excluded(slot, key) as string,
    ) as { ok: boolean; reason: string };
  }

  removeSnapshotKey(slot: number, key: string): boolean {
    return Boolean(this.api.remove_snapshot_key(slot, key));
  }

  setSnapExcluded(key: string, excluded: boolean): { ok: boolean; reason: string } {
    return JSON.parse(this.api.set_snap_excluded(key, excluded) as string) as {
      ok: boolean;
      reason: string;
    };
  }

  toggleSnapExcluded(key: string): { ok: boolean; reason: string } {
    return JSON.parse(this.api.toggle_snap_excluded(key) as string) as {
      ok: boolean;
      reason: string;
    };
  }

  setMorph(pos: number, slot?: number | string | null): void {
    this.api.set_morph(pos, slot ?? undefined);
  }

  resetMorph(): void {
    this.api.reset_morph();
  }

  panicReset(): void {
    this.api.panic_reset();
  }

  requestIdentify(): void {
    this.api.request_identify();
  }

  requestSettings(runSync = false): void {
    this.api.request_settings(runSync);
  }

  requestSnapshot(mode?: 'smart' | 'active' | 'full'): void {
    this.api.request_snapshot(mode ?? '');
  }

  runStartupCheck(): void {
    this.api.run_startup_check();
  }

  onPortsChanged(): void {
    this.api.on_ports_changed();
  }

  touchSetMappingNorm(index0: number, norm: number): boolean {
    return Boolean(this.api.touch_set_mapping_norm(index0, norm));
  }

  // CTRL Mappings
  addMapping(spec: Partial<Mapping>): { mapping: Mapping; auto_excluded: string[] } {
    return JSON.parse(this.api.add_mapping_json(JSON.stringify(spec)) as string) as {
      mapping: Mapping;
      auto_excluded: string[];
    };
  }

  replaceMapping(
    index0: number,
    spec: Partial<Mapping>,
  ): { mapping: Mapping; auto_excluded: string[] } {
    return JSON.parse(this.api.replace_mapping_json(index0, JSON.stringify(spec)) as string) as {
      mapping: Mapping;
      auto_excluded: string[];
    };
  }

  deleteMapping(index0: number): boolean {
    return Boolean(this.api.delete_mapping(index0));
  }

  toggleMapping(index0: number): boolean {
    return Boolean(this.api.toggle_mapping(index0));
  }

  reorderMapping(from0: number, to0: number): boolean {
    return Boolean(this.api.reorder_mapping(from0, to0));
  }

  dupMappingNextTrack(index0: number): Mapping | null {
    const raw = this.api.dup_mapping_next_track(index0) as string | null;
    return raw ? (JSON.parse(raw) as Mapping) : null;
  }

  mirrorMappingToFdbk(index0: number): FeedbackRule | null {
    const raw = this.api.mirror_mapping_to_fdbk(index0) as string | null;
    return raw ? (JSON.parse(raw) as FeedbackRule) : null;
  }

  // FDBK Rules
  addFeedback(spec: Partial<FeedbackRule>): FeedbackRule {
    return JSON.parse(this.api.add_feedback_json(JSON.stringify(spec)) as string) as FeedbackRule;
  }

  replaceFeedback(index0: number, spec: Partial<FeedbackRule>): FeedbackRule {
    return JSON.parse(
      this.api.replace_feedback_json(index0, JSON.stringify(spec)) as string,
    ) as FeedbackRule;
  }

  deleteFeedback(index0: number): boolean {
    return Boolean(this.api.delete_feedback(index0));
  }

  toggleFeedback(index0: number): boolean {
    return Boolean(this.api.toggle_feedback(index0));
  }

  dupFeedbackNextTrack(index0: number): FeedbackRule | null {
    const raw = this.api.dup_feedback_next_track(index0) as string | null;
    return raw ? (JSON.parse(raw) as FeedbackRule) : null;
  }

  previewFeedback(rule: Partial<FeedbackRule>, testVal = 127): void {
    this.api.preview_feedback_json(JSON.stringify(rule), testVal);
  }

  refreshAllFeedback(): number {
    return Number(this.api.refresh_all_feedback() ?? 0);
  }

  // MIDI Learn
  startLearn(mode: LearnMode): void {
    this.api.start_learn(mode);
  }

  stopLearn(): void {
    this.api.stop_learn();
  }

  // Profiles & YAML import/export
  loadProfile(data: ProfileData, activeName?: string | null, dirty = false): void {
    this.api.load_profile_json(JSON.stringify(data), activeName ?? '', dirty);
  }

  exportProfile(): ProfileData {
    return JSON.parse(this.api.export_profile_json() as string) as ProfileData;
  }

  clearDirty(): void {
    this.api.clear_dirty();
  }

  setActiveProfileName(name: string | null): void {
    this.api.set_active_profile_name(name ?? '');
  }

  validateProfile(data: ProfileData): ValidationReport {
    return JSON.parse(
      this.api.validate_profile_json(JSON.stringify(data)) as string,
    ) as ValidationReport;
  }

  parseYamlProfile(yamlSource: string): ValidationReport & { data?: ProfileData } {
    return JSON.parse(this.api.parse_yaml_profile(yamlSource) as string) as ValidationReport & {
      data?: ProfileData;
    };
  }

  serializeYamlProfile(data: ProfileData): string {
    return this.api.serialize_yaml_profile(JSON.stringify(data)) as string;
  }
}
