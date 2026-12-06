import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

// Set SITE_URL in Cloudflare build variables once your domain is attached
// (e.g. https://soundpad.app or https://soundpad.<account>.workers.dev).
const rawSiteUrl =
  process.env.SITE_URL ||
  process.env.CF_PAGES_URL ||
  'https://soundpad.bynarig.stream';

const site = rawSiteUrl.endsWith('/') ? rawSiteUrl : `${rawSiteUrl}/`;

function collectHtmlFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) collectHtmlFiles(full, out);
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function extractInlineScriptHashes(html) {
  const hashes = new Set();
  const re = /<script([^>]*)>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    const attrs = m[1] || '';
    const body = m[2] || '';
    if (/type\s*=\s*["']application\/ld\+json["']/i.test(attrs)) continue;
    if (/\bsrc\s*=/i.test(attrs)) continue;
    const digest = crypto.createHash('sha256').update(body, 'utf8').digest('base64');
    hashes.add(`'sha256-${digest}'`);
  }
  return hashes;
}

/**
 * Computes exact SHA-256 hashes of every executable inline <script> in the built HTML
 * and injects them into dist/_headers so strict CSP works with zero 'unsafe-inline'.
 */
function syncCspScriptHash() {
  return {
    name: 'sync-csp-script-hash',
    hooks: {
      'astro:build:done'({ dir, logger }) {
        const outDir = fileURLToPath(dir);
        const headersPath = path.join(outDir, '_headers');
        if (!fs.existsSync(headersPath)) return;

        const htmlFiles = collectHtmlFiles(outDir);
        const allHashes = new Set();
        for (const file of htmlFiles) {
          for (const h of extractInlineScriptHashes(fs.readFileSync(file, 'utf8'))) {
            allHashes.add(h);
          }
        }

        const scriptSrc = allHashes.size > 0 ? Array.from(allHashes).sort().join(' ') : "'none'";
        const headers = fs.readFileSync(headersPath, 'utf8');
        const updated = headers.replace(/script-src\s+[^;]+;/, `script-src ${scriptSrc};`);
        fs.writeFileSync(headersPath, updated, 'utf8');
        logger.info(`Synced CSP script-src (${allHashes.size} hash across ${htmlFiles.length} HTML files): ${scriptSrc}`);
      },
    },
  };
}

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  build: {
    inlineStylesheets: 'always',
  },
  integrations: [syncCspScriptHash()],
});
