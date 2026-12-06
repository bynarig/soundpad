import { LOCALES } from '../i18n/locales';
import type { LocaleGuidesBundle } from './types';
import { EN_GUIDES } from './en';
import { GUIDES_BATCH1 } from './batch1';
import { GUIDES_BATCH2 } from './batch2';
import { GUIDES_BATCH3 } from './batch3';
import { GUIDES_BATCH4 } from './batch4';
import { GUIDES_BATCH5 } from './batch5';

export const GUIDES_BY_SLUG: Record<string, LocaleGuidesBundle> = {
  '': EN_GUIDES,
  ...GUIDES_BATCH1,
  ...GUIDES_BATCH2,
  ...GUIDES_BATCH3,
  ...GUIDES_BATCH4,
  ...GUIDES_BATCH5,
};

export function getGuides(slug: string): LocaleGuidesBundle {
  const bundle = GUIDES_BY_SLUG[slug];
  if (!bundle) {
    throw new Error(`Missing guides localization bundle for locale slug "${slug}"`);
  }
  return bundle;
}

for (const loc of LOCALES) {
  if (!GUIDES_BY_SLUG[loc.slug]) {
    throw new Error(`Locale "${loc.slug}" (${loc.hreflang}) is missing from GUIDES_BY_SLUG`);
  }
}
