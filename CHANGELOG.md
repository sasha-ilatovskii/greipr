# Changelog

All notable changes to Greipr are documented in this file.

## [v0.8.0] - 2026-12-23

### Features

- **digitakt:** Add Elektron Digitakt I (OS 1.52A+) support with device switcher, MIDI tracks, and mismatch protection

### UI & Improvements

- **manual:** Update in-app manual and README for Digitakt I & II
- Document norns and Web entry points

## [v0.7.1] - 2026-12-19

### Fixes

- **pwa:** Reload open clients when an update activates
- **web:** Keep visible LIVE mappings in place

## [v0.7.0] - 2026-12-19

### Features

- **nudge:** Add Nudge step lists and source Note Thru
- **digitakt:** Add hybrid MIDI output and exact sample sync

### Fixes

- **digitakt:** Register CC119 NRPNs and test channel routing

## [v0.6.0] - 2026-12-17

### Breaking Changes

- **midi:** Use numeric ports and allow Digitakt II notes and 30 CCs on P01

### Features

- **norns-ui:** Refine portrait lists, mapping editor and settings
- **norns-ui:** Switch portrait OLED font to tom-thumb (face 25, size 6)
- **norns-ui:** Redesign vertical portrait UI across PRFL, CTRL, FDBK, LIVE

### Fixes

- **digitakt:** Restore the synced GRID Play Mode after Momentary release

## [v0.5.1] - 2026-12-16

### Features

- **settings:** Display app version, build metadata and GitHub Releases link in Web and norns Settings

### Fixes

- **router:** Defer gate, momentary and glide rollbacks across Program Change and flush on pattern return

## [v0.5.0] - 2026-12-15

### Features

- **web:** Offline manual, interactive onboarding tour & demo profile showcase
- **web:** PixelCode font, pixel-grid scale, sharp hardware UI, `:` notation & empty-name workflow

### UI & Improvements

- **web:** Split layout, empty states, pane borders, and live snapshot UI polish

## [v0.4.0] - 2026-12-14

### Features

- **snapshots:** Batched recall/morph, per-slot scope inspector, `last_sync_pool`, and bulk watch
- **web:** LIVE HUD snapshot recall ticker, overlay scrollbars, paired desktop quads, rail collapse & GitHub Pages Web PWA deployment

## [v0.3.2] - 2026-12-14

### Fixes

- **web:** Prevent CTRL and FDBK list rows from shrinking instead of scrolling

## [v0.3.1] - 2026-12-13

### Features

- **web:** Keep left nav bar visible in landscape, highlight active mapping, and show draft row in list

## [v0.3.0] - 2026-12-13

### Features

- **web:** Greipr Web/PWA port, YAML profiles, touch hardware UI & 3-color Bayer-dithered Live visuals

## [v0.2.0] - 2026-12-10

### Features

- Unified 7 mapping modes, relative range offsets (`dMIN`/`dMAX`), `CUR` track sync & auto-channel fallback, declarative profile loading on norns
