# Narrative Flow

Narrative Flow is a venture-capital allocation research platform. It separates confirmed historical data, current-year snapshots, and live/provisional observations so speed never hides source quality.

## Routes

- `/` - catch-all funding workbench with year selector and sector routing
- `/history` - 2006-2025 US/global VC history and narrative regimes
- `/current-year` - 2026 H1 snapshot, macro context, and WebSocket feed
- `/global-venture` - global VC totals, regional flow, selected firms, and event-aligned S&P 500/BTC references
- `/vc-leaderboard` - disclosed VC AUM/RAUM, selected LP-reported fund performance, and official portfolio examples
- `/ai` - US AI venture value and concentration checkpoints
- `/crypto` - global Q1 2026 crypto startup funding by category and stage
- `/stock` - VC-backed IPO and acquisition exits into public markets
- `/api/live` - same-origin WebSocket verified replay feed
- `/api/health` - service health
- `/api/vc-leaderboard` - free source-tagged JSON; supports `sort=aum|irr|multiple` and `sector=<term>`

## Data coverage

The 20-year series and 2025 sector split come from the public NVCA/PitchBook data pack. Current-year numbers use the Q2 2026 PitchBook-NVCA Venture Monitor; crypto uses Galaxy Research. KPMG Venture Pulse supplies Q4 2025 global and regional context. The S&P 500 reference uses year-end values from NYU Damodaran with S&P Dow Jones Indices linked as the official index source; Bitcoin uses Coin Metrics PriceUSD. OECD, SEC Form D, and FRED are documented as additional ingestion connectors. SEC Form D remains labelled as an exempt-offering proxy, not pure venture capital.

Historical annual totals are public and comparable. Exact historical sector taxonomies are not fabricated when the underlying licensed data is unavailable. Crypto is global, NVCA totals are US-focused, and those universes are shown separately rather than added together.

The VC leaderboard ranks only public, date-tagged AUM or RAUM disclosures. “Gains” are selected CalPERS fund or managed-account observations and are never presented as firm-wide returns. Official portfolio pages provide the selected investment examples. The endpoint is keyless and cached daily, while the underlying official sources remain periodic rather than real-time.

The landing page globe is an interactive geographic orientation layer built with COBE. Its markers and arcs identify named capital hubs; they do not encode investment size. The generated country atlas covers the United States, United Kingdom, India, and Israel because those countries are explicitly named in the current product copy. The imagery is editorial context rather than a data source.

## Local development

On Windows PowerShell, start the site with the environment variable set before invoking vinext:

```powershell
$env:WRANGLER_LOG_PATH='.wrangler/wrangler.log'
npx vinext dev
```

The same-origin `/api/live` endpoint will stream verified replay events. To test real ingestion, copy `.env.example`, set a strong token, then start the standalone broker:

```powershell
npm run realtime
```

Set `NEXT_PUBLIC_FLOW_WS_URL=ws://127.0.0.1:8787/live` before building the app. `POST /ingest` accepts a source-tagged event only when the bearer token matches `FLOW_INGEST_TOKEN`.

## Production realtime

The Sites worker WebSocket endpoint is deliberately replay-only. For multi-client live broadcasting, deploy `realtime-server/server.mjs` on infrastructure that supports long-lived WebSockets, or replace it with a managed broker. Point `NEXT_PUBLIC_FLOW_WS_URL` at its `wss://` URL. Do not expose `FLOW_INGEST_TOKEN` to the browser.

## Verification

```powershell
$env:WRANGLER_LOG_PATH='.wrangler/wrangler.log'
npx vinext build
node --test tests/rendered-html.test.mjs
```

For Vercel, `npm run build:vercel` runs the native Next.js production build while the default `npm run build` preserves the Sites/Vinext target.
