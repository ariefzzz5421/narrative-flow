import Link from "next/link";
import { ArrowRight, Database, RadioTower, ShieldCheck } from "lucide-react";
import { CapitalFlowMap } from "./components/CapitalFlowMap";
import { PageFrame } from "./components/PageFrame";
import { sourceLedger } from "../data/flow-data";

export default function Home() {
  return (
    <PageFrame>
      <section className="page-intro home-intro">
        <div>
          <p className="overline">Capital allocation research</p>
          <h1>Track the money.<br />Then test the narrative.</h1>
        </div>
        <div className="intro-copy">
          <p>Narrative Flow connects venture allocation, macro conditions, and sector concentration. Every number carries a source, an as-of date, and a confidence label.</p>
          <div className="intro-actions">
            <Link className="primary-action" href="/current-year">Open 2026 pulse <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link className="text-action" href="/history">Study 20 years</Link>
          </div>
        </div>
      </section>

      <section className="diagram-section">
        <div className="section-heading">
          <div>
            <p className="overline">Confirmed annual snapshot</p>
            <h2>Allocator → market → sector</h2>
          </div>
          <p>Click a destination to inspect its share. Participation is not the same as fund ownership; the map keeps that distinction visible.</p>
        </div>
        <CapitalFlowMap />
      </section>

      <section className="evidence-strip" aria-label="Platform data principles">
        <article>
          <Database size={18} aria-hidden="true" />
          <strong>20 years</strong>
          <span>2006-2025 US and global VC deal value</span>
        </article>
        <article>
          <RadioTower size={18} aria-hidden="true" />
          <strong>WebSocket</strong>
          <span>Pushes source-tagged observations to the current-year route</span>
        </article>
        <article>
          <ShieldCheck size={18} aria-hidden="true" />
          <strong>No false live label</strong>
          <span>Confirmed, provisional, and replay states stay separate</span>
        </article>
      </section>

      <section className="source-section">
        <div className="section-heading compact-heading">
          <div><p className="overline">Source ledger</p><h2>What each source can prove</h2></div>
          <p>Sector history is often licensed. Public filing data can extend coverage, but it must be labelled as a proxy rather than pure VC.</p>
        </div>
        <div className="source-table" role="table" aria-label="Narrative Flow data sources">
          <div className="source-row source-header" role="row">
            <span>Source</span><span>Role</span><span>Cadence</span><span>Coverage</span>
          </div>
          {sourceLedger.map((source) => (
            <a className="source-row" role="row" href={source.url} target="_blank" rel="noreferrer" key={source.name}>
              <strong>{source.name}</strong><span>{source.role}</span><span>{source.cadence}</span><span>{source.coverage}</span>
            </a>
          ))}
        </div>
      </section>
    </PageFrame>
  );
}
