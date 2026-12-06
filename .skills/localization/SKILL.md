---
name: localization
description: 40-language JSON localization workflow, Rust core message templates, and validation rules for Soundpad. Use when adding, modifying, or reviewing UI strings in `macos/Sources/`, `macos/Localization/`, or `src/core.rs` notifications/errors.
---

# Soundpad Localization Workflow

Soundpad ships in **40 languages** (English `en` in `keys.json` + 39 `<lang>.json` files in `macos/Localization/`).

## How Strings Work

1. **SwiftUI views:** Use plain string literals (`Text("…")`, `Button("…")`, `Label("…", …)`).
2. **Non-view Swift code:** Use `String(localized: "…")`.
3. **Rust core messages (`src/core.rs`, `src/hotkeys.rs`, `src/audio/engine.rs`):**
   - Rust emits English strings via `Core::notify(...)` or `Err(...)`.
   - `macos/Sources/Localization.swift` maps them via:
     - `coreFixedMessages` (exact strings)
     - `coreTemplates` (strings with `%@` placeholders matched via regex and re-formatted with the localized template)
4. **JSON catalogs (`macos/Localization/`):**
   - `keys.json`: maps short key IDs -> English source string.
   - `<lang>.json` (e.g. `uk.json`, `de.json`, `ja.json`): maps the exact same key IDs -> translated string.

## Invariants Enforced by `scripts/localize.py --check`

Every language file MUST match `keys.json` on:
- Exact set of keys (no missing keys, no extra keys).
- Exact placeholder sequence (`%@`, `%lld`, positional variants).
- Exact `**bold**` markdown marker counts and `\n` newline counts.
- Brand names **Soundpad** and **Soundpad Virtual Mic** kept in English.

## Adding or Changing a User-Facing String

1. Avoid introducing new user-facing strings unnecessarily if existing behavior or silent/automatic handling is cleaner.
2. When adding a new string:
   - Add the string in Swift (or in `coreFixedMessages` / `coreTemplates` in `macos/Sources/Localization.swift` if it comes from Rust).
   - Add the new key ID and English string to `macos/Localization/keys.json`.
   - Add the translation for that key ID to **all 39** `macos/Localization/<lang>.json` files.
3. Validate before finishing:
   ```sh
   python3 scripts/localize.py --check
   ```
   Expected output: `OK: 39 languages, <N> strings`.
4. To inspect localized strings emitted by `swiftc`:
   ```sh
   swiftc -parse-as-library -target "$(uname -m)-apple-macos26.0" \
     -import-objc-header macos/Bridge/soundpad.h \
     macos/Sources/*.swift \
     -emit-localized-strings -emit-localized-strings-path /tmp/soundpad-strings \
     -typecheck
   ```
