"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ArrowUpRight, CalendarClock } from "lucide-react";
import { useState } from "react";
import {
  annualFlows,
  btcReference,
  globalEvents,
  marketCapSnapshots,
  SOURCE_URLS,
  sp500Reference,
} from "../../data/flow-data";

type GlobalEvent = (typeof globalEvents)[number];

const tooltipStyle = {
  background: "var(--color-graphite)",
  border: "1px solid var(--color-rule-dark)",
  borderRadius: "var(--radius-sm)",
  color: "var(--color-on-dark)",
  fontFamily: "var(--font-mono)",
  fontSize: "var(--text-xs)",
};

function EventMarkerLabel({
  viewBox,
  event,
  active,
  onSelect,
}: {
  viewBox?: { x?: number; y?: number };
  event: GlobalEvent;
  active: boolean;
  onSelect: (code: string) => void;
}) {
  const x = viewBox?.x ?? 0;
  const y = viewBox?.y ?? 0;
  return (
    <g
      className={`chart-event-marker${active ? " is-active" : ""}`}
      transform={`translate(${x - 26} ${y + 2})`}
      onClick={(pointerEvent) => {
        pointerEvent.stopPropagation();
        onSelect(event.code);
      }}
      role="button"
      aria-label={`Select ${event.title}, ${event.dateLabel}`}
      tabIndex={0}
      onKeyDown={(keyEvent) => {
        if (keyEvent.key === "Enter" || keyEvent.key === " ") {
          keyEvent.preventDefault();
          keyEvent.stopPropagation();
          onSelect(event.code);
        }
      }}
    >
      <rect width="52" height="31" rx="3" />
      <path d="M23 31 L29 31 L26 37 Z" />
      <text x="26" y="12" textAnchor="middle">{event.code}</text>
      <text className="chart-event-date" x="26" y="24" textAnchor="middle">{event.dateLabel.replace(" 20", " ’")}</text>
    </g>
  );
}

function EventLines({
  activeCode,
  onSelect,
  withLabels = false,
}: {
  activeCode: string;
  onSelect: (code: string) => void;
  withLabels?: boolean;
}) {
  return globalEvents.map((event) => {
    const active = activeCode === event.code;
    return (
      <ReferenceLine
        key={event.code}
        x={event.timelineX}
        stroke="var(--color-warning)"
        strokeDasharray={active ? undefined : "3 5"}
        strokeOpacity={active ? 0.95 : 0.38}
        strokeWidth={active ? 1.75 : 1}
        label={
          withLabels
            ? (props) => (
                <EventMarkerLabel
                  {...props}
                  event={event}
                  active={active}
                  onSelect={onSelect}
                />
              )
            : undefined
        }
      />
    );
  });
}

function ChartEventBrief({ event }: { event: GlobalEvent }) {
  return (
    <aside className="chart-event-brief" aria-live="polite" aria-label={`Selected event: ${event.title}`}>
      <div>
        <strong>{event.code}</strong>
        <time dateTime={event.occurredAt}>{event.dateLabel}</time>
      </div>
      <span>{event.title}</span>
      <p>{event.detail}</p>
    </aside>
  );
}

