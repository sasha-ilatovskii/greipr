export type SourceType =
  | 'cc'
  | 'note'
  | 'nrpn'
  | 'pitchbend'
  | 'channel-pressure'
  | 'poly-pressure'
  | 'none';

export type EncFmt = 'twos-complement' | 'binary-offset' | 'sign-magnitude' | 'relative-1' | null;

export type GateType =
  | 'none'
  | 'timeout'
  | 'cc'
  | '2cm'
  | 'bof'
  | 'smg'
  | 'cc:2cm'
  | 'cc:bof'
  | 'cc:smg'
  | 'note'
  | 'pitchbend'
  | 'channel-pressure'
  | 'poly-pressure';

export type MappingMode =
  | 'pickup'
  | 'absolute'
  | 'scale'
  | 'glide'
  | 'toggle'
  | 'set'
  | 'nudge'
  | 'trigger';

export type CurveType = 'linear' | 'exponential' | 'logarithmic';

export type TrackRef = number | 'auto' | 'current' | 'fx' | 'sys' | '';

export type FeedbackMode = 'value' | 'gate' | 'range';

export interface MappingSource {
  port?: number | null;
  type: SourceType;
  enc_fmt?: EncFmt;
  channel: number;
  number: number;
  mode?: MappingMode;
  note_thru?: boolean;
  gate_type?: GateType;
  gate_port?: number | null;
  gate_channel?: number | null;
  gate_number?: number | null;
  gate_timeout_ms?: number | null;
  gate_note_thru?: boolean;
}

export interface MappingTarget {
  track: TrackRef;
  parameter_id: string;
  min: number;
  max: number;
  range_rel?: boolean;
  curve?: CurveType;
  invert?: boolean;
  mode: MappingMode;
  mom?: boolean;
  enc_scale?: number;
  nudge_step?: number;
  nudge_cycle?: boolean;
  nudge_values?: number[];
  attr_beats?: number;
  attr_return?: boolean;
  meta_arg?: string | number | boolean | null;
  meta_arg2?: string | number | boolean | null;
}

export interface Mapping {
  id: number;
  name: string;
  enabled: boolean;
  snap_include: boolean;
  source: MappingSource;
  targets: MappingTarget[];
}

export interface MappingSnapshot extends Mapping {
  source_label: string;
  source_compact: string;
  target_labels: string[];
  primary_val: number | null;
  primary_formatted: string;
  primary_norm: number | null;
  primary_bipolar: boolean;
  waiting_pickup: boolean;
  anchor_norm: number | null;
  gate_open: boolean;
  last_hit_ms: number | null;
}

export interface FeedbackSource {
  track: TrackRef;
  parameter_id: string;
}

export interface FeedbackDest {
  port?: number | null;
  type: 'cc' | 'note';
  channel: number;
  number: number;
  mode: FeedbackMode;
  min: number;
  max: number;
  threshold: number;
  out_val: number;
  invert: boolean;
}

export interface FeedbackRule {
  id: number;
  name: string;
  enabled: boolean;
  source: FeedbackSource;
  dests: FeedbackDest[];
}

export interface FeedbackRuleSnapshot extends FeedbackRule {
  src_label: string;
  src_val: number | null;
  src_formatted: string;
  src_min: number;
  src_max: number;
  dst_labels: string[];
}

export interface SnapshotSlotEntry {
  key: string;
  track: TrackRef;
  parameter_id: string;
  label: string;
  section: string;
  value: number;
  formatted_val: string;
  excluded: boolean;
}

export interface SnapshotSlotInfo {
  slot: number;
  label: string;
  filled: boolean;
  count: number;
  active_count: number;
  ts: number;
  entries: SnapshotSlotEntry[];
}

export type DeviceId = 'dt2' | 'dt1';

export interface DeviceInfo {
  id: DeviceId;
  name: string;
  short_name: string;
  product_id?: number;
  audio_tracks: number;
  total_tracks: number;
  track_labels?: string[];
  track_long_labels?: string[];
}

export interface GreiprConfig {
  device?: DeviceId;
  dt2_port: number;
  armed: boolean;
  auto_channel: number;
  fx_channel: number;
  dt2_send_mode: 'cc' | 'hybrid';
  passthrough: 'off' | 'notes' | 'all';
  sync_on_pc: boolean;
  startup_sync: 'needed' | 'always' | 'off';
  sync_mode: 'smart' | 'active' | 'full';
  rel_fallback: 'center' | 'wait';
  active_track_poll: 'off' | '1/4' | '1/8' | '1/16';
  active_profile: string | null;
  track_channels: number[]; // length 16, index 0..15 -> track 1..16
}

export interface Dt2MidiPortConfig {
  input_from?: string;
  output_to?: string;
  param_output?: string;
  clock_rx?: boolean;
  clock_tx?: boolean;
  transport_rx?: boolean;
  transport_tx?: boolean;
  prog_ch_rx?: boolean;
  prog_ch_tx?: boolean;
  trig_key_dest?: string;
  encoder_dest?: string;
  mute_dest?: string;
  output_ch?: string;
}

export interface Dt2Diagnostics {
  ready: boolean;
  ok: boolean;
  connected: boolean;
  wrong_device?: boolean;
  hw_device_name?: string | null;
  error?: string | null;
  issues: string[];
  auto_channel?: number | null;
  fx_channel?: number | null;
  port_config?: Dt2MidiPortConfig | null;
}

export interface MruTargetTelemetry {
  track: TrackRef;
  parameter_id: string;
  section: string;
  norm: number | null;
  formatted_val: string;
  bipolar: boolean;
  waiting_pickup: boolean;
  anchor_norm: number | null;
}

