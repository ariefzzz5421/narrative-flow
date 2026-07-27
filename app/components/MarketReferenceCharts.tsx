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
import {
  annualFlows,
  btcReference,
  globalEvents,
  SOURCE_URLS,
  sp500Reference,
} from "../../data/flow-data";

const tooltipStyle = {
  background: "var(--color-graphite)",
  border: "1px solid var(--color-rule-dark)",
  borderRadius: "var(--radius-sm)",
  color: "var(--color-on-dark)",
  fontFamily: "var(--font-mono)",
  fontSize: "var(--text-xs)",
};

function EventLines({ withLabels = false }: { withLabels?: boolean }) {
  return globalEvents.map((event) => (
    <ReferenceLine
      key={event.code}
      x={event.year}
      stroke="var(--color-warning)"
      strokeDasharray="3 5"
      strokeOpacity={0.65}
      label={withLabels ? {
        value: event.code,
        position: "insideTopLeft",
        fill: "var(--color-warning)",
        fontSize: 9,
      } : undefined}
    />
  ));
}

export function MarketReferenceCharts() {
  return (
    <section className="benchmark-suite" aria-labelledby="benchmark-title">
      <header className="benchmark-heading">
        <div>
          <p className="overline">One timeline · three markets</p>
          <h2 id="benchmark-title">Capital, public risk, and Bitcoin.</h2>
        </div>
        <p>
          Shared event markers align the dates. They are context, not proof that one event caused every move.
        </p>
      </header>

      <div className="event-rail" aria-label="Important global events used in all charts">
        {globalEvents.map((event) => (
          <a href={event.sourceUrl} target="_blank" rel="noreferrer" key={event.code}>
            <span>{event.year}</span>
            <strong>{event.code}</strong>
            <small>{event.title}</small>
          </a>
        ))}
      </div>

      <div className="benchmark-grid">
        <article className="benchmark-chart">
          <header>
            <div><span>Global venture</span><strong>$501.1B</strong></div>
            <small>2025 deal value · USD billions</small>
          </header>
          <div className="benchmark-canvas" role="img" aria-label="Global venture deal value with important global event markers from 2006 to 2025">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={annualFlows} margin={{ top: 26, right: 12, left: -15, bottom: 0 }}>
                <defs>
                  <linearGradient id="vcBenchmarkFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-accent)" stopOpacity={0.22} />
                    <stop offset="100%" stopColor="var(--color-accent)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--color-rule)" vertical={false} />
                <XAxis dataKey="year" type="number" domain={[2006, 2025]} tick={{ fill: "var(--color-ink-4)", fontSize: 9 }} axisLine={false} tickLine={false} tickCount={6} />
                <YAxis tick={{ fill: "var(--color-ink-4)", fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={(value) => `$${value}B`} />
                <Tooltip contentStyle={tooltipStyle} formatter={(value) => [`$${Number(value).toFixed(1)}B`, "Global VC"]} labelFormatter={(year) => `Year ${year}`} />
                <EventLines withLabels />
                <Area type="monotone" dataKey="globalDealValueB" stroke="var(--color-accent)" fill="url(#vcBenchmarkFill)" strokeWidth={2.2} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="benchmark-chart">
          <header>
            <div><span>S&amp;P 500</span><strong>482.7</strong></div>
            <small>2006 = 100 · year-end price index</small>
          </header>
          <div className="benchmark-canvas" role="img" aria-label="S&P 500 indexed year-end price series with important global event markers from 2006 to 2025">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={sp500Reference} margin={{ top: 26, right: 12, left: -15, bottom: 0 }}>
                <CartesianGrid stroke="var(--color-rule)" vertical={false} />
                <XAxis dataKey="year" type="number" domain={[2006, 2025]} tick={{ fill: "var(--color-ink-4)", fontSize: 9 }} axisLine={false} tickLine={false} tickCount={6} />
                <YAxis tick={{ fill: "var(--color-ink-4)", fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={(value) => `${value}`} />
                <Tooltip contentStyle={tooltipStyle} formatter={(value, name) => [name === "indexed" ? Number(value).toFixed(1) : Number(value).toLocaleString("en-US"), name === "indexed" ? "Indexed" : "Year-end level"]} labelFormatter={(year) => `Year ${year}`} />
                <EventLines />
                <Line type="monotone" dataKey="indexed" name="indexed" stroke="var(--color-signal-2)" strokeWidth={2.2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="benchmark-chart">
          <header>
            <div><span>Bitcoin</span><strong>$87.5K</strong></div>
            <small>2025 year-end · log scale</small>
          </header>
          <div className="benchmark-canvas" role="img" aria-label="Bitcoin year-end USD price on a logarithmic scale with important global event markers from 2010 to 2025">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={btcReference} margin={{ top: 26, right: 12, left: -4, bottom: 0 }}>
                <CartesianGrid stroke="var(--color-rule)" vertical={false} />
                <XAxis dataKey="year" type="number" domain={[2006, 2025]} tick={{ fill: "var(--color-ink-4)", fontSize: 9 }} axisLine={false} tickLine={false} tickCount={6} />
                <YAxis scale="log" domain={[0.1, 100000]} tick={{ fill: "var(--color-ink-4)", fontSize: 9 }} axisLine={false} tickLine={false} ticks={[1, 10, 100, 1000, 10000, 100000]} tickFormatter={(value) => value >= 1000 ? `$${value / 1000}K` : `$${value}`} />
                <Tooltip contentStyle={tooltipStyle} formatter={(value) => [`$${Number(value).toLocaleString("en-US", { maximumFractionDigits: 2 })}`, "BTC"]} labelFormatter={(year) => `Year ${year}`} />
                <EventLines />
                <Line type="monotone" dataKey="value" stroke="var(--color-warning)" strokeWidth={2.2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </article>
      </div>

      <p className="benchmark-source">
        S&amp;P reference: <a href={SOURCE_URLS.sp500} target="_blank" rel="noreferrer">Damodaran / NYU</a> with the official index linked at <a href={SOURCE_URLS.sp500Official} target="_blank" rel="noreferrer">S&amp;P DJI</a>. Bitcoin: <a href={SOURCE_URLS.coinMetrics} target="_blank" rel="noreferrer">Coin Metrics PriceUSD</a>. Annual observations use the last available day of each calendar year.
      </p>
    </section>
  );
}
