import { AlertTriangle, ArrowUpRight } from "lucide-react";
import { LiveFeed } from "../components/LiveFeed";
import { PageFrame } from "../components/PageFrame";
import { currentYearSnapshot, SOURCE_URLS } from "../../data/flow-data";

export const metadata = { title: "2026 Capital Pulse | Narrative Flow", description: "Current-year venture allocation, macro context, and source-tagged WebSocket observations." };

export default function CurrentYearPage() {
  const snapshot = currentYearSnapshot;
  const nonAiValue = snapshot.dealValueB - snapshot.aiValueB;

  return <PageFrame>
    <section className="page-intro current-intro">
      <div><p className="overline">2026 · current-year route</p><h1>Capital is moving.<br />Breadth is not.</h1></div>
      <div className="intro-copy"><p>US startups raised $412.7B in H1, already above every prior full year. AI and mega-rounds explain most of that record, so read it as a concentration regime.</p><a className="text-action" href={SOURCE_URLS.nvcaQ2} target="_blank" rel="noreferrer">Open Q2 report <ArrowUpRight size={14} aria-hidden="true" /></a></div>
    </section>

    <section className="current-stats" aria-label="2026 H1 confirmed metrics">
      <article><span>US deal value</span><strong>${snapshot.dealValueB.toFixed(1)}B</strong><small>{snapshot.period}</small></article>
      <article><span>AI share</span><strong>{snapshot.aiShare}%</strong><small>${snapshot.aiValueB.toFixed(1)}B in H1</small></article>
      <article><span>Mega-round share</span><strong>{snapshot.megaRoundShare}%</strong><small>deals of $100M+</small></article>
      <article><span>Q1 exit value</span><strong>${snapshot.q1ExitValueB.toFixed(1)}B</strong><small>liquidity, not funding</small></article>
    </section>

    <section className="allocation-split">
      <div className="section-heading compact-heading"><div><p className="overline">H1 allocation split</p><h2>Two markets inside one total</h2></div><p>The split uses the reported 86% AI share. It is a sector concentration view, not a performance forecast.</p></div>
      <div className="split-track" aria-label={`AI ${snapshot.aiShare} percent, non-AI ${(100 - snapshot.aiShare).toFixed(1)} percent`}><div className="split-ai" style={{ transform: `scaleX(${snapshot.aiShare / 100})` }} /></div>
      <div className="split-labels"><div><span>AI & ML</span><strong>${snapshot.aiValueB.toFixed(1)}B</strong></div><div><span>Everything else</span><strong>${nonAiValue.toFixed(1)}B</strong></div></div>
    </section>

    <section className="macro-board"><div><p className="overline">Macro condition board</p><h2>Restrictive rates, narrow allocation.</h2><p>Policy rate is context. The direct evidence is the concentration of dollars in AI and $100M+ rounds.</p></div><dl>
      <div><dt>Fed target upper bound</dt><dd>{snapshot.fedFundsUpper}%</dd><small>FRED · {snapshot.macroAsOf}</small></div>
      <div><dt>Capital concentration</dt><dd>Extreme</dd><small>Mega-rounds = {snapshot.megaRoundShare}%</small></div>
      <div><dt>Sector breadth</dt><dd>Narrow</dd><small>AI = {snapshot.aiShare}% of value</small></div>
      <div><dt>Data condition</dt><dd>Confirmed H1</dd><small>Not full-year</small></div>
    </dl></section>

    <div className="risk-note"><AlertTriangle size={17} aria-hidden="true" /><p><strong>Risk:</strong> WebSocket speed does not improve source quality. A new announcement can be pushed instantly and still be provisional, duplicated, or later revised.</p></div>
    <LiveFeed />
  </PageFrame>;
}
