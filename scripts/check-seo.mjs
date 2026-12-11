// Verify the static SSG output that crawlers and users see:
// prerendered HTML bodies, head metadata, sitemap, robots, llms.txt and 1200x630 OG cards.
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  absoluteUrl,
  alternateLocaleFor,
  localeFor,
  site,
} from '../src/data/site.js';
import { work } from '../src/data/work.js';
import { ui } from '../src/i18n/ui.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = resolve(root, 'dist');
const errors = [];
const expectedShells = 4 + work.length * 2;

async function read(path) {
  try {
    return await readFile(path, 'utf8');
  } catch {
    errors.push(`missing ${path}`);
    return '';
  }
}

function expect(condition, message) {
  if (!condition) errors.push(message);
}

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

function checkJsonLd(html, expectedType, label) {
  const match = html.match(/<script type="application\/ld\+json" id="page-jsonld">([\s\S]*?)<\/script>/);
  if (!match) {
    errors.push(`${label}: missing page JSON-LD`);
    return;
  }

  try {
    const data = JSON.parse(match[1]);
    expect(data['@type'] === expectedType, `${label}: JSON-LD type ${data['@type']}`);
  } catch {
    errors.push(`${label}: invalid JSON-LD`);
  }
}

function checkPrerenderedBody(html, expectedH1, label) {
  expect(!html.includes('<div id="root"></div>'), `${label}: empty root div (not prerendered)`);
  expect(html.includes('<main id="main"'), `${label}: missing prerendered <main>`);
  expect(
    html.includes(`<h1`) && html.includes(escapeHtml(expectedH1)),
    `${label}: missing prerendered h1 "${expectedH1}"`
  );
}

function checkHead(html, { label, lang, path, image, type, jsonLdType }) {
  const canonical = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);
  const basePath = path.replace(/^\/(vi|en)(?=\/|$)/, '');
  const viUrl = absoluteUrl(`/vi${basePath}`);
  const enUrl = absoluteUrl(`/en${basePath}`);
  const locale = localeFor[lang];
  const alternateLocale = alternateLocaleFor[lang];

  expect(html.includes(`<html lang="${lang}">`), `${label}: wrong html lang`);
  expect(html.includes(`<link rel="canonical" href="${canonical}" />`), `${label}: missing canonical`);
  expect(html.includes(`hreflang="vi" href="${viUrl}"`), `${label}: missing vi alternate`);
  expect(html.includes(`hreflang="en" href="${enUrl}"`), `${label}: missing en alternate`);
  expect(html.includes(`hreflang="x-default" href="${viUrl}"`), `${label}: missing x-default`);
  expect(html.includes(`property="og:url" content="${canonical}"`), `${label}: missing og:url`);
  expect(html.includes(`property="og:image" content="${imageUrl}"`), `${label}: missing og:image`);
  expect(html.includes(`property="og:type" content="${type}"`), `${label}: wrong og:type`);
  expect(html.includes(`property="og:locale" content="${locale}"`), `${label}: wrong og:locale`);
  expect(
    html.includes(`property="og:locale:alternate" content="${alternateLocale}"`),
    `${label}: wrong alternate locale`
  );
  expect(html.includes('name="twitter:card" content="summary_large_image"'), `${label}: missing twitter card`);
  expect(html.includes('name="robots" content="index, follow"'), `${label}: missing robots index`);
  checkJsonLd(html, jsonLdType, label);
}

for (const lang of ['vi', 'en']) {
  const html = await read(resolve(dist, lang, 'index.html'));
  if (html) {
    checkHead(html, {
      label: `${lang} home`,
      lang,
      path: `/${lang}`,
      image: '/og/home.png',
      type: 'website',
      jsonLdType: 'Person',
    });
    checkPrerenderedBody(html, ui[lang].hero.name, `${lang} home`);
    expect(html.includes(`<title>${escapeHtml(ui[lang].meta.homeTitle)}</title>`), `${lang} home: wrong title`);
    expect(html.includes(escapeHtml(ui[lang].meta.homeDescription)), `${lang} home: wrong description`);
  }

  const cvHtml = await read(resolve(dist, lang, 'cv', 'index.html'));
  if (cvHtml) {
    checkHead(cvHtml, {
      label: `${lang} cv`,
      lang,
      path: `/${lang}/cv`,
      image: '/og/cv.png',
      type: 'profile',
      jsonLdType: 'ProfilePage',
    });
    checkPrerenderedBody(cvHtml, ui[lang].hero.name, `${lang} cv`);
    expect(cvHtml.includes(`<title>${escapeHtml(ui[lang].cv.metaTitle)}</title>`), `${lang} cv: wrong title`);
  }
}

