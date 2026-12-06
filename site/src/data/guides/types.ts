export type GuideSlug =
  | 'discord-soundboard-mac'
  | 'virtual-microphone-mac'
  | 'soundpad-alternative-mac';

export interface GuideFaq {
  q: string;
  a: string;
}

export interface GuideCard {
  title: string;
  description: string;
}

export interface DiscordGuideCopy {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  breadcrumb: string;
  h1: string;
  lead: string;
  stepsHeading: string;
  steps: Array<{ title: string; body: string }>;
  tipLabel: string;
  tipBody: string;
  clipsHeading: string;
  clipsBody: string;
  troubleHeading: string;
  troubleHeaders: [string, string, string];
  troubleRows: Array<[string, string, string]>;
  faqHeading: string;
  faqs: GuideFaq[];
}

export interface VirtualMicGuideCopy {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  breadcrumb: string;
  h1: string;
  lead: string;
  articleHeadline: string;
  howHeading: string;
  howIntro: string;
  howBullets: Array<{ label: string; body: string }>;
  howOutro: string;
  compareHeading: string;
  compareHeaders: [string, string, string, string];
  compareRows: Array<[string, string, string, string]>;
  ossHeading: string;
  ossBody: string;
  faqHeading: string;
  faqs: GuideFaq[];
}

export interface AlternativeGuideCopy {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  breadcrumb: string;
  h1: string;
  lead: string;
  articleHeadline: string;
  whyHeading: string;
  whyBullets: Array<{ label: string; body: string }>;
  compareHeading: string;
  compareHeaders: [string, string, string, string];
  compareRows: Array<[string, string, string, string]>;
  faqHeading: string;
  faqs: GuideFaq[];
}

export interface LocaleGuidesBundle {
  ui: {
    homeBreadcrumb: string;
    downloadCtaPrefix: string;
    updatedLabel: string;
    discordMetaSuffix: string;
    virtualMicMetaSuffix: string;
    alternativeMetaSuffix: string;
    relatedHeading: string;
    homeCardTitle: string;
    homeCardDesc: string;
  };
  cards: {
    discord: GuideCard;
    virtualMic: GuideCard;
    alternative: GuideCard;
  };
  discord: DiscordGuideCopy;
  virtualMic: VirtualMicGuideCopy;
  alternative: AlternativeGuideCopy;
}
