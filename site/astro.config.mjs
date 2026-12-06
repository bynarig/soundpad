import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Set SITE_URL in Cloudflare Pages environment variables once your custom domain
// is attached (e.g. https://soundpad.app). Falls back to CF_PAGES_URL or a
// placeholder pages.dev URL so local and preview builds always produce valid URLs.
const rawSiteUrl =
  process.env.SITE_URL ||
  process.env.CF_PAGES_URL ||
  'https://soundpad-mac.pages.dev';

const site = rawSiteUrl.endsWith('/') ? rawSiteUrl : `${rawSiteUrl}/`;

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  build: {
    inlineStylesheets: 'always',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/404/'),
      lastmod: new Date(),
    }),
  ],
});
