# Narrative Flow

Narrative Flow is a venture-capital allocation research platform. It separates confirmed historical data, current-year snapshots, and live/provisional observations so speed never hides source quality.

## Routes

- `/` - allocator-to-sector flow map and source ledger
- `/history` - 2006-2025 US/global VC history and narrative regimes
- `/current-year` - 2026 Q1 snapshot, macro context, and WebSocket feed
- `/api/live` - same-origin WebSocket verified replay feed
- `/api/health` - service health

## Data coverage

The 20-year series and 2025 sector split come from the public NVCA/PitchBook data pack. Current-year numbers use the Q1 2026 PitchBook-NVCA Venture Monitor. OECD, SEC Form D, and FRED are documented as the next ingestion connectors. SEC Form D must remain labelled as an exempt-offering proxy, not pure venture capital.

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
