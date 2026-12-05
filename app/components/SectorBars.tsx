"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Calendar } from "lucide-react";
import { flowYears, globalTotalByYear, sectorSeries } from "../../data/narrative";
import { sectorMeta } from "./sectorMeta";

/**
 * Pattern D — ranked horizontal sector bars on the matte Obsidian surface.
 * The year Select re-sorts and re-scales; sectors without a verified figure
 * for that year are omitted, never zero-filled.
 */
export function SectorBars() {
  const [year, setYear] = useState(2025);

  const rows = useMemo(() => {
    return sectorSeries
      .map((s) => ({ slug: s.slug, value: s.byYear[String(year)] ?? null }))
      .filter((r): r is { slug: string; value: number } => r.value !== null)
      .sort((a, b) => b.value - a.value);
  }, [year]);

  const max = rows[0]?.value ?? 1;
  const globalTotal = globalTotalByYear.byYear[String(year)];

  return (
    <section className="bento-card sector-bars-card" aria-label="Venture funding by sector">
      <header className="bento-head">
        <div className="bento-title">
          <h3>Sector flows</h3>
          <p>Global venture funding by sector</p>
        </div>
        <label className="select-wrap">
          <Calendar size={14} aria-hidden="true" />
          <select value={year} onChange={(e) => setYear(Number(e.target.value))} aria-label="Select year">
            {[...flowYears].reverse().map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </label>
      </header>

      <div className="ranked-bars">
        {rows.map((row, i) => {
          const meta = sectorMeta(row.slug);
          const Icon = meta.Icon;
          const share = globalTotal ? (row.value / globalTotal) * 100 : null;
          return (
            <Link key={row.slug} href={`/sectors/${row.slug}`} className="ranked-row">
              <span className="ranked-rank">{String(i + 1).padStart(2, "0")}</span>
              <span className="ranked-icon" style={{ color: meta.color, borderColor: meta.color }}>
                <Icon size={15} aria-hidden="true" />
              </span>
              <span className="ranked-main">
                <span className="ranked-name">
                  {meta.label}
                  <ArrowUpRight size={12} aria-hidden="true" className="ranked-arrow" />
                </span>
                <span className="ranked-track">
                  <motion.span
                    className="ranked-fill"
                    style={{ background: meta.color }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: row.value / max }}
                    transition={{ type: "spring", stiffness: 160, damping: 26, delay: i * 0.04 }}
                  />
                </span>
              </span>
              <span className="ranked-value">
                ${row.value}B
                {share !== null ? <small>{share.toFixed(1)}% of global</small> : null}
              </span>
            </Link>
          );
        })}
      </div>

      <footer className="bento-foot">
        <span className="source-label">Source</span>
        <a href={globalTotalByYear.sourceUrl} target="_blank" rel="noopener noreferrer" className="source-pill">
          Crunchbase News
        </a>
        <span className="source-note">Sector series per publisher trackers — see each dossier</span>
      </footer>
    </section>
  );
}
