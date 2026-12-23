# Greipr

**A MIDI mediator for Elektron Digitakt II and Digitakt I, on monome norns and in the browser.**

Greipr routes faders, encoders, touchstrips, and pads to Digitakt II or Digitakt I (OS 1.52A+). Use pickup to prevent parameter jumps, map one control to several destinations, and capture scenes you can recall or morph during a set.

[Open Greipr Web](https://sasha-ilatovskii.github.io/greipr/) · [norns guide](https://github.com/sasha-ilatovskii/greipr/wiki) · [Web guide](https://github.com/sasha-ilatovskii/greipr/wiki/Web) · [Releases](https://github.com/sasha-ilatovskii/greipr/releases)

## Get started

### Web

Open [Greipr Web](https://sasha-ilatovskii.github.io/greipr/) in desktop Chrome or Edge and allow MIDI access with SysEx. In **STNG → ENGINE → DEVICE**, choose **DT2** or **DT1**. In **STNG → MIDI PORTS**, put your Digitakt on **P01** and your controllers on **P02–P16**. Run **STNG → DT CONFIG → GET 0x54 + SYNC**, then use **CNTR → + NEW** to learn your first control. See the [Web guide](https://github.com/sasha-ilatovskii/greipr/wiki/Web) for offline installation, updates, and backups.

### norns

Run this in the maiden REPL, then load Greipr from **SELECT**.

```text
;install https://github.com/sasha-ilatovskii/greipr
```

In **SYSTEM → DEVICES → MIDI**, put your Digitakt I or II on **P01** and controllers on **P02–P16**. Hold **K1 + K2 + K3** in Greipr to open diagnostics, select **DEVICE** (`DT2` / `DT1`) in settings if using Digitakt I, then press **K3 (GET)**. See the [norns guide](https://github.com/sasha-ilatovskii/greipr/wiki) for the controls and first-mapping walkthrough.

### Digitakt I & II

Enable USB for **INPUT FROM** and **OUTPUT TO**, enable **RECEIVE CC/NRPN**, and set **ENCODER DEST** to **INT + EXT** for destination Learn. The [full port settings table](https://github.com/sasha-ilatovskii/greipr/wiki#set-up-digitakt) also covers track channels and Program Change sync.

## What Greipr does

- **Two-way MIDI Learn.** Move a controller and turn a Digitakt encoder to bind them. Learn supports relative encoders and paired touchstrip position and gate.
- **Macros and shaping.** Use several track, FX, or system destinations from one control. Each destination has its own mode, range, curve, and release behavior. Modes include pickup, absolute, scale, glide, toggle, set, and nudge.
- **Read-only SysEx sync.** Read sound, Kit/FX, and Project Settings data for pickup anchors, telemetry, and diagnostics. Parameter changes from routing, recall, and morphing use MIDI.
- **Live snapshots.** Capture four user scenes and use Last Sync as an additional recall or morph target. LIVE keeps a mapping in its current row when it fires again.
- **Controller feedback and portable profiles.** Drive LEDs and rings from Digitakt state. Use device-scoped YAML profiles (`device: dt1 | dt2`, defaulting to `dt2`) across norns and Web, retaining the same MIDI slot assignments.

## License

[MIT](LICENSE)
