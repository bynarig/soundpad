import type { InstallGuideCopy } from './types';

export const EN_INSTALL_GUIDE: InstallGuideCopy = {
  easyHeading: 'Fastest way: install with 1 command (no macOS warning popup)',
  easySubtitle:
    'Never used Terminal before? No problem—just follow these 3 clicks. It takes 30 seconds and skips the macOS "Not Opened" warning completely.',
  terminalSteps: [
    'Press ⌘ + Space on your keyboard to open Spotlight Search.',
    'Type Terminal and press Return (Enter) — a small text window will open.',
    'Click a command below to select it, copy it (⌘C), paste it into Terminal (⌘V), and press Return.',
  ],
  curlLabel: 'Option A — Works on every Mac immediately (recommended for beginners)',
  curlHint:
    'Downloads the official Soundpad zip from GitHub, verifies its SHA-256 fingerprint, and installs Soundpad into Applications. Nothing extra needed.',
  viewScriptLink: 'Read the installer script first',
  brewLabel: 'Option B — Install via Homebrew Cask',
  brewHint:
    'If you already use Homebrew (the popular Mac app manager), run this command in Terminal. Homebrew checks SHA-256 automatically and installs Soundpad cleanly.',
  brewNewSummary: "Don't have Homebrew yet? Click here for 1-step setup",
  brewNewBody:
    'Homebrew is a free, trusted app manager for macOS (brew.sh). To install it first, paste the official command below into Terminal, press Return, and enter your Mac password when asked (characters stay invisible while typing—that is normal). Then run the Soundpad Homebrew command above. Or simply use Option A above—it needs nothing pre-installed!',
  viewCaskLink: 'Inspect the Homebrew Cask recipe',
  trustHeading: 'Is this safe? Will I download a virus?',
  trustPoints: [
    {
      label: 'Why Apple shows a warning on the .zip file:',
      body: 'Apple charges developers $99/year for a notarization badge. Soundpad is a 100% free open-source project, so macOS shows that generic warning for every free independent app—not because it found a virus.',
    },
    {
      label: 'Checked by 66+ antivirus engines:',
      body: 'Every release is scanned automatically by ClamAV and VirusTotal (0/66 detections) before publishing, with a public report link right under the Download button.',
    },
    {
      label: 'Automatic SHA-256 security check:',
      body: 'Both Option A and Homebrew mathematically verify the official SHA-256 fingerprint of the file before installing. If even a single byte was altered, installation stops immediately.',
    },
    {
      label: '100% open & readable:',
      body: 'Soundpad’s entire source code, the short install.sh script, and the Homebrew Cask are plain text on GitHub that anyone can read before running.',
    },
  ],
  manualHeading: 'Or download and install the .zip manually',
};
