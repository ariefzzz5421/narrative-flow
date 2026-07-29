# Design — Narrative Flow

This is the locked design system for the full analytics product. Every route
shares the same orbital capital-intelligence language; route variation comes
from the dataset and analytical task, not from theme swapping.

## Genre and audience

- Genre: atmospheric modern-minimal, data-dense and interactive.
- Primary audience: investors, founders, analysts, and researchers comparing
  capital allocation across markets, firms, countries, and time.
- Default appearance: dark. Light mode remains fully supported.

## Macrostructure family

- Landing: Orbital Split Studio — narrative and headline metric on the left,
  interactive capital globe on the right.
- Analytics: Workbench with one primary analytical surface and compact source
  ledger.
- VC leaderboard: Catalogue with a sortable table and selected-firm dossier.
- Research/history: Long Document with a shared event rail and aligned chart
  annotations.

## Theme — Orbital Ink

- `--color-paper`: `oklch(11% 0.025 265)`
- `--color-paper-2`: `oklch(15% 0.030 265)`
- `--color-paper-3`: `oklch(20% 0.035 265)`
- `--color-ink`: `oklch(96% 0.010 245)`
- `--color-ink-2`: `oklch(87% 0.018 245)`
- `--color-rule`: `oklch(28% 0.040 260)`
- `--color-accent`: `oklch(76% 0.145 210)`
- `--color-accent-2`: `oklch(70% 0.170 285)`
- `--color-focus`: `oklch(82% 0.155 210)`

Electric cyan identifies active data and navigation. Violet is reserved for
secondary signals and the generated country atlas. Neither may become a
full-page fill. Surfaces are opaque and high-contrast; visual depth comes from
layering, rules, and real data motion rather than glass or decorative blobs.

## Typography

- Display: Space Grotesk, weight 600.
- Body: Geist, weight 400–600.
- Data: JetBrains Mono, weight 400–600.
- Display tracking: `-0.05em`.
- Headline anchor: `--text-display = clamp(3.25rem, 6.4vw, 6rem)`.
- Large data anchor: `--text-stat = clamp(3.5rem, 7vw, 6.75rem)`.

## Navigation and structure

- Navigation follows N11 with a right-aligned vertical route drawer.
- Route rows are numbered rectangular items ordered top-to-bottom.
- Footer remains Ft1: a compact research masthead and disclaimer.
- Four-point named spacing in `tokens.css`; all new components consume tokens.

## Globe interaction

- The globe auto-rotates when idle, pauses while dragged, and supports arrow-key
  rotation when focused.
- Markers represent only countries and hubs already named in the product.
- Reduced motion disables idle rotation while preserving manual control.
- The canvas has a static accessible description and keyboard instructions.

## Generated country imagery

- One four-panel atlas covers the United States, United Kingdom, India, and
  Israel because those countries are explicitly named in current product copy.
- Images are editorial context, not evidence, maps, flags, or quantitative data.
- Country cards always retain a textual reason for inclusion.

## Data language

- AUM and RAUM remain separately labelled.
- “Gains” means a selected LP-reported fund metric, never a firm-wide return.
- Missing comparable metrics remain “Not publicly disclosed,” never zero.
- Event timestamps preserve source precision.
- Generated imagery never substitutes for a source or factual geographic claim.

## Motion and states

- Motion communicates selection, flow, and globe position.
- Hover, focus, active, selected, disabled, loading, empty, error, and success
  states follow the shared interaction rules.
- Reduced motion collapses spatial transitions to 150 ms or less.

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
  --color-secondary: var(--color-accent-2);
  --font-sans: var(--font-body);
  --font-mono: var(--font-mono);
}
```

### DTCG token JSON

```json
{
  "color": {
    "paper": { "$type": "color", "$value": "oklch(11% 0.025 265)" },
    "ink": { "$type": "color", "$value": "oklch(96% 0.010 245)" },
    "accent": { "$type": "color", "$value": "oklch(76% 0.145 210)" },
    "secondary": { "$type": "color", "$value": "oklch(70% 0.170 285)" },
    "rule": { "$type": "color", "$value": "oklch(28% 0.040 260)" }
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
