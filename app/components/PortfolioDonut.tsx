"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { sectorMeta } from "./sectorMeta";

export type DonutSlice = { sector: string; value: number; count: number };

const R = 84;
const CIRC = 2 * Math.PI * R;

/**
 * Interactive donut of a firm's tracked mega-round capital by sector
 * (Pattern C family, v15 §7): hover or tap a slice — or its legend row —
 * to inspect it; the centre reads out the active slice.
 */
export function PortfolioDonut({ slices }: { slices: DonutSlice[] }) {
  const total = useMemo(() => slices.reduce((s, x) => s + x.value, 0), [slices]);
  const [active, setActive] = useState(0);

  let acc = 0;
  const arcs = slices.map((s) => {
    const frac = total > 0 ? s.value / total : 0;
    const arc = { ...s, frac, start: acc, meta: sectorMeta(s.sector) };
    acc += frac;
    return arc;
  });
  const current = arcs[Math.min(active, Math.max(0, arcs.length - 1))];

  return (
    <div className="donut-wrap">
      <div className="donut-chart">
        <svg viewBox="0 0 220 220" className="donut-svg" role="img" aria-label="Donut chart of tracked capital led by sector">
          <circle cx="110" cy="110" r={R} className="donut-track" />
          {arcs.map((a, i) => (
            <circle
              key={a.sector}
              cx="110"
              cy="110"
              r={R}
              className={`donut-slice ${i === active ? "is-active" : ""}`}
              style={{
                stroke: a.meta.color,
                strokeDasharray: `${Math.max(0, a.frac * CIRC - 3)} ${CIRC}`,
                strokeDashoffset: -a.start * CIRC,
              }}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
            />
          ))}
        </svg>
        <div className="donut-center">
          {current ? (
            <>
              <span className="donut-center-value">${current.value}B</span>
              <span className="donut-center-label" style={{ color: current.meta.color }}>
                {current.meta.label}
              </span>
              <span className="donut-center-sub">
                {((current.value / total) * 100).toFixed(0)}% · {current.count} round{current.count === 1 ? "" : "s"}
              </span>
            </>
          ) : null}
        </div>
      </div>
      <ul className="donut-legend">
        {arcs.map((a, i) => {
          const Icon = a.meta.Icon;
          return (
            <li key={a.sector}>
              <Link
                href={`/sectors/${a.sector}`}
                className={`donut-legend-row ${i === active ? "is-active" : ""}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
              >
                <span className="sector-cell" style={{ color: a.meta.color }}>
                  <Icon size={14} aria-hidden="true" /> {a.meta.label}
                </span>
                <span className="donut-legend-value">
                  ${a.value}B · {((a.value / total) * 100).toFixed(0)}%
                </span>
              </Link>
            </li>
          );
        })}
        <li className="donut-total">
          <span>Total tracked</span>
          <strong>${total}B</strong>
        </li>
      </ul>
    </div>
  );
}
