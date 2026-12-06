import type { LandingCopy } from './types';

export const EN_COPY: LandingCopy = {
  title: 'Soundpad for Mac – Free Soundboard for Discord, Zoom & Games',
  description:
    'Soundpad is a free, open-source soundboard for Mac. Play sounds into Discord, Zoom, Teams and games with hotkeys through a built-in virtual mic.',
  keywords:
    'soundboard for mac, mac soundboard, soundpad mac, discord soundboard mac, virtual microphone mac, sound effects, hotkeys',
  ogImageAlt: 'Soundpad for Mac: free soundboard for Discord, Zoom, Teams and games',
  softwareDescription:
    'Free, open-source soundboard for Mac. Play sounds into Discord, Zoom, Microsoft Teams and games with global hotkeys, through a built-in virtual microphone, and hear them yourself.',
  nav: {
    features: 'Features',
    guides: 'Guides',
    faq: 'FAQ',
    languageLabel: 'Language',
  },
  hero: {
    iconAlt: 'Soundpad soundboard app icon for Mac',
    h1: 'Soundpad for Mac',
    lead: 'A free soundboard for Mac. Play sounds into Discord, Zoom, Teams and games, and hear them yourself, with one key press.',
    downloadPrefix: 'Download',
    metaMacOS: 'macOS 26 or later',
    metaArch: 'Apple silicon & Intel',
    metaOpenSource: 'Open source',
    scanLink: 'Virus-scanned before every release',
    keyAirhorn: 'airhorn',
    keyApplause: 'applause',
    heroShotAlt:
      'Soundpad window in icon view: sounds shown as album covers with their hotkeys, a playlist sidebar and the player bar playing a track',
  },
  sections: {
    features: 'Features',
    screenshots: 'Screenshots',
    install: 'Install',
    guides: 'Guides',
    faq: 'Questions',
  },
  features: [
    {
      title: 'Global hotkeys',
      description: 'Give every sound a shortcut. Works in the background, even mid-game.',
    },
    {
      title: 'Built-in virtual mic',
      description: 'Other apps hear Soundpad directly. No extra software to install.',
    },
    {
      title: 'Your voice, too',
      description: 'Your real microphone is mixed in with the sounds — with automatic anti-echo protection.',
    },
    {
      title: 'Two volumes',
      description: 'Set separately how loud it is for you and for everyone else.',
    },
    {
      title: 'Playlists',
      description: 'Drag a folder from Finder to turn it into a playlist, or drop files onto any list.',
    },
    {
      title: 'Icons or a list',
      description: 'Browse sounds as big album covers or a compact list, just like Finder.',
    },
    {
      title: 'Sort and filter',
      description: 'By name, length or date added. Find the right sound in a second.',
    },
    {
      title: 'Player controls',
      description: 'Pause, seek, skip ±10 s, repeat one sound or play a whole list.',
    },
    {
      title: 'Almost any format',
      description: 'MP3, WAV, FLAC, OGG, AAC/M4A, AIFF and CAF. Hour-long mixes stay light.',
    },
    {
      title: '40 languages',
      description: "Follows your Mac's language automatically.",
    },
    {
      title: 'Download from links',
      description: 'Optional: paste a YouTube, SoundCloud or Spotify link to add its audio.',
    },
    {
      title: 'Updates in the background',
      description: 'New versions download by themselves. You choose when to restart.',
    },
    {
      title: 'Private',
      description: 'No accounts, no ads, no tracking. Free and open source.',
    },
  ],
  screenshots: {
    listAlt: 'Soundpad in list view with sort and filter controls, hotkeys and lengths',
    listCaption: 'List view with sorting and filters',
    settingsAlt: 'Soundpad Settings: speakers, virtual microphone, mic mix and playback options',
    settingsCaption: 'Settings',
  },
  install: {
    steps: [
      {
        title: 'Download and unzip',
        body: 'Get the latest Soundpad zip from GitHub Releases and drag Soundpad into Applications.',
      },
      {
        title: 'Allow it once',
        body: 'On first launch macOS says “Soundpad” Not Opened. Click Done, then go to System Settings → Privacy & Security and click Open Anyway.',
      },
      {
        title: 'Install the virtual mic',
        body: 'Click Install in the orange banner inside Soundpad. macOS asks for your password once.',
      },
      {
        title: 'Pick it in your chat app',
        body: 'Choose Soundpad Virtual Mic as the microphone in Discord, Zoom, Teams or your game.',
      },
    ],
    tipLabel: 'Tip:',
    tipBody:
      "if sounds get cut off or sound quiet for others, turn off the chat app's noise suppression (in Discord it's called Krisp).",
  },
  faqs: [
    {
      question: "My friends don't hear the sounds.",
      answer:
        "Check that your chat app's microphone is set to Soundpad Virtual Mic, and that the 🎙 slider in Soundpad isn't at zero or muted.",
    },
    {
      question: 'They hear the sounds but not my voice.',
      answer:
        'In Settings, set Mix in my microphone to your real microphone, and allow microphone access in System Settings → Privacy & Security → Microphone.',
    },
    {
      question: 'I already use BlackHole or Loopback.',
      answer:
        "They work side by side. Soundpad never takes over BlackHole by itself. If you'd rather route into BlackHole, choose it in Settings → Virtual microphone.",
    },
    {
      question: 'Where does the cover art come from?',
      answer:
        'From the picture stored in the music file, or a cover.jpg or folder.jpg in the same folder. Sounds without one get a colored tile.',
    },
    {
      question: "A hotkey doesn't work.",
      answer: 'Another app might already use that combination. Pick a different one.',
    },
    {
      question: 'Does it collect any data?',
      answer:
        'No. No accounts, no ads, no analytics. It only goes online to check for updates, and you can turn that off.',
    },
    {
      question: 'How do updates work?',
      answer:
        "Each time Soundpad starts, it checks for a new version and downloads it in the background. A Restart to Update button appears when it's ready, and nothing changes until you click it. Offline? It simply tries again next time. You can turn this off in Settings → Updates.",
    },
    {
      question: 'Is it safe? Is it checked for viruses?',
      answer:
        "Every release is scanned automatically on GitHub before it's published: with ClamAV, and with VirusTotal's antivirus engines. A detection stops the release. The results, a link to the full VirusTotal report and the zip's SHA-256 checksum are at the bottom of each release's notes. Soundpad is also open source, so anyone can read the code it's built from.",
    },
    {
      question: 'How do I uninstall it?',
      answer:
        'Open Settings → Soundpad Virtual Mic → Manage → Uninstall, then drag Soundpad from Applications to the Trash.',
    },
    {
      question: 'Prefer Terminal for the first launch?',
      answer: 'xattr -dr com.apple.quarantine /Applications/Soundpad.app',
    },
  ],
  footer: {
    licensePrefix: 'Free and open source under the',
    mitLicense: 'MIT License',
    createdBy: 'Created by bynarig and Claude.',
    virtualMicPrefix: 'Virtual microphone built from',
    byExistential: 'by Existential Audio.',
    reportIssue: 'Report an issue',
    languagesHeading: 'Languages',
  },
};
