// Build-time SSG prerenderer, static <head> metadata generator, sitemap.xml,
// and machine-readable llms.txt / llms-full.txt exporter.
import { existsSync } from 'node:fs';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build as viteBuild } from 'vite';
import { capabilities } from '../src/data/capabilities.js';
import { diagramSlugs } from '../src/data/diagrams.js';
import { record } from '../src/data/record.js';
import {
  absoluteUrl,
  alternateLocaleFor,
  caseJsonLd,
  cvJsonLd,
  localeFor,
  personJsonLd,
  site,
} from '../src/data/site.js';
import { work } from '../src/data/work.js';
import { ui } from '../src/i18n/ui.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = resolve(root, 'dist');
const distSsr = resolve(root, 'dist-ssr');
const seoPattern = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/;
const rootPattern = /<div id="root"><\/div>/;

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const jsonLdBlock = (jsonLd) => {
  const json = JSON.stringify(jsonLd, null, 2).replace(/</g, '\\u003c');
  const indented = json
    .split('\n')
    .map((line) => `    ${line}`)
    .join('\n');

  return `<script type="application/ld+json" id="page-jsonld">\n${indented}\n    </script>`;
};

function headBlock({ title, description, path, lang, type, image, imageAlt, jsonLd }) {
  const basePath = path.replace(/^\/(vi|en)(?=\/|$)/, '');
  const canonical = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);
  const viUrl = absoluteUrl(`/vi${basePath}`);
  const enUrl = absoluteUrl(`/en${basePath}`);
  const locale = localeFor[lang] || localeFor.vi;
  const alternateLocale = alternateLocaleFor[lang] || alternateLocaleFor.vi;

  return `<!-- seo:start -->
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="${escapeHtml(canonical)}" />
    <link rel="alternate" hreflang="vi" href="${escapeHtml(viUrl)}" />
    <link rel="alternate" hreflang="en" href="${escapeHtml(enUrl)}" />
    <link rel="alternate" hreflang="x-default" href="${escapeHtml(viUrl)}" />

    <meta property="og:type" content="${escapeHtml(type)}" />
    <meta property="og:site_name" content="leducisme.cv" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:url" content="${escapeHtml(canonical)}" />
    <meta property="og:image" content="${escapeHtml(imageUrl)}" />
    <meta property="og:image:width" content="${site.ogSize.width}" />
    <meta property="og:image:height" content="${site.ogSize.height}" />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:alt" content="${escapeHtml(imageAlt)}" />
    <meta property="og:locale" content="${locale}" />
    <meta property="og:locale:alternate" content="${alternateLocale}" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${escapeHtml(imageUrl)}" />
    <meta name="twitter:image:alt" content="${escapeHtml(imageAlt)}" />

    ${jsonLdBlock(jsonLd)}
    <!-- seo:end -->`;
}

function renderPage(base, lang, block, appHtml) {
  return base
    .replace(/<html lang="[^"]*">/, `<html lang="${lang}">`)
    .replace(seoPattern, block)
    .replace(rootPattern, () => `<div id="root">${appHtml}</div>`);
}

async function writePage(parts, content) {
  const file = resolve(dist, ...parts, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, content, 'utf8');
}

function sitemap() {
  const paths = [
    { vi: '/vi', en: '/en' },
    { vi: '/vi/cv', en: '/en/cv' },
    ...work.map((project) => ({
      vi: `/vi/work/${project.slug}`,
      en: `/en/work/${project.slug}`,
    })),
  ];

  const urls = paths.flatMap(({ vi, en }) =>
    [vi, en].map(
      (path) => `  <url>
    <loc>${escapeHtml(absoluteUrl(path))}</loc>
    <lastmod>${site.updated}</lastmod>
    <xhtml:link rel="alternate" hreflang="vi" href="${escapeHtml(absoluteUrl(vi))}" />
    <xhtml:link rel="alternate" hreflang="en" href="${escapeHtml(absoluteUrl(en))}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeHtml(absoluteUrl(vi))}" />
  </url>`
    )
  );

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
}

