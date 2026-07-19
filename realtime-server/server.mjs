import { createServer } from "node:http";
import { WebSocketServer, WebSocket } from "ws";

const port = Number(process.env.FLOW_WS_PORT ?? 8787);
const ingestToken = process.env.FLOW_INGEST_TOKEN;
const seed = [
  {
    id: "q1-2026-capital",
    type: "capital",
    headline: "Q1 US venture deal value confirmed",
    detail: "Five deals explain 73.2% of the quarter, so breadth remains weak.",
    sector: "All sectors",
    amountB: 267.2,
    observedAt: "2026-04-15T13:00:00.000Z",
    sourceAsOf: "2026-03-31",
    source: "PitchBook-NVCA Venture Monitor",
    sourceUrl: "https://nvca.org/wp-content/uploads/2026/04/Q1-2026-PitchBook-NVCA-Venture-Monitor.pdf",
    confidence: "confirmed",
  },
  {
    id: "q1-2026-ai",
    type: "capital",
    headline: "AI absorbs 88.8% of Q1 deal value",
    detail: "AI represented 42.5% of deal count; dollars are more concentrated than deals.",
    sector: "AI & ML",
    amountB: 237.27,
    observedAt: "2026-04-15T13:01:00.000Z",
    sourceAsOf: "2026-03-31",
    source: "PitchBook-NVCA Venture Monitor",
    sourceUrl: "https://nvca.org/wp-content/uploads/2026/04/Q1-2026-PitchBook-NVCA-Venture-Monitor.pdf",
    confidence: "confirmed",
  },
];

const wss = new WebSocketServer({ noServer: true });
const broadcast = (event, mode = "live") => {
  const message = JSON.stringify({ ...event, mode });
  for (const client of wss.clients) if (client.readyState === WebSocket.OPEN) client.send(message);
};

const server = createServer((request, response) => {
  if (request.url === "/health") {
    response.writeHead(200, { "content-type": "application/json" });
    response.end(JSON.stringify({ status: "ok", clients: wss.clients.size }));
    return;
  }

  if (request.url === "/ingest" && request.method === "POST") {
    if (!ingestToken || request.headers.authorization !== `Bearer ${ingestToken}`) {
      response.writeHead(401, { "content-type": "application/json" });
      response.end(JSON.stringify({ error: "A valid FLOW_INGEST_TOKEN is required." }));
      return;
    }
    let raw = "";
    request.on("data", (chunk) => { raw += chunk; });
    request.on("end", () => {
      try {
        const event = JSON.parse(raw);
        const required = ["id", "type", "headline", "detail", "sector", "sourceAsOf", "source", "sourceUrl", "confidence"];
        if (required.some((field) => !event[field])) throw new Error("Missing required event fields.");
        broadcast({ ...event, observedAt: event.observedAt ?? new Date().toISOString() });
        response.writeHead(202, { "content-type": "application/json" });
        response.end(JSON.stringify({ accepted: true, clients: wss.clients.size }));
      } catch (error) {
        response.writeHead(400, { "content-type": "application/json" });
        response.end(JSON.stringify({ error: error instanceof Error ? error.message : "Invalid JSON." }));
      }
    });
    return;
  }

  response.writeHead(404, { "content-type": "application/json" });
  response.end(JSON.stringify({ error: "Not found." }));
});

server.on("upgrade", (request, socket, head) => {
  if (request.url !== "/live") return socket.destroy();
  wss.handleUpgrade(request, socket, head, (client) => wss.emit("connection", client, request));
});

wss.on("connection", (client) => {
  seed.forEach((event, index) => setTimeout(() => {
    if (client.readyState === WebSocket.OPEN) client.send(JSON.stringify({ ...event, mode: "replay" }));
  }, index * 500));
});

server.listen(port, "127.0.0.1", () => {
  process.stdout.write(`Narrative Flow realtime server: ws://127.0.0.1:${port}/live\n`);
});
