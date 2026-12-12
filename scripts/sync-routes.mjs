// Sync /go/<slug> shortlinks and X-Robots-Tag noindex headers from src/data/directory.js
// into vercel.json while strictly preserving all existing proxy rewrites and legacy redirects.
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { directoryItems } from '../src/data/directory.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const vercelPath = resolve(root, 'vercel.json');

const config = JSON.parse(await readFile(vercelPath, 'utf8'));

// 1. Ensure X-Robots-Tag: noindex, nofollow headers exist for /hub and /go/*.
const noindexSources = ['/hub(.*)', '/go/(.*)'];
const preservedHeaders = (config.headers ?? []).filter(
  (entry) => !noindexSources.includes(entry.source)
);
const noindexHeaders = noindexSources.map((source) => ({
  source,
  headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
}));
config.headers = [...preservedHeaders, ...noindexHeaders];

// 2. Preserve all non-/go/* redirects untouched, and rebuild /go/<slug> entries cleanly.
const preservedRedirects = (config.redirects ?? []).filter(
  (entry) => !String(entry.source || '').startsWith('/go/')
);
const goRedirects = directoryItems
  .filter((item) => item.mode === 'redirect' && item.goSlug)
  .map((item) => ({
    source: `/go/${item.goSlug}`,
    destination: item.target,
    permanent: false,
  }));

config.redirects = [...preservedRedirects, ...goRedirects];

// 3. Rewrites remain untouched so reverse-proxied sub-apps stay intact.
await writeFile(vercelPath, `${JSON.stringify(config, null, 2)}\n`, 'utf8');
console.log(
  `sync:routes -> preserved ${preservedRedirects.length} redirects & ${config.rewrites?.length ?? 0} rewrites; synced ${goRedirects.length} /go/ shortlinks.`
);
