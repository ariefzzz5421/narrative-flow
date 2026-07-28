# Design — Narrative Flow

This is the locked design system for the analytics product. Every route uses the
same institutional research language; route variation comes from the dataset and
decision task, not from a theme swap.

## Genre and audience

- Genre: modern-minimal, data-dense institutional research.
- Primary audience: investors, founders, analysts, and researchers comparing
  capital allocation across time, sectors, and firms.
- Default appearance: dark. Light mode remains a first-class preference.

## Macrostructure family

- Landing: stat-led allocation workbench.
- Analytics: Split Studio with one primary analytical surface and a compact
  evidence ledger.
- VC leaderboard: Catalogue with sortable tabular data and a selected-firm dossier.
- Research/history: Long Document with a shared event rail and aligned annotations.

## Theme — Institutional Navy

- `--color-paper`: `oklch(15% 0.020 255)`
- `--color-paper-2`: `oklch(19% 0.024 255)`
- `--color-paper-3`: `oklch(23% 0.026 255)`
- `--color-ink`: `oklch(95% 0.010 250)`
- `--color-ink-2`: `oklch(86% 0.014 250)`
- `--color-rule`: `oklch(29% 0.026 255)`
- `--color-accent`: `oklch(67% 0.140 245)`
- `--color-focus`: `oklch(74% 0.160 245)`

Steel blue is reserved for selected states, chart emphasis, and primary actions.
It should occupy less than five percent of a typical viewport. There are no
decorative gradients, neon glows, or glass panels.

## Typography

- Display: Space Grotesk, weight 600.
- Body: Geist, weight 400–600.
- Data: JetBrains Mono, weight 400–600.
- Display tracking: `-0.045em`.
- Headline anchor: `--text-display = clamp(3.5rem, 7vw, 5.5rem)`.
- Large data anchor: `--text-stat = clamp(4rem, 9vw, 8rem)`.

## Spacing and structure

- Four-point named scale in `tokens.css`.
- Corners remain compact; tables and charts use rules instead of card shadows.
- Navigation follows N11: a compact institutional masthead with a structured
  route catalogue.
- Footer follows Ft1: a masthead-style research disclaimer, source date, and
  product mark.

## Motion and interaction

- Motion communicates selection and changes in data state.
- Global-event arrow boxes move no more than four pixels on selection.
- Table-row and navigation transitions use `--dur-short`.
- Reduced motion collapses spatial movement to a 150 ms opacity transition.
- Every interactive element supports hover, focus, active, disabled,
  selected, loading, empty, and error states where applicable.

## Data language

- AUM and RAUM are labelled separately.
- “Gains” means a selected LP-reported fund metric, never a firm-wide return.
- A missing comparable metric is shown as “Not publicly disclosed,” never zero.
- Event timestamps preserve source precision. If an official source publishes
  a date but not a standardized time, the UI says so explicitly.
- Official firm marks are used only for identification and retain their
  respective owners’ trademarks.

## Per-page allowances

- Landing may use the generated sector atlas as compact navigational iconography.
- Analytics routes use charts as the primary enrichment.
- The leaderboard uses official firm marks, a sortable table, and one selected
  firm dossier.
- Research routes prioritize annotations and source links over decoration.

## Exports

### CSS custom properties

The canonical production export lives in `tokens.css`.

### Tailwind v4 theme mapping

```css
@theme inline {
  --color-paper: var(--color-paper);
  --color-surface: var(--color-paper-2);
  --color-ink: var(--color-ink);
  --color-muted: var(--color-ink-4);
  --color-accent: var(--color-accent);
  --font-sans: var(--font-body);
  --font-mono: var(--font-mono);
}
```

### DTCG token JSON

```json
{
  "color": {
    "paper": { "$type": "color", "$value": "oklch(15% 0.020 255)" },
    "ink": { "$type": "color", "$value": "oklch(95% 0.010 250)" },
    "accent": { "$type": "color", "$value": "oklch(67% 0.140 245)" },
    "rule": { "$type": "color", "$value": "oklch(29% 0.026 255)" }
  },
  "radius": {
    "sm": { "$type": "dimension", "$value": "4px" },
    "md": { "$type": "dimension", "$value": "8px" }
  }
}
```

### shadcn CSS variables

```css
:root {
  --background: var(--color-paper);
  --foreground: var(--color-ink);
  --card: var(--color-paper-2);
  --card-foreground: var(--color-ink);
  --primary: var(--color-accent);
  --primary-foreground: var(--color-accent-ink);
  --border: var(--color-rule);
  --ring: var(--color-focus);
}
```
