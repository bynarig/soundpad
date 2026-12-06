#!/usr/bin/env bash
# Generate or update Casks/soundpad.rb for the Homebrew tap (bynarig/homebrew-tap).
#
# Usage:
#   scripts/update_homebrew_cask.sh <version> <sha256> [output_file]
#
# Example:
#   scripts/update_homebrew_cask.sh 0.4.3 5d4621315887... /path/to/homebrew-tap/Casks/soundpad.rb
set -euo pipefail

VERSION="${1:?usage: update_homebrew_cask.sh <version> <sha256> [output_file]}"
SHA256="${2:?usage: update_homebrew_cask.sh <version> <sha256> [output_file]}"
OUT="${3:--}"

VERSION="${VERSION#v}"
SHA256="$(printf '%s' "$SHA256" | tr '[:upper:]' '[:lower:]')"
[[ "$SHA256" =~ ^[0-9a-f]{64}$ ]] || { echo "Invalid SHA-256: $SHA256" >&2; exit 1; }

CONTENT="$(cat <<RUBY
cask "soundpad" do
  version "${VERSION}"
  sha256 "${SHA256}"

  url "https://github.com/bynarig/soundpad/releases/download/v#{version}/Soundpad-#{version}.zip"
  name "Soundpad"
  desc "Free, open-source soundboard for Mac with a built-in virtual microphone"
  homepage "https://soundpad.bynarig.stream/"

  livecheck do
    url :url
    strategy :github_latest
  end

  auto_updates true
  depends_on macos: :tahoe

  app "Soundpad.app"

  postflight_steps do
    run "/usr/bin/xattr", args: ["-dr", "com.apple.quarantine", "{{appdir}}/Soundpad.app"]
  end

  zap trash: [
    "~/Library/Application Support/Soundpad",
    "~/Library/Caches/dev.soundpad.mac",
    "~/Library/Preferences/dev.soundpad.mac.plist",
  ]
end
RUBY
)"

if [[ "$OUT" == "-" ]]; then
  printf '%s\n' "$CONTENT"
else
  mkdir -p "$(dirname "$OUT")"
  printf '%s\n' "$CONTENT" > "$OUT"
  echo "Wrote $OUT (v${VERSION})"
fi