export interface MruEntry {
  mapping_id: number;
  mapping_index: number; // 0-based index in mappings
  name: string;
  label: string;
  formatted_val: string;
  raw_val: number | null;
  norm: number | null;
  source_norm: number | null;
  bipolar: boolean;
  waiting_pickup: boolean;
  anchor_norm: number | null;
  is_macro: boolean;
  macro_count: number;
  target_preview: string;
  targets: MruTargetTelemetry[];
  section: string;
  last_hit_ms: number;
  source_compact: string;
  source?: MappingSource;
  track: TrackRef | null;
  param_id: string | null;
}

export interface LearnCapture {
  kind: 'src' | 'gate' | 'dst';
  port?: number;
  type?: SourceType;
  enc_fmt?: EncFmt;
  channel?: number;
  number?: number;
  gate_type?: GateType;
  gate_channel?: number;
  gate_number?: number;
  track?: TrackRef;
  parameter_id?: string;
  value?: number;
}

export type LearnMode = 'src' | 'gate' | 'dst' | 'fdbk_src' | 'fdbk_dst' | 'watch_bulk';

export interface LearnState {
  active: boolean;
  mode: LearnMode | null;
  probing: boolean;
  rel_suggestion: EncFmt;
}

export interface SyncState {
  active: boolean;
  status: string;
  fsm: string;
  reading_settings: boolean;
  last_sync_at: number | null;
}

export interface MorphState {
  active: boolean;
  target_slot: number | null;
  pos: number;
}

export interface SnapshotParamEntry {
  key: string;
  track: TrackRef;
  parameter_id: string;
  label: string;
  section: string;
  formatted_val: string;
  excluded: boolean;
  is_watch: boolean;
}

export interface GreiprSnapshot {
  now_ms: number;
  config: GreiprConfig;
  device?: DeviceInfo;
  dirty: boolean;
  active_track: number | null;
  active_snap_slot: number;
  dt2_connected: boolean;
  dt2_device_info: {
    name?: string | null;
    os?: string | null;
    build?: string | null;
    mismatch?: boolean;
    verified?: boolean;
  };
  sync: SyncState;
  diagnostics: Dt2Diagnostics;
  morph: MorphState;
  learn: LearnState;
  snapshots: SnapshotSlotInfo[];
  mappings: MappingSnapshot[];
  mru: MruEntry[];
  feedback_rules: FeedbackRuleSnapshot[];
  port_activity: Record<number, number>;
  last_routed_seq: number;
  last_routed_mapping_id: number | null;
  last_meta_seq: number;
  last_meta_event?: {
    action_id?: string;
    toast?: string;
    ok?: boolean;
  } | null;
  last_snap_recall?: {
    slot: number;
    label: string;
    count: number;
    seq: number;
  } | null;
  snap_param_count: number;
  max_snap_params: number;
  snap_params: SnapshotParamEntry[];
}

export interface MachineViewSpec {
  machine: string;
  machine_label: string;
  label: string;
  min: number;
  max: number;
  values?: Array<{ short: string; label: string }>;
  display_offset: number;
  display_style?: string | null;
  na: boolean;
}

export interface Dt2ParamDef {
  id: string;
  section: string;
  label: string;
  short: string;
  cc: number;
  is_fx: boolean;
  track_kind?: 'audio' | 'midi' | 'both';
  kind: 'continuous' | 'toggle' | 'enum' | 'note';
  min: number;
  max: number;
  display_offset: number;
  display_style?: string | null;
  values?: Array<{ short: string; label: string }>;
  machine_dependent: boolean;
  machine_group?: string | null;
  nrpn_tx_steps?: number;
  machines?: MachineViewSpec[];
}

export interface Dt2SectionDef {
  id: string;
  label: string;
  is_fx: boolean;
  track_kind?: 'audio' | 'midi' | 'both';
  params: Dt2ParamDef[];
}

export interface MetaActionDef {
  id: string;
  short: string;
  label: string;
  modes: MappingMode[];
  default_mode: MappingMode;
  default_arg: string | number | boolean | null;
  default_arg2: string | number | boolean | null;
  allow_in_safe: boolean;
}

export interface SysStateDef {
  id: string;
  short: string;
  label: string;
  kind: 'continuous' | 'toggle' | 'enum';
  min: number;
  max: number;
  values?: Array<{ short: string; label: string }>;
}

export interface GreiprCatalog {
  device?: DeviceInfo;
  available_devices?: Array<{ id: DeviceId; short_name: string; name: string }>;
  dt2_sections: Dt2SectionDef[];
  meta_actions: MetaActionDef[];
  sys_states: SysStateDef[];
  glide_rates: Array<{ beats: number; label: string }>;
  enc_scales: Array<{ scale: number; label: string }>;
  p01_source_ccs: number[];
  p01_default_cc: number;
}

export interface ProfileData {
  schema: number;
  device?: DeviceId;
  updated_at?: number;
  mappings: Mapping[];
  feedback_rules: FeedbackRule[];
  snapshots: Record<string, unknown>;
  snap_exclude?: Record<string, boolean>;
}

export interface ValidationReport {
  ok: boolean;
  errors: string[];
  warnings: string[];
}

export interface StoredProfileMeta {
  name: string;
  device?: DeviceId;
  updated_at: number;
  mapping_count: number;
  feedback_count: number;
  snapshot_count: number;
}

export interface MidiPortSlot {
  slot: number | null; // 1..16, or null when set to NONE (unassigned/ignored)
  name: string;
  inputId: string | null;
  outputId: string | null;
  connected: boolean;
  isDt2: boolean;
  lastActivityMs: number;
}
