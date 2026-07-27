# Design — Narrative Flow

A locked design system for the whole analytics product. Every route shares the
same data-first visual language; route-level variation comes from the content,
not from swapping themes.

## Genre

Atmospheric.

## Macrostructure family

- Marketing / landing: Stat-Led with a compact market tape and evidence-first charts.
- Analytics routes: Workbench with one primary chart, supporting metrics, and a source ledger.
- Research / history: Long Document with a shared event rail and aligned chart annotations.

## Theme

- `--color-paper`: `oklch(14% 0.012 145)`
- `--color-paper-2`: `oklch(18% 0.014 145)`
- `--color-ink`: `oklch(96% 0.010 115)`
- `--color-ink-2`: `oklch(89% 0.012 115)`
- `--color-rule`: `oklch(29% 0.018 145)`
- `--color-accent`: `oklch(84% 0.205 123)`
- `--color-focus`: `oklch(90% 0.190 123)`

Light mode is retained as an accessibility and user-preference option. Dark mode
is the default and the primary art direction.

## Typography

- Display: Space Grotesk, weight 600, normal.
- Body: Geist, weight 400–600.
- Data: JetBrains Mono, weight 400–600.
- Display tracking: `-0.05em`.
- Type scale anchor: `--text-display = clamp(4rem, 11vw, 10rem)`.

## Spacing

4-point named scale in `tokens.css`. Components use semantic tokens rather than
route-specific spacing values.

## Motion

- Easings: `--ease-out`, `--ease-in`, and `--ease-in-out`.
- Number and bar reveals communicate data loading; navigation uses a short opacity/transform reveal.
- Reduced motion collapses spatial movement to an opacity change of 150 ms or less.

## Microinteractions stance

- Silent success.
- Focus is immediate and clearly visible.
- Hover is a secondary signal; every action remains usable by keyboard and touch.
- No celebratory motion, cursor effects, or auto-rotating content.

## CTA voice

- Primary actions: compact phosphor fill, squared corners, direct verb.
- Secondary actions: inline text with a rule or arrow.

## Per-page allowances

- Landing may use the generated sector atlas and restrained chart animation.
- Analytics routes use data visualization as the enrichment.
- Research routes prioritize annotations and source links over decoration.

## What pages MUST share

- `NARRATIVE/FLOW` wordmark.
- Midnight graphite surfaces and phosphor accent.
- Space Grotesk + Geist + JetBrains Mono.
- Source labels, period labels, and explicit unavailable states.
- The same event IDs for aligned VC, S&P 500, and BTC annotations.

## What pages MAY differ on

- Hero metric and chart type.
- Number of evidence rows.
- Sector icon selection from the generated atlas.

## Exports

The production CSS token export lives in `tokens.css`.
