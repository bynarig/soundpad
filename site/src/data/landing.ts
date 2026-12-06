import fs from 'node:fs';
import path from 'node:path';

export interface Feature {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  /** Plain text used in FAQPage JSON-LD (must match the visible answer). */
  answerText: string;
  /** Optional HTML version with inline <code> tags for display. */
  answerHtml?: string;
}

export const DEFAULT_SITE_URL = 'https://soundpad.bynarig.stream/';

export interface ReleaseInfo {
  version: string;
  tag: string;
  downloadUrl: string;
  scanText?: string;
  scanUrl?: string;
  scanTitle?: string;
}

export function readAppVersion(): string {
  try {
    const cargoPath = path.resolve(process.cwd(), '../Cargo.toml');
    const content = fs.readFileSync(cargoPath, 'utf-8');
    const match = /^version\s*=\s*"([^"]+)"/m.exec(content);
    if (match) return match[1];
  } catch {
    // Fallback if built outside the monorepo layout.
  }
  return '0.4.3';
}

export const SITE_META = {
  name: 'Soundpad',
  title: 'Soundpad for Mac – Free Soundboard for Discord, Zoom & Games',
  description:
    'Soundpad is a free, open-source soundboard for Mac. Play sounds into Discord, Zoom, Teams and games with hotkeys through a built-in virtual mic.',
  keywords:
    'soundboard for mac, mac soundboard, soundpad mac, discord soundboard mac, virtual microphone mac, sound effects, hotkeys',
  repoUrl: 'https://github.com/bynarig/soundpad',
  releasesUrl: 'https://github.com/bynarig/soundpad/releases/latest',
  authorName: 'bynarig',
  authorUrl: 'https://github.com/bynarig',
  googleSiteVerification:
    process.env.GOOGLE_SITE_VERIFICATION ||
    'XYFKacUAhhjbTDBe09tbpMM7ADN5_HDczBNt4GsxIAY',
} as const;

let cachedReleasePromise: Promise<ReleaseInfo> | null = null;

/**
 * Fetches latest GitHub release metadata ONCE at build time so pages ship with
 * direct .zip links and zero runtime API requests (eliminating Lighthouse critical-path chains).
 */
export function getLatestRelease(): Promise<ReleaseInfo> {
  if (!cachedReleasePromise) {
    cachedReleasePromise = fetchLatestReleaseOnce();
  }
  return cachedReleasePromise;
}

async function fetchLatestReleaseOnce(): Promise<ReleaseInfo> {
  const localVersion = readAppVersion();
  const fallback: ReleaseInfo = {
    version: localVersion,
    tag: `v${localVersion}`,
    downloadUrl: SITE_META.releasesUrl,
  };

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    const res = await fetch('https://api.github.com/repos/bynarig/soundpad/releases/latest', {
      signal: controller.signal,
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'soundpad-site-build',
      },
    });
    clearTimeout(timer);
    if (!res.ok) return fallback;

    const rel = (await res.json()) as {
      tag_name?: string;
      html_url?: string;
      body?: string;
      assets?: Array<{ name?: string; browser_download_url?: string }>;
    };

    const tag = rel.tag_name || fallback.tag;
    const version = tag.replace(/^v/i, '') || localVersion;
    const zip = (rel.assets || []).find((a) => a.name && /\.zip$/i.test(a.name));
    const info: ReleaseInfo = {
      version,
      tag,
      downloadUrl: zip?.browser_download_url || fallback.downloadUrl,
    };

    const m = /<!-- virus-scan: (\{.*?\}) -->/.exec(rel.body || '');
    if (m) {
      try {
        const scan = JSON.parse(m[1]) as {
          date?: string;
          clamav?: string;
          file?: string;
          sha256?: string;
          virustotal?: { malicious: number; engines: number; url: string };
        };
        const parts = ['ClamAV: ' + (scan.clamav === 'clean' ? 'clean' : 'see report')];
        if (scan.virustotal) {
          parts.push(`VirusTotal: ${scan.virustotal.malicious}/${scan.virustotal.engines}`);
        }
        info.scanText = `✓ ${scan.date || ''} · ${parts.join(' · ')}`.trim();
        info.scanUrl = scan.virustotal?.url || rel.html_url || SITE_META.releasesUrl;
        if (scan.file && scan.sha256) {
          info.scanTitle = `${scan.file} · SHA-256 ${scan.sha256}`;
        }
      } catch {
        // Ignore malformed scan metadata.
      }
    }

    return info;
  } catch {
    return fallback;
  }
}

export const FEATURES: Feature[] = [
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
    description: 'Your real microphone is mixed in with the sounds.',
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
    title: '39 languages',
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
];

export const FAQS: FaqItem[] = [
  {
    question: "My friends don't hear the sounds.",
    answerText:
      "Check that your chat app's microphone is set to Soundpad Virtual Mic, and that the 🎙 slider in Soundpad isn't at zero or muted.",
  },
  {
    question: 'They hear the sounds but not my voice.',
    answerText:
      'In Settings, set Mix in my microphone to your real microphone, and allow microphone access in System Settings → Privacy & Security → Microphone.',
  },
  {
    question: 'I already use BlackHole or Loopback.',
    answerText:
      "They work side by side. Soundpad never takes over BlackHole by itself. If you'd rather route into BlackHole, choose it in Settings → Virtual microphone.",
  },
  {
    question: 'Where does the cover art come from?',
    answerText:
      'From the picture stored in the music file, or a cover.jpg or folder.jpg in the same folder. Sounds without one get a colored tile.',
    answerHtml:
      'From the picture stored in the music file, or a <code>cover.jpg</code> or <code>folder.jpg</code> in the same folder. Sounds without one get a colored tile.',
  },
  {
    question: "A hotkey doesn't work.",
    answerText: 'Another app might already use that combination. Pick a different one.',
  },
  {
    question: 'Does it collect any data?',
    answerText:
      'No. No accounts, no ads, no analytics. It only goes online to check for updates, and you can turn that off.',
  },
  {
    question: 'How do updates work?',
    answerText:
      "Each time Soundpad starts, it checks for a new version and downloads it in the background. A Restart to Update button appears when it's ready, and nothing changes until you click it. Offline? It simply tries again next time. You can turn this off in Settings → Updates.",
  },
  {
    question: 'Is it safe? Is it checked for viruses?',
    answerText:
      "Every release is scanned automatically on GitHub before it's published: with ClamAV, and with VirusTotal's antivirus engines. A detection stops the release. The results, a link to the full VirusTotal report and the zip's SHA-256 checksum are at the bottom of each release's notes. Soundpad is also open source, so anyone can read the code it's built from.",
  },
  {
    question: 'How do I uninstall it?',
    answerText:
      'Open Settings → Soundpad Virtual Mic → Manage → Uninstall, then drag Soundpad from Applications to the Trash.',
  },
  {
    question: 'Prefer Terminal for the first launch?',
    answerText: 'xattr -dr com.apple.quarantine /Applications/Soundpad.app',
    answerHtml: '<code>xattr -dr com.apple.quarantine /Applications/Soundpad.app</code>',
  },
];

export const FEATURE_LIST_LD = [
  'Global hotkeys for every sound',
  'Built-in virtual microphone for Discord, Zoom, Teams and games',
  'Mixes in your real microphone',
  'Separate volume for you and for others',
  'Playlists',
  'Icon view with album art, or a list',
  'Sort and filter by name, length and date added',
  'MP3, WAV, FLAC, OGG, AAC/M4A, AIFF and CAF',
  '39 languages',
  'Automatic updates in the background',
];
