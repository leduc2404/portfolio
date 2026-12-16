# leducisme.cv

Portfolio and engineering CV for Lê Đức, an automation & systems engineer in Da Nang
building multi-account automation, parallel AI media pipelines, production web portals,
and local-first software.

Operations Dispatch Manifest visual system (`Bricolage Grotesque`, `Be Vietnam Pro`,
`JetBrains Mono`), light and dark themes with View Transitions API, Vietnamese and English,
true build-time SSG prerendering, interactive bilingual SVG system blueprints
(`SYS-01`–`SYS-06`) on both Home and Case Studies, strict 1-page printable A4 CV sheet,
and machine-readable `llms.txt`. No UI kit, no analytics, no tracking.

## Stack

- React 19 and Vite 7 with build-time SSG prerendering (`react-dom/server` + `hydrateRoot`)
- React Router 7 with language-prefixed routes (`/:lang`, `/:lang/work/:slug`, `/:lang/cv`)
- Plain CSS design system with custom properties (`src/styles`)
- Zero-dependency inline SVG icons and interactive architectural blueprints (`SystemBlueprint`)
- Bricolage Grotesque, Be Vietnam Pro, and JetBrains Mono via Google Fonts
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
npm run sync:routes
npm run generate:og
```

The production build outputs a fully prerendered static site in `dist/`.

`npm run build` automatically runs `scripts/generate-static-meta.mjs`, which:

1. Compiles `src/entry-server.jsx` via Vite SSR and prerenders real HTML into every
   route under `dist/vi` and `dist/en` (home, CV, and all 6 bilingual flagship case studies).
2. Writes route-specific `<head>` SEO metadata, `hreflang` alternates, Open Graph,
   Twitter cards and JSON-LD (`Person`, `ProfilePage`, `TechArticle`).
3. Generates `dist/sitemap.xml`, `dist/llms.txt` and `dist/llms-full.txt`.

`npm run generate:og` renders 1200×630 PNG social cards into `public/og/` via local
Chrome (`npm run generate:og` updates all 8 cards).

## Flagship Systems (6)

1. **Keepframe — Desktop Client & Widget** — Tauri v2 + Rust Win32 desktop-pinned widget, BYOK APK extractor & 5-layer TypeScript SDK
2. **Binance Square Automation** — multi-account endpoint publishing & SQLite WAL queue
3. **Video Localisation Pipeline** — 8-stage parallel Whisper, Gemini, RapidOCR, Remotion & FFmpeg pipeline
4. **Lumen — Multi-Format Ebook Reader** — 15-format local-first reader, 17-table Dexie, chunk sync, BYOK AI, OCR & FSRS
5. **Pham Land — Real Estate Platform** — Next.js 16 SSR portal, normalised Firestore, AI parser & Telegram leads
6. **Quitz — Offline Quiz PWA** — multi-shape JSON parser, Leitner SRS & server-free URL share

## Checks

`npm run verify` runs all quality gates in order:

1. `npm run check:data` — validates the 6 flagship case studies, bilingual parity, `specs`, 6 blueprints, capabilities, related graph and outcomes.
2. `npm run lint` — lints `src/`, `scripts/` and `tests/`.
3. `npm run build` — builds client bundle + runs SSG prerender + writes `sitemap.xml`, `llms.txt` and `llms-full.txt`.
4. `npm run check:seo` — verifies all 16 prerendered HTML pages, non-empty SSR bodies, canonical/hreflang/OG/JSON-LD tags, sitemap, robots, `llms.txt` and 1200×630 OG PNGs.
5. `npm test` — executes the `node:test` unit & SSG verification suite.

## Deployment

Vercel serves static files before the SPA rewrite (`vercel.json`) while preserving
reverse-proxied sub-apps (`/lumen/`, `/quitz/`, `/shop`, `/eco-152/`, `/his-221/`, etc.).
