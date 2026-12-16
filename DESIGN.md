# Design System — Operations Dispatch Manifest

## Direction Contract

- **Visual World**: Operations Dispatch Manifest (`seed:e4c73112dec8a697`)
- **Approved Comp**: `.impeccable/mocks/decision/assigned.png`
- **Core Grammar**: Full-bleed technical dispatch manifest framed by `2px` heavy horizontal horizon rules (`--rule-heavy`) and `1px` internal ledger divisions (`--line`), zero rounded cards, zero floating shadows, zero decorative dot-grids.
- **Raised Disciplines (from direction roll)**:
  1. Neutral tonal hierarchy that survives monochrome printing without color dependency.
  2. Direct fixed system codes (`SYS-01`–`SYS-06`) paired with instant Vermilion fault-guard disclosure.
  3. Bespoke 1-to-1 bilingual SVG topologies (`full` + `compact`) with real directional and multi-branch/hub-and-spoke routing.
  4. Active-stage focus (`is-selected` vs `is-receded`) dimming inactive nodes while tracing a pipeline.
  5. Single monumental `2px` horizon rule separating the identity masthead from live operational proof.
  6. Toggleable structural disclosure (`Chế độ bảng điều phối` / `Xem cả 6 bảng` + responsive mobile accordion).

## Color Tokens

### Light (`:root` — Archival Bond Paper)
- `--bg`: `#f2f2ee` (Cool Archival Bond Paper)
- `--surface`: `#f8f8f5` (Crisp Sheet Surface)
- `--surface-subtle`: `#e7e7e0`
- `--ink`: `#111311` (Stamp Black)
- `--ink-2`: `#343834`
- `--muted`: `#545954`
- `--inv-bg`: `#111311` (Active ledger row charcoal inversion)
- `--inv-ink`: `#f2f2ee`
- `--rule-heavy`: `#111311`
- `--accent` / `--btn-bg`: `#0c6b47` (Customs Forest Green for primary actions & operating signal)
- `--accent-ink`: `#085436`
- `--warn`: `#b83a1d` (Signal Vermilion strictly for incident & fault-guard callouts)
- `--warn-soft`: `rgba(184, 58, 29, 0.08)`

### Dark (`[data-theme='dark']` — Night Operations Desk)
- `--bg`: `#101210`
- `--surface`: `#161916`
- `--surface-subtle`: `#1e221e`
- `--ink`: `#eeefe9`
- `--ink-2`: `#bcc0b8`
- `--muted`: `#8f958b`
- `--inv-bg`: `#eeefe9`
- `--inv-ink`: `#101210`
- `--rule-heavy`: `#d8dcd3`
- `--accent`: `#3cd08e` / `--accent-ink`: `#5ae0a4` (WCAG AA on dark ledger surfaces)
- `--btn-bg`: `#0f7a51` / `--btn-hover`: `#139160` (high-contrast white text `#ffffff` on button)
- `--warn`: `#ef6f50` / `--warn-soft`: `rgba(239, 111, 80, 0.12)`

## Typography

All three families ship Google Fonts `vietnamese` subsets with crisp diacritic geometry (`Lê Đức`, `Tự động hoá`, `Vận đơn vận hành`):
- **Display (`--font-display`)**: `'Bricolage Grotesque'`, weights `500`, `600`, `700`. Hero capped at `4.75rem`, `line-height: 1`, tracking `-0.04em`.
- **Body / UI (`--font-sans`)**: `'Be Vietnam Pro'`, weights `400`, `500`, `600`, italic `400`. `16px` (`1rem`) body floor.
- **Technical Mono (`--font-mono`)**: `'JetBrains Mono'`, weights `400`, `500`, `tabular-nums` (`>= 12px` minimum label size). Used for `SYS-01`–`SYS-06`, dates, stack separators (`.tag-inline` with `/` dividers eliminating orphan middots), and SVG captions.

## Cross-Surface Grammar

- **Home (`/vi`, `/en`)**: Non-redundant Manifest Masthead (`<h1>Lê Đức</h1>` + green CTA `Mở CV A4 ↗` + email copy cell + 4-row spec rail) → 2px Horizon Rule → Two-Pane 6-System Dispatch Ledger (`SYS-01`–`SYS-06` + live compact bilingual SVG + Vermilion fault-guard callout) → Capabilities (`tag-inline`) → Practical Outcomes (Portfolio keeps all 3 figures: `$4,000+`, `≈ $500`, `≈ $2,200`) → Contact.
- **Case Studies (`/vi/work/:slug`, `/en/work/:slug`)**: `SYS-01`–`SYS-06` header badges, `2px` header horizon rule, bespoke interactive SVG schematic (`SystemBlueprint` full mode with VI/EN toggle parity), constraints, architecture decisions, and Vermilion incident frame.
- **Single-Page A4 CV (`/vi/cv`, `/en/cv`)**: Balanced `32% / 68%` two-column sheet calibrated to fit **strictly 1 A4 page** in print PDF. Left rail holds Education, Core Stack, Verified 6-System Highlights (no `OKX Square` or `Airdrop` references on the CV), Engineering Principles, and Languages; main column holds concise 2-bullet impact summaries (`cvBullets`) for all 6 systems (`keepframe` as `SYS-01`, `quitz` canonical slug).
