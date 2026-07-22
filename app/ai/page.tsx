import { ArrowUpRight } from "lucide-react";
import { PageFrame } from "../components/PageFrame";
import { AiFlowChart } from "../components/AiFlowChart";
import { aiFlow, currentYearSnapshot, SOURCE_URLS } from "../../data/flow-data";

export const metadata = { title: "AI Funding Flow | Narrative Flow", description: "Track US AI venture value and concentration across sourced checkpoints." };

export default function AiPage() {
  return <PageFrame>
    <section className="sector-hero"><div><p className="overline">Sector desk · AI</p><h1>AI owns the funding cycle.</h1></div><div><p>US AI companies absorbed <strong>$355.9B</strong> in H1 2026—about <strong>86%</strong> of total venture value. That is concentration, not broad market health.</p><a className="text-action" href={SOURCE_URLS.nvcaQ2} target="_blank" rel="noreferrer">Open Q2 Venture Monitor <ArrowUpRight size={14} aria-hidden="true" /></a></div></section>
    <section className="sector-kpis" aria-label="AI funding metrics"><article><span>H1 2026 AI value</span><strong>${currentYearSnapshot.aiValueB}B</strong><small>US venture deals</small></article><article><span>Share of US VC</span><strong>{currentYearSnapshot.aiShare}%</strong><small>up from 65.4% in 2025</small></article><article><span>2020 comparison</span><strong>$34.0B</strong><small>19.4% of US VC</small></article></section>
    <section className="sector-analysis"><div className="analysis-copy"><p className="overline">Concentration curve</p><h2>Value accelerated faster than breadth.</h2><p>The two lines use selected official checkpoints. The 2026 point covers H1 only, so compare share more carefully than raw annual value.</p></div><AiFlowChart /></section>
    <section className="evidence-table"><div><span>Year / period</span><span>AI value</span><span>US VC share</span></div>{aiFlow.map((row) => <div key={row.year}><strong>{row.year}{row.period ? ` · ${row.period}` : ""}</strong><span>${row.valueB.toFixed(1)}B</span><span>{row.share.toFixed(1)}%</span></div>)}</section>
    <aside className="risk-note"><p><strong>⚠️ Risk:</strong> Funding concentration can lift headline totals while fewer non-AI companies receive capital. It is not a prediction of AI stock returns.</p></aside>
  </PageFrame>;
}
