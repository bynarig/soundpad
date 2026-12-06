import type { LocaleGuidesBundle } from './types';

export const EN_GUIDES: LocaleGuidesBundle = {
  ui: {
    homeBreadcrumb: 'Soundpad for Mac',
    downloadCtaPrefix: 'Download Soundpad',
    updatedLabel: 'Updated',
    discordMetaSuffix: 'Free & MIT open source · Apple silicon & Intel',
    virtualMicMetaSuffix: 'Native Rust audio engine · Open-source CoreAudio HAL driver',
    alternativeMetaSuffix: 'MIT open source · Native SwiftUI + Rust',
    relatedHeading: 'Related guides',
    homeCardTitle: 'Soundpad for Mac Home',
    homeCardDesc: 'Full feature list, screenshots, 40 languages, and direct download.',
  },
  cards: {
    discord: {
      title: 'Discord Soundboard on Mac',
      description: 'Step-by-step Discord setup, Krisp noise suppression fix, and preventing double-voice echo.',
    },
    virtualMic: {
      title: 'Built-in Virtual Mic vs BlackHole',
      description: 'How Soundpad Virtual Mic works natively on macOS and coexists cleanly with BlackHole or Loopback.',
    },
    alternative: {
      title: 'Soundpad Alternative for Mac',
      description: 'Native macOS alternative to Windows Soundpad with global hotkeys, playlists, and zero fees.',
    },
  },
  discord: {
    metaTitle: 'Discord Soundboard for Mac — Free Setup Guide (No Nitro, No BlackHole)',
    metaDescription:
      'How to set up a free Discord soundboard on Mac with Soundpad. Step-by-step virtual microphone setup, Krisp noise suppression fix, global hotkeys, and echo prevention.',
    keywords:
      'discord soundboard mac, mac soundboard for discord, free discord soundboard macos, play sound through mic discord mac, krisp soundboard fix',
    breadcrumb: 'Discord Soundboard on Mac',
    h1: 'How to Set Up a Free Discord Soundboard on Mac',
    lead: 'Play unlimited custom MP3, WAV, FLAC, M4A, and OGG sounds into any Discord voice channel on macOS—with global hotkeys, zero Nitro paywalls, and no separate BlackHole setup.',
    stepsHeading: 'Step-by-step Discord setup',
    steps: [
      {
        title: 'Install Soundpad and the built-in virtual mic',
        body: 'Download the latest Soundpad release, move Soundpad.app to Applications, launch it, and click Install on the virtual microphone banner. macOS asks for your password once to register Soundpad Virtual Mic.',
      },
      {
        title: 'Choose your real microphone inside Soundpad',
        body: 'Open Soundpad Settings, confirm your physical microphone (MacBook mic, USB mic, or headset) is selected for mic passthrough, and choose your headphones or speakers for local playback.',
      },
      {
        title: "Switch Discord's Input Device",
        body: 'In Discord, open User Settings → Voice & Video and set Input Device to Soundpad Virtual Mic. Leave Output Device on your normal headphones or speakers.',
      },
      {
        title: 'Disable Krisp noise suppression',
        body: 'Scroll down to Voice Processing and switch Noise Suppression from Krisp to None. Krisp is trained to keep only human speech and aggressively cuts out music, airhorns, and meme clips.',
      },
      {
        title: 'Adjust input sensitivity if needed',
        body: 'If quiet clips do not open the voice gate, turn off Automatically determine input sensitivity in Discord and lower the slider slightly, or use Push-to-Talk.',
      },
    ],
    tipLabel: 'Tip for headphone users:',
    tipBody:
      'Soundpad automatically splits speaker volume and virtual mic volume, so you can keep clips comfortable in your own ears while sending crisp, consistent audio to Discord.',
    clipsHeading: 'Using YouTube & local audio clips',
    clipsBody:
      'Soundpad lets you drag in local files, import entire folders, or paste a link from YouTube, SoundCloud, TikTok, or other yt-dlp supported sites to save clips directly into your library. Use the built-in trim editor to cut intros or silences non-destructively before binding a hotkey.',
    troubleHeading: 'Discord soundboard troubleshooting',
    troubleHeaders: ['Symptom', 'Likely cause', 'Fix'],
    troubleRows: [
      [
        'Sounds are muted or choppy for friends',
        'Discord Krisp filtering non-voice audio',
        'Set Voice & Video → Noise Suppression to None',
      ],
      [
        'Friends hear sounds, but not your voice',
        'Mic mix muted or wrong physical mic selected',
        "Check the mic icon on Soundpad's player bar and select your physical mic in Settings",
      ],
      [
        'Hotkeys do not fire inside games',
        'Accessibility permission not granted',
        'Enable Soundpad in System Settings → Privacy & Security → Accessibility',
      ],
      [
        'Virtual mic missing in Discord',
        'CoreAudio not refreshed or driver not installed',
        'Install driver from Soundpad Settings, then restart Discord',
      ],
    ],
    faqHeading: 'Frequently asked questions',
    faqs: [
      {
        q: 'Why does Discord cut off my soundboard audio?',
        a: 'Discord enables Krisp noise suppression by default, which treats music, memes and sound effects as background noise and filters them out. Open Discord → Settings → Voice & Video and set Noise Suppression to None.',
      },
      {
        q: 'Do my friends hear my voice twice when using Soundpad on Discord?',
        a: 'No. Soundpad mixes your real microphone and sound effects into a single Soundpad Virtual Mic feed and keeps the virtual device out of your local headphone output, preventing echo and double voice.',
      },
      {
        q: 'Do global hotkeys work while playing full-screen games on Mac?',
        a: 'Yes. Once you grant Accessibility permission in macOS System Settings → Privacy & Security → Accessibility, your shortcuts trigger sounds even when Discord or a game has focus.',
      },
      {
        q: 'Can I use Soundpad on Discord without buying Nitro?',
        a: 'Yes. Soundpad sends sounds directly through your virtual microphone, so you can play unlimited custom MP3, WAV, FLAC, M4A and OGG clips in any voice channel or DM without Discord Nitro limits.',
      },
    ],
  },
  virtualMic: {
    metaTitle: 'Virtual Microphone on Mac: Soundpad Virtual Mic vs BlackHole',
    metaDescription:
      'Play sounds through your microphone on macOS without Audio MIDI Setup or paid Loopback licenses. Learn how Soundpad Virtual Mic works alongside BlackHole.',
    keywords:
      'virtual microphone mac, play audio through mic mac, soundpad virtual mic, blackhole alternative soundboard mac, macos virtual mic discord zoom',
    breadcrumb: 'Virtual Microphone on Mac',
    h1: 'Virtual Microphone on Mac: Built-in Routing vs BlackHole',
    lead: "macOS does not ship with a built-in virtual microphone for injecting sound effects into voice chat. Here is how Soundpad's bundled CoreAudio driver solves it in one click—without breaking macOS volume keys or conflicting with BlackHole.",
    articleHeadline: 'Virtual Microphone on Mac for Soundboards: Soundpad Virtual Mic vs BlackHole',
    howHeading: 'How Soundpad routes audio on macOS',
    howIntro:
      'When you play a sound clip in Soundpad, the Rust audio engine decodes the file in real time and sends two independent streams:',
    howBullets: [
      {
        label: 'Local monitoring stream:',
        body: 'played to your chosen headphones or speakers (you hear only the sound clip, never your own voice).',
      },
      {
        label: 'Virtual microphone stream:',
        body: 'mixes your physical microphone with the active soundboard clips and writes the combined signal into Soundpad Virtual Mic.',
      },
    ],
    howOutro:
      'Every voice app—Discord, Zoom, Microsoft Teams, Slack huddles, FaceTime, OBS, or macOS games—sees Soundpad Virtual Mic as a standard system microphone.',
    compareHeading: 'Soundpad Virtual Mic vs BlackHole vs Loopback',
    compareHeaders: ['Feature', 'Soundpad Virtual Mic', 'BlackHole (manual)', 'Loopback'],
    compareRows: [
      ['Price', 'Free (MIT)', 'Free (GPL)', 'Paid ($99+)'],
      ['Audio MIDI Setup required', 'No — 1-click install', 'Yes (Multi-Output + Aggregate)', 'No'],
      ['macOS hardware volume keys still work', 'Yes', 'Disabled on Multi-Output Device', 'Yes'],
      ['Built-in soundboard + global hotkeys', 'Yes', 'No (routing driver only)', 'No (routing app only)'],
      ['Coexists with existing BlackHole setup', 'Yes', '—', 'Yes'],
    ],
    ossHeading: 'Built on open-source foundations',
    ossBody:
      'Soundpad Virtual Mic is derived from BlackHole by Existential Audio, compiled under its own driver identifier so it never collides with an existing BlackHole installation. Everything runs locally on your Mac with zero cloud services, zero telemetry, and minimal CPU overhead.',
    faqHeading: 'Frequently asked questions',
    faqs: [
      {
        q: 'Do I need to install BlackHole separately to use Soundpad on Mac?',
        a: 'No. Soundpad bundles its own dedicated CoreAudio driver called Soundpad Virtual Mic, installed in one click from inside the app.',
      },
      {
        q: 'Does Soundpad Virtual Mic conflict with BlackHole 2ch or Loopback?',
        a: 'No. Soundpad Virtual Mic uses its own unique driver bundle identifier and device name, so it sits cleanly alongside BlackHole, Loopback, or Rogue Amoeba devices.',
      },
      {
        q: 'Why is a dedicated soundboard virtual mic easier than Multi-Output Devices?',
        a: 'With raw BlackHole you normally have to configure Aggregate Devices and Multi-Output Devices in Audio MIDI Setup, which disables macOS volume keys and can easily create feedback loops. Soundpad routes your real mic and soundboard clips directly in Rust with separate local and mic volume controls.',
      },
      {
        q: 'How do I uninstall Soundpad Virtual Mic?',
        a: 'You can remove the driver directly from Soundpad Settings or delete /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver and restart coreaudiod.',
      },
    ],
  },
  alternative: {
    metaTitle: 'Soundpad Alternative for Mac — Free, Native & Open-Source Soundboard',
    metaDescription:
      'Looking for Soundpad on Mac? Soundpad for Mac is a free, open-source native macOS soundboard with a built-in virtual mic, global hotkeys, playlists, and YouTube import.',
    keywords:
      'soundpad alternative mac, soundpad for mac, soundpad macos free, best soundboard for mac, windows soundpad mac equivalent',
    breadcrumb: 'Soundpad Alternative for Mac',
    h1: 'The Native Free Soundpad Alternative for Mac',
    lead: "Windows users have long relied on Soundpad to trigger sound effects in voice chat, but Steam's Soundpad never shipped for macOS. Soundpad for Mac brings the same instant workflow natively to Apple silicon and Intel Macs—for free.",
    articleHeadline: 'Best Free Soundpad Alternative for Mac (Native macOS Soundboard)',
    whyHeading: 'Why switchers from Windows Soundpad feel at home',
    whyBullets: [
      {
        label: 'Zero external audio routing apps:',
        body: 'the virtual microphone driver installs in one click from inside Soundpad.',
      },
      {
        label: 'Global hotkeys everywhere:',
        body: 'press a shortcut from inside games, Discord, Zoom, or Teams to trigger any clip instantly.',
      },
      {
        label: 'Both you and your friends hear the audio:',
        body: "separate speaker volume and virtual mic volume let you tune playback without blowing out anyone's ears.",
      },
      {
        label: 'Playlists, icon & list views, and instant search:',
        body: 'organize meme packs, tabletop RPG effects, or stream stingers just like a native Mac app.',
      },
      {
        label: 'Non-destructive trimming & per-sound volume:',
        body: 'cut intros or balance loud clips without modifying the original audio files.',
      },
      {
        label: 'Import from files or URLs:',
        body: 'supports MP3, WAV, FLAC, M4A, OGG, AIFF, Opus, and direct links via yt-dlp.',
      },
    ],
    compareHeading: 'How Soundpad for Mac compares',
    compareHeaders: ['Capability', 'Soundpad for Mac', 'Windows Soundpad (Steam)', 'Web / Nitro Soundboards'],
    compareRows: [
      ['Runs natively on macOS', 'Yes (Apple silicon & Intel)', 'No (Windows only)', 'Browser / Discord only'],
      ['Price & clip limit', 'Free, unlimited clips', 'Paid (10-sound demo limit)', 'Subscription / slot limits'],
      ['Works in Zoom, Teams, Slack & games', 'Yes (system virtual mic)', 'Yes (Windows)', 'No (single app only)'],
      ['Open source & offline', 'Yes (MIT)', 'Closed source', 'Cloud-hosted'],
      ['UI languages', '40 languages', '~20 languages', 'Varies'],
    ],
    faqHeading: 'Frequently asked questions',
    faqs: [
      {
        q: 'Is Steam Soundpad available for Mac?',
        a: 'No. Leppsoft Soundpad on Steam is Windows-only because it relies on Windows WASAPI audio hooks. Soundpad for Mac is an independent, free, open-source macOS app built specifically around CoreAudio.',
      },
      {
        q: 'Does Soundpad for Mac have a sound limit or trial watermark?',
        a: 'No. Soundpad for Mac is completely free under the MIT license—no 10-sound demo limit, no subscription, no account, and no ads.',
      },
      {
        q: 'Can I play multiple overlapping sounds at the same time?',
        a: 'Yes. You can switch between replacing the current clip or layering multiple overlapping clips simultaneously from Settings.',
      },
      {
        q: 'Which macOS apps work with Soundpad for Mac?',
        a: 'Any app that lets you choose a microphone input: Discord, Zoom, Microsoft Teams, Slack, Google Meet (in Safari/Chrome/Firefox), FaceTime, OBS Studio, and macOS games.',
      },
    ],
  },
};
