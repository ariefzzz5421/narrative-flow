import Link from "next/link";
import { ArrowRight, RadioTower } from "lucide-react";
import { FundingExplorer } from "./components/FundingExplorer";
import { PageFrame } from "./components/PageFrame";
import { sourceLedger } from "../data/flow-data";

export default function Home() {
  return (
    <PageFrame>
      <section className="workbench-hero">
        <div className="hero-stat">
          <span>2025 global venture value</span>
          <strong>$501.1B</strong>
          <h1>Money reveals the narrative.</h1>
        </div>
        <div className="hero-brief"><span><RadioTower size={15} aria-hidden="true" /> Source-tagged capital intelligence</span><p>Trace 20 years of venture deployment, see the firms and sectors receiving capital, then align the flow with global events, the S&amp;P 500, and Bitcoin.</p><Link href="/global-venture">Open the global capital map <ArrowRight size={15} aria-hidden="true" /></Link></div>
      </section>

      <div className="market-tape" aria-label="Current confirmed capital signals">
        <span><i /> US VC H1 2026 <strong>$412.7B</strong></span>
        <span>AI share <strong>86.0%</strong></span>
        <span>Global VC 2025 <strong>$501.1B</strong></span>
        <span>Crypto Q1 2026 <strong>~$4.0B</strong></span>
        <span>Data checked <strong>28 Jul 2026</strong></span>
      </div>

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
