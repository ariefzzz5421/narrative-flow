/** Cloudflare Worker entry point for the vinext-starter template. */
import { handleImageOptimization, DEFAULT_DEVICE_SIZES, DEFAULT_IMAGE_SIZES } from "vinext/server/image-optimization";
import handler from "vinext/server/app-router-entry";
import { seedLiveEvents } from "../data/flow-data";

interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  IMAGES: {
    input(stream: ReadableStream): {
      transform(options: Record<string, unknown>): {
        output(options: { format: string; quality: number }): Promise<{ response(): Response }>;
      };
    };
  };
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

type AcceptingWebSocket = WebSocket & { accept(): void };

function createReplaySocket(): Response {
  const Pair = (globalThis as unknown as {
    WebSocketPair: new () => { 0: WebSocket; 1: AcceptingWebSocket };
  }).WebSocketPair;
  const pair = new Pair();
  const client = pair[0];
  const server = pair[1];
  let index = 0;

  server.accept();
  const push = () => {
    const event = seedLiveEvents[index % seedLiveEvents.length];
    server.send(JSON.stringify({ ...event, mode: "replay" }));
    index += 1;
  };
  push();
  const timer = setInterval(push, 10_000);
  server.addEventListener("close", () => clearInterval(timer));
  server.addEventListener("error", () => clearInterval(timer));

  return new Response(null, {
    status: 101,
    webSocket: client,
  } as ResponseInit & { webSocket: WebSocket });
}

// Image security config. SVG sources with .svg extension auto-skip the
// optimization endpoint on the client side (served directly, no proxy).
// To route SVGs through the optimizer (with security headers), set
// dangerouslyAllowSVG: true in next.config.js and uncomment below:
// const imageConfig: ImageConfig = { dangerouslyAllowSVG: true };

const worker = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/live") {
      if (request.headers.get("Upgrade")?.toLowerCase() !== "websocket") {
        return Response.json({ status: "upgrade_required", mode: "verified_replay" }, { status: 426 });
      }
      return createReplaySocket();
    }

    if (url.pathname === "/api/health") {
      return Response.json({ status: "ok", service: "narrative-flow", stream: "websocket" });
    }

    if (url.pathname === "/_vinext/image") {
      const allowedWidths = [...DEFAULT_DEVICE_SIZES, ...DEFAULT_IMAGE_SIZES];
      return handleImageOptimization(request, {
        fetchAsset: (path) => env.ASSETS.fetch(new Request(new URL(path, request.url))),
        transformImage: async (body, { width, format, quality }) => {
          const result = await env.IMAGES.input(body).transform(width > 0 ? { width } : {}).output({ format, quality });
          return result.response();
        },
      }, allowedWidths);
    }

    return handler.fetch(request, env, ctx);
  },
};

export default worker;
