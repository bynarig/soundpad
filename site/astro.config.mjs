import { defineConfig } from 'astro/config';

// Set SITE_URL in Cloudflare build variables once your domain is attached
// (e.g. https://soundpad.app or https://soundpad.<account>.workers.dev).
const rawSiteUrl =
  process.env.SITE_URL ||
  process.env.CF_PAGES_URL ||
  'https://soundpad.bynarig.stream';

const site = rawSiteUrl.endsWith('/') ? rawSiteUrl : `${rawSiteUrl}/`;

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  build: {
    inlineStylesheets: 'always',
  },
});
