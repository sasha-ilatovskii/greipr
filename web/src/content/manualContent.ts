export type ManualSectionId =
  | 'setup'
  | 'gestures'
  | 'cntr'
  | 'modes'
  | 'fdbk'
  | 'live'
  | 'prfl'
  | 'stng';

export type ManualTheme = 'neutral' | 'cntr' | 'fdbk' | 'live';

export type ManualActionTarget =
  | { kind: 'tab'; tab: 'LIVE' | 'CTRL' | 'FBCK' | 'PRFL'; label: string }
  | { kind: 'settings'; panel: 'ports' | 'dt2' | 'engine' | 'clock'; label: string }
  | { kind: 'tour'; label: string }
  | { kind: 'demo'; label: string };

export type ManualBlock =
  | { type: 'p'; text: string }
  | { type: 'callout'; tone: 'info' | 'warn' | 'ok'; title: string; text: string }
  | { type: 'bullets'; items: Array<{ lead?: string; text: string }> }
  | { type: 'table'; headers: string[]; rows: string[][]; colWidths?: string[] }
  | {
      type: 'gestures';
      items: Array<{ where: string; gesture: string; result: string }>;
    }
  | {
      type: 'recipes';
      items: Array<{ title: string; spec: string; note: string }>;
    }
  | { type: 'curve-demo' }
  | { type: 'action'; action: ManualActionTarget };

export interface ManualSubsection {
  id: string;
  title: string;
  blocks: ManualBlock[];
}

export interface ManualSection {
  id: ManualSectionId;
  code: string;
  title: string;
  subtitle: string;
  theme: ManualTheme;
  subsections: ManualSubsection[];
}

export const MANUAL_TITLE = 'GREIPR WEB MANUAL';
export const MANUAL_SUBTITLE =
  'Digitakt I & II MIDI Mediator — Browser / PWA Edition (Lua WASM Core + Web MIDI)';

