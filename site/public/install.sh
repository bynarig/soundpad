#!/usr/bin/env bash
# ==============================================================================
# Soundpad for Mac — Transparent, SHA-256 Verified Installer
# ==============================================================================
# Source code: https://github.com/bynarig/soundpad
# This script: https://soundpad.bynarig.stream/install.sh
#
# What this script does (and NOTHING else):
#   1. Checks that you are on macOS.
#   2. Queries the official GitHub Releases API for bynarig/soundpad.
#   3. Downloads the latest Soundpad-X.Y.Z.zip into a temporary folder.
#   4. Verifies its SHA-256 cryptographic fingerprint against GitHub's checksum.
#      (If even 1 byte does not match, installation stops immediately.)
#   5. Extracts Soundpad.app, clears macOS's download quarantine flag, and moves
#      it into /Applications/Soundpad.app.
#
# No telemetry, no background services, no third-party servers.
# ==============================================================================
set -euo pipefail

REPO="bynarig/soundpad"
API_URL="https://api.github.com/repos/${REPO}/releases/latest"
APP_DIR="${SOUNDPAD_APP_DIR:-/Applications}"

bold() { printf '\033[1m%s\033[0m\n' "$*"; }
info() { printf '▸ %s\n' "$*"; }
ok()   { printf '✓ %s\n' "$*"; }
err()  { printf '✗ %s\n' "$*" >&2; exit 1; }

[[ "$(uname -s)" == "Darwin" ]] || err "This installer is for macOS only."

bold "Installing Soundpad for Mac…"
info "Checking latest official release from github.com/${REPO}…"

RELEASE_JSON="$(/usr/bin/curl -fsSL \
  -H "Accept: application/vnd.github+json" \
  -H "User-Agent: soundpad-installer" \
  "$API_URL")" || err "Could not reach GitHub. Check your internet connection and try again."

# Parse release metadata using built-in macOS JavaScriptCore (no Xcode/Python needed).
METADATA="$(printf '%s' "$RELEASE_JSON" | /usr/bin/osascript -l JavaScript -e '
ObjC.import("Foundation");
const data = $.NSFileHandle.fileHandleWithStandardInput.readDataToEndOfFile;
const text = $.NSString.alloc.initWithDataEncoding(data, $.NSUTF8StringEncoding).js;
const rel = JSON.parse(text);
const zip = (rel.assets || []).find(a => /\.zip$/i.test(a.name || ""));
let sha = "";
if (zip && typeof zip.digest === "string" && zip.digest.startsWith("sha256:")) {
  sha = zip.digest.slice(7).toLowerCase();
} else {
  const m = /<!-- virus-scan: (\{.*?\}) -->/.exec(rel.body || "");
  if (m) sha = (JSON.parse(m[1]).sha256 || "").toLowerCase();
}
[rel.tag_name || "", zip ? zip.name : "", zip ? zip.browser_download_url : "", sha].join("\t");
')"

IFS=$'\t' read -r TAG ASSET_NAME DOWNLOAD_URL EXPECTED_SHA <<< "$METADATA"

[[ -n "$TAG" && -n "$ASSET_NAME" && -n "$DOWNLOAD_URL" ]] \
  || err "Could not find a Soundpad .zip asset in the latest GitHub release."

case "$DOWNLOAD_URL" in
  "https://github.com/${REPO}/releases/download/"*) ;;
  *) err "Refusing unexpected download URL: $DOWNLOAD_URL" ;;
esac

[[ "$EXPECTED_SHA" =~ ^[0-9a-f]{64}$ ]] \
  || err "Missing or invalid official SHA-256 checksum for ${ASSET_NAME}; aborting for safety."

TMP_DIR="$(/usr/bin/mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT
ZIP_PATH="${TMP_DIR}/${ASSET_NAME}"

info "Downloading ${ASSET_NAME} (${TAG})…"
/usr/bin/curl -fL --progress-bar "$DOWNLOAD_URL" -o "$ZIP_PATH"

info "Verifying SHA-256 checksum…"
ACTUAL_SHA="$(/usr/bin/shasum -a 256 "$ZIP_PATH" | /usr/bin/awk '{print tolower($1)}')"
if [[ "$ACTUAL_SHA" != "$EXPECTED_SHA" ]]; then
  err "SHA-256 mismatch! Expected ${EXPECTED_SHA}, got ${ACTUAL_SHA}. Aborting."
fi
ok "SHA-256 verified: ${ACTUAL_SHA}"
info "VirusTotal report: https://www.virustotal.com/gui/file/${ACTUAL_SHA}"

info "Extracting Soundpad.app…"
/usr/bin/ditto -x -k "$ZIP_PATH" "${TMP_DIR}/extracted"
[[ -x "${TMP_DIR}/extracted/Soundpad.app/Contents/MacOS/Soundpad" ]] \
  || err "Archive did not contain a valid Soundpad.app bundle."

# Clear any download quarantine flag so macOS does not show a false-positive warning.
/usr/bin/xattr -dr com.apple.quarantine "${TMP_DIR}/extracted/Soundpad.app" 2>/dev/null || true

DEST="${APP_DIR}/Soundpad.app"
info "Installing to ${DEST}…"
if [[ -w "$APP_DIR" ]]; then
  rm -rf "$DEST"
  mv "${TMP_DIR}/extracted/Soundpad.app" "$DEST"
else
  info "Administrator password needed to write into ${APP_DIR}:"
  sudo rm -rf "$DEST"
  sudo mv "${TMP_DIR}/extracted/Soundpad.app" "$DEST"
fi

echo
ok "Soundpad ${TAG} installed to ${DEST}"
echo "  Open it from Applications or press ⌘ Space, type Soundpad, and hit Return."