export function MarketReferenceCharts() {
  const [activeCode, setActiveCode] = useState<string>(globalEvents[2].code);
  const activeEvent =
    globalEvents.find((event) => event.code === activeCode) ?? globalEvents[2];

  return (
    <section className="benchmark-suite" aria-labelledby="benchmark-title">
      <header className="benchmark-heading">
        <div>
          <p className="overline">One timeline · three markets</p>
          <h2 id="benchmark-title">Capital, public risk, and Bitcoin.</h2>
        </div>
        <p>
          Select an arrow marker to align its official timestamp across the
          three charts. Timing is context, not proof of causality.
        </p>
      </header>

      <div className="event-rail" aria-label="Important global events used in all charts">
        {globalEvents.map((event) => (
          <button
            type="button"
            aria-pressed={activeCode === event.code}
            className={activeCode === event.code ? "is-selected" : undefined}
            onClick={() => setActiveCode(event.code)}
            key={event.code}
          >
            <span>{event.dateLabel}</span>
            <strong>{event.code}</strong>
            <small>{event.title}</small>
          </button>
        ))}
      </div>

      <article className="event-dossier" aria-live="polite">
        <div className="event-dossier-code">{activeEvent.code}</div>
        <div>
          <span><CalendarClock size={14} aria-hidden="true" /> Exact source precision</span>
          <h3>{activeEvent.title}</h3>
          <p>{activeEvent.detail}</p>
        </div>
        <dl>
          <div><dt>Date</dt><dd>{activeEvent.dateLabel}</dd></div>
          <div><dt>Time</dt><dd>{activeEvent.timeLabel}</dd></div>
        </dl>
        <a href={activeEvent.sourceUrl} target="_blank" rel="noreferrer">
          Official source <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </article>

      <div className="benchmark-grid">
        <article className="benchmark-chart">
          <header>
            <div><span>Global venture</span><strong>$501.1B</strong></div>
            <small>2025 deal value · USD billions</small>
          </header>
          <div className="benchmark-canvas" role="img" aria-label="Global venture deal value with selectable global event arrow markers from 2006 to 2025">
            <ChartEventBrief event={activeEvent} />
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={annualFlows} margin={{ top: 48, right: 22, left: -15, bottom: 0 }}>
                <CartesianGrid stroke="var(--color-rule)" vertical={false} />
                <XAxis dataKey="year" type="number" domain={[2006, 2025]} tick={{ fill: "var(--color-ink-4)", fontSize: 9 }} axisLine={false} tickLine={false} tickCount={6} />
                <YAxis tick={{ fill: "var(--color-ink-4)", fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={(value) => `$${value}B`} />
                <Tooltip trigger="hover" cursor={false} contentStyle={tooltipStyle} formatter={(value) => [`$${Number(value).toFixed(1)}B`, "Global VC"]} labelFormatter={(year) => `Year ${year}`} />
                <EventLines activeCode={activeCode} onSelect={setActiveCode} withLabels />
                <Area type="monotone" dataKey="globalDealValueB" stroke="var(--color-accent)" fill="var(--color-accent)" fillOpacity={0.1} strokeWidth={2.2} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="benchmark-chart">
          <header>
            <div className="benchmark-metrics">
              <div><span>S&amp;P 500</span><strong>482.7</strong><small>Indexed level</small></div>
              <div><span>Market cap</span><strong>${marketCapSnapshots.sp500T.toFixed(2)}T</strong><small>{marketCapSnapshots.asOf}</small></div>
            </div>
            <small>2006 = 100 · year-end price index</small>
          </header>
          <div className="benchmark-canvas" role="img" aria-label="S&P 500 indexed year-end price series aligned to the selected global event">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={sp500Reference} margin={{ top: 26, right: 12, left: -15, bottom: 0 }}>
                <CartesianGrid stroke="var(--color-rule)" vertical={false} />
                <XAxis dataKey="year" type="number" domain={[2006, 2025]} tick={{ fill: "var(--color-ink-4)", fontSize: 9 }} axisLine={false} tickLine={false} tickCount={6} />
                <YAxis tick={{ fill: "var(--color-ink-4)", fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={(value) => `${value}`} />
                <Tooltip trigger="hover" cursor={false} contentStyle={tooltipStyle} formatter={(value, name) => [name === "indexed" ? Number(value).toFixed(1) : Number(value).toLocaleString("en-US"), name === "indexed" ? "Indexed" : "Year-end level"]} labelFormatter={(year) => `Year ${year}`} />
                <EventLines activeCode={activeCode} onSelect={setActiveCode} />
                <Line type="monotone" dataKey="indexed" name="indexed" stroke="var(--color-signal-2)" strokeWidth={2.2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="benchmark-chart">
          <header>
            <div className="benchmark-metrics">
              <div><span>Bitcoin</span><strong>$87.5K</strong><small>Year-end price</small></div>
              <div><span>Market cap</span><strong>${marketCapSnapshots.bitcoinT.toFixed(2)}T</strong><small>{marketCapSnapshots.asOf}</small></div>
            </div>
            <small>2025 year-end · log scale</small>
          </header>
          <div className="benchmark-canvas" role="img" aria-label="Bitcoin year-end USD price on a logarithmic scale aligned to the selected global event">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={btcReference} margin={{ top: 26, right: 12, left: -4, bottom: 0 }}>
                <CartesianGrid stroke="var(--color-rule)" vertical={false} />
                <XAxis dataKey="year" type="number" domain={[2006, 2025]} tick={{ fill: "var(--color-ink-4)", fontSize: 9 }} axisLine={false} tickLine={false} tickCount={6} />
                <YAxis scale="log" domain={[0.1, 100000]} tick={{ fill: "var(--color-ink-4)", fontSize: 9 }} axisLine={false} tickLine={false} ticks={[1, 10, 100, 1000, 10000, 100000]} tickFormatter={(value) => value >= 1000 ? `$${value / 1000}K` : `$${value}`} />
                <Tooltip trigger="hover" cursor={false} contentStyle={tooltipStyle} formatter={(value) => [`$${Number(value).toLocaleString("en-US", { maximumFractionDigits: 2 })}`, "BTC"]} labelFormatter={(year) => `Year ${year}`} />
                <EventLines activeCode={activeCode} onSelect={setActiveCode} />
                <Line type="monotone" dataKey="value" stroke="var(--color-warning)" strokeWidth={2.2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </article>
      </div>

      <p className="benchmark-source">
        S&amp;P reference: <a href={SOURCE_URLS.sp500} target="_blank" rel="noreferrer">Damodaran / NYU</a>, official index at <a href={SOURCE_URLS.sp500Official} target="_blank" rel="noreferrer">S&amp;P DJI</a>, and 2025 aggregate market value from <a href={SOURCE_URLS.sp500MarketCap} target="_blank" rel="noreferrer">S&amp;P Market Attributes</a>. Bitcoin price and market cap: <a href={SOURCE_URLS.coinMetrics} target="_blank" rel="noreferrer">Coin Metrics</a>; market cap follows <a href={SOURCE_URLS.coinMetricsMarketCap} target="_blank" rel="noreferrer">CapMrktCurUSD</a>. Annual observations use the last available day of each calendar year.
      </p>
    </section>
  );
}
