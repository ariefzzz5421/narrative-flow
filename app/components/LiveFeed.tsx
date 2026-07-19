"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Radio, RefreshCw } from "lucide-react";
import { seedLiveEvents } from "../../data/flow-data";
import type { LiveFlowEvent } from "../../lib/types";

type StreamState = "connecting" | "replay" | "live" | "offline";

function defaultSocketUrl() {
  if (typeof window === "undefined") return "";
  const configured = process.env.NEXT_PUBLIC_FLOW_WS_URL;
  if (configured) return configured;
  const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
  return `${protocol}//${window.location.host}/api/live`;
}

export function LiveFeed() {
  const [events, setEvents] = useState<LiveFlowEvent[]>(seedLiveEvents);
  const [state, setState] = useState<StreamState>("connecting");
  const [attempt, setAttempt] = useState(0);
  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const socket = new WebSocket(defaultSocketUrl());
    socketRef.current = socket;
    socket.onopen = () => setState("replay");
    socket.onmessage = (message) => {
      try {
        const payload = JSON.parse(message.data) as LiveFlowEvent & { mode?: "replay" | "live" };
        setState(payload.mode === "live" ? "live" : "replay");
        setEvents((current) => [payload, ...current.filter((item) => item.id !== payload.id)].slice(0, 8));
      } catch {
        setState("offline");
      }
    };
    socket.onerror = () => setState("offline");
    socket.onclose = () => setState((current) => current === "live" ? "offline" : current);
    return () => socket.close();
  }, [attempt]);

  const stateLabel = useMemo(() => ({
    connecting: "connecting",
    replay: "verified replay",
    live: "live ingestion",
    offline: "stream offline",
  })[state], [state]);

  return (
    <section className="live-feed" aria-label="Live capital signal feed">
      <header className="feed-header">
        <div>
          <span className={`live-indicator state-${state}`}><Radio size={14} aria-hidden="true" /> {stateLabel}</span>
          <h2>Capital signal stream</h2>
        </div>
        <button className="refresh-button" type="button" onClick={() => { socketRef.current?.close(); setState("connecting"); setAttempt((value) => value + 1); }}>
          <RefreshCw size={14} aria-hidden="true" /> Reconnect
        </button>
      </header>
      <p className="feed-disclaimer">WebSocket pushes observations as they arrive. “Replay” means sourced historical events are being demonstrated; it is not a new deal announcement.</p>
      <div className="feed-list">
        {events.map((event) => (
          <article key={event.id} className="feed-event">
            <div className="feed-meta">
              <span>{event.sector}</span>
              <time dateTime={event.sourceAsOf}>as of {event.sourceAsOf}</time>
            </div>
            <h3>{event.headline}</h3>
            <p>{event.detail}</p>
            <footer>
              {event.amountB ? <strong>${event.amountB.toFixed(2)}B</strong> : <strong>macro</strong>}
              <a href={event.sourceUrl} target="_blank" rel="noreferrer">{event.source}</a>
              <span className={`confidence confidence-${event.confidence}`}>{event.confidence}</span>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
