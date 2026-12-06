import type { APIRoute } from 'astro';
import { LOCALES, localePath } from '../data/i18n/locales';

const GUIDE_PATHS = [
  '/discord-soundboard-mac/',
  '/virtual-microphone-mac/',
  '/soundpad-alternative-mac/',
] as const;

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://soundpad.bynarig.stream/');
  const lastmod = new Date().toISOString();
  const rootUrl = new URL('/', base).toString();

  const hreflangLinks = [
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${xmlEscape(rootUrl)}" />`,
    ...LOCALES.map(
      (loc) =>
        `    <xhtml:link rel="alternate" hreflang="${xmlEscape(loc.hreflang)}" href="${xmlEscape(
          new URL(localePath(loc.slug), base).toString()
        )}" />`
    ),
  ].join('\n');

  const screenshots = [
    {
      loc: new URL('/screenshots/icons-1950.webp', base).toString(),
      title: 'Soundpad for Mac — icon view with global hotkeys and playlists',
    },
    {
      loc: new URL('/screenshots/list-1950.webp', base).toString(),
      title: 'Soundpad for Mac — list view with sort and filter controls',
    },
    {
      loc: new URL('/screenshots/settings-1040.webp', base).toString(),
      title: 'Soundpad for Mac — built-in virtual microphone and audio routing settings',
    },
  ];

  const imageXml = screenshots
    .map(
      (img) => `    <image:image>
      <image:loc>${xmlEscape(img.loc)}</image:loc>
      <image:title>${xmlEscape(img.title)}</image:title>
    </image:image>`
    )
    .join('\n');

  const localizedEntries = LOCALES.map((loc) => {
    const locUrl = new URL(localePath(loc.slug), base).toString();
    const includeImages = loc.slug === '';
    return `  <url>
    <loc>${xmlEscape(locUrl)}</loc>
    <lastmod>${lastmod}</lastmod>
${hreflangLinks}${includeImages ? `\n${imageXml}` : ''}
  </url>`;
  });

  const guideEntries = GUIDE_PATHS.map((path) => {
    const locUrl = new URL(path, base).toString();
    return `  <url>
    <loc>${xmlEscape(locUrl)}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
>
${[...localizedEntries, ...guideEntries].join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
