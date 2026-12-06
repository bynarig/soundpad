export interface InstallGuideCopy {
  /** Card heading for no-warning terminal/Homebrew installation */
  easyHeading: string;
  easySubtitle: string;
  /** 3 beginner steps explaining how to open Terminal, paste, and press Return */
  terminalSteps: [string, string, string];
  /** Option A: zero-prerequisite curl installer */
  curlLabel: string;
  curlHint: string;
  viewScriptLink: string;
  /** Option B: Homebrew Cask */
  brewLabel: string;
  brewHint: string;
  brewNewSummary: string;
  brewNewBody: string;
  viewCaskLink: string;
  /** Plain-language No-Virus / Safety reassurance box */
  trustHeading: string;
  trustPoints: Array<{ label: string; body: string }>;
  /** Divider heading above the existing manual .zip steps */
  manualHeading: string;
}
