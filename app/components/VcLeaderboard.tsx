"use client";

import Image from "next/image";
import { ArrowUpRight, Database, Gauge, Landmark } from "lucide-react";
import { useMemo, useState } from "react";
import type { VcFirmRecord } from "../../data/vc-leaderboard";

type SortKey = "aum" | "irr" | "multiple";

const sortLabels: Record<SortKey, string> = {
  aum: "AUM",
  irr: "Net IRR",
  multiple: "Multiple",
};

function metricValue(firm: VcFirmRecord, sort: SortKey) {
  if (sort === "irr") return firm.performance.netIrrPct ?? -Infinity;
  if (sort === "multiple") return firm.performance.multipleX ?? -Infinity;
  return firm.aumB;
}

function PerformanceCell({ firm }: { firm: VcFirmRecord }) {
  if (firm.performance.status === "reported") {
    return (
      <span className="performance-pair">
        <strong>{firm.performance.netIrrPct?.toFixed(1)}%</strong>
        <small>{firm.performance.multipleX?.toFixed(1)}x</small>
      </span>
    );
  }
  if (firm.performance.status === "not-meaningful") {
    return <span className="metric-unavailable">N/M · early fund</span>;
  }
  return <span className="metric-unavailable">Not disclosed</span>;
}

export function VcLeaderboard({ firms }: { firms: VcFirmRecord[] }) {
  const [sort, setSort] = useState<SortKey>("aum");
  const [selectedSlug, setSelectedSlug] = useState(firms[0]?.slug ?? "");
  const sorted = useMemo(
    () => [...firms].sort((a, b) => metricValue(b, sort) - metricValue(a, sort)),
    [firms, sort],
  );
  const selected = firms.find((firm) => firm.slug === selectedSlug) ?? sorted[0];

  return (
    <section className="leaderboard-workbench" aria-labelledby="leaderboard-table-title">
      <div className="leaderboard-toolbar">
        <div>
          <span className="data-label">Rank universe · disclosed firms</span>
          <h2 id="leaderboard-table-title">Compare scale and reported performance.</h2>
        </div>
        <div className="sort-tabs" aria-label="Sort venture firms">
          {(Object.keys(sortLabels) as SortKey[]).map((key) => (
            <button
              type="button"
              aria-pressed={sort === key}
              className={sort === key ? "is-selected" : undefined}
              onClick={() => setSort(key)}
              key={key}
            >
              {sortLabels[key]}
            </button>
          ))}
        </div>
      </div>

      <div className="leaderboard-split">
        <div className="leaderboard-table" aria-label="Venture capital firm leaderboard">
          <div className="leaderboard-row leaderboard-header">
            <span>Rank / firm</span>
            <span>Disclosed scale</span>
            <span>Selected LP performance</span>
            <span>Focus</span>
          </div>
          {sorted.map((firm, index) => (
            <button
              className={`leaderboard-row${selected.slug === firm.slug ? " is-selected" : ""}`}
              type="button"
              aria-pressed={selected.slug === firm.slug}
              onClick={() => setSelectedSlug(firm.slug)}
              key={firm.slug}
            >
              <span className="firm-identity">
                <i>{String(index + 1).padStart(2, "0")}</i>
                <span className="firm-mark">
                  <Image src={firm.logoPath} alt="" width={36} height={36} unoptimized />
                </span>
                <span><strong>{firm.name}</strong><small>{firm.headquarters}</small></span>
              </span>
              <span className="aum-cell">
                <strong>{firm.aumLabel}</strong>
                <small>{firm.aumDefinition} · {firm.aumAsOf}</small>
              </span>
              <PerformanceCell firm={firm} />
              <span className="scope-cell">{firm.scope}</span>
            </button>
          ))}
        </div>

        <aside className="firm-dossier" aria-live="polite">
          <header>
            <span className="firm-mark firm-mark-lg">
              <Image src={selected.logoPath} alt={`${selected.name} official mark`} width={52} height={52} unoptimized />
            </span>
            <div><span>Selected firm</span><h3>{selected.name}</h3></div>
          </header>

          <dl className="dossier-metrics">
            <div><dt><Landmark size={14} aria-hidden="true" /> Scale</dt><dd>{selected.aumLabel} {selected.aumDefinition}</dd></div>
            <div><dt><Gauge size={14} aria-hidden="true" /> Net IRR</dt><dd>{selected.performance.netIrrPct === null ? "Not available" : `${selected.performance.netIrrPct.toFixed(1)}%`}</dd></div>
            <div><dt><Database size={14} aria-hidden="true" /> Multiple</dt><dd>{selected.performance.multipleX === null ? "Not available" : `${selected.performance.multipleX.toFixed(1)}x`}</dd></div>
          </dl>

          <div className="investment-list">
            <span className="data-label">What it invested in · selected examples</span>
            {selected.investments.map((investment) => (
              <div key={investment.name}>
                <strong>{investment.name}</strong>
                <span>{investment.sector}</span>
                <small>{investment.stage}</small>
              </div>
            ))}
          </div>

          <div className="dossier-note">
            <strong>{selected.performance.fundName ?? "Performance scope"}</strong>
            <p>{selected.performance.note}</p>
          </div>

          <div className="dossier-links">
            <a href={selected.aumSourceUrl} target="_blank" rel="noreferrer">AUM source <ArrowUpRight size={13} aria-hidden="true" /></a>
            <a href={selected.portfolioUrl} target="_blank" rel="noreferrer">Official portfolio <ArrowUpRight size={13} aria-hidden="true" /></a>
          </div>
        </aside>
      </div>
    </section>
  );
}
