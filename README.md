# leducisme.cv

Portfolio and technical dossier for Lê Đức, a fintech student in Da Nang building
automation systems, AI pipelines, web products and browser tooling.

Editorial monograph layout, light and dark themes with View Transitions API,
Vietnamese and English, true build-time SSG prerendering, interactive system
blueprints, keyboard-first Command Palette (`⌘K` / `/`), printable A4 CV sheet,
and machine-readable `llms.txt`. No UI kit, no analytics, no tracking.

## Stack

- React 19 and Vite 7 with build-time SSG prerendering (`react-dom/server` + `hydrateRoot`)
- React Router 7 with language-prefixed routes (`/:lang`, `/:lang/work/:slug`, `/:lang/cv`)
- Plain CSS design system with custom properties (`src/styles`)
- Zero-dependency inline SVG icons and interactive architectural blueprints (`SystemBlueprint`)
- Newsreader, Inter Tight and JetBrains Mono via Google Fonts
- Node 22 built-in test runner (`node:test`)

## Development

```bash
npm install
npm run dev
npm run build
npm run lint
npm run test
npm run check:data
npm run check:seo
npm run verify
npm run generate:og
```

The production build outputs a fully prerendered static site in `dist/`.

`npm run build` automatically runs `scripts/generate-static-meta.mjs`, which:

1. Compiles `src/entry-server.jsx` via Vite SSR and prerenders real HTML into every
   route under `dist/vi` and `dist/en` (home, CV, and all 14 bilingual case studies).
2. Writes route-specific `<head>` SEO metadata, `hreflang` alternates, Open Graph,
   Twitter cards and JSON-LD (`Person`, `ProfilePage`, `TechArticle`).
3. Generates `dist/sitemap.xml`, `dist/llms.txt` and `dist/llms-full.txt`.

`npm run generate:og` renders 1200×630 PNG social cards into `public/og/` via local
Chrome (pass specific names like `node scripts/generate-og.mjs cv` to update a subset).

## Structure

```
src/
  AppRoutes.jsx          routes, redirects and scroll management
  entry-server.jsx       React 19 SSR/SSG entry for build-time prerendering
  components/            layout, Command Palette, copy micro-interactions, home sections
  components/diagrams/   interactive data-driven SVG SystemBlueprint renderer
  data/                  work index, 7 interactive blueprints, record, capabilities, site facts
  data/projects/         one file per case study (with verified 3-item specs & domain)
  data/related.js        curated related-work pairs
  i18n/                  language provider, VI/EN interface copy
  lib/                   theme (View Transitions), document metadata, diacritic search, clipboard
  pages/                 Home, CaseStudyPage, CvPage, NotFound
  styles/                tokens, base, layout, home, case, cv
scripts/                 data validation, SSG + meta + llms generator, SEO verification, OG cards
tests/                   unit & SSG integration tests (node:test)
```

## Content

Each case study lives in its own file under `src/data/projects/`. `work.js`
imports them and defines display order.

To add a project: copy an existing file, update fields (including `domain` and
the 3-item `specs` list), import it in `work.js`, add related slugs in
`src/data/related.js`, generate its OG card with `node scripts/generate-og.mjs <slug>`,
and run `npm run verify`.

Interactive architectural blueprints live in `src/data/diagrams.js` and render
automatically via `SystemBlueprint.jsx` on matching case studies. Each node
declares bilingual `mechanism` and `guard` notes for the built-in Stage Inspector.

Record figures are deliberately coarse and live in `src/data/record.js`: one
rounded total per programme, with no weekly series or campaign ledger. They are
gross, self-recorded and approximate; the footnote in the record section says so
and must be preserved if the numbers change.

## Routes

- `/:lang` — home (`vi` or `en`), supports URL filter state `?domain=&status=&q=`
- `/:slug` — short project route redirecting cleanly to `/vi/work/:slug` (e.g. `/lumen-reader`, `/bds-phamland`)
- `/:lang/work/:slug` — technical case dossier (with `[` / `]` sequential navigation)
- `/:lang/cv` — printable A4 engineering dossier & CV generated from live site data
- `/:lang/projects/:slug` — redirects legacy links to `/:lang/work/:slug`
- `/app/*` — Vercel subpath gateways & reverse proxies for live web projects (`/app/lumen`, `/app/quitz`, `/app/affiliate-shop`, `/app/eco-152/`, `/app/his-221/`, `/app/snbn/`, `/app/quynhnhi/`, `/app/ins-json`, `/app/exam-renderer`)
- `/llms.txt` & `/llms-full.txt` — machine-readable Markdown summaries
- unknown paths under a language render the 404 page

## Checks

`npm run verify` runs all quality gates in order:

1. `npm run check:data` — validates all case studies, bilingual parity, `specs`, blueprints, capabilities, related graph and record.
2. `npm run lint` — lints `src/`, `scripts/` and `tests/`.
3. `npm run build` — builds client bundle + runs SSG prerender + writes `sitemap.xml`, `llms.txt` and `llms-full.txt`.
4. `npm run check:seo` — verifies all 32 prerendered HTML pages, non-empty SSR bodies, canonical/hreflang/OG/JSON-LD tags, sitemap, robots, `llms.txt` and 1200×630 OG PNGs.
5. `npm test` — executes the `node:test` unit & SSG verification suite.

`.github/workflows/ci.yml` runs `npm run verify` on pushes and pull requests.

## Deployment

Vercel serves static files before the SPA rewrite (`vercel.json`), so prerendered
HTML pages in `dist/vi` and `dist/en`, `sitemap.xml`, `llms.txt` and `og/*.png`
are served directly at the edge with security and immutable asset caching headers.
