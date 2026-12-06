import { LOCALES } from './locales';
import type { LandingCopy } from './types';
import { EN_COPY } from './en';
import { BATCH1 } from './batch1';
import { BATCH2 } from './batch2';
import { BATCH3 } from './batch3';
import { BATCH4 } from './batch4';
import { BATCH5 } from './batch5';

export const COPY_BY_SLUG: Record<string, LandingCopy> = {
  '': EN_COPY,
  ...BATCH1,
  ...BATCH2,
  ...BATCH3,
  ...BATCH4,
  ...BATCH5,
};

export function getCopy(slug: string): LandingCopy {
  const copy = COPY_BY_SLUG[slug];
  if (!copy) {
    throw new Error(`Missing localization copy for locale slug "${slug}"`);
  }
  return copy;
}

// Build-time invariant: guarantee every declared app locale has a complete copy bundle.
for (const loc of LOCALES) {
  if (!COPY_BY_SLUG[loc.slug]) {
    throw new Error(`Locale "${loc.slug}" (${loc.hreflang}) is missing from COPY_BY_SLUG`);
  }
}
