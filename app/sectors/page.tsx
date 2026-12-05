import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageFrame } from "../components/PageFrame";
import { globalTotalByYear, sectorSeries } from "../../data/narrative";
import { SectorStackChart } from "../components/SectorStackChart";
import { IndustryStackChart } from "../components/IndustryStackChart";
import { sectorMeta } from "../components/sectorMeta";

export const metadata: Metadata = {
  title: "Sectors | Narrative Flow",
  description: "Global venture funding by sector — AI, fintech, cybersecurity, climate, defense and more, each series source-tagged.",
};

export default function SectorsIndex() {
  return (
    <PageFrame>
      <section className="page-intro">
        <div>
          <h1>Where the money goes.</h1>
        </div>
        <div className="intro-copy">
          <p>
            Sector funding series from publisher trackers. A dash means no verified public figure exists for that
            year — the gap is shown, not filled.
          </p>
        </div>
      </section>

      <SectorStackChart />

      <IndustryStackChart />

      <div className="entity-grid">
        {sectorSeries.map((s) => {
          const meta = sectorMeta(s.slug);
          const Icon = meta.Icon;
          const years = Object.entries(s.byYear)
            .filter(([, v]) => v !== null)
            .sort((a, b) => Number(a[0]) - Number(b[0])) as [string, number][];
          const latest = years[years.length - 1];
          const max = Math.max(...years.map(([, v]) => v));
          const globalTotal = latest ? globalTotalByYear.byYear[latest[0]] : null;
          const share = latest && globalTotal ? (latest[1] / globalTotal) * 100 : null;
          return (
            <Link key={s.slug} href={`/sectors/${s.slug}`} className="entity-card" style={{ ["--entity-accent" as string]: meta.color }}>
              <span className="entity-card-head">
                <span className="ranked-icon" style={{ color: meta.color, borderColor: meta.color }}>
                  <Icon size={16} aria-hidden="true" />
                </span>
                <ArrowUpRight size={15} aria-hidden="true" className="entity-card-arrow" />
              </span>
              <h3>{meta.label}</h3>
              {latest ? (
                <p className="entity-card-value">
                  ${latest[1]}B <small>in {latest[0]}</small>
                </p>
              ) : null}
              <span className="entity-mini-bars" aria-hidden="true">
                {years.map(([y, v]) => (
                  <i key={y} style={{ height: `${Math.max(12, (v / max) * 100)}%`, background: meta.color }} title={`${y}: $${v}B`} />
                ))}
              </span>
              <span className="entity-card-meta">
                {years.length} verified year{years.length === 1 ? "" : "s"}
                {share !== null ? ` · ${share.toFixed(1)}% of global` : ""}
              </span>
            </Link>
          );
        })}
      </div>
    </PageFrame>
  );
}
