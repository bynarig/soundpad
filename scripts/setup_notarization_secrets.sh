#!/usr/bin/env bash
# One-time helper: upload Apple Developer ID signing & notarization secrets
# (and optional Homebrew tap token) to GitHub Actions for bynarig/soundpad.
#
# Prerequisites (once you have an Apple Developer Program account):
#   1. In Xcode -> Settings -> Accounts -> Manage Certificates -> "+" ->
#      "Developer ID Application".
#   2. Export that certificate + private key from Keychain Access as a .p12 file.
#   3. Create an App-Specific Password at https://account.apple.com -> Sign-In & Security.
#   4. Run: scripts/setup_notarization_secrets.sh /path/to/DeveloperID.p12
#
# Secrets configured:
#   APPLE_DEVELOPER_CERT_P12       base64-encoded Developer ID Application .p12
#   APPLE_DEVELOPER_CERT_PASSWORD  password protecting the .p12 export
#   APPLE_ID                       Apple account email
#   APPLE_TEAM_ID                  10-character Apple Developer Team ID
#   APPLE_APP_SPECIFIC_PASSWORD    app-specific password for xcrun notarytool
#   HOMEBREW_TAP_TOKEN             (optional) GitHub PAT with repo write to bynarig/homebrew-tap
set -euo pipefail
cd "$(dirname "$0")/.."

REPO=$(python3 -c "import json;print(json.load(open('macos/Updates.json'))['repo'])")
P12="${1:-}"

if [[ -n "$P12" ]]; then
  [[ -f "$P12" ]] || { echo "File not found: $P12" >&2; exit 1; }
  read -r -s -p "Password for ${P12}: " P12_PASS; echo
  read -r -p "Apple ID (email): " APPLE_ID
  read -r -p "Apple Team ID (10 chars, e.g. AB12CD34EF): " APPLE_TEAM_ID
  read -r -s -p "Apple App-Specific Password (xxxx-xxxx-xxxx-xxxx): " APPLE_APP_PASS; echo

  echo "Uploading Apple Developer ID & notarization secrets to ${REPO}…"
  base64 -i "$P12" | gh secret set APPLE_DEVELOPER_CERT_P12 --repo "$REPO"
  printf '%s' "$P12_PASS" | gh secret set APPLE_DEVELOPER_CERT_PASSWORD --repo "$REPO"
  printf '%s' "$APPLE_ID" | gh secret set APPLE_ID --repo "$REPO"
  printf '%s' "$APPLE_TEAM_ID" | gh secret set APPLE_TEAM_ID --repo "$REPO"
  printf '%s' "$APPLE_APP_PASS" | gh secret set APPLE_APP_SPECIFIC_PASSWORD --repo "$REPO"
  unset P12_PASS APPLE_APP_PASS
  echo "Apple notarization secrets stored. The next tag release will sign & notarize automatically."
else
  echo "Tip: pass /path/to/DeveloperID.p12 to upload Apple Developer ID secrets."
fi

echo
echo "Optional: to auto-update bynarig/homebrew-tap on every release, create a fine-grained"
echo "GitHub token with Contents: Read & Write on bynarig/homebrew-tap."
read -r -s -p "HOMEBREW_TAP_TOKEN (Enter to skip): " TAP_TOKEN; echo
if [[ -n "$TAP_TOKEN" ]]; then
  printf '%s' "$TAP_TOKEN" | gh secret set HOMEBREW_TAP_TOKEN --repo "$REPO"
  unset TAP_TOKEN
  echo "HOMEBREW_TAP_TOKEN stored."
fi

echo
echo "Current secrets in ${REPO}:"
gh secret list --repo "$REPO"
