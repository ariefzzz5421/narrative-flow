import { AlertTriangle, ArrowUpRight } from "lucide-react";
import { LiveFeed } from "../components/LiveFeed";
import { PageFrame } from "../components/PageFrame";
import { currentYearSnapshot, SOURCE_URLS } from "../../data/flow-data";

export const metadata = {
  title: "2026 Capital Pulse | Narrative Flow",
  description: "Current-year venture allocation, macro context, and source-tagged WebSocket observations.",
};

export default function CurrentYearPage() {
  const snapshot = currentYearSnapshot;
  const aiValue = snapshot.dealValueB * snapshot.aiShare / 100;
  const nonAiValue = snapshot.dealValueB - aiValue;

  return (
    <PageFrame>
      <section className="page-intro current-intro">
        <div><p className="overline">2026 · current-year route</p><h1>Capital is moving.<br />Breadth is not.</h1></div>
        <div className="intro-copy"><p>Q1 set a headline record, but five deals represented 73.2% of value. Read the market as a concentration regime, not a broad funding boom.</p><a className="text-action" href={SOURCE_URLS.nvcaQ1} target="_blank" rel="noreferrer">Open Q1 report <ArrowUpRight size={14} aria-hidden="true" /></a></div>
      </section>

      <section className="current-stats" aria-label="2026 Q1 confirmed metrics">
        <article><span>US deal value</span><strong>${snapshot.dealValueB.toFixed(1)}B</strong><small>{snapshot.period}</small></article>
        <article><span>AI share</span><strong>{snapshot.aiShare}%</strong><small>{snapshot.aiDealCountShare}% of deal count</small></article>
        <article><span>Top five deals</span><strong>{snapshot.topFiveShare}%</strong><small>of Q1 deal value</small></article>
        <article><span>Exit value</span><strong>${snapshot.exitValueB.toFixed(1)}B</strong><small>Q1 confirmed</small></article>
      </section>

      <section className="allocation-split">
        <div className="section-heading compact-heading"><div><p className="overline">Q1 allocation split</p><h2>Two markets inside one total</h2></div><p>The split uses the reported 88.8% AI share. It is a sector concentration view, not a performance forecast.</p></div>
        <div className="split-track" aria-label={`AI ${snapshot.aiShare} percent, non-AI ${(100 - snapshot.aiShare).toFixed(1)} percent`}>
          <div className="split-ai" style={{ transform: `scaleX(${snapshot.aiShare / 100})` }} />
        </div>
        <div className="split-labels"><div><span>AI & ML</span><strong>${aiValue.toFixed(1)}B</strong></div><div><span>Everything else</span><strong>${nonAiValue.toFixed(1)}B</strong></div></div>
      </section>

      <section className="macro-board">
        <div><p className="overline">Macro condition board</p><h2>Restrictive rates, narrow allocation.</h2><p>Policy rate is context. The direct evidence is the gap between capital share and deal-count share.</p></div>
        <dl>
          <div><dt>Fed target upper bound</dt><dd>{snapshot.fedFundsUpper}%</dd><small>FRED · 23 Jun 2026</small></div>
          <div><dt>Capital concentration</dt><dd>Extreme</dd><small>Top five = 73.2%</small></div>
          <div><dt>Sector breadth</dt><dd>Narrow</dd><small>AI = 88.8% of value</small></div>
          <div><dt>Data condition</dt><dd>Confirmed Q1</dd><small>Not full-year</small></div>
        </dl>
      </section>

      <div className="risk-note"><AlertTriangle size={17} aria-hidden="true" /><p><strong>Risk:</strong> WebSocket speed does not improve source quality. A new announcement can be pushed instantly and still be provisional, duplicated, or later revised.</p></div>

      <LiveFeed />
    </PageFrame>
  );
}
