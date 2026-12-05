"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { sectorSeries } from "../../data/narrative";
import { sectorMeta } from "./sectorMeta";

const W = 960;
const H = 380;
const PAD = { top: 26, right: 8, bottom: 30, left: 46 };
const PLOT_W = W - PAD.left - PAD.right;
const PLOT_H = H - PAD.top - PAD.bottom;

type Segment = { slug: string; label: string; color: string; value: number };

/**
 * All tracked sectors in ONE stacked bar chart (v15 Pattern A family):
 * each year is a single column, sectors stacked inside it. Hover or tap a
 * column to inspect the year's split; legend chips toggle sectors. A sector
 * with no published figure for a year simply isn't in that year's stack —
 * the inspector states how many of the sectors reported.
 */
export function SectorStackChart() {
  const years = useMemo(() => {
    const set = new Set<number>();
    sectorSeries.forEach((s) => Object.keys(s.byYear).forEach((y) => set.add(Number(y))));
    return [...set].sort((a, b) => a - b);
  }, []);
  const [hidden, setHidden] = useState<Set<string>>(new Set());
  const [selected, setSelected] = useState<number>(years[years.length - 1]);

  const visible = sectorSeries.filter((s) => !hidden.has(s.slug));
  const columns = years.map((year) => {
    const segments: Segment[] = visible
      .map((s) => {
        const v = s.byYear[String(year)];
        return v === null || v === undefined
          ? null
          : { slug: s.slug, label: sectorMeta(s.slug).label, color: sectorMeta(s.slug).color, value: v };
      })
      .filter((x): x is Segment => x !== null)
      .sort((a, b) => b.value - a.value);
    return { year, segments, total: segments.reduce((a, x) => a + x.value, 0), reported: segments.length };
  });
  const maxTotal = Math.max(...columns.map((c) => c.total), 1);
  const yMax = Math.ceil(maxTotal / 100) * 100;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(yMax * f));
  const colW = PLOT_W / years.length;
  const barW = Math.min(64, colW * 0.58);
  const active = columns.find((c) => c.year === selected) ?? columns[columns.length - 1];

  const toggle = (slug: string) =>
    setHidden((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });

  return (
    <section className="bento-card chart-card" aria-label="All sectors combined, stacked by year">
      <header className="bento-head">
        <div className="bento-title">
          <h3>All sectors, one chart</h3>
          <p>
            Every tracked sector stacked per year · {years[0]}–{years[years.length - 1]} · select a year to inspect
            the split
          </p>
        </div>
        <span className="source-pill is-static">Crunchbase News spine · per-sector sources on each dossier</span>
      </header>

      <div className="stack-legend" role="group" aria-label="Toggle sectors">
        {sectorSeries.map((s) => {
          const meta = sectorMeta(s.slug);
          const off = hidden.has(s.slug);
          return (
            <button
              key={s.slug}
              type="button"
              className={`stack-chip ${off ? "is-off" : ""}`}
              style={{ ["--chip-color" as string]: meta.color }}
              onClick={() => toggle(s.slug)}
              aria-pressed={!off}
            >
              <i aria-hidden="true" />
              {meta.label}
            </button>
          );
        })}
      </div>

      <div className="chart-scroll">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="flow-chart stack-chart"
          role="img"
          aria-label="Stacked bar chart of venture funding by sector and year"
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
                <rect
                  x={PAD.left + ci * colW + 2}
                  y={PAD.top}
                  width={colW - 4}
                  height={PLOT_H}
                  className="stack-hit"
                />
                {col.segments.map((seg) => {
                  const h = (seg.value / yMax) * PLOT_H;
                  const y = PAD.top + PLOT_H - acc - h;
                  acc += h;
                  return (
                    <rect
                      key={seg.slug}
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
                        {seg.label} · {col.year}: ${seg.value}B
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
            <span className="inspector-label">{active.year} · tracked sectors total</span>
            <strong className="inspector-value">${active.total.toFixed(1)}B</strong>
            <span className="inspector-sub">
              {active.reported} of {sectorSeries.length} sectors published a figure for {active.year} — unreported
              sectors are absent, never estimated
            </span>
          </div>
          <ul className="inspector-list">
            {active.segments.map((seg) => (
              <li key={seg.slug}>
                <Link href={`/sectors/${seg.slug}`} className="inspector-row">
                  <span className="sector-cell" style={{ color: seg.color }}>
                    <i className="stack-dot" style={{ background: seg.color }} aria-hidden="true" /> {seg.label}
                  </span>
                  <span className="inspector-amount">
                    ${seg.value}B · {((seg.value / active.total) * 100).toFixed(0)}%
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <footer className="bento-foot">
        <span>Stacked from each sector&apos;s own published series; bases differ per sector and are named on its page.</span>
        <a href="https://news.crunchbase.com/venture/funding-data-third-largest-year-2025/" target="_blank" rel="noopener noreferrer">
          Crunchbase News <ExternalLink size={11} aria-hidden="true" />
        </a>
      </footer>
    </section>
  );
}
