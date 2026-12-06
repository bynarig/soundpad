import type { LocaleMeta } from './types';

/** All 40 languages supported by the Soundpad macOS app (English + 39 localizations). */
export const LOCALES: readonly LocaleMeta[] = [
  { slug: '', hreflang: 'en', ogLocale: 'en_US', nativeName: 'English', dir: 'ltr' },
  { slug: 'uk', hreflang: 'uk', ogLocale: 'uk_UA', nativeName: 'Українська', dir: 'ltr' },
  { slug: 'cs', hreflang: 'cs', ogLocale: 'cs_CZ', nativeName: 'Čeština', dir: 'ltr' },
  { slug: 'sk', hreflang: 'sk', ogLocale: 'sk_SK', nativeName: 'Slovenčina', dir: 'ltr' },
  { slug: 'pl', hreflang: 'pl', ogLocale: 'pl_PL', nativeName: 'Polski', dir: 'ltr' },
  { slug: 'de', hreflang: 'de', ogLocale: 'de_DE', nativeName: 'Deutsch', dir: 'ltr' },
  { slug: 'fr', hreflang: 'fr', ogLocale: 'fr_FR', nativeName: 'Français', dir: 'ltr' },
  { slug: 'es', hreflang: 'es', ogLocale: 'es_ES', nativeName: 'Español', dir: 'ltr' },
  { slug: 'it', hreflang: 'it', ogLocale: 'it_IT', nativeName: 'Italiano', dir: 'ltr' },
  { slug: 'pt-br', hreflang: 'pt-BR', ogLocale: 'pt_BR', nativeName: 'Português (Brasil)', dir: 'ltr' },
  { slug: 'pt-pt', hreflang: 'pt-PT', ogLocale: 'pt_PT', nativeName: 'Português (Portugal)', dir: 'ltr' },
  { slug: 'nl', hreflang: 'nl', ogLocale: 'nl_NL', nativeName: 'Nederlands', dir: 'ltr' },
  { slug: 'tr', hreflang: 'tr', ogLocale: 'tr_TR', nativeName: 'Türkçe', dir: 'ltr' },
  { slug: 'ru', hreflang: 'ru', ogLocale: 'ru_RU', nativeName: 'Русский', dir: 'ltr' },
  { slug: 'ja', hreflang: 'ja', ogLocale: 'ja_JP', nativeName: '日本語', dir: 'ltr' },
  { slug: 'ko', hreflang: 'ko', ogLocale: 'ko_KR', nativeName: '한국어', dir: 'ltr' },
  { slug: 'zh-hans', hreflang: 'zh-Hans', ogLocale: 'zh_CN', nativeName: '简体中文', dir: 'ltr' },
  { slug: 'zh-hant', hreflang: 'zh-Hant', ogLocale: 'zh_TW', nativeName: '繁體中文', dir: 'ltr' },
  { slug: 'ar', hreflang: 'ar', ogLocale: 'ar_AR', nativeName: 'العربية', dir: 'rtl' },
  { slug: 'fa', hreflang: 'fa', ogLocale: 'fa_IR', nativeName: 'فارسی', dir: 'rtl' },
  { slug: 'ur', hreflang: 'ur', ogLocale: 'ur_PK', nativeName: 'اردو', dir: 'rtl' },
  { slug: 'hi', hreflang: 'hi', ogLocale: 'hi_IN', nativeName: 'हिन्दी', dir: 'ltr' },
  { slug: 'bn', hreflang: 'bn', ogLocale: 'bn_BD', nativeName: 'বাংলা', dir: 'ltr' },
  { slug: 'id', hreflang: 'id', ogLocale: 'id_ID', nativeName: 'Bahasa Indonesia', dir: 'ltr' },
  { slug: 'vi', hreflang: 'vi', ogLocale: 'vi_VN', nativeName: 'Tiếng Việt', dir: 'ltr' },
  { slug: 'th', hreflang: 'th', ogLocale: 'th_TH', nativeName: 'ไทย', dir: 'ltr' },
  { slug: 'sv', hreflang: 'sv', ogLocale: 'sv_SE', nativeName: 'Svenska', dir: 'ltr' },
  { slug: 'da', hreflang: 'da', ogLocale: 'da_DK', nativeName: 'Dansk', dir: 'ltr' },
  { slug: 'fi', hreflang: 'fi', ogLocale: 'fi_FI', nativeName: 'Suomi', dir: 'ltr' },
  { slug: 'hu', hreflang: 'hu', ogLocale: 'hu_HU', nativeName: 'Magyar', dir: 'ltr' },
  { slug: 'ro', hreflang: 'ro', ogLocale: 'ro_RO', nativeName: 'Română', dir: 'ltr' },
  { slug: 'el', hreflang: 'el', ogLocale: 'el_GR', nativeName: 'Ελληνικά', dir: 'ltr' },
  { slug: 'bg', hreflang: 'bg', ogLocale: 'bg_BG', nativeName: 'Български', dir: 'ltr' },
  { slug: 'hr', hreflang: 'hr', ogLocale: 'hr_HR', nativeName: 'Hrvatski', dir: 'ltr' },
  { slug: 'sl', hreflang: 'sl', ogLocale: 'sl_SI', nativeName: 'Slovenščina', dir: 'ltr' },
  { slug: 'lt', hreflang: 'lt', ogLocale: 'lt_LT', nativeName: 'Lietuvių', dir: 'ltr' },
  { slug: 'lv', hreflang: 'lv', ogLocale: 'lv_LV', nativeName: 'Latviešu', dir: 'ltr' },
  { slug: 'et', hreflang: 'et', ogLocale: 'et_EE', nativeName: 'Eesti', dir: 'ltr' },
  { slug: 'ga', hreflang: 'ga', ogLocale: 'ga_IE', nativeName: 'Gaeilge', dir: 'ltr' },
  { slug: 'mt', hreflang: 'mt', ogLocale: 'mt_MT', nativeName: 'Malti', dir: 'ltr' },
] as const;

export const LOCALE_BY_SLUG: Record<string, LocaleMeta> = Object.fromEntries(
  LOCALES.map((loc) => [loc.slug, loc])
);

export function localePath(slug: string): string {
  return slug ? `/${slug}/` : '/';
}

export function localePagePath(slug: string, pageSlug = ''): string {
  const cleanPage = pageSlug.replace(/^\/+|\/+$/g, '');
  if (!cleanPage) return localePath(slug);
  return slug ? `/${slug}/${cleanPage}/` : `/${cleanPage}/`;
}
