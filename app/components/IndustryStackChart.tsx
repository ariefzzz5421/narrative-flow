"use client";

import { useMemo, useState } from "react";
import { ExternalLink } from "lucide-react";
import { industrySeries, industrySourceName, industrySourceUrl } from "../../data/sector-history";

const W = 960;
const H = 380;
const PAD = { top: 26, right: 8, bottom: 30, left: 46 };
const PLOT_W = W - PAD.left - PAD.right;
const PLOT_H = H - PAD.top - PAD.bottom;

type Segment = { name: string; color: string; value: number };

/**
 * The long view: US venture funding by industry, 2000-2014, in the
 * PwC/NVCA MoneyTree taxonomy — a separate US-basis series that is never
 * blended with the global Crunchbase-basis chart above it. Complete
 * 2000-2013; 2014 shows only the industries with a published full-year
 * figure. Same stacked pattern as SectorStackChart.
 */
export function IndustryStackChart() {
  const years = useMemo(() => {
    const set = new Set<number>();
    industrySeries.forEach((s) => Object.keys(s.byYear).forEach((y) => set.add(Number(y))));
    return [...set].sort((a, b) => a - b);
  }, []);
  const [hidden, setHidden] = useState<Set<string>>(new Set());
  const [selected, setSelected] = useState<number>(2000);

  const visible = industrySeries.filter((s) => !hidden.has(s.name));
  const allColumns = years.map((year) => {
    const segments: Segment[] = visible
      .map((s) => {
        const v = s.byYear[String(year)];
        return v === null || v === undefined ? null : { name: s.name, color: s.color, value: v };
      })
      .filter((x): x is Segment => x !== null)
      .sort((a, b) => b.value - a.value);
    return { year, segments, total: segments.reduce((a, x) => a + x.value, 0), reported: segments.length };
  });
  // Years where every industry is null (2015-2018) never become columns.
  const columns = allColumns.filter((c) => c.segments.length > 0);
  const maxTotal = Math.max(...columns.map((c) => c.total), 1);
  const yMax = Math.ceil(maxTotal / 25) * 25;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(yMax * f));
  const colW = PLOT_W / columns.length;
  const barW = Math.min(52, colW * 0.6);
  const active = columns.find((c) => c.year === selected) ?? columns[0];

  const toggle = (name: string) =>
    setHidden((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });

  return (
    <section className="bento-card chart-card" aria-label="US venture funding by industry, 2000 to 2014">
      <header className="bento-head">
        <div className="bento-title">
          <h3>US funding by industry · 2000–2013</h3>
          <p>
            The MoneyTree era, complete for 2000–2013 · 2014 is partial · select a year to inspect the split
          </p>
        </div>
        <span className="source-pill is-static">US basis · PwC/NVCA MoneyTree — not comparable with the global chart above</span>
      </header>

      <div className="stack-legend" role="group" aria-label="Toggle industries">
        {industrySeries.map((s) => {
          const off = hidden.has(s.name);
          return (
            <button
              key={s.name}
              type="button"
              className={`stack-chip ${off ? "is-off" : ""}`}
              style={{ ["--chip-color" as string]: s.color }}
              onClick={() => toggle(s.name)}
              aria-pressed={!off}
            >
              <i aria-hidden="true" />
              {s.name}
            </button>
          );
        })}
      </div>

      <div className="chart-scroll">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="flow-chart stack-chart"
          role="img"
          aria-label="Stacked bar chart of US venture funding by MoneyTree industry and year"
        >
          {ticks.map((t) => {
            const y = PAD.top + PLOT_H - (t / yMax) * PLOT_H;
            return (
              <g key={t}>
                <line x1={PAD.left} x2={W - PAD.right} y1={y} y2={y} className="chart-grid" />
                <text x={PAD.left - 8} y={y + 4} className="chart-axis" textAnchor="end">
                  ${t}B
                </text>
              </g>
            );
          })}
          {columns.map((col, ci) => {
            const cx = PAD.left + ci * colW + colW / 2;
            let acc = 0;
            const isActive = col.year === selected;
            return (
              <g
                key={col.year}
                className={`stack-col ${isActive ? "is-active" : ""}`}
                onMouseEnter={() => setSelected(col.year)}
                onClick={() => setSelected(col.year)}
                style={{ cursor: "pointer" }}
              >
                <rect x={PAD.left + ci * colW + 2} y={PAD.top} width={colW - 4} height={PLOT_H} className="stack-hit" />
                {col.segments.map((seg) => {
                  const h = (seg.value / yMax) * PLOT_H;
                  const y = PAD.top + PLOT_H - acc - h;
                  acc += h;
                  return (
                    <rect
                      key={seg.name}
                      x={cx - barW / 2}
                      y={y}
                      width={barW}
                      height={Math.max(1.5, h - 1)}
                      rx={2}
                      fill={seg.color}
                      className="stack-seg"
                      style={{ animationDelay: `${ci * 45}ms` }}
                    >
                      <title>
                        {seg.name} · {col.year}: ${seg.value}B
                      </title>
                    </rect>
                  );
                })}
                <text x={cx} y={PAD.top + PLOT_H - acc - 8} className="stack-total" textAnchor="middle">
                  ${Math.round(col.total)}B
                </text>
                <text x={cx} y={H - 8} className="chart-axis" textAnchor="middle">
                  {col.year}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {active ? (
        <div className="inspector" aria-live="polite">
          <div className="inspector-main">
            <span className="inspector-label">{active.year} · US total, all industries</span>
            <strong className="inspector-value">${active.total.toFixed(1)}B</strong>
            <span className="inspector-sub">
              {active.year === 2014
                ? "Partial year: only 4 of 17 industries have a published full-year MoneyTree figure — the rest are absent, never estimated"
                : `${active.reported} of ${industrySeries.length} MoneyTree industries · category sums reproduce the printed MoneyTree grand total`}
            </span>
          </div>
          <ul className="inspector-list">
            {active.segments.map((seg) => (
              <li key={seg.name}>
                <span className="inspector-row">
                  <span className="sector-cell" style={{ color: seg.color }}>
                    <i className="stack-dot" style={{ background: seg.color }} aria-hidden="true" /> {seg.name}
                  </span>
                  <span className="inspector-amount">
                    ${seg.value}B · {((seg.value / active.total) * 100).toFixed(0)}%
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <footer className="bento-foot">
        <span>
          No consistent public industry series exists for 2015–2018 — the MoneyTree survey ended and its successors
          use different taxonomies. The global chart above resumes in 2019 on the Crunchbase basis.
        </span>
        <a href={industrySourceUrl} target="_blank" rel="noopener noreferrer">
          {industrySourceName} <ExternalLink size={11} aria-hidden="true" />
        </a>
      </footer>
    </section>
  );
}
