import { LOCALES } from '../i18n/locales';
import type { InstallGuideCopy } from './types';
import { EN_INSTALL_GUIDE } from './en';
import { INSTALL_GUIDE_BATCH1 } from './batch1';
import { INSTALL_GUIDE_BATCH2 } from './batch2';
import { INSTALL_GUIDE_BATCH3 } from './batch3';
import { INSTALL_GUIDE_BATCH4 } from './batch4';
import { INSTALL_GUIDE_BATCH5 } from './batch5';

export const INSTALL_GUIDE_BY_SLUG: Record<string, InstallGuideCopy> = {
  '': EN_INSTALL_GUIDE,
  ...INSTALL_GUIDE_BATCH1,
  ...INSTALL_GUIDE_BATCH2,
  ...INSTALL_GUIDE_BATCH3,
  ...INSTALL_GUIDE_BATCH4,
  ...INSTALL_GUIDE_BATCH5,
};

export function getInstallGuide(slug: string): InstallGuideCopy {
  const copy = INSTALL_GUIDE_BY_SLUG[slug];
  if (!copy) {
    throw new Error(`Missing installGuide localization for locale slug "${slug}"`);
  }
  return copy;
}

for (const loc of LOCALES) {
  if (!INSTALL_GUIDE_BY_SLUG[loc.slug]) {
    throw new Error(`Locale "${loc.slug}" (${loc.hreflang}) is missing from INSTALL_GUIDE_BY_SLUG`);
  }
}