function generateLlmsTxt() {
  const systems = work.filter((item) => item.group === 'systems');
  const personal = work.filter((item) => item.group === 'personal');

  const lines = [
    `# ${site.name} (${site.url})`,
    '',
    `> ${ui.en.meta.homeDescription}`,
    '',
    `- Location: Da Nang, Vietnam`,
    `- Education: B.Sc. Financial Technology, Duy Tan University (2024 — present)`,
    `- Email: ${site.mail}`,
    `- GitHub: ${site.github}`,
    `- Updated: ${site.updated}`,
    '',
    '## Core Pages',
    '',
    `- [Home (English)](${absoluteUrl('/en')})`,
    `- [Home (Vietnamese)](${absoluteUrl('/vi')})`,
    `- [Printable CV / Dossier (English)](${absoluteUrl('/en/cv')})`,
    `- [Printable CV / Dossier (Vietnamese)](${absoluteUrl('/vi/cv')})`,
    `- [Complete Technical Dossier (Markdown)](${absoluteUrl('/llms-full.txt')})`,
    '',
    '## Capabilities',
    '',
    ...capabilities.map(
      (cap) => `- **${cap.title.en}**: ${cap.tools.join(', ')} — ${cap.note.en}`
    ),
    '',
    '## Operating Record (Gross, Self-Recorded, Rounded)',
    '',
    ...record.programs.map((item) => `- ${item.label.en}: ${item.value} (${item.note.en})`),
    '',
    `> ${record.footnote.en}`,
    '',
    `## Systems (${systems.length})`,
    '',
    ...systems.map(
      (item) =>
        `- [${item.title}](${absoluteUrl(`/en/work/${item.slug}`)}) (${item.year}, ${item.status}${diagramSlugs.has(item.slug) ? ', architecture map' : ''}): ${item.summary.en}`
    ),
    '',
    `## Personal & Local-First Projects (${personal.length})`,
    '',
    ...personal.map(
      (item) =>
        `- [${item.title}](${absoluteUrl(`/en/work/${item.slug}`)}) (${item.year}, ${item.status}${diagramSlugs.has(item.slug) ? ', architecture map' : ''}): ${item.summary.en}`
    ),
    '',
  ];

  return lines.join('\n');
}

function generateLlmsFullTxt() {
  const sections = [
    generateLlmsTxt().trim(),
    '',
    '---',
    '',
    '## Detailed Case Dossiers',
    '',
    ...work.map((project, index) => {
      const specs = (project.specs ?? [])
        .map((spec) => `- ${spec.label.en}: ${spec.value.en}`)
        .join('\n');
      const constraints = project.constraints.en.map((item) => `- ${item}`).join('\n');
      const approach = project.approach.en
        .map((step, idx) => `${idx + 1}. **${step.title}**: ${step.body}`)
        .join('\n');
      const incident = project.incident?.en
        ? `\n### Incident Note\n${project.incident.en}\n`
        : '';
      const notes = project.notes.en.map((item) => `- ${item}`).join('\n');
      const links = project.links.length
        ? `\n### Links\n${project.links.map((link) => `- ${link.href}`).join('\n')}\n`
        : '';

      return `### ${String(index + 1).padStart(2, '0')}. ${project.title}
- URL (EN): ${absoluteUrl(`/en/work/${project.slug}`)}
- URL (VI): ${absoluteUrl(`/vi/work/${project.slug}`)}
- Category: ${project.category.en} | Year: ${project.year} | Status: ${project.status} | Group: ${project.group}
- Role: ${project.role.en}
- Stack: ${project.stack.join(', ')}

${project.summary.en}

#### Technical Specs
${specs}

#### Context
${project.context.en}

#### Technical Constraints
${constraints}

#### Engineering Decisions
${approach}
${incident}
#### Limits & Notes
${notes}
${links}`;
    }),
  ];

  return `${sections.join('\n')}\n`;
}

const base = await readFile(resolve(dist, 'index.html'), 'utf8');

