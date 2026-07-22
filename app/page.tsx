import Link from "next/link";
import { ArrowRight, RadioTower } from "lucide-react";
import { FundingExplorer } from "./components/FundingExplorer";
import { PageFrame } from "./components/PageFrame";
import { sourceLedger } from "../data/flow-data";

export default function Home() {
  return (
    <PageFrame>
      <section className="workbench-hero">
        <div><p className="overline">Venture allocation intelligence</p><h1>Follow capital.<br />Ignore the noise.</h1></div>
        <div className="hero-brief"><span><RadioTower size={15} aria-hidden="true" /> Source-tagged stream</span><p>Compare 20 years of VC deployment, inspect where funding concentrates, and separate a compelling narrative from confirmed money flow.</p><Link href="/current-year">Open the 2026 signal desk <ArrowRight size={15} aria-hidden="true" /></Link></div>
      </section>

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
