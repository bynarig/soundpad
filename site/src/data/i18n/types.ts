export interface LocaleMeta {
  /** URL path segment: "" for English at "/", or lowercase slug like "uk", "pt-br", "zh-hans". */
  slug: string;
  /** Exact BCP-47 code for <html lang> and hreflang (e.g. "en", "uk", "pt-BR", "zh-Hans"). */
  hreflang: string;
  /** Open Graph locale (e.g. "en_US", "uk_UA", "cs_CZ"). */
  ogLocale: string;
  /** Native display name shown in the language switcher. */
  nativeName: string;
  /** Text direction. */
  dir: 'ltr' | 'rtl';
}

export interface FeatureCopy {
  title: string;
  description: string;
}

export interface InstallStepCopy {
  title: string;
  body: string;
}

export interface FaqCopy {
  question: string;
  answer: string;
}

export interface LandingCopy {
  title: string;
  description: string;
  keywords: string;
  ogImageAlt: string;
  softwareDescription: string;
  nav: {
    features: string;
    guides: string;
    faq: string;
    languageLabel: string;
  };
  hero: {
    iconAlt: string;
    h1: string;
    lead: string;
    downloadPrefix: string;
    metaMacOS: string;
    metaArch: string;
    metaOpenSource: string;
    scanLink: string;
    keyAirhorn: string;
    keyApplause: string;
    heroShotAlt: string;
  };
  sections: {
    features: string;
    screenshots: string;
    install: string;
    guides: string;
    faq: string;
  };
  features: FeatureCopy[];
  screenshots: {
    listAlt: string;
    listCaption: string;
    settingsAlt: string;
    settingsCaption: string;
  };
  install: {
    steps: InstallStepCopy[];
    tipLabel: string;
    tipBody: string;
  };
  faqs: FaqCopy[];
  footer: {
    licensePrefix: string;
    mitLicense: string;
    createdBy: string;
    virtualMicPrefix: string;
    byExistential: string;
    reportIssue: string;
    languagesHeading: string;
  };
}
