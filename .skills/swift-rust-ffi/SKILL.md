---
name: swift-rust-ffi
description: C ABI bridge, JSON command/state contract, and SwiftUI Store architecture for Soundpad. Use when editing `macos/Bridge/soundpad.h`, `src/ffi.rs`, `src/core.rs` (`Command`/`StateView`), or `macos/Sources/*.swift`.
---

# Soundpad Swift ↔ Rust FFI & UI Architecture

## Layer Boundaries

- **Rust Core (`src/core.rs`, `src/ffi.rs`)** owns library persistence, playlists, settings, audio devices, hotkeys, driver install/uninstall, and playback engine.
- **C ABI (`macos/Bridge/soundpad.h`)** is intentionally minimal:
  - `sp_core_new` / `sp_core_free`
  - `sp_core_tick` (polled at 4 Hz from `Store.tick()`)
  - `sp_core_state` (returns heap-allocated JSON string — caller MUST free with `sp_string_free`)
  - `sp_core_command` (takes JSON command, returns `NULL` on success or heap-allocated error string — caller MUST free with `sp_string_free`)
  - `sp_core_playback` (plain C struct `SPPlayback` polled at 30 Hz only while playing)
  - `sp_cli_main` (handles `--selftest`, `--install-virtual-mic`, etc. before launching GUI)
- **SwiftUI Frontend (`macos/Sources/`)** targets **macOS 26.0+** (Liquid Glass), built directly with `swiftc` (no Xcode project).

## Strict FFI Rules

1. **Panic safety:** Every `extern "C"` function in `src/ffi.rs` must wrap its body in `guard(...)` (`catch_unwind`) so Rust panics never unwind across the C ABI into Swift.
2. **Main thread rule:** `sp_core_new`, `sp_core_tick`, `sp_core_state`, `sp_core_command`, and `sp_core_free` must be called on the main thread (Carbon global hotkeys require it). Only the `SPWakeFn` callback is invoked from background threads, and Swift immediately coalesces it onto `DispatchQueue.main`.
3. **Startup ordering:** `Store.start()` must run **after** `NSApplication` finishes launching (`applicationDidFinishLaunching`), otherwise Carbon hotkey registration breaks SwiftUI startup.
4. **Memory ownership:** Any non-null `char *` returned by `sp_core_state` or `sp_core_command` must be freed via `sp_string_free`.
5. **JSON contract (`snake_case` ↔ `camelCase`):**
   - Rust `Command` uses `#[serde(tag = "cmd", rename_all = "snake_case")]`.
   - Rust `StateView` serializes `snake_case`; Swift `Store.decoder` uses `.convertFromSnakeCase`.
   - When adding a field to `StateView` / `Settings`, keep Rust `#[serde(default)]` for backwards compatibility with existing `soundpad.json` files and update the matching Swift `Decodable` struct in `macos/Sources/Store.swift` (plus decoding tests in `macos/Tests/SwiftTests.swift`).
6. **Playback quantization:** Keep fast-changing values (`elapsed`, `fraction`, `level`, `peakHold`) in `PlaybackModel` (separate from `Store.state`) and quantized so SwiftUI only redraws on visible changes.

## Localization of Core Messages

Errors and notifications returned from Rust (`Command` errors or `StateView.messages`) arrive in English and are translated in `macos/Sources/Localization.swift` (`localizeCoreMessage`). If you add or change a user-facing Rust message, update `Localization.swift` and all 40 JSON files in `macos/Localization/` (see `.skills/localization/SKILL.md`).

## Verification

Whenever you edit `src/ffi.rs`, `macos/Bridge/soundpad.h`, `src/core.rs` serialization, or `macos/Sources/*.swift`:

```sh
scripts/test_swift.sh
cargo test --release --lib core::tests
```

Note: `scripts/test_swift.sh` compiles all `macos/Sources/*.swift` except `SoundpadApp.swift`, links `target/release/libsoundpad.a`, and runs `macos/Tests/SwiftTests.swift`.