export const MANUAL_SECTIONS: ManualSection[] = [
  {
    id: 'setup',
    code: '01',
    title: 'Quick Start & Setup',
    subtitle: 'Browser requirements, device selection (DT2 / DT1), USB MIDI connection, and 0x54 diagnostics.',
    theme: 'neutral',
    subsections: [
      {
        id: 'what-is-greipr',
        title: 'What Greipr Does',
        blocks: [
          {
            type: 'p',
            text: 'Greipr sits between your external MIDI controllers (faders, pots, relative encoders, touchstrips, pads) and an Elektron Digitakt II or Digitakt I (OS 1.52A+). The Web edition runs the exact same Lua core as monome norns inside WebAssembly with Web MIDI and offline PWA support.',
          },
          {
            type: 'callout',
            tone: 'ok',
            title: '100% READ-ONLY SYSEX',
            text: 'Greipr never sends SysEx write (0x5n) messages to your Digitakt. State synchronization only reads active sounds, Kit/FX, and Project Settings (0x6B / 0x6A / 0x68 / 0x64).',
          },
          {
            type: 'action',
            action: { kind: 'tour', label: 'LAUNCH INTERACTIVE ONBOARDING TOUR' },
          },
        ],
      },
      {
        id: 'browsers',
        title: 'Browser & Device Requirements',
        blocks: [
          {
            type: 'table',
            headers: ['Platform', 'Rec. Browser', 'Notes'],
            colWidths: ['24%', '26%', '50%'],
            rows: [
              ['macOS / Windows / Linux', 'Chrome, Edge, Brave, Chromium', 'Full Web MIDI + SysEx support'],
              ['Android (USB-OTG Hub)', 'Chrome / Brave', 'Connect Digitakt + controllers via powered USB hub; install to Home Screen'],
              ['iPadOS / iOS', 'Web MIDI Browser (App Store)', 'Safari does not implement Web MIDI API'],
              ['Safari / Firefox', 'Preview only (No MIDI)', 'UI, Manual & Demo Profile work, but USB MIDI ports are unavailable'],
            ],
          },
          {
            type: 'p',
            text: 'When prompted by your browser, allow MIDI access with SysEx enabled. Greipr also activates Keep Awake (Screen Wake Lock) automatically while ARMD so mobile screens stay awake during performance.',
          },
        ],
      },
      {
        id: 'dt2-config',
        title: 'Device Selection & Digitakt Port Config',
        blocks: [
          {
            type: 'p',
            text: 'In STNG → ENGINE (first section in Settings, or step 1 of the Onboarding Tour), set DEVICE to DT2 (Digitakt II) or DT1 (Digitakt I). This switches the parameter catalog, SysEx parser, track layout, and PRFL profile filter.',
          },
          {
            type: 'p',
            text: 'On your Digitakt open SETTINGS → MIDI CONFIG → PORT CONFIG and set the following values:',
          },
          {
            type: 'table',
            headers: ['Digitakt Setting', 'Rec.', 'Why'],
            colWidths: ['26%', '24%', '50%'],
            rows: [
              ['INPUT FROM', 'USB (or MIDI+USB)', 'Receives routed CC / NRPN from Greipr'],
              ['OUTPUT TO', 'USB (or MIDI+USB)', 'Required for 2-Way Learn & live anchor tracking'],
              ['PARAM OUTPUT', 'CC (or NRPN)', 'Tracks manual knob turns on Digitakt'],
              ['ENCODER DEST', 'INT + EXT', 'Needed for 2-Way Learn & soft-takeover pickup updates'],
              ['TRIG KEY DEST', 'INT + EXT', 'Needed for trig/mute state feedback'],
              ['MUTE DEST', 'INT + EXT', 'Keeps mute rules & feedback in sync'],
              ['OUTPUT CH', 'TRK CH (or AUTO CH)', 'TRK CH has zero polling overhead; for AUTO CH enable TRK POLL in STNG'],
              ['PROG CH SEND', 'ON', 'Triggers automatic read-only SYNC on pattern change'],
            ],
          },
          {
            type: 'p',
            text: 'Open STNG → DT CONFIG (0x54) (shown as DT2 CONFIG or DT1 CONFIG for the active device) and tap GET 0x54 + SYNC. Greipr reads your Digitakt MIDI configuration, verifies all settings automatically, and runs an initial state sync.',
          },
          {
            type: 'callout',
            tone: 'warn',
            title: 'WRONG DEVICE MISMATCH PROTECTION',
            text: 'When connected over USB MIDI, Greipr verifies the unit hardware ID via 0x54. If it does not match STNG → ENGINE → DEVICE, Greipr flags WRONG DEVICE, stays in SAFE mode, and blocks ARM until you switch DEVICE to match (preventing cross-fired CC/NRPN mappings).',
          },
          {
            type: 'action',
            action: { kind: 'settings', panel: 'dt2', label: 'OPEN STNG → DT CONFIG (0x54)' },
          },
        ],
      },
      {
        id: 'first-run-checklist',
        title: '60-Second First Session',
        blocks: [
          {
            type: 'bullets',
            items: [
              { lead: '1. Select Device & Ports', text: 'Choose DT2 or DT1 in STNG → ENGINE → DEVICE (or Onboarding), then open STNG → MIDI PORTS. Put your Digitakt on P01 and assign controllers to P02..P16. Profiles store only those port numbers.' },
              { lead: '2. Read 0x54', text: 'Open STNG → DT CONFIG (0x54) and tap GET 0x54 + SYNC until status shows VERIFIED OK.' },
              { lead: '3. Learn First Control', text: 'Go to CNTR, tap + NEW, tap LEARN VAL and move a controller knob, tap LEARN DST and twist a Digitakt encoder, then tap SAVE.' },
              { lead: '4. Capture & Morph', text: 'Switch to LIVE, hold top S1 (0.85s) to store a snapshot, tweak Digitakt, then drag bottom S1 down ▼ to morph smoothly.' },
            ],
          },
          {
            type: 'action',
            action: { kind: 'demo', label: 'LOAD BUILT-IN DEMO PROFILE' },
          },
        ],
      },
    ],
  },
  {
    id: 'gestures',
    code: '02',
    title: 'Gestures & Shortcuts',
    subtitle: 'Unified touch/pointer language across Topbar, Lists, Editors, and Live Stage.',
    theme: 'neutral',
    subsections: [
      {
        id: 'topbar-gestures',
        title: 'Global Topbar',
        blocks: [
          {
            type: 'gestures',
            items: [
              { where: 'PROFILES (left)', gesture: 'TAP', result: 'Open Profile Manager (* marks unsaved edits)' },
              { where: 'SYNC', gesture: 'TAP', result: 'Trigger read-only SysEx state sync from Digitakt' },
              { where: 'ARMD / SAFE', gesture: 'HOLD 1s', result: 'Toggle output routing (SAFE blocks controller TX to Digitakt)' },
              { where: 'STNG', gesture: 'TAP', result: 'Open Settings, MIDI Ports, 0x54 Diagnostics & Manual' },
            ],
          },
        ],
      },
      {
        id: 'list-gestures',
        title: 'Lists (CNTR, FDBK, PRFL)',
        blocks: [
          {
            type: 'gestures',
            items: [
              { where: 'Screen Title Header', gesture: 'HOLD 0.5s', result: 'Expand/collapse Filter Bar & Batch Edit (EDIT LIST)' },
              { where: 'CNTR / FDBK Row', gesture: 'TAP', result: 'Open item in Inspector (Draft editor)' },
              { where: 'CNTR / FDBK Row', gesture: '2×TAP or TAP LED BAR', result: 'Instant Bypass / Enable without entering editor' },
              { where: 'CNTR / FDBK Row', gesture: 'HOLD 0.55s', result: 'Reveal inline CLONE | DEL action strip' },
              { where: 'PRFL Row', gesture: 'TAP', result: 'Rename profile (opens OrthoKeyboard)' },
              { where: 'PRFL Row', gesture: '2×TAP', result: 'Load profile (asks confirmation if active profile is dirty)' },
              { where: 'PRFL Row', gesture: 'HOLD 0.55s', result: 'Reveal inline CLONE | .YAML | DEL strip' },
              { where: 'PRFL Screen', gesture: 'DRAG & DROP', result: 'Drop any .yaml profile file anywhere to validate & import' },
            ],
          },
        ],
      },
      {
        id: 'editor-live-gestures',
        title: 'Inspector, OrthoNumpad & LIVE',
        blocks: [
          {
            type: 'gestures',
            items: [
              { where: 'Dest Carousel (CNTR/FDBK)', gesture: 'SWIPE ← / → or TAP', result: 'Switch macro targets or open full target list' },
              { where: 'SHAPING Center Circle', gesture: 'TAP', result: 'Toggle RANGE (MIN/MAX) ↔ DELTA (dMIN/dMAX)' },
              { where: 'OrthoNumpad Readout', gesture: 'DRAG UP/DOWN or ←/→', result: 'Continuous scrub adjustment without tapping keys' },
              { where: 'OrthoNumpad Top Tabs', gesture: 'TAP GUIDED', result: 'Machine-aware editor for DT2 Source E/F/G & Filter F/G' },
              { where: 'LIVE Top Row (S1..S4)', gesture: 'HOLD 0.85s', result: 'Capture, overwrite, or clear snapshot slot' },
              { where: 'LIVE Top Row (S1..S4)', gesture: '2×TAP', result: 'Open Snapshot Scope Editor (mute/remove single params)' },
              { where: 'LIVE Bottom Row (LS, S1..S4)', gesture: '2×TAP', result: 'Instant snapshot recall' },
              { where: 'LIVE Bottom Row (LS, S1..S4)', gesture: 'DRAG DOWN ▼', result: 'Live proportional morph fader (stays where released)' },
            ],
          },
        ],
      },
      {
        id: 'desktop-shortcuts',
        title: 'Desktop Keyboard Shortcuts',
        blocks: [
          {
            type: 'table',
            headers: ['Key', 'Action'],
            colWidths: ['32%', '68%'],
            rows: [
              ['1 / 2 / 3 / 4', 'Switch tabs: CNTR / FDBK / LIVE / PRFL'],
              ['Cmd + S / Ctrl + S', 'Save active profile to local storage'],
              ['Esc', 'Close dialog, Numpad, Select picker, Learn mode, Manual, Tour, or Settings'],
              ['0–9 / Arrows / Enter / Backspace', 'Direct entry inside OrthoNumpad'],
              ['← / →', 'Previous / Next step while Onboarding Tour is active'],
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'cntr',
    code: '03',
    title: 'Control Mappings (CNTR)',
    subtitle: '2-Way MIDI Learn, VALUE + GATE sources, multi-destination macros, and Watch-Only.',
    theme: 'cntr',
    subsections: [
      {
        id: 'draft-learn',
        title: 'Draft Model & 2-Way Learn',
        blocks: [
          {
            type: 'p',
            text: 'Edits in the CNTR Inspector happen inside an isolated Draft so you never break live routing mid-edit. Tap SAVE to commit or CANCEL to revert. Unsaved drafts are protected by a discard confirmation when switching mappings or tabs.',
          },
          {
            type: 'bullets',
            items: [
              { lead: 'LEARN VAL', text: 'Tap and move any MIDI control. Greipr auto-detects Port, Channel, CC/Note/NRPN/PB/Aftertouch, relative encoder encoding (2CM / BOF / SMG), and paired Touchstrip Pos + Gate.' },
              { lead: 'LEARN GATE', text: 'Tap and press a button, touchstrip sensor, or note to bind an independent Gate (even from a different MIDI port).' },
              { lead: 'LEARN DST', text: 'Tap and turn any encoder on Digitakt to auto-fill Track, Section, Parameter, and domain MIN/MAX.' },
              { lead: '+ WATCH', text: 'Bulk Watch Learn mode in the CNTR header: turn multiple Digitakt knobs one after another to add Watch-Only entries for Snapshots without any external controller.' },
              { lead: 'FOLLOW', text: 'When enabled (blue), moving any mapped physical control auto-selects its mapping in CNTR.' },
            ],
          },
          {
            type: 'action',
            action: { kind: 'tab', tab: 'CTRL', label: 'OPEN CNTR SCREEN' },
          },
        ],
      },
      {
        id: 'source-types',
        title: 'Supported Source Types & Relative Encoders',
        blocks: [
          {
            type: 'table',
            headers: ['Code', 'Type', 'Notes'],
            colWidths: ['18%', '30%', '52%'],
            rows: [
              ['CCAB', 'CC (Absolute)', 'Standard 0..127 faders, pots, and CC buttons'],
              ['2CMR', '2CM Relative (1 / 127)', '2s complement (Allen & Heath XONE:K2, Mackie/Ableton)'],
              ['BOFR', 'BOF Relative (65 / 63)', 'Binary offset from 64 (MIDI Fighter Twister, Arturia/Novation)'],
              ['SMGR', 'SMG Relative (1 / 65)', 'Sign-magnitude bit 0x40 relative encoders'],
              ['NOTE', 'Note', 'Pads & buttons (Note On / Note Off; supports Velocity via VEL mode)'],
              ['NRPN', 'NRPN (14-bit)', 'High-resolution 14-bit controller parameters'],
              ['BEND', 'Pitch Bend', '14-bit pitch wheel / ribbon'],
              ['CHAF / PLAF', 'Channel / Poly Aftertouch', 'Pressure sources (great paired with GATE + REL: BACK)'],
            ],
          },
          {
            type: 'p',
            text: 'Relative encoders support modes REL (with ENC STEP /4, /2, x1, x2, x4, x12 — x12 shifts Tune by octaves), TOG (CW = MAX, CCW = MIN), and NDG (stepped +/- with optional wrap).',
          },
        ],
      },
      {
        id: 'value-gate',
        title: '2-Component VALUE + GATE',
        blocks: [
          {
            type: 'p',
            text: 'Every source has a VALUE axis plus an optional GATE that marks the start and end of a gesture. On gate open, Greipr snapshots the current Digitakt value; on gate close, pickup/scale/glide latches reset cleanly and targets with ON RELEASE = BACK restore the original value.',
          },
          {
            type: 'recipes',
            items: [
              {
                title: 'Touchstrip with Touch Sensor',
                spec: 'SRC: CC (Pos) + GATE: CC (Touch) · MODE: SCL or GLD',
                note: 'Zero jump on every touch; optional BACK returns smoothly on lift.',
              },
              {
                title: 'Touchstrip without Touch CC',
                spec: 'SRC: CC (Pos) + GATE: TMO (150ms) · MODE: SCL',
                note: 'Virtual activity timeout opens on first move and closes 150ms after release.',
              },
              {
                title: 'Expressive Aftertouch',
                spec: 'SRC: PLAF / CHAF + GATE: NOTE · MODE: SCL · ON RELEASE: BACK',
                note: 'Pushing deeper modulates the parameter; lifting the key restores it.',
              },
              {
                title: 'Shift-Modified Fader or Encoder',
                spec: 'SRC: CC or 2CM + GATE: NOTE (Shift button) · Any Mode',
                note: 'Control only fires while the shift button is held (can even be on a second controller port).',
              },
            ],
          },
        ],
      },
      {
        id: 'macros-watch',
        title: 'Multi-Destination Macros & Watch-Only',
        blocks: [
          {
            type: 'p',
            text: 'Use the + button in the Destination Carousel to attach multiple Digitakt parameters (or System Meta Actions) to one controller input. Each target keeps its own Track, Mode, Range, Curve, and Release behavior.',
          },
          {
            type: 'p',
            text: 'Toggle NO MIDI SOURCE on any mapping (or use + WATCH from the list) to create a Watch-Only entry. Watch-Only entries track Digitakt parameters exclusively so they are captured and morphed inside LIVE snapshots S1..S4.',
          },
        ],
      },
    ],
  },
  {
    id: 'modes',
    code: '04',
    title: 'Modes, Shaping & Targets',
    subtitle: 'Pickup, Scale, Glide, Discrete modes, Curves, DELTA ranges, Guided Editor & SYS actions.',
    theme: 'cntr',
    subsections: [
      {
        id: 'mode-matrix',
        title: 'Mapping Modes Reference',
        blocks: [
          {
            type: 'table',
            headers: ['Code', 'Mode', 'Behavior', 'Sync?'],
            colWidths: ['13%', '21%', '46%', '20%'],
            rows: [
              ['PCK', 'Pickup (Default)', 'Soft takeover: waits until physical control crosses Digitakt value, then latches 1:1', 'Yes'],
              ['SCL', 'Scale', 'Proportional catch-up from the very first millimeter with zero dead zone', 'Yes'],
              ['ABS', 'Absolute (VEL / REL)', 'Direct 1:1 mapping; Velocity on Note; Delta step on Relative encoder', 'If BACK or WAIT'],
              ['GLD', 'Glide', 'Tempo-synced ramp (1/4..16b) to control position (latches 1:1) or to TARGET on Note', 'Yes'],
              ['TOG', 'Toggle', 'Alternates between MIN and MAX on each press (or CW/CCW on relative encoder)', 'Recommended'],
              ['SET', 'Set', 'Jumps to fixed VAL; enable MOMENTARY to restore previous value on release', 'If MOM ON'],
              ['NDG', 'Nudge', 'Steps +/- by NUDGE STEP inside MIN..MAX with optional CYCLE WRAP', 'Recommended'],
            ],
          },
        ],
      },
      {
        id: 'shaping-curves',
        title: 'Curves, Inversion & DELTA Mode',
        blocks: [
          {
            type: 'bullets',
            items: [
              { lead: 'Curves (LIN / EXP / LOG)', text: 'LIN is linear; EXP gives finer control at low values; LOG opens faster at the bottom with finer control at the top.' },
              { lead: 'Range Inversion (MIN > MAX)', text: 'Set MIN higher than MAX (e.g. MIN 110, MAX 20) to invert any continuous target — ideal for opposing macro sweeps.' },
              { lead: 'RANGE ↔ DELTA Toggle', text: 'Tap the circular Curve badge in the center of SHAPING to switch between absolute MIN/MAX and signed relative offsets dMIN/dMAX anchored to the current Digitakt value.' },
              { lead: 'Guided Machine Editor', text: 'On DT2, for machine-dependent parameters (Source Data E/F/G, Filter Data F/G), tapping MIN/MAX opens OrthoNumpad with a GUIDED tab where you can preview ranges per DT2 machine (ONESHOT, WERP, SLICE, MULTI, LP4, COMB, etc.). Digitakt I exposes dedicated named parameters directly (Tune, Play Mode, Loop, Filter Type, Base/Width Filter, SRR, etc.).' },
            ],
          },
          { type: 'curve-demo' },
        ],
      },
      {
        id: 'track-targets',
        title: 'Track Routing & System Meta Actions (SYS)',
        blocks: [
          {
            type: 'table',
            headers: ['Target', 'Meaning'],
            colWidths: ['22%', '78%'],
            rows: [
              ['T01..T16 / M1..M8', 'Digitakt II: fixed tracks T01..T16. Digitakt I: T01..T08 are Audio tracks; M1..M8 (tracks 9–16) are MIDI tracks with MIDI CC (VAL 1..8 on CC 70..77), LFO 1–2, Track Mute, and Pattern Mute.'],
              ['CUR', 'Currently active track on Digitakt (enable TRK POLL in STNG when using OUTPUT CH = AUTO)'],
              ['AUT', 'Sends directly on Digitakt Auto Channel'],
              ['GFX', 'Global Send FX & Mixer (Delay, Reverb, Compressor, Ext In; Chorus & Master Overdrive on Digitakt II)'],
              ['SYS', 'Internal Greipr meta actions controlled from hardware'],
            ],
          },
          {
            type: 'table',
            headers: ['SYS Action', 'Modes', 'Purpose'],
            colWidths: ['28%', '20%', '52%'],
            rows: [
              ['LOAD (meta.snap_load)', 'TRG', 'Recall snapshot (CUR, LS, S01..S04)'],
              ['SAVE (meta.snap_save)', 'TRG', 'Capture current Digitakt state into snapshot (CUR, S01..S04)'],
              ['SLOT (meta.snap_slot)', 'TRG / NDG / ABS', 'Select active snapshot slot S01..S04'],
              ['MRPH (meta.morph)', 'ABS / PCK', 'Morph smoothly toward a snapshot from a physical fader/knob'],
              ['ARM (meta.arm)', 'TOG / SET (MOM)', 'Toggle or set ARMD / SAFE from a hardware button'],
              ['SYNC (meta.sync)', 'TRG', 'Trigger read-only SysEx sync (CUR / SMRT / ACTV / FULL)'],
              ['PUSH (meta.push_fdbk)', 'TRG', 'Re-send all FDBK states to controllers'],
              ['PNC (meta.panic)', 'TRG', 'Panic reset of router latches, gates, and active glides'],
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'fdbk',
    code: '05',
    title: 'Feedback (FDBK)',
    subtitle: 'Send Digitakt or System state back to controllers (LEDs, rings, motorized faders, displays, or MIDI targets).',
    theme: 'fdbk',
    subsections: [
      {
        id: 'fdbk-overview',
        title: 'How Feedback Rules Work',
        blocks: [
          {
            type: 'p',
            text: 'Feedback rules are independent from CNTR mappings and flow in reverse: a Digitakt parameter or Greipr System state (SYS) drives one or more MIDI CC / Note destinations on your controllers.',
          },
          {
            type: 'bullets',
            items: [
              { lead: '2-Way Learn', text: 'Tap LEARN SRC and turn a Digitakt knob; tap LEARN OUT and press the target controller button/encoder.' },
              { lead: 'Multi-Destination Targets', text: 'Use + in the destination carousel to drive multiple outputs (e.g. tri-color XONE:K2 note offsets or multiple devices) from one parameter.' },
              { lead: 'PUSH', text: 'Tap PUSH in the FDBK header to immediately re-broadcast all current feedback states to connected controllers.' },
            ],
          },
          {
            type: 'action',
            action: { kind: 'tab', tab: 'FBCK', label: 'OPEN FDBK SCREEN' },
          },
        ],
      },
      {
        id: 'fdbk-modes',
        title: 'Feedback Modes & System States',
        blocks: [
          {
            type: 'table',
            headers: ['Mode', 'Rule', 'Best For'],
            colWidths: ['20%', '44%', '36%'],
            rows: [
              ['VAL (Value)', 'Maps source domain [smin..smax] → controller [MIN..MAX] (0..127; MIN > MAX inverts)', 'Encoder rings, motorized faders, brightness meters, continuous feedback'],
              ['GAT (Gate)', 'Sends ON OUT if source ≥ THR, else OFF OUT (swap OFF/ON to invert)', 'Mute buttons, armed/syncing indicators, threshold alerts'],
              ['RNG (Range)', 'Sends LIT OUT (0..127) when source is inside [SRC MIN..SRC MAX] (or outside with INVERT RANGE)', 'Multi-color LEDs or discrete indicators per enum value (waveforms, active slot S1..S4)'],
            ],
          },
          {
            type: 'p',
            text: 'Available SYS feedback sources: sys.armed (ARM/SAFE), sys.syncing (SysEx busy), sys.snap_slot (active slot 1..4), sys.snap_1..4 (slot filled), sys.lstsnc (LS filled), and sys.morph (0..127 morph progress).',
          },
        ],
      },
    ],
  },
  {
    id: 'live',
    code: '06',
    title: 'Live Stage & Snapshots',
    subtitle: 'Telemetry HUD, LS vs S1..S4 capture, per-parameter scope editing, and pull-down morphing.',
    theme: 'live',
    subsections: [
      {
        id: 'snapshots-workflow',
        title: 'Two-Row Snapshot Strip (LS | S1 | S2 | S3 | S4)',
        blocks: [
          {
            type: 'p',
            text: 'LIVE displays 5 snapshot columns above a live Bayer-dithered visual stage and 4-row MRU telemetry HUD. Slot LS (AUTO) is automatically populated from your last SysEx sync; S1..S4 are user performance scenes.',
          },
          {
            type: 'bullets',
            items: [
              { lead: 'Capture / Overwrite / Clear', text: 'HOLD (0.85s) the top button of S1..S4. On an empty slot it captures immediately; on a filled slot a dialog offers OVERWRITE or CLEAR.' },
              { lead: 'Scope Inspector (2×TAP Top)', text: 'Double-tap top S1..S4 to inspect every stored parameter. Tap any row to MUTE/ON it in that slot without deleting it, or tap × to remove it permanently.' },
              { lead: 'Instant Recall (2×TAP Bottom)', text: 'Double-tap bottom LS or S1..S4 to recall all unmuted parameters.' },
              { lead: 'Live Morphing (Drag ▼ Bottom)', text: 'Drag any filled bottom slot downward to smoothly interpolate from the current Digitakt state toward that snapshot. Release anywhere to park the morph, or drag back to 0% to retract.' },
            ],
          },
          {
            type: 'callout',
            tone: 'warn',
            title: 'SAFE MODE BEHAVIOR',
            text: 'In SAFE mode (red badge in Topbar), controller routing and snapshot/morph output to Digitakt are muted so you can safely reposition faders or reorganize profiles live.',
          },
          {
            type: 'action',
            action: { kind: 'tab', tab: 'LIVE', label: 'OPEN LIVE STAGE' },
          },
        ],
      },
    ],
  },
  {
    id: 'prfl',
    code: '07',
    title: 'Profiles, YAML & Backup',
    subtitle: 'Local browser persistence, norns-compatible YAML import/export, and full JSON backups.',
    theme: 'neutral',
    subsections: [
      {
        id: 'storage-model',
        title: 'Auto-Saved Session vs Named Profiles',
        blocks: [
          {
            type: 'p',
            text: 'All profiles and your active session live locally inside browser IndexedDB (works 100% offline). Changes auto-save to the active session immediately, while an asterisk (*) next to the profile name means you have uncommitted edits compared to the stored profile — tap SAVE (or Cmd/Ctrl + S) to write them back.',
          },
          {
            type: 'bullets',
            items: [
              { lead: 'Norns-Compatible .YAML', text: 'Export any profile with .YAML or drop a .yaml file onto the PRFL screen. Schema v2 profiles are 100% interchangeable between Greipr Web and monome norns.' },
              { lead: 'Device-Scoped Profiles (device: dt1 | dt2)', text: 'Each profile targets either dt2 or dt1 via the optional root YAML key device (omitted defaults to dt2). The PRFL list displays only profiles matching your active STNG → ENGINE → DEVICE setting so incompatible profiles cannot be loaded accidentally.' },
              { lead: 'Full JSON BACKUP', text: 'Tap BACKUP in the PRFL header to download a single JSON archive containing all saved profiles (across DT1 & DT2) and engine config.' },
              { lead: 'Filter, Sort & Batch Delete', text: 'Hold the PROFILES title (0.5s) to reveal FIND (by name via OrthoKeyboard), SORT (Date / A–Z), and EDIT LIST for multi-select deletion.' },
            ],
          },
          {
            type: 'action',
            action: { kind: 'tab', tab: 'PRFL', label: 'OPEN PROFILES' },
          },
        ],
      },
    ],
  },
  {
    id: 'stng',
    code: '08',
    title: 'Settings, Clock & Troubleshooting',
    subtitle: 'Port slot assignments, engine sync policies, MIDI clock, and common fixes.',
    theme: 'neutral',
    subsections: [
      {
        id: 'engine-settings',
        title: 'Ports, Engine & Clock Options',
        blocks: [
          {
            type: 'p',
            text: 'The Settings drawer sections appear in order: ENGINE (device & routing options), DT1/DT2 CONFIG (0x54), MIDI PORTS, and CLOCK.',
          },
          {
            type: 'table',
            headers: ['Setting', 'Options', 'What It Controls'],
            colWidths: ['24%', '24%', '52%'],
            rows: [
              ['DEVICE', 'DT2 / DT1', 'Explicitly selects Elektron Digitakt II or Digitakt I (switches parameter catalog, SysEx parser, track layout, and PRFL profile filter)'],
              ['Port Slot (P01..P16 / NONE)', '1..16 or NONE', 'Persistent slot binding per USB device name; set NONE to ignore noisy virtual ports'],
              ['SYNC MODE', 'SMRT / ACTV / FULL', 'SMRT syncs active + mapped tracks; ACTV syncs active track only; FULL dumps all 16 tracks (DT2) or 8 audio + 8 MIDI tracks (DT1)'],
              ['BOOT SYNC', 'NEED / ALWS / OFF', 'When to auto-sync after connecting Digitakt'],
              ['TRK POLL', 'OFF / 1/4 / 1/8 / 1/16', 'Tempo-synced active-track polling for CUR targets when Digitakt uses OUTPUT CH = AUTO'],
              ['REL INIT', 'CNTR / WAIT', 'Initial anchor for relative encoders before sync: Center (64) or Wait for Digitakt value'],
              ['PASSTHRU', 'OFF / NOTE / ALL', 'How unmapped controller MIDI messages are forwarded to Digitakt'],
              ['SYNC ON PC', 'ON / OFF', 'Automatically run read-only SYNC when Digitakt changes pattern (Program Change)'],
              ['TX MODE', 'CC / HYBR', 'Output encoding to Digitakt: standard 7-bit CC only or Hybrid (14-bit NRPN where supported + CC)'],
              ['CLOCK SRC', 'AUTO (0xF8) / MANL', 'Tempo source for GLIDE rates and TRK POLL; supports TAP TEMPO & manual BPM'],
            ],
          },
          {
            type: 'action',
            action: { kind: 'settings', panel: 'engine', label: 'OPEN STNG → ENGINE' },
          },
        ],
      },
      {
        id: 'troubleshooting',
        title: 'Troubleshooting FAQ',
        blocks: [
          {
            type: 'bullets',
            items: [
              { lead: 'WRONG DEVICE banner / cannot switch from SAFE to ARMD', text: 'Connected USB hardware does not match STNG → ENGINE → DEVICE. Switch DEVICE to DT1 or DT2 to match your unit, then run GET 0x54 + SYNC. (Over DIN MIDI or emulators without USB hardware ID, ARM is not blocked.)' },
              { lead: 'Controller moves, but Digitakt does not react', text: 'Check 3 things: (1) Topbar is ARMD (not red SAFE), (2) mapping is in PCK mode waiting for soft-takeover pickup — sweep the knob through the Digitakt value, (3) Digitakt INPUT FROM is set to USB.' },
              { lead: 'Digitakt not detected / Web MIDI unsupported', text: 'Use Chrome, Edge, or Brave (or Web MIDI Browser on iPadOS). Ensure SysEx permission is granted in browser site settings, then tap RESCAN in STNG.' },
              { lead: 'LEARN DST does not hear Digitakt encoders', text: 'Verify Digitakt OUTPUT TO = USB, PARAM OUTPUT = CC (or NRPN), and ENCODER DEST = INT + EXT via STNG → DT CONFIG → GET 0x54 + SYNC.' },
              { lead: 'CUR (Current Track) does not follow track switches', text: 'If Digitakt OUTPUT CH = AUTO CH, set STNG → ENGINE → TRK POLL to 1/4 or 1/8. If possible, switch Digitakt OUTPUT CH to TRK CH for instant zero-poll tracking.' },
              { lead: 'Stuck notes, latches, or glided values', text: 'Tap PANIC in STNG (or trigger SYS · PNC) to reset all internal latches, gates, and active glides.' },
            ],
          },
        ],
      },
    ],
  },
];

export function isManualSectionId(val: string | null | undefined): val is ManualSectionId {
  if (!val) return false;
  return MANUAL_SECTIONS.some((s) => s.id === val);
}