for (const project of work) {
  for (const lang of ['vi', 'en']) {
    const label = `${lang}/${project.slug}`;
    const html = await read(resolve(dist, lang, 'work', project.slug, 'index.html'));
    if (!html) continue;

    checkHead(html, {
      label,
      lang,
      path: `/${lang}/work/${project.slug}`,
      image: `/og/${project.slug}.png`,
      type: 'article',
      jsonLdType: 'TechArticle',
    });
    checkPrerenderedBody(html, project.title, label);

    expect(
      html.includes(`<title>${escapeHtml(`${project.title} — Lê Đức`)}</title>`),
      `${label}: wrong title`
    );
    expect(html.includes(escapeHtml(project.summary[lang])), `${label}: wrong description`);
  }
}

const shellFiles = [
  ...['vi', 'en'].flatMap((lang) => [
    resolve(dist, lang, 'index.html'),
    resolve(dist, lang, 'cv', 'index.html'),
  ]),
  ...work.flatMap((project) =>
    ['vi', 'en'].map((lang) => resolve(dist, lang, 'work', project.slug, 'index.html'))
  ),
];
const shellCount = shellFiles.filter((file) => existsSync(file)).length;
expect(shellCount === expectedShells, `shell count ${shellCount}/${expectedShells}`);

const sitemap = await read(resolve(dist, 'sitemap.xml'));
const sitemapUrls = (sitemap.match(/<loc>/g) ?? []).length;
expect(sitemapUrls === expectedShells, `sitemap URLs ${sitemapUrls}/${expectedShells}`);
expect((sitemap.match(/hreflang="x-default"/g) ?? []).length === sitemapUrls, 'sitemap: missing x-default');
expect(sitemap.includes(absoluteUrl('/vi/cv')), 'sitemap: missing /vi/cv');
for (const project of work) {
  expect(sitemap.includes(absoluteUrl(`/vi/work/${project.slug}`)), `sitemap: missing ${project.slug}`);
}

const robots = await read(resolve(dist, 'robots.txt'));
expect(robots.includes(`Sitemap: ${absoluteUrl('/sitemap.xml')}`), 'robots: missing sitemap');

const llmsTxt = await read(resolve(dist, 'llms.txt'));
expect(llmsTxt.includes(site.name) && llmsTxt.includes('/en/cv'), 'llms.txt: missing core facts');
const llmsFull = await read(resolve(dist, 'llms-full.txt'));
for (const project of work) {
  expect(llmsFull.includes(project.title), `llms-full.txt: missing ${project.slug}`);
}

const cardNames = ['home', 'cv', ...work.map((project) => project.slug)];
for (const name of cardNames) {
  const file = resolve(root, 'public', 'og', `${name}.png`);
  if (!existsSync(file)) {
    errors.push(`missing OG card ${name}.png`);
    continue;
  }

  const png = await readFile(file);
  if (png.toString('ascii', 1, 4) !== 'PNG') {
    errors.push(`invalid PNG ${name}.png`);
    continue;
  }

  const width = png.readUInt32BE(16);
  const height = png.readUInt32BE(20);
  if (width !== site.ogSize.width || height !== site.ogSize.height) {
    errors.push(`OG card ${name}.png is ${width}x${height}`);
  }
}

console.log(
  errors.length
    ? `ERRORS:\n${errors.join('\n')}`
    : `seo & ssg: ok (${expectedShells} prerendered pages, ${cardNames.length} cards, ${sitemapUrls} sitemap URLs, llms.txt)`
);

if (errors.length) process.exitCode = 1;
