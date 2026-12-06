# Soundpad — Agent Instructions

Soundpad is a native macOS 26+ soundboard built with a **Rust core** (`src/`, compiled as `libsoundpad.a`), a minimal **C FFI bridge** (`macos/Bridge/soundpad.h`, `src/ffi.rs`), a **SwiftUI Liquid Glass frontend** (`macos/Sources/`, built directly with `swiftc`, no Xcode project), and a vendored **BlackHole-based CoreAudio HAL driver** (`vendor/blackhole-driver/`, GPL-3.0) shipped as *Soundpad Virtual Mic*.

## Architecture Map

| Path | Responsibility |
|---|---|
| `src/audio/mixer.rs` | Lock-free real-time mixer executed inside CoreAudio callbacks |
| `src/audio/player.rs` | Thread-safe playback controller (queue, overlap, loop/playlist modes, volume/mute) |
| `src/audio/engine.rs` | Main-thread `cpal` stream lifecycle (Speakers, VirtualMic, live Mic input) |
| `src/audio/routing.rs` | CoreAudio active input-client inspection & anti-duplication mic passthrough policy |
| `src/audio/decode.rs` | Symphonia audio decoding to compact `i16` PCM (mono stays mono; clips >10 s stream) |
| `src/audio/stream.rs` | Background ring-buffered streaming decoder (`HEAD_SECS = 1.5`, `RING_SECS = 2.0`) |
| `src/core.rs` | UI-independent app core: library, playlists, settings, devices, hotkeys, driver jobs |
| `src/ffi.rs` | Panic-safe `extern "C"` ABI (JSON `Command`/`StateView` + `SPPlayback` struct) |
| `src/hotkeys.rs` | Global Carbon hotkeys (no Accessibility permission required) |
| `src/virtual_mic.rs` | Detection, install/uninstall of `SoundpadVirtualMic.driver` |
| `src/library.rs` | Atomic `soundpad.json` persistence (backs up damaged configs) + background decoder pool |
| `macos/Sources/` | SwiftUI frontend (`Store.swift`, `ContentView.swift`, `SoundGrid.swift`, `PlayerBar.swift`, `SettingsView.swift`, `Localization.swift`, `Downloader.swift`, `Updater.swift`, etc.) |
| `macos/Localization/` | 40 languages: `keys.json` (English) + 39 `<lang>.json` files |
| `vendor/blackhole-driver/` | Vendored BlackHole HAL driver built as two devices: `Soundpad Virtual Mic` (record-only) and `Soundpad Virtual Mic Feed` (play-only) |
| `tests/` | Rust integration tests (`realtime.rs`, `stream.rs`, `decode.rs`) + C driver harness (`driver/harness.c`) |
| `macos/Tests/SwiftTests.swift` | Swift unit tests compiled against app sources (minus `SoundpadApp.swift`) + `libsoundpad.a` |

## Non-Negotiable Invariants

1. **Real-time audio thread safety (`src/audio/mixer.rs`):**
   - Zero heap allocations, zero deallocations, zero locks, zero I/O or syscalls inside `Mixer::render`.
   - Hand finished/replaced `SoundRef`, `Box<StreamReader>`, and `Box<MicInput>` back through the lock-free `garbage` ring buffer to be dropped off the audio thread.
   - Always verify with `cargo test --release --test realtime -- --nocapture`.
2. **On-demand mic passthrough & anti-duplication (`src/audio/routing.rs`, `src/core.rs`):**
   - Only open the physical microphone when at least one *other* process is actively recording from the virtual mic's recording side (`Soundpad Virtual Mic` for `Soundpad Virtual Mic Feed`, or the chosen loopback device).
   - Suspend passthrough (`DuplicateRisk`) if any active listener on the virtual mic (or another process in the same app bundle family, or an expanded Aggregate / `VoiceProcessingIO` device) is *also* recording directly from the physical microphone.
   - Never open a virtual/loopback device or play-only output as a feedback/passthrough pair (`BlockedFeedback` / `NoRecordingSide`).
3. **macOS microphone permission privacy (`src/core.rs`):**
   - Never call `engine::input_devices()`, `engine::default_input_id()`, or open an input stream while `settings.input_device` is `None`. Querying input devices triggers the macOS microphone permission prompt.
4. **Never auto-select third-party loopbacks (`src/virtual_mic.rs`):**
   - `auto_mic_device` only auto-selects Soundpad Virtual Mic, never BlackHole/Loopback/etc., to avoid leaking audio into OBS or other apps.
5. **FFI boundary rules (`src/ffi.rs`, `macos/Bridge/soundpad.h`, `macos/Sources/Store.swift`):**
   - Every `extern "C"` function must catch panics (`guard(...)`).
   - All `sp_core_*` calls except the `SPWakeFn` callback must run on the main thread; `Store.start()` must run after `applicationDidFinishLaunching`.
   - Every non-null `char *` returned from Rust must be freed with `sp_string_free`.
   - Keep `Settings` and `SavedState` JSON backwards-compatible (`#[serde(default)]`).
6. **Localization completeness (`macos/Localization/`, `macos/Sources/Localization.swift`):**
   - `python3 scripts/localize.py --check` must pass across all 39 language files.
   - Avoid adding new user-facing strings unless needed; if added, update `keys.json`, all 39 `<lang>.json` files, and `Localization.swift` (for Rust messages).
7. **License boundary:**
   - App code is MIT; changes in `vendor/blackhole-driver/` stay GPL-3.0.

## Common Commands

```sh
# Full CI check suite (fmt, clippy -D warnings, Rust tests, Swift tests, l10n, driver harness, bash -n)
scripts/check.sh --all

# Individual test suites
cargo test --release
cargo test --release --test realtime -- --nocapture
scripts/test_swift.sh
scripts/test_driver.sh
python3 scripts/localize.py --check

# Build app bundle & run safely isolated from the user's real library/audio
scripts/bundle.sh
SOUNDPAD_CONFIG=/tmp/test-soundpad.json SOUNDPAD_MUTE=1 open dist/Soundpad.app

# Hardware self-test (quit running Soundpad first)
cargo run --release -- --selftest
cargo run --release -- --selftest --with-mic
```

## Project Skills (`.skills/`)

Read the relevant skill before making non-trivial changes in its area:

- [`.skills/audio-realtime/SKILL.md`](.skills/audio-realtime/SKILL.md) — real-time mixer rules, CoreAudio mic routing / anti-duplication, streaming decoder, BlackHole HAL driver, and `--selftest`.
- [`.skills/swift-rust-ffi/SKILL.md`](.skills/swift-rust-ffi/SKILL.md) — C ABI contract, JSON `Command`/`StateView`, `Store.swift`, and Swift unit testing.
- [`.skills/localization/SKILL.md`](.skills/localization/SKILL.md) — 40-language JSON catalog rules, `Localization.swift` core templates, and `localize.py --check`.
- [`.skills/release-and-qa/SKILL.md`](.skills/release-and-qa/SKILL.md) — full QA checklist, Rust/Swift LLVM coverage commands, bundling, signing, and release flow.
- [`.skills/run-workflow/SKILL.md`](.skills/run-workflow/SKILL.md) — orchestrating multi-agent Python workflows when a task fans out across many independent pieces.

## Knowledge Graph (`graphify-out/`)

- A local Graphify knowledge graph lives in `graphify-out/` (gitignored).
- Use `graphify-out/GRAPH_REPORT.md` or graphify queries for cross-cutting architecture questions; skip it for quick single-file lookups where `grep` or direct file reads are faster.
- After adding/removing modules or making major architectural changes, run an incremental `/graphify --update` to keep `graphify-out/` in sync.
