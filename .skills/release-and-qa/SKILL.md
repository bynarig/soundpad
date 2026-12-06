---
name: release-and-qa
description: Full QA checklist, LLVM source-based code coverage (Rust & Swift), app bundling, code signing, and release workflow for Soundpad. Use when running verification, checking test coverage, building `dist/Soundpad.app`, or preparing releases.
---

# Soundpad QA, Coverage & Release Workflow

## Full Pre-PR / Pre-Release Verification

Run the exact same suite CI (`.github/workflows/ci.yml`) executes:

```sh
scripts/check.sh --all
```

This runs:
1. `cargo fmt --check`
2. `cargo clippy --release --all-targets --quiet -- -D warnings`
3. `cargo test --release --quiet` (unit tests + `tests/decode.rs`, `tests/realtime.rs`, `tests/stream.rs`)
4. `scripts/test_swift.sh` (compiles Swift sources + `macos/Tests/SwiftTests.swift` against `libsoundpad.a`)
5. `python3 scripts/localize.py --check` (all 39 languages × all keys)
6. `scripts/test_driver.sh` (builds `SoundpadVirtualMic.driver` and runs `tests/driver/harness.c`)
7. `bash -n scripts/*.sh .githooks/*`

For quick staged-file checks (also installed by `scripts/setup_hooks.sh`):
```sh
scripts/check.sh
```

## LLVM Source-Based Code Coverage (No Extra Crates Required)

Rust and Swift use different LLVM versions (e.g. `rustc` profraw v11 vs Xcode Apple LLVM profraw v10), so use `rustup`'s `llvm-tools` for Rust and `xcrun` for Swift.

### Rust Coverage
First ensure `llvm-tools` is installed once: `rustup component add llvm-tools`.
Note: `Cargo.toml` sets `strip = true` in `[profile.release]`. Pass `CARGO_PROFILE_RELEASE_STRIP=none` when collecting coverage on `--release`, and isolate build artifacts under `target/coverage/` so normal builds aren't polluted.
(Note: `tests/stream.rs` runs at ~35× real-time and may occasionally trip its timing assertion under heavy coverage instrumentation; use `--no-fail-fast` when gathering coverage, and always verify clean pass via `cargo test --release` without instrumentation.)

```sh
rm -rf target/coverage/rust-prof target/coverage/rust.profdata
mkdir -p target/coverage/rust-prof

CARGO_PROFILE_RELEASE_STRIP=none \
RUSTFLAGS="-C instrument-coverage" \
LLVM_PROFILE_FILE="$(pwd)/target/coverage/rust-prof/soundpad-%p-%m.profraw" \
CARGO_TARGET_DIR="$(pwd)/target/coverage/rust-target" \
cargo test --release --no-fail-fast

LLVM_BIN="$(rustc --print sysroot)/lib/rustlib/$(rustc -vV | awk '/host:/ {print $2}')/bin"
"$LLVM_BIN/llvm-profdata" merge -sparse target/coverage/rust-prof/*.profraw -o target/coverage/rust.profdata

RUST_BINS=()
for f in target/coverage/rust-target/release/deps/{soundpad,decode,realtime,stream}-*; do
  [[ -f "$f" && -x "$f" && "$f" != *.d && "$f" != *.dSYM ]] && RUST_BINS+=(-object "$f")
done

"$LLVM_BIN/llvm-cov" report "${RUST_BINS[@]}" \
  --instr-profile=target/coverage/rust.profdata \
  --ignore-filename-regex='(/.cargo/registry|/.rustup/|/rustc/|/tests/)'
```

### Swift Coverage
```sh
mkdir -p target/coverage/swift
cargo build --release --lib
SOURCES=()
for f in macos/Sources/*.swift; do
  [[ "$(basename "$f")" == "SoundpadApp.swift" ]] || SOURCES+=("$f")
done

swiftc -parse-as-library -target "$(uname -m)-apple-macos26.0" \
  -profile-generate -profile-coverage-mapping \
  -import-objc-header macos/Bridge/soundpad.h \
  "${SOURCES[@]}" macos/Tests/*.swift \
  target/release/libsoundpad.a \
  -framework AppKit -framework SwiftUI -framework Carbon -framework CoreGraphics \
  -framework CoreAudio -framework AudioToolbox -framework Foundation -liconv \
  -o target/coverage/swift/SwiftTests

LLVM_PROFILE_FILE="$(pwd)/target/coverage/swift/swift.profraw" target/coverage/swift/SwiftTests
xcrun llvm-profdata merge -sparse target/coverage/swift/swift.profraw -o target/coverage/swift/swift.profdata
xcrun llvm-cov report target/coverage/swift/SwiftTests \
  --instr-profile=target/coverage/swift/swift.profdata \
  --ignore-filename-regex='(Tests/SwiftTests\.swift)' \
  --summary-only
```

## Bundling & Safe Local Testing

```sh
scripts/bundle.sh              # builds dist/Soundpad.app (host arch)
scripts/bundle.sh --universal  # arm64 + x86_64
scripts/bundle.sh --install    # also copies to /Applications
```

Isolate test runs from the user's real library and audio:
```sh
SOUNDPAD_CONFIG=/tmp/test-soundpad.json SOUNDPAD_MUTE=1 open dist/Soundpad.app
SOUNDPAD_LOG=1 SOUNDPAD_TRACE=1 dist/Soundpad.app/Contents/MacOS/Soundpad
```

## Release Flow

- Standard CI release: `scripts/new_release.sh X.Y.Z "Summary" [notes.md]` (bumps `Cargo.toml`, commits, tags `vX.Y.Z`, pushes to trigger `.github/workflows/release.yml` with universal build, code signing, Ed25519 appcast signature, ClamAV + VirusTotal virus scan).
- Never commit `~/.config/soundpad/update_signing_key` or `codesign.keychain-db`.
