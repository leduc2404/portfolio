# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Technical Hiring Managers (Tech Leads, Engineering Managers, HR)**: Evaluating systems thinking, fault tolerance, code architecture, and real operational judgment within 30 seconds.
- **Direct Clients & Businesses**: Looking for an engineer who turns repetitive manual workflows into durable automation pipelines, AI media tooling, or production web apps.

## Product Purpose

`leducisme.cv` is the bilingual (VI / EN) engineering portfolio, technical case-study showcase, and printable A4 CV of **Lê Đức**. It exists to prove production engineering capability through concrete systems, interactive architectural blueprints, and reconciled outcomes rather than vague claims.

## Positioning

A fintech student who ships and operates real production systems: endpoint-level multi-account automation, parallel CPU-constrained AI media pipelines, 15-format local-first browser software, production Next.js portals, and zero-backend offline study PWAs.

## Operating Context

- Static SSG web application built with React 19, Vite 7, and React Router 7, deployed on Vercel (`vercel.json` reverse-proxies live apps under primary-domain subpaths such as `/lumen/` and `/quitz/`).
- No external UI kits, no analytics, no tracking cookies.
- Must render cleanly in light and dark themes across desktop (`1920×1000`, `1440×900`), mobile (`390×844`), and A4 print PDF (`/:lang/cv`).

## Capabilities and Constraints

- **5 Flagship Systems Only**: `binance-square` (`SYS-01`), `video-automation` (`SYS-02`), `lumen-reader` (`SYS-03`), `bds-phamland` (`SYS-04`), and `quitz` (`SYS-05`, with legacy `/work/hoctap` redirect preserved). All minor experiments and academic scripts are excluded from the showcase.
- **Bilingual Interactive Architecture Maps**: All 5 flagship projects include bespoke VI/EN interactive SVG flow diagrams (`SystemBlueprint`) in both compact Home Dispatch Ledger views and full Case Study views (including 8-stage parallel branching on `SYS-02` and hub-and-spoke on `SYS-03`).
- **Subpath Preservation**: `vercel.json` rewrites and redirects for live sub-apps must remain untouched.
- **Bilingual Parity**: Complete Vietnamese (`vi`) and English (`en`) parity enforced at build/test time (`npm run check:data`).

## Brand Commitments

- **Name**: Lê Đức
- **Domain**: `leducisme.cv`
- **Email**: `contact@leducisme.cv` (configured & active)
- **GitHub**: `github.com/leduc2404`
- **Location**: Da Nang, Vietnam (GMT+7)
- **Education**: B.Sc. Financial Technology, Duy Tan University (2024 — present)

## Evidence on Hand

- **5 live/operating systems**: Binance Square Automation (`$4,000+` gross cumulative payouts), Video Localisation Pipeline, Lumen Multi-Format Ebook Reader (`leducisme.cv/lumen/`), Pham Land Real Estate Platform (`bdsphamland.com`), Quitz Offline Quiz PWA (`leducisme.cv/quitz/`).
- **3 rounded outcome figures on Portfolio only**: `$4,000+` (Binance Square), `≈ $500` (OKX Square private signed-API run), `≈ $2,200` (on-chain & airdrop campaigns, 2024–2025). On the printable **A4 CV (`/:lang/cv`)**, standalone outcomes (`OKX Square` and `Airdrop`) are excluded so every CV highlight maps cleanly to the 5 flagship systems.
- **5 interactive SVG architecture blueprints** (`src/data/diagrams.js`).

## Product Principles

1. **Proof Over Claims**: Lead with architecture, constraints, failure recovery, and verified numbers.
2. **Curated Depth Over Volume**: 5 substantial flagship systems beat 14 uneven entries.
3. **Calm Precision**: Zero decorative clutter, zero defensive disclaimers, zero self-indulgent UI gimmicks.
4. **Native Vietnamese & English Craft**: Equal typographic poise across both languages.

## Accessibility & Inclusion

- WCAG AA+ contrast (`>= 4.5:1` body, `>= 3:1` display/UI) across light and dark themes.
- Minimum label size `>= 12px` (`0.75rem`), full keyboard navigation, `prefers-reduced-motion` support, and semantic landmarks.
