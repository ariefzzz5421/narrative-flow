"use client";

import { useState } from "react";
import { motion } from "motion/react";
import type { SectorSeries } from "../../data/narrative";
import { globalTotalByYear } from "../../data/narrative";
import { SpeedCounter } from "./SpeedCounter";

/** Per-sector annual series with click-to-inspect (v15 §7.3). Years without
 *  a verified figure render as an explicit gap marker, never a zero bar. */
export function SectorSeriesChart({ series, color }: { series: SectorSeries; color: string }) {
  const points = Object.entries(series.byYear)
    .map(([y, v]) => ({ year: Number(y), value: v }))
    .sort((a, b) => a.year - b.year);
  const verified = points.filter((p) => p.value !== null) as { year: number; value: number }[];
  const [selected, setSelected] = useState(verified[verified.length - 1]);

  const max = Math.max(...verified.map((p) => p.value)) * 1.2;
  const W = 760;
  const H = 260;
  const slot = W / points.length;
  const barW = Math.min(64, slot * 0.52);
  const globalTotal = selected ? globalTotalByYear.byYear[String(selected.year)] : null;
  const share = globalTotal && selected ? (selected.value / globalTotal) * 100 : null;
  const prev = verified.find((p) => p.year === (selected?.year ?? 0) - 1);
  const yoy = prev && selected ? ((selected.value - prev.value) / prev.value) * 100 : null;

  return (
    <div className="series-chart">
      <svg viewBox={`0 0 ${W} ${H}`} className="series-svg" role="img" aria-label={`Annual funding series for ${series.sector}`}>
        {points.map((p, i) => {
          const cx = i * slot + slot / 2;
          if (p.value === null) {
            return (
              <g key={p.year}>
                <line x1={cx - 12} x2={cx + 12} y1={H - 28} y2={H - 28} className="series-gap" />
                <text x={cx} y={H - 6} textAnchor="middle" className="chart-year">
                  {p.year}
                </text>
                <text x={cx} y={H - 40} textAnchor="middle" className="series-gap-label">
                  —
                </text>
              </g>
            );
          }
          const h = (p.value / max) * (H - 70);
          const isSel = selected?.year === p.year;
          const pt = { year: p.year, value: p.value };
          return (
            <g key={p.year} className="chart-group" onClick={() => setSelected(pt)}>
              <rect x={i * slot} y={20} width={slot} height={H - 48} className="chart-hit" />
              <motion.rect
                x={cx - barW / 2}
                width={barW}
                rx="4"
                style={{ fill: color, opacity: isSel ? 1 : 0.55 }}
                initial={{ y: H - 28, height: 0 }}
                animate={{ y: H - 28 - h, height: h }}
                transition={{ type: "spring", stiffness: 200, damping: 26, delay: i * 0.03 }}
              />
              <text x={cx} y={H - 34 - h} textAnchor="middle" className={isSel ? "chart-peak" : "series-value"}>
                ${p.value}B
              </text>
              <text x={cx} y={H - 6} textAnchor="middle" className="chart-year">
                {p.year}
              </text>
            </g>
          );
        })}
      </svg>
      {selected ? (
        <div className="inspector-strip">
          <div className="inspector-main">
            <span className="inspector-label">
              {selected.year} · {series.sector}
            </span>
            <SpeedCounter value={selected.value} prefix="$" suffix="B" className="inspector-value" />
            <span className="inspector-sub">
              {share !== null ? `${share.toFixed(1)}% of global venture that year` : "Global share not computed for this year"}
              {yoy !== null ? (
                <>
                  {" · "}
                  <b className={yoy >= 0 ? "delta-up" : "delta-down"}>
                    {yoy >= 0 ? "+" : ""}
                    {yoy.toFixed(1)}% YoY
                  </b>
                </>
              ) : null}
            </span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
