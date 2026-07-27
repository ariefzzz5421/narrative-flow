"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Info } from "lucide-react";
import { useState } from "react";
import { Bar, CartesianGrid, ComposedChart, Line, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { annualFlows, currentYearSnapshot, globalEvents, sectors2025, SOURCE_URLS } from "../../data/flow-data";
import { SectorIcon } from "./SectorIcon";

const currentRow = {
  year: 2026,
  usDealValueB: currentYearSnapshot.dealValueB,
  globalDealValueB: null,
  usDealCount: null,
  macroRegime: "Restrictive rates",
  narrative: "AI mega-round concentration",
};

const chartRows = [...annualFlows, currentRow];
const yearOptions = chartRows.map((row) => row.year).reverse();
const tooltipStyle = { background: "var(--color-graphite)", border: "1px solid var(--color-rule-dark)", borderRadius: "var(--radius-sm)", color: "var(--color-paper)", fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)" };

function sectorRows(year: number) {
  if (year === 2025) return sectors2025.map((row) => ({ ...row, label: row.sector }));
  if (year === 2026) return [
    { label: "AI & ML", valueB: currentYearSnapshot.aiValueB, color: "var(--color-accent)" },
    { label: "Non-AI", valueB: currentYearSnapshot.dealValueB - currentYearSnapshot.aiValueB, color: "var(--color-ink-4)" },
  ];
  return [];
}

export function FundingExplorer() {
  const [selectedYear, setSelectedYear] = useState(2026);
  const row = chartRows.find((item) => item.year === selectedYear) ?? currentRow;
  const sectors = sectorRows(selectedYear);
  const maxSector = Math.max(...sectors.map((item) => item.valueB), 1);

  return (
    <section className="funding-workbench" aria-labelledby="workbench-title">
      <header className="workbench-head">
        <div><p className="overline">Allocation workbench</p><h2 id="workbench-title">VC money flow by year</h2></div>
        <label className="year-control"><span>View year</span><select value={selectedYear} onChange={(event) => setSelectedYear(Number(event.target.value))}>{yearOptions.map((year) => <option key={year} value={year}>{year}{year === 2026 ? " · H1" : ""}</option>)}</select></label>
      </header>

      <div className="workbench-stats" aria-label={`${selectedYear} funding summary`}>
        <article><span>US venture value</span><strong>${row.usDealValueB.toFixed(1)}B</strong><small>{selectedYear === 2026 ? "H1, not full-year" : "full calendar year"}</small></article>
        <article><span>Global venture value</span><strong>{row.globalDealValueB == null ? "—" : `$${row.globalDealValueB.toFixed(1)}B`}</strong><small>{row.globalDealValueB == null ? "not yet comparable" : "full calendar year"}</small></article>
        <article><span>US deal count</span><strong>{row.usDealCount == null ? "—" : row.usDealCount.toLocaleString("en-US")}</strong><small>{row.usDealCount == null ? "H1 value release" : "completed financings"}</small></article>
        <article><span>Regime</span><strong className="stat-word">{row.macroRegime}</strong><small>{row.narrative}</small></article>
      </div>

      <div className="workbench-grid">
        <article className="cycle-panel">
          <div className="panel-title"><div><span>Capital cycle</span><h3>US and global deployment</h3></div><p>USD billions</p></div>
          <div className="workbench-chart" role="img" aria-label="US and global venture deal value from 2006 through current 2026 data">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chartRows} margin={{ top: 14, right: 8, left: -18, bottom: 0 }} onClick={(state) => { const year = state?.activeLabel; if (typeof year === "number") setSelectedYear(year); }}>
                <CartesianGrid stroke="var(--color-rule)" vertical={false} />
                <XAxis dataKey="year" tick={{ fill: "var(--color-ink-4)", fontSize: 10 }} axisLine={false} tickLine={false} minTickGap={20} />
                <YAxis tick={{ fill: "var(--color-ink-4)", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(value) => `$${value}B`} />
                <Tooltip contentStyle={tooltipStyle} formatter={(value, name) => [value == null ? "Unavailable" : `$${Number(value).toFixed(1)}B`, name === "usDealValueB" ? "US" : "Global"]} />
                {globalEvents.map((event) => <ReferenceLine key={event.code} x={event.year} stroke="var(--color-warning)" strokeDasharray="3 5" strokeOpacity={0.55} />)}
                <Bar dataKey="usDealValueB" name="US" fill="var(--color-accent)" maxBarSize={18} />
                <Line type="monotone" dataKey="globalDealValueB" name="Global" stroke="var(--color-ink)" strokeWidth={2} dot={false} connectNulls={false} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
          <div className="chart-key"><span><i className="key-us" />US</span><span><i className="key-global" />Global</span><small>Click a year to inspect it</small></div>
        </article>

        <article className="sector-panel-card">
          <div className="panel-title"><div><span>Sector destination</span><h3>{selectedYear} allocation</h3></div><p>{selectedYear === 2026 ? "US · H1" : "US · annual"}</p></div>
          {sectors.length ? (
            <div className="sector-bars">{sectors.map((item) => <div className="sector-bar-row" key={item.label}><div><span className="sector-label"><SectorIcon sector={item.label} size="sm" />{item.label}</span><strong>${item.valueB.toFixed(2)}B</strong></div><div className="bar-rail"><i style={{ background: item.color, transform: `scaleX(${item.valueB / maxSector})` }} /></div></div>)}</div>
          ) : (
            <div className="data-gap"><Info size={18} aria-hidden="true" /><strong>Exact public sector split is unavailable for {selectedYear}.</strong><p>The annual total above is confirmed. A comparable historical sector taxonomy requires licensed PitchBook data, so this dashboard does not invent a split.</p></div>
          )}
          <p className="panel-note">{selectedYear === 2026 ? "AI and non-AI use the H1 PitchBook-NVCA classification." : selectedYear === 2025 ? "Exact public sector categories from the 2026 NVCA Yearbook data pack." : "Confirmed aggregate only."}</p>
        </article>
      </div>

      <div className="route-ledger">
        <Link href="/global-venture"><span>Global venture</span><strong>$501.1B</strong><small>2025 · firms + market context</small><ArrowRight size={17} aria-hidden="true" /></Link>
        <Link href="/ai"><span>AI</span><strong>$355.9B</strong><small>H1 2026 · 86% of US VC</small><ArrowRight size={17} aria-hidden="true" /></Link>
        <Link href="/crypto"><span>Crypto</span><strong>~$4.0B</strong><small>Q1 2026 · global startup funding</small><ArrowRight size={17} aria-hidden="true" /></Link>
        <Link href="/stock"><span>Public handoff</span><strong>$217.1B</strong><small>2025 VC-backed exit value</small><ArrowRight size={17} aria-hidden="true" /></Link>
      </div>

      <div className="workbench-source"><span>Values are period-specific and not additive across source universes.</span><a href={selectedYear === 2026 ? SOURCE_URLS.nvcaQ2 : SOURCE_URLS.nvcaDataPack} target="_blank" rel="noreferrer">Open primary source <ArrowUpRight size={12} aria-hidden="true" /></a></div>
    </section>
  );
}
