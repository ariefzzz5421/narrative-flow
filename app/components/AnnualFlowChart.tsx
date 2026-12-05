"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Calendar, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { annualFlows } from "../../data/flow-data";
import { SpeedCounter } from "./SpeedCounter";

const W = 1000;
const H = 400;
const PAD_TOP = 34;
const PAD_BOTTOM = 30;
const WINDOWS = [26, 20, 12, 8] as const;

/**
 * Pattern A — master-detail column chart of the venture cycle since 2000.
 * Click a year to lock it into the inspector; drag to pan a zoomed window;
 * zoom + reset controls and a year Select sit in the card header (v15 §7).
 * 2000–2005 carry US values only (MoneyTree basis) — no consistent global
 * VC-only series exists for that era, so the global bar stays absent.
 */
export function AnnualFlowChart() {
  const [selectedYear, setSelectedYear] = useState(2025);
  const [windowSize, setWindowSize] = useState<number>(26);
  const [offset, setOffset] = useState(0);
  const dragRef = useRef<{ x: number; offset: number } | null>(null);

  const maxOffset = Math.max(0, annualFlows.length - windowSize);
  const clampedOffset = Math.min(offset, maxOffset);
  const visible = annualFlows.slice(clampedOffset, clampedOffset + windowSize);
  const selected = annualFlows.find((f) => f.year === selectedYear) ?? annualFlows[annualFlows.length - 1];
  const prev = annualFlows.find((f) => f.year === selectedYear - 1);
  const yoy =
    prev && selected.globalDealValueB !== null && prev.globalDealValueB !== null
      ? ((selected.globalDealValueB - prev.globalDealValueB) / prev.globalDealValueB) * 100
      : null;

  const maxVal = Math.max(...annualFlows.map((f) => Math.max(f.globalDealValueB ?? 0, f.usDealValueB)));
  const scaleMax = maxVal * 1.2; // ≥18% headroom above the tallest bar
  const plotH = H - PAD_TOP - PAD_BOTTOM;
  const groupW = W / windowSize;
  const barW = Math.min(30, groupW * 0.32);

  const ticks = useMemo(() => [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round(scaleMax * t)), [scaleMax]);

  const zoom = (dir: 1 | -1) => {
    const idx = WINDOWS.indexOf(windowSize as (typeof WINDOWS)[number]);
    const next = WINDOWS[Math.min(WINDOWS.length - 1, Math.max(0, idx + dir))];
    setWindowSize(next);
    setOffset((o) => Math.min(o, Math.max(0, annualFlows.length - next)));
  };
  const reset = () => {
    setWindowSize(26);
    setOffset(0);
    setSelectedYear(2025);
  };

  return (
    <section className="bento-card flow-chart-card" aria-label="Annual global venture flow 2000 to 2025">
      <header className="bento-head">
        <div className="bento-title">
          <h3>The cycle since 2000</h3>
          <p>Global vs US venture deal value, 2000–2025</p>
        </div>
        <div className="bento-controls">
          <label className="select-wrap">
            <Calendar size={14} aria-hidden="true" />
            <select
              value={selectedYear}
              onChange={(e) => {
                const y = Number(e.target.value);
                setSelectedYear(y);
                const idx = annualFlows.findIndex((f) => f.year === y);
                if (idx < clampedOffset || idx >= clampedOffset + windowSize) {
                  setOffset(Math.max(0, Math.min(idx, annualFlows.length - windowSize)));
                }
              }}
              aria-label="Select year to inspect"
            >
              {annualFlows.map((f) => (
                <option key={f.year} value={f.year}>
                  {f.year}
                </option>
              ))}
            </select>
          </label>
          <div className="icon-cluster" role="group" aria-label="Chart zoom controls">
            <button type="button" className="icon-button" onClick={() => zoom(1)} aria-label="Zoom in" disabled={windowSize === 8}>
              <ZoomIn size={15} aria-hidden="true" />
            </button>
            <button type="button" className="icon-button" onClick={() => zoom(-1)} aria-label="Zoom out" disabled={windowSize === 20}>
              <ZoomOut size={15} aria-hidden="true" />
            </button>
            <button type="button" className="icon-button" onClick={reset} aria-label="Reset view">
              <RotateCcw size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence mode="wait">
        <motion.div
          key={windowSize}
          initial={{ opacity: 0, scaleY: 0.12, y: 14 }}
          animate={{ opacity: 1, scaleY: 1, y: 0 }}
          exit={{ opacity: 0, scaleY: 0.94, y: 6 }}
          transition={{ type: "spring", stiffness: 320, damping: 28 }}
          style={{ transformOrigin: "bottom" }}
        >
          <svg
            className="annual-chart"
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={`Bar chart of global and US venture deal value. Selected year ${selected.year}: ${selected.globalDealValueB !== null ? `global $${selected.globalDealValueB}B` : `US $${selected.usDealValueB}B, no global series published`}.`}
            onPointerDown={(e) => {
              dragRef.current = { x: e.clientX, offset: clampedOffset };
              (e.target as Element).setPointerCapture?.(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (!dragRef.current) return;
              const rect = (e.currentTarget as SVGSVGElement).getBoundingClientRect();
              const yearsPerPx = windowSize / rect.width;
              const deltaYears = Math.round((dragRef.current.x - e.clientX) * yearsPerPx);
              setOffset(Math.max(0, Math.min(maxOffset, dragRef.current.offset + deltaYears)));
            }}
            onPointerUp={() => (dragRef.current = null)}
            onPointerLeave={() => (dragRef.current = null)}
          >
            {ticks.map((t) => {
              const y = PAD_TOP + plotH - (t / scaleMax) * plotH;
              return (
                <g key={t}>
                  <line x1="0" x2={W} y1={y} y2={y} className="chart-grid" />
                  <text x="2" y={y - 5} className="chart-tick">
                    ${t}B
                  </text>
                </g>
              );
            })}
            {visible.map((f, i) => {
              const cx = i * groupW + groupW / 2;
              const gh = ((f.globalDealValueB ?? 0) / scaleMax) * plotH;
              const uh = (f.usDealValueB / scaleMax) * plotH;
              const peakVal = f.globalDealValueB ?? f.usDealValueB;
              const peakH = Math.max(gh, uh);
              const isSel = f.year === selectedYear;
              return (
                <g
                  key={f.year}
                  className={`chart-group ${isSel ? "is-selected" : ""}`}
                  onClick={() => setSelectedYear(f.year)}
                >
                  <rect x={i * groupW} y={PAD_TOP} width={groupW} height={plotH} className="chart-hit" />
                  {f.globalDealValueB !== null ? (
                    <rect
                      x={cx - barW - 2}
                      y={PAD_TOP + plotH - gh}
                      width={barW}
                      height={gh}
                      rx="3"
                      className="bar-global"
                    />
                  ) : null}
                  <rect
                    x={cx + 2}
                    y={PAD_TOP + plotH - uh}
                    width={barW}
                    height={uh}
                    rx="3"
                    className="bar-us"
                  />
                  {isSel ? (
                    <text x={cx} y={PAD_TOP + plotH - peakH - 10} className="chart-peak" textAnchor="middle">
                      ${peakVal}B
                    </text>
                  ) : null}
                  <text x={cx} y={H - 8} className="chart-year" textAnchor="middle">
                    {windowSize > 12 && i % 2 === 1 ? "" : f.year}
                  </text>
                </g>
              );
            })}
          </svg>
        </motion.div>
      </AnimatePresence>

      <div className="chart-legend-row">
        <span className="legend-item">
          <i className="legend-swatch sw-global" /> Global
        </span>
        <span className="legend-item">
          <i className="legend-swatch sw-us" /> United States
        </span>
        {windowSize < 20 ? <span className="legend-hint">Drag the chart to pan</span> : null}
      </div>

      <div className="inspector-strip">
        <div className="inspector-main">
          {selected.globalDealValueB !== null ? (
            <>
              <span className="inspector-label">{selected.year} · Global deal value</span>
              <SpeedCounter value={selected.globalDealValueB} prefix="$" suffix="B" decimals={2} trim={false} className="inspector-value" />
              <span className="inspector-sub">
                US ${selected.usDealValueB.toFixed(2)}B · {selected.usDealCount.toLocaleString("en-US")} US deals
                {yoy !== null ? (
                  <>
                    {" · "}
                    <b className={yoy >= 0 ? "delta-up" : "delta-down"}>
                      {yoy >= 0 ? "+" : ""}
                      {yoy.toFixed(1)}% vs {selected.year - 1}
                    </b>
                  </>
                ) : null}
              </span>
            </>
          ) : (
            <>
              <span className="inspector-label">{selected.year} · US deal value</span>
              <SpeedCounter value={selected.usDealValueB} prefix="$" suffix="B" decimals={2} trim={false} className="inspector-value" />
              <span className="inspector-sub">
                {selected.usDealCount.toLocaleString("en-US")} US deals · global series not published for this era
              </span>
            </>
          )}
        </div>
        <div className="inspector-regime">
          <span className="regime-chip">{selected.macroRegime}</span>
          <span className="regime-chip is-alt">{selected.narrative}</span>
        </div>
      </div>

      <footer className="bento-foot">
        <span className="source-label">Source</span>
        <a href="https://nvca.org/2026-nvca-yearbook/" target="_blank" rel="noopener noreferrer" className="source-pill">
          PitchBook–NVCA
        </a>
        <span className="source-note">2000–2005 US on the PwC/NVCA MoneyTree basis (Federal Reserve tabulation) — expect a step at the 2006 join</span>
      </footer>
    </section>
  );
}
