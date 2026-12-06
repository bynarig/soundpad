---
name: audio-realtime
description: Real-time audio engine, mixer, CoreAudio routing/passthrough, and BlackHole-based virtual mic driver rules for Soundpad. Use when modifying `src/audio/`, `src/virtual_mic.rs`, `src/selftest.rs`, `vendor/blackhole-driver/`, or `tests/{realtime,stream,decode,driver}`.
---

# Soundpad Real-Time Audio & Virtual Mic Routing

## Real-Time Callback Invariants (`src/audio/mixer.rs`, `src/audio/engine.rs`)

Everything called inside `Mixer::render` and the cpal output/input callbacks runs on a CoreAudio real-time thread:

1. **Zero allocations and zero deallocations.** Never allocate (`Vec::push`, `String`, `Box::new`) or drop heap-owned values (`Arc<SoundData>`, `Box<StreamReader>`, `Box<MicInput>`) inside `Mixer::render`.
2. **Garbage handoff.** Send finished/replaced `SoundRef`, `Box<StreamReader>`, and `Box<MicInput>` back through the lock-free `garbage` ring buffer so the main thread frees them in `MixerHandle::collect_garbage()`.
3. **Zero locks, zero I/O, zero syscalls.** Commands arrive via lock-free SPSC `HeapRb` queues; parameters (`OutputParams`) and metrics (`OutputStatus`) use `Ordering::Relaxed` atomics.
4. **Pre-allocate before sending.** Creating a `StreamReader` (`stream::open`), `MicInput::new`, or voice data happens on the control thread (`Command::play_with`, `Command::seek`).
5. **Enforce with `tests/realtime.rs`.** Always run:
   ```sh
   cargo test --release --test realtime -- --nocapture
   ```
   `CountingAlloc` asserts **0 allocations** during steady rendering, voice stealing, mic swaps, streaming, and seeking.

## On-Demand Mic Passthrough & Anti-Duplication (`src/audio/routing.rs`, `src/core.rs`)

When "Mix in my microphone" is enabled, Soundpad mixes the physical microphone into the virtual mic output (`Soundpad Virtual Mic Feed` or third-party loopback like BlackHole). Unconditional capture causes echo/voice doubling and unnecessary hardware buffer-size changes when chat apps use a regular microphone directly.

### Core rules

- **On-demand capture:** Only open the physical microphone when at least one **other** process (excluding Soundpad's own PID) is actively recording from the virtual mic's recording side (`Soundpad Virtual Mic` for `Soundpad Virtual Mic Feed`, or the loopback device itself).
- **Anti-duplication guard:** If any active listener on the virtual mic — or another process in the same app bundle family (e.g. Electron helper `com.hnc.Discord.helper` + `com.hnc.Discord`) — is **also** recording from the physical microphone (directly or via a macOS Aggregate / `VoiceProcessingIO` device), suspend passthrough (`PassthroughDecision::DuplicateRisk`).
- **Feedback loop guard:** Never open a virtual/loopback device or the virtual mic output itself as the physical input (`PassthroughDecision::BlockedFeedback`, `DeviceInfo::looks_virtual()` + CoreAudio transport type `'virt'` / `'grup'`).
- **Play-only output guard:** If the user selects a play-only output (e.g. Speakers) as Virtual Mic, there is no recording side (`PassthroughDecision::NoRecordingSide`) — never open mic passthrough into speakers.
- **Privacy / permission invariant:** `Core::refresh_device_lists()` and `Core::tick()` must **never** call `engine::input_devices()`, `engine::default_input_id()`, or open an input stream when `settings.input_device` is `None`. Querying input devices triggers the macOS microphone permission prompt.

### CoreAudio macOS 26 API notes

- `cpal` macOS device IDs use the format `"coreaudio:<DeviceUID>"`; strip the prefix via `routing::device_uid_from_id`.
- Query active input clients via `kAudioHardwarePropertyProcessObjectList`, `kAudioProcessPropertyPID`, `kAudioProcessPropertyIsRunningInput`, `kAudioProcessPropertyBundleID`, and `kAudioProcessPropertyDevices` (`kAudioObjectPropertyScopeInput`).
- Expand aggregate devices (`kAudioDeviceTransportTypeAggregate`) via `kAudioAggregateDevicePropertyActiveSubDeviceList`, keeping only sub-devices that have input streams (`kAudioDevicePropertyStreams` on `ScopeInput`).
- Fallback if process-list query fails: `kAudioDevicePropertyDeviceIsRunningSomewhere` on the recording-side device.

## Streaming & Decoding (`src/audio/decode.rs`, `src/audio/stream.rs`)

- Storage format: 16-bit PCM (`i16`); mono stays mono (`channels == 1`), everything else stereo interleaved.
- Clips `<= STREAM_MIN_SECS` (10 s) decode fully into memory.
- Longer clips keep `HEAD_SECS` (1.5 s) in memory and stream the rest from disk via a background thread (`RING_SECS = 2.0`, `WINDOW_FRAMES = 4096`).
- Near seeks (`<= 15 s`) decode and discard for bit-exactness; far seeks jump via `FormatReader::seek`.

## Virtual Mic Driver (`vendor/blackhole-driver/`, `src/virtual_mic.rs`)

- Vendored BlackHole (GPL-3.0) built as **two separate devices**:
  - `Soundpad Virtual Mic` (record-only, what Discord/Zoom/Teams select)
  - `Soundpad Virtual Mic Feed` (play-only, what Soundpad plays into; avoids triggering macOS mic permission when only playing sounds)
- Never auto-select BlackHole or other third-party loopbacks (`virtual_mic::auto_mic_device` only picks Soundpad Virtual Mic) so audio never leaks into OBS or other apps.
- Build and test driver without installing:
  ```sh
  scripts/build_driver.sh
  scripts/test_driver.sh
  ```
- End-to-end silent hardware verification (quit running Soundpad first):
  ```sh
  cargo run --release -- --selftest
  cargo run --release -- --selftest --with-mic
  ```
