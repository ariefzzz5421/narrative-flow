import Link from "next/link";
import { ArrowRight, Brain, Globe2, Landmark } from "lucide-react";
import { AnnualFlowChart } from "./components/AnnualFlowChart";
import { CapitalGlobe } from "./components/CapitalGlobe";
import { CountryAtlas } from "./components/CountryAtlas";
import { LiveFeed } from "./components/LiveFeed";
import { MoneyFlowMap } from "./components/MoneyFlowMap";
import { PageFrame } from "./components/PageFrame";
import { PlayersBoard } from "./components/PlayersBoard";
import { Rotations } from "./components/Rotations";
import { SectorBars } from "./components/SectorBars";
import { SpeedCounter } from "./components/SpeedCounter";
import { annualFlows, currentYearSnapshot, sourceLedger } from "../data/flow-data";

const latest = annualFlows[annualFlows.length - 1];

export default function Home() {
  return (
    <PageFrame>
      <section className="orbital-hero">
        <div className="orbital-hero-copy">
          <h1>Money reveals the narrative.</h1>
          <p>
            Track where venture capital actually flows — which sectors absorb it, how it rotates between them, and
            which firms move it.
          </p>
          <div className="orbital-actions">
            <Link className="primary-action" href="/sectors">
              Explore sector flows <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link className="text-action" href="/firms">
              Meet the players
            </Link>
          </div>
        </div>
        <CapitalGlobe />
      </section>

      <section className="hero-metrics" aria-label="Headline capital metrics">
        <article className="metric-card">
          <span className="metric-label">
            <Globe2 size={14} aria-hidden="true" /> Global venture value · {latest.year}
          </span>
          <SpeedCounter value={latest.globalDealValueB} prefix="$" suffix="B" decimals={1} trim={false} className="metric-value" />
          <span className="metric-sub">Full-year deal value · PitchBook–NVCA basis</span>
        </article>
        <article className="metric-card">
          <span className="metric-label">
            <Landmark size={14} aria-hidden="true" /> US venture value · {currentYearSnapshot.year} {currentYearSnapshot.period.replace(" confirmed", "")}
          </span>
          <SpeedCounter value={currentYearSnapshot.dealValueB} prefix="$" suffix="B" decimals={1} trim={false} className="metric-value" />
          <span className="metric-sub">Confirmed half-year deployment</span>
        </article>
        <article className="metric-card">
          <span className="metric-label">
            <Brain size={14} aria-hidden="true" /> AI share of US flow · {currentYearSnapshot.year}
          </span>
          <SpeedCounter value={currentYearSnapshot.aiShare} suffix="%" decimals={1} trim={false} className="metric-value" />
          <span className="metric-sub">${currentYearSnapshot.aiValueB}B into AI of ${currentYearSnapshot.dealValueB}B total</span>
        </article>
      </section>

      <div className="market-tape" aria-label="Current confirmed capital signals">
        <span>
          <i /> US VC H1 2026 <strong>$412.7B</strong>
        </span>
        <span>
          AI share <strong>86.0%</strong>
        </span>
        <span>
          Global VC 2025 <strong>$501.1B</strong>
        </span>
        <span>
          Crypto Q1 2026 <strong>~$4.0B</strong>
        </span>
        <span>
          Data checked <strong>28 Jul 2026</strong>
        </span>
      </div>

      <AnnualFlowChart />

      <MoneyFlowMap />

      <div className="bento-row">
        <SectorBars />
        <PlayersBoard />
      </div>

      <Rotations />

      <CountryAtlas />

      <LiveFeed />

      <section className="source-section">
        <div className="section-heading compact-heading">
          <div>
            <h2>What the data can prove</h2>
          </div>
          <p>
            Public reports support the totals shown here. Historical sector-level comparability often requires
            licensed data; those gaps stay visible.
          </p>
        </div>
        <div className="source-table" role="table" aria-label="Narrative Flow data sources">
          <div className="source-row source-header" role="row">
            <span>Source</span>
            <span>Role</span>
            <span>Cadence</span>
            <span>Coverage</span>
          </div>
          {sourceLedger.map((source) => (
            <a className="source-row" role="row" href={source.url} target="_blank" rel="noreferrer" key={source.name}>
              <strong>{source.name}</strong>
              <span>{source.role}</span>
              <span>{source.cadence}</span>
              <span>{source.coverage}</span>
            </a>
          ))}
        </div>
      </section>
    </PageFrame>
  );
}
