# Greipr

**A MIDI mediator for Elektron Digitakt II, on monome norns and in the browser.**

Greipr routes faders, encoders, touchstrips, and pads to Digitakt II. Use pickup to prevent parameter jumps, map one control to several destinations, and capture scenes you can recall or morph during a set.

[Open Greipr Web](https://sasha-ilatovskii.github.io/greipr/) · [norns guide](https://github.com/sasha-ilatovskii/greipr/wiki) · [Web guide](https://github.com/sasha-ilatovskii/greipr/wiki/Web) · [Releases](https://github.com/sasha-ilatovskii/greipr/releases)

## Get started

### Web

Open [Greipr Web](https://sasha-ilatovskii.github.io/greipr/) in desktop Chrome or Edge and allow MIDI access with SysEx. In **STNG → MIDI PORTS**, put Digitakt II on **P01** and your controllers on **P02–P16**. Run **STNG → DT2 CONFIG → GET 0x54 + SYNC**, then use **CNTR → + NEW** to learn your first control. See the [Web guide](https://github.com/sasha-ilatovskii/greipr/wiki/Web) for offline installation, updates, and backups.

### norns

Run this in the maiden REPL, then load Greipr from **SELECT**.

```text
;install https://github.com/sasha-ilatovskii/greipr
```

In **SYSTEM → DEVICES → MIDI**, put Digitakt II on **P01** and controllers on **P02–P16**. Hold **K1 + K2 + K3** in Greipr to open diagnostics, then press **K3 (GET)**. See the [norns guide](https://github.com/sasha-ilatovskii/greipr/wiki) for the controls and first-mapping walkthrough.

### Digitakt II

Enable USB for **INPUT FROM** and **OUTPUT TO**, enable **RECEIVE CC/NRPN**, and set **ENCODER DEST** to **INT + EXT** for destination Learn. The [full port settings table](https://github.com/sasha-ilatovskii/greipr/wiki#set-up-digitakt-ii) also covers track channels and Program Change sync.

## What Greipr does

- **Two-way MIDI Learn.** Move a controller and turn a Digitakt II encoder to bind them. Learn supports relative encoders and paired touchstrip position and gate.
- **Macros and shaping.** Use several track, FX, or system destinations from one control. Each destination has its own mode, range, curve, and release behavior. Modes include pickup, absolute, scale, glide, toggle, set, and nudge.
- **Read-only SysEx sync.** Read sound, Kit/FX, and Project Settings data for pickup anchors, telemetry, and diagnostics. Parameter changes from routing, recall, and morphing use MIDI.
- **Live snapshots.** Capture four user scenes and use Last Sync as an additional recall or morph target. LIVE keeps a mapping in its current row when it fires again.
- **Controller feedback and portable profiles.** Drive LEDs and rings from Digitakt II state. Use YAML profiles across norns and Web, retaining the same MIDI slot assignments.

## License

[MIT](LICENSE)
