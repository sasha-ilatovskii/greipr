# Greipr

**Digitakt II MIDI Mediator for monome norns.**

Greipr sits between your external MIDI controllers (faders, pots, relative encoders, touchstrips, pads) and an **Elektron Digitakt II**, adding jump-free `pickup` takeover, multi-destination macros, per-target shaping, scene snapshots & morphing, outgoing feedback, and read-only SysEx state synchronization.

---

## Features

- **2-Way MIDI Learn**: twist any controller knob/pad and any Digitakt II encoder to bind them in seconds (including automatic detection of relative encoder formats `2CM`, `BOF`, `SMG` and paired touchstrip `Pos + Gate`).
- **Multi-Destination Macros**: map one control to multiple Digitakt II parameters across tracks, FX, `Auto Ch`, `Current` track, or built-in meta actions (`SYNC`, `SNAP`, `MRPH`, `PUSH`, `PANIC`).
- **Per-Target Modes**:
  - `pickup` *(default — jump-free soft takeover)*, `absolute`, `scale`, `glide` *(tempo-synced approach → 1:1 latch until gate release)*
  - `toggle`, `set`, `nudge`
  - **2-Component `VALUE + GATE` Sources**: pair any continuous source with an optional gate (`CC`, `Note`, `Relative CC`, `PitchBend`, `Aftertouch`, or activity `Timeout`) for jump-free re-anchoring and optional `STAY`/`BACK` return on release.
  - Shaping per target: `Min` / `Max` (including `Min > Max` inversion and relative offset ranges `dMIN`/`dMAX` via `K1 + E3` on `MODE`), `linear` / `exp` / `log` curves, `REL` (`STAY`/`BACK`), momentary restore (`MOM`).
- **Read-Only SysEx Sync**:
  - Syncs active sound parameters, Kit/FX, and Project Settings via `0x6B` / `0x6A` / `0x68` / `0x64` (`smart`, `active`, or `full` modes).
  - Supports both **`OUTPUT CH = TRK`** (sync on Program Change & manual trigger, zero background traffic) and **`OUTPUT CH = AUTO`** / **`Current` track** targets (optional tempo-synced active-track polling `off` / `1/4` / `1/8` / `1/16` + automatic `0x6B` sync on track switch).
  - **100% read-only**: Greipr never sends SysEx write (`0x5n`) messages to your Digitakt II.
- **Snapshots & Morphing**: capture up to 4 scene snapshots (`S1..S4`) plus auto-captured `LSTSNC`, recall or smoothly morph between them from a fader/knob.
- **Outgoing Feedback (`FBCK`)**: drive controller LEDs, rings, motorized faders, and indicators (`value`, `gate`, `range`) directly from Digitakt II state.
- **Profiles**: save, load, sort, switch, and import declarative `.yaml` profiles via `~/dust/data/greipr/import/` (stored as ready-to-edit YAML in `~/dust/data/greipr/profiles/`).

---

## Installation

Install directly from maiden:

```
;install https://github.com/sasha-ilatovskii/greipr
```

Or copy into `~/dust/code/greipr` manually and restart / select **`GREIPR`** from `SELECT`.

---

## Digitakt II Setup

Connect Digitakt II and your MIDI controller(s) to norns via USB, then assign them in `SYSTEM > DEVICES > MIDI`: Digitakt II must be on P01; controllers may use P02..P16. Greipr listens to all 16 vports and never changes those assignments.

Recommended settings on Digitakt II (**`SETTINGS > MIDI CONFIG > PORT CONFIG`**):

| Setting | Recommended | Notes |
|---|---|---|
| `INPUT FROM` | `USB` (or `MIDI+USB`) | Required to receive routed CC/NRPN |
| `OUTPUT TO` | `USB` (or `MIDI+USB`) | Required for 2-Way Learn & live state tracking |
| `PARAM OUTPUT` | `CC` (or `NRPN`) | Enables live encoder tracking |
| `ENCODER DEST` | `INT + EXT` | Needed for 2-Way Learn & pickup anchor updates |
| `TRIG KEY DEST` | `INT + EXT` | Needed for mute/trig feedback |
| `MUTE DEST` | `INT + EXT` | Needed for mute state tracking |
| `OUTPUT CH` | `TRK CH` *(or `AUTO CH`)* | `TRK CH` is cleanest; if using `AUTO CH`, enable `POLL` in Greipr Settings |
| `PROG CH SEND` | `ON` | Enables automatic sync on pattern change |

Open Greipr's built-in **Settings & Diagnostics** overlay (**hold `K1 + K2 + K3`**) and press **`K3` (`GET`)** to read your Digitakt II MIDI config and verify all settings automatically.

---

## Navigation & Controls

Switch between the 4 main screens with **`E1`** (or **`K1 + E1`** depending on context). Hold **`K1`** for Shift actions; hold **`K1 + K2 + K3`** anywhere to open **Settings & Diagnostics**.

### 1. `LIVE` — Telemetry & Performance
- Displays up to 12 recently used mappings with live values, pickup anchor indicators, and macro overview.
- `E1`: inspect mapping trace (auto-follows active controller movement)
- `K2`: toggle `ARM` / `SAFE`
- `K3`: trigger SysEx `SYNC` (hold `K3` or press on empty state to jump into new mapping)

### 2. `CTRL` — Incoming Mappings (`Controller → Digitakt II`)
- Uses 3 sub-tabs inside each mapping: **`PRV`** (overview), **`SRC`** (source + optional `GATE`), **`DST`** (destinations & shaping).
- `K2` / `K3`: switch sub-tabs (`PRV` / `SRC` / `DST`)
- `Hold K2`: **Learn** (`SRC` learn on `SRC` tab, `DST` learn on `DST` tab)
- `Hold K3`: `+ NEW` mapping (or `+ DEST` on `DST` tab)
- `K1 + K2` / `K1 + K3`: `CANCEL` / `SAVE` draft changes
- `E2` / `E3`: select parameter & edit value

### 3. `FBCK` — Outgoing Feedback (`Digitakt II → Controller LEDs`)
- Independent rules mapping Digitakt II parameters (or system states like `sys.syncing`, `sys.armed`) to controller LEDs / rings (`value`, `gate`, `range`).
- Supports the same Learn / Draft `CANCEL` (`K1 + K2`) / `SAVE` (`K1 + K3`) workflow, plus manual `PUSH`.

### 4. `PRFL` — Profiles & Snapshots
- Create, load, save, rename, duplicate, sort, and delete profiles stored in `~/dust/data/greipr/`.
- Manage scene snapshots (`LSTSNC`, `S1..S4`).

### Settings & Diagnostics Overlay (`Hold K1 + K2 + K3`)
- Live Digitakt II MIDI diagnostics from `0x54` Project Settings.
- Configure `SYNC` mode (`smart` / `active` / `full`), `BOOT` sync (`needed` / `always` / `off`), `PC` sync, `PASS` passthrough, and `POLL` interval (`off` / `1/4` / `1/8` / `1/16`) for `OUT CH = AUTO` / `Current` track targets.
- `K3` (`GET`): re-read Digitakt II settings and run startup sync if diagnostics pass.

---

## License

[MIT](LICENSE)
