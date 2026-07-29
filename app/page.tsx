import Link from "next/link";
import { ArrowRight, RadioTower } from "lucide-react";
import { CapitalGlobe } from "./components/CapitalGlobe";
import { CountryAtlas } from "./components/CountryAtlas";
import { FundingExplorer } from "./components/FundingExplorer";
import { PageFrame } from "./components/PageFrame";
import { sourceLedger } from "../data/flow-data";

export default function Home() {
  return (
    <PageFrame>
      <section className="orbital-hero">
        <div className="orbital-hero-copy">
          <span className="orbital-kicker"><RadioTower size={15} aria-hidden="true" /> Source-tagged capital intelligence</span>
          <h1>Money reveals the narrative.</h1>
          <p>Trace two decades of venture deployment, identify where capital concentrates, and align the flow with global events, public markets, and Bitcoin.</p>
          <div className="orbital-actions">
            <Link className="primary-action" href="/global-venture">Explore global flow <ArrowRight size={15} aria-hidden="true" /></Link>
            <Link className="text-action" href="/vc-leaderboard">View VC firms</Link>
          </div>
          <div className="orbital-metric">
            <span>2025 global venture value</span>
            <strong>$501.1B</strong>
            <small>Confirmed full-year deal value</small>
          </div>
        </div>
        <CapitalGlobe />
      </section>

      <div className="market-tape" aria-label="Current confirmed capital signals">
        <span><i /> US VC H1 2026 <strong>$412.7B</strong></span>
        <span>AI share <strong>86.0%</strong></span>
        <span>Global VC 2025 <strong>$501.1B</strong></span>
        <span>Crypto Q1 2026 <strong>~$4.0B</strong></span>
        <span>Data checked <strong>28 Jul 2026</strong></span>
      </div>

      <CountryAtlas />

      <FundingExplorer />

      <section className="source-section">
        <div className="section-heading compact-heading"><div><p className="overline">Source ledger</p><h2>What the data can prove</h2></div><p>Public reports support the totals shown here. Historical sector-level comparability often requires licensed data; those gaps stay visible.</p></div>
        <div className="source-table" role="table" aria-label="Narrative Flow data sources">
          <div className="source-row source-header" role="row"><span>Source</span><span>Role</span><span>Cadence</span><span>Coverage</span></div>
          {sourceLedger.map((source) => <a className="source-row" role="row" href={source.url} target="_blank" rel="noreferrer" key={source.name}><strong>{source.name}</strong><span>{source.role}</span><span>{source.cadence}</span><span>{source.coverage}</span></a>)}
        </div>
      </section>
    </PageFrame>
  );
}
