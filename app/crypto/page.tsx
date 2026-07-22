import { ArrowUpRight } from "lucide-react";
import { PageFrame } from "../components/PageFrame";
import { CryptoFlowChart } from "../components/CryptoFlowChart";
import { cryptoCategories2026, cryptoSnapshot, SOURCE_URLS } from "../../data/flow-data";

export const metadata = { title: "Crypto Funding Flow | Narrative Flow", description: "Track global crypto and blockchain venture funding by category and stage." };

export default function CryptoPage() {
  return <PageFrame>
    <section className="sector-hero"><div><p className="overline">Sector desk · Crypto</p><h1>Capital returned, selectively.</h1></div><div><p>Crypto and blockchain startups raised roughly <strong>$4.0B</strong> across <strong>355 deals</strong> in Q1 2026. Trading and lending infrastructure took most of the capital.</p><a className="text-action" href={SOURCE_URLS.galaxyCryptoQ1} target="_blank" rel="noreferrer">Open Galaxy research <ArrowUpRight size={14} aria-hidden="true" /></a></div></section>
    <section className="sector-kpis" aria-label="Crypto funding metrics"><article><span>Q1 2026 funding</span><strong>~${cryptoSnapshot.investedB}B</strong><small>global startup capital</small></article><article><span>Deals</span><strong>{cryptoSnapshot.dealCount}</strong><small>completed financings</small></article><article><span>US capital share</span><strong>{cryptoSnapshot.usCapitalShare}%</strong><small>{cryptoSnapshot.usDealShare}% of deal count</small></article></section>
    <section className="sector-analysis"><div className="analysis-copy"><p className="overline">Category allocation</p><h2>Trading infrastructure dominated.</h2><p>About $2.6B went to trading, exchange, investing, and lending companies. “Other” is a residual across several Galaxy categories, not one sector.</p></div><CryptoFlowChart /></section>
    <section className="evidence-table"><div><span>Category</span><span>Value</span><span>Evidence note</span></div>{cryptoCategories2026.map((row) => <div key={row.sector}><strong>{row.sector}</strong><span>${row.valueB.toFixed(2)}B</span><span>{row.note}</span></div>)}</section>
    <aside className="risk-note"><p><strong>⚠️ Risk:</strong> Startup funding is not token inflow and does not predict crypto prices. Galaxy’s global universe also overlaps neither cleanly nor additively with US NVCA totals.</p></aside>
  </PageFrame>;
}
