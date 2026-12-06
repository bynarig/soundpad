# Soundpad for macOS

[![CI](https://github.com/bynarig/soundpad/actions/workflows/ci.yml/badge.svg)](https://github.com/bynarig/soundpad/actions/workflows/ci.yml)

**Play sounds into Discord, Zoom, Teams and games, and hear them yourself, with one key press.**

Soundpad is a free soundboard for Mac. Add your sound clips and music, give them keyboard
shortcuts, and play them in voice chats as if they came from your microphone. Your friends
hear the sounds *and* your voice.

[**⬇ Download the latest version**](https://github.com/bynarig/soundpad/releases/latest) · [Website](https://soundpad.bynarig.stream/)

Requires macOS 26 or later. Works on both Apple silicon and Intel Macs.

![Soundpad in icon view: sounds as album covers with their hotkeys, playlists in the sidebar and the player bar playing a track](docs/screenshots/icons-1950.webp)

<table>
  <tr>
    <td width="62%"><img src="docs/screenshots/list-1950.webp" alt="List view with sorting and filters"></td>
    <td width="38%"><img src="docs/screenshots/settings-1040.webp" alt="Settings: speakers, virtual microphone, mic mix and playback"></td>
  </tr>
  <tr>
    <td align="center">List view with sorting and filters</td>
    <td align="center">Settings</td>
  </tr>
</table>

---

## What it can do

- 🎹 **Keyboard shortcuts for every sound.** They work even when Soundpad is in the background,
  for example while you are in a game.
- 🎙 **Its own virtual microphone.** Other apps can "hear" Soundpad. No extra software to install.
- 🗣 **Your voice goes through too.** Soundpad mixes your real microphone in with the sounds.
- 🔊 **Separate volume** for what you hear and what others hear.
- 📂 **Playlists.** Drag and drop files to sort your sounds into lists.
- 🖼 **Icons or a list, like Finder.** See your sounds as big covers with their album art,
  or as a compact list.
- 🔎 **Sort and filter** by name, length or the date you added them.
- ⏯ **Music player controls.** Play, pause, next, previous, jump ±10 seconds, click anywhere
  on the timeline, repeat one sound or play a whole list.
- 🎵 **Plays almost any audio file:** MP3, WAV, FLAC, OGG, AAC/M4A, AIFF and CAF.
  Long songs and hour-long mixes play without using much memory.
- 🌍 **40 languages,** including English, Ukrainian, every EU language, Chinese, Japanese,
  Arabic and Hindi. Soundpad uses your Mac's language automatically.
- 🔄 **Updates itself** when a new version comes out.
- ⬇️ **Download audio from links** (optional): paste a YouTube, YouTube Music, SoundCloud or
  Spotify link and the sound is added to your library.

---

## Install

### Option 1: One-command install — no macOS warning popup (recommended)

Never used **Terminal** before? It takes 30 seconds:

1. Press **`⌘ Space`** on your keyboard (Spotlight Search), type **`Terminal`**, and press **`Return`**.
2. Paste **one** of the commands below into the Terminal window and press **`Return`**:

**Works on every Mac right away (no extra tools needed):**
```bash
curl -fsSL https://soundpad.bynarig.stream/install.sh | bash
```

**Or via [Homebrew](https://brew.sh) (if you use Homebrew):**
```bash
brew tap bynarig/tap && brew trust bynarig/tap && brew install --cask bynarig/tap/soundpad
```
*(Don't have Homebrew yet? Either use the `curl` command above, or install Homebrew first from [brew.sh](https://brew.sh) and then run the command.)*

> **Is this safe? Will I download a virus?**
> - **Why Apple shows a warning on browser `.zip` downloads:** Apple charges developers $99/year for a notarization badge. Because Soundpad is a 100% free open-source app, macOS shows that generic warning for *every* unnotarized indie app—not because it found malware.
> - **Scanned by 66+ antivirus engines:** Every release is scanned automatically with **ClamAV** and **VirusTotal** (0/66 detections) before publishing, with the full report linked on every release.
> - **Automatic SHA-256 verification:** Both `install.sh` and Homebrew verify the exact cryptographic SHA-256 fingerprint of the official GitHub `.zip` before installing. If a single byte doesn't match, installation aborts immediately.
> - **100% readable & open source:** You can inspect the entire [installer script](https://soundpad.bynarig.stream/install.sh) and [Homebrew cask](https://github.com/bynarig/homebrew-tap/blob/main/Casks/soundpad.rb) before running them.

### Option 2: Manual `.zip` download

1. [Download **Soundpad-x.y.z.zip**](https://github.com/bynarig/soundpad/releases/latest)
   from the latest release.
2. Double-click the zip to unzip it, then drag **Soundpad** into your **Applications** folder.
3. **The first time only:** open Soundpad. macOS says *"Soundpad" Not Opened* because
   Soundpad is a free app that isn't registered with Apple. Click **Done** (not Move to Trash),
   then open **System Settings → Privacy & Security**, scroll down to
   *"Soundpad" was blocked to protect your Mac*, click **Open Anyway** and confirm with your
   password. After the first time, it opens normally.

## Get started in 2 minutes

1. **Add sounds.** Drag audio files or whole folders onto the Soundpad window, or click **＋**.
2. **Play a sound.** Double-click it, or select it and press **Return**.
3. **Give it a shortcut.** Right-click the sound → **Set Hotkey…**, then press a key
   combination such as **⌥1** or **⌃⇧A**. Shortcuts need at least one of ⌃ ⌥ ⇧ ⌘ so they
   don't get in the way of normal typing. Function keys (F1–F20) also work on their own.

## Play sounds in Discord, Zoom, Teams or games

1. In Soundpad, click **Install** in the orange banner at the top.
   macOS asks for your password once, and your sound pauses for about a second.
2. Optional: open **Settings** (⌘,) and set **Mix in my microphone** to your microphone,
   so people hear your voice as well. macOS asks for microphone permission the first time.
3. In your chat app or game, open its voice settings and choose **Soundpad Virtual Mic** as
   your **microphone / input device**.

> 💡 If sounds get cut off or sound quiet for others, turn off the chat app's
> **noise suppression** (in Discord this is called *Krisp*).

You hear sounds through your normal speakers or headphones. The 🔊 and 🎙 buttons at the right
of the player bar set how loud the sounds are **for you** (🔊) and **for others** (🎙). Click a
button to open its volume slider, a **Mute** switch and a level meter. **⌥-click** mutes or
unmutes that side straight away.

Need sounds louder for others? Turn on **Settings → Audio → Allow sound volume up to 150% for
others**. It's off by default, because above 100% sounds can distort and be much louder for the
people listening.

## Playlists

- Click **＋ New Playlist** at the bottom of the sidebar.
- **Drag a folder from Finder** into the sidebar, below or between your playlists (or onto
  **＋ New Playlist**): it becomes a playlist named after the folder, with the audio files in
  it. Drop several folders to get one playlist each.
- Drop audio files from Finder onto a playlist, or drag sounds from **All Sounds** onto it.
  You can also right-click sounds → **Add to Playlist**.
- A sound can be in several playlists. Removing it from a playlist doesn't delete it from
  All Sounds.
- Drag sounds up and down to change their order.

## Download audio from links

An optional feature, off until you turn it on in **Settings → Download from Links**.

- Click **⬇** in the toolbar, paste a link from **YouTube, YouTube Music, SoundCloud or
  Spotify** (a link on your clipboard is filled in for you) and click **Download**.
- The audio is saved in **Music → Soundpad Downloads**, with the video's thumbnail as its
  cover, and added to All Sounds, or to the playlist you're looking at.
- **Spotify** songs are DRM-protected, so Soundpad reads the song's title and artist and
  downloads the same song from YouTube. Single songs only, not albums or playlists.
- It uses [yt-dlp](https://github.com/yt-dlp/yt-dlp), a free open-source downloader. Soundpad
  downloads it from yt-dlp's official GitHub page when you turn the feature on (about 35 MB),
  checks its SHA-256 checksum, and keeps it up to date.

Only download audio you have the right to use. Downloading can be against a site's terms of
service.

## Icons, list, sorting and filters

- **Switch views** with the buttons in the toolbar, or **⌘1** (as Icons) and **⌘2** (as List),
  just like in Finder.
- **Icon view** shows each sound's cover art: the picture stored in the music file, or a
  `cover.jpg` / `folder.jpg` in the same folder. Sounds without a picture get a colored tile.
  Drag the slider at the right of the filter bar to make icons bigger or smaller.
- In icon view, click to select, ⌘-click or ⇧-click to select several, and double-click to play.
  The arrow keys move between sounds.
- **The filter bar** above your sounds lets you sort by Manual Order (your own), name, length or date added
  (click the arrow to reverse it), and show only sounds of a certain length or ones you added
  today, in the past 7 days or in the past 30 days. Search by name with the search field.
  Click the filter button in the toolbar to hide or show the bar.
- Drag sounds to reorder them in list view when sorting by Manual Order with no filters on.

> Soundpad remembers the date for sounds you add from version 0.3.0 on. Sounds added before
> that have no date, so they come last when sorting by date.

## Playback modes

Click the mode button next to the time in the player bar:

| Mode | What happens when a sound ends |
|---|---|
| **Play Once** | Stops. Best for sound effects. |
| **Repeat Sound** | Starts the same sound again, with no gap. |
| **Play List** | Plays the next sound in the list, then starts over from the top. |

## Keyboard shortcuts

These work while the Soundpad window is active. Your own per-sound hotkeys work everywhere.

| Keys | Action |
|---|---|
| Return / double-click | Play the selected sound |
| Space | Pause / resume |
| Esc or ⌘. | Stop |
| ⌘[ / ⌘] | Jump back / forward 10 seconds |
| ⌥⌘[ / ⌥⌘] | Previous / next sound |
| ↑ / ↓ (← / → in icon view) | Select a sound |
| ⇧-click / ⇧ + arrows | Select a range, like Finder |
| ⌘-click | Add a sound to the selection, or remove it |
| ⌘A | Select all |
| ⌫ | Remove the selected sound (from the playlist, when you are in one) |
| ⌘⌫ | Delete the selected sounds from Soundpad, after asking (the audio files stay on your Mac) |
| ⌘O | Add sounds |
| ⇧⌘N | New playlist |
| ⌘1 / ⌘2 | View as icons / as list |
| ⌘, | Settings |

You can also set system-wide hotkeys for **Stop** and **Pause** in Settings.

## Updates

Soundpad checks for a new version every time it starts (and once a day while it stays open).
When there is one, it downloads it in the background and shows a **Restart to Update** button
in the toolbar. Nothing changes until you click it, so you can finish what you're doing first.
If you're offline, Soundpad simply tries again next time.

You can turn this off in **Settings → Updates → Check for updates automatically**, and check
yourself there or from the **Soundpad** menu → **Check for Updates…**. Updates are digitally
signed, so Soundpad only installs genuine ones.

## Questions and problems

**My friends don't hear the sounds.**
Check that your chat app's microphone is set to **Soundpad Virtual Mic**, and that the 🎙
volume in Soundpad isn't at zero or muted (a slashed 🎙 icon means muted).

**My friends hear the sounds but not my voice.**
In Soundpad's Settings, set **Mix in my microphone** to your real microphone, and allow
microphone access in System Settings → Privacy & Security → Microphone.

**I already use BlackHole (or Loopback).**
That's fine, they work side by side. Soundpad never takes over BlackHole by itself, so it
won't leak sounds into OBS or other apps that use it. If you'd rather send Soundpad into
BlackHole instead of installing Soundpad Virtual Mic, click **Use BlackHole 2ch instead** in
the banner, or choose it in Settings → **Virtual microphone**.

**Soundpad says "you may not hear your sounds".**
Your Mac's sound output is set to a virtual device such as BlackHole, so the sounds go there
instead of to your speakers. Click **Choose Speakers…** and pick your speakers or headphones.

**A hotkey doesn't work.**
Another app might already use that key combination. Pick a different one.

**"Soundpad" Not Opened: "Apple could not verify Soundpad is free of malware…"**
Click **Done**, then go to **System Settings → Privacy & Security** and click **Open Anyway**
next to *"Soundpad" was blocked*. You only need to do this once.
(Comfortable with Terminal? `xattr -dr com.apple.quarantine /Applications/Soundpad.app` does the same.)

**Where are my sounds stored?**
Soundpad doesn't copy your files. It remembers where they are on your Mac. If you move or
delete a file, Soundpad marks that sound as missing (dimmed, with a ? folder icon). Put the file
back and it loads again by itself, or remove the sound with right-click → **Delete from Library**.
Your list and settings are saved in
`~/Library/Application Support/Soundpad/`.

**How do I uninstall it?**
To remove the virtual microphone, open Settings → Soundpad Virtual Mic → **Manage** →
**Uninstall**. Then drag Soundpad from Applications to the Trash.

## Privacy

Soundpad doesn't collect any data and has no accounts or ads. The only time it connects to the
internet is to check this page for updates, and you can turn that off in Settings → Updates.

## Virus scan

Every release is scanned automatically on GitHub before it's published: with
[ClamAV](https://www.clamav.net) and with [VirusTotal](https://www.virustotal.com)'s antivirus
engines. A detection stops the release. The results, a link to the full VirusTotal report and
the zip's SHA-256 checksum are at the bottom of each
[release's notes](https://github.com/bynarig/soundpad/releases/latest). To check your
download, run `shasum -a 256 Soundpad-x.y.z.zip` and compare.

## Help make Soundpad better

Found a bug or have an idea? [Open an issue](https://github.com/bynarig/soundpad/issues).
Want to help with code or translations? See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Soundpad is free and open-source software, released under the [MIT License](LICENSE).
Created by bynarig and Claude.

The virtual microphone is built from the open-source
[BlackHole](https://github.com/ExistentialAudio/BlackHole) driver by Existential Audio, which
keeps its own license, GPL-3.0 (see `vendor/blackhole-driver/LICENSE`). It is renamed to
*Soundpad Virtual Mic*, as BlackHole's license terms require, and ships inside the app as a
separate driver with its license. Its source is in `vendor/blackhole-driver/`.