if (!seoPattern.test(base)) {
  throw new Error('dist/index.html is missing the seo:start / seo:end markers');
}
if (!rootPattern.test(base)) {
  throw new Error('dist/index.html is missing the <div id="root"></div> mount node');
}

const missingCards = [
  'home',
  'cv',
  ...work.map((project) => project.slug),
].filter((name) => !existsSync(resolve(root, 'public', 'og', `${name}.png`)));

if (missingCards.length > 0) {
  throw new Error(
    `Missing OG cards: ${missingCards.join(', ')}. Run npm run generate:og first.`
  );
}

// Compile SSR entry cleanly via Vite so every route ships true prerendered HTML.
await viteBuild({
  root,
  logLevel: 'silent',
  build: {
    ssr: resolve(root, 'src', 'entry-server.jsx'),
    outDir: distSsr,
    emptyOutDir: true,
    rollupOptions: {
      output: {
        format: 'esm',
        entryFileNames: 'entry-server.mjs',
      },
    },
  },
});

const ssrModuleUrl = `${pathToFileURL(resolve(distSsr, 'entry-server.mjs')).href}?t=${Date.now()}`;
const { render } = await import(ssrModuleUrl);

try {
  // Prerender root index.html as Vietnamese home fallback for direct `/` loads.
  const defaultRootHtml = renderPage(
    base,
    'vi',
    headBlock({
      title: ui.vi.meta.homeTitle,
      description: ui.vi.meta.homeDescription,
      path: '/vi',
      lang: 'vi',
      type: 'website',
      image: '/og/home.png',
      imageAlt: ui.vi.meta.homeTitle,
      jsonLd: personJsonLd,
    }),
    render('/vi')
  );
  await writeFile(resolve(dist, 'index.html'), defaultRootHtml, 'utf8');

  for (const lang of ['vi', 'en']) {
    const title = ui[lang].meta.homeTitle;
    const description = ui[lang].meta.homeDescription;

    await writePage(
      [lang],
      renderPage(
        base,
        lang,
        headBlock({
          title,
          description,
          path: `/${lang}`,
          lang,
          type: 'website',
          image: '/og/home.png',
          imageAlt: title,
          jsonLd: personJsonLd,
        }),
        render(`/${lang}`)
      )
    );

    const cvTitle = ui[lang].cv.metaTitle;
    const cvDescription = ui[lang].cv.metaDescription;

    await writePage(
      [lang, 'cv'],
      renderPage(
        base,
        lang,
        headBlock({
          title: cvTitle,
          description: cvDescription,
          path: `/${lang}/cv`,
          lang,
          type: 'profile',
          image: '/og/cv.png',
          imageAlt: cvTitle,
          jsonLd: cvJsonLd(lang),
        }),
        render(`/${lang}/cv`)
      )
    );
  }

  for (const project of work) {
    for (const lang of ['vi', 'en']) {
      const title = `${project.title} — Lê Đức`;
      const description = project.summary[lang];

      await writePage(
        [lang, 'work', project.slug],
        renderPage(
          base,
          lang,
          headBlock({
            title,
            description,
            path: `/${lang}/work/${project.slug}`,
            lang,
            type: 'article',
            image: `/og/${project.slug}.png`,
            imageAlt: `${project.title} — Lê Đức`,
            jsonLd: caseJsonLd(project, lang),
          }),
          render(`/${lang}/work/${project.slug}`)
        )
      );
    }
  }

  await writeFile(resolve(dist, 'sitemap.xml'), sitemap(), 'utf8');
  await writeFile(resolve(dist, 'llms.txt'), generateLlmsTxt(), 'utf8');
  await writeFile(resolve(dist, 'llms-full.txt'), generateLlmsFullTxt(), 'utf8');

  const routeCount = 4 + work.length * 2;
  console.log(
    `ssg prerender: ${routeCount} HTML pages, ${routeCount} sitemap URLs, llms.txt & llms-full.txt`
  );
} finally {
  await rm(distSsr, { recursive: true, force: true });
}
