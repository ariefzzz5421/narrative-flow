import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { PageFrame } from "../components/PageFrame";
import { IpoChart } from "../components/IpoChart";
import { publicMarketSnapshot, SOURCE_URLS, topIpos2025 } from "../../data/flow-data";

export const metadata = { title: "VC-Backed Stock Handoff | Narrative Flow", description: "Track how venture-backed companies reach public markets through IPO exits." };

export default function StockPage() {
  return <PageFrame>
    <section className="sector-hero"><div><p className="overline">Sector desk · Stock</p><h1>Private money meets public markets.</h1></div><div><p>VC firms fund private companies, not listed stocks. This desk tracks the handoff: IPOs and acquisitions that convert private venture positions into exits.</p><a className="text-action" href={SOURCE_URLS.nvcaYearbook} target="_blank" rel="noreferrer">Open NVCA Yearbook <ArrowUpRight size={14} aria-hidden="true" /></a></div></section>
    <section className="sector-kpis" aria-label="VC-backed public market metrics"><article><span>2025 total exits</span><strong>${publicMarketSnapshot.totalExitValueB}B</strong><small>{publicMarketSnapshot.totalExitCount.toLocaleString("en-US")} exits</small></article><article><span>IPO exit value</span><strong>${publicMarketSnapshot.ipoExitValueB}B</strong><small>{publicMarketSnapshot.ipoCount} IPOs</small></article><article><span>Disclosed M&A</span><strong>${publicMarketSnapshot.disclosedMaValueB}B</strong><small>reported exit value</small></article></section>
    <section className="sector-analysis"><div className="analysis-copy"><p className="overline">IPO handoff</p><h2>Six listings carried the signal.</h2><p>These are 2025 VC-backed IPO exit values from the NVCA Yearbook. They show liquidity events, not how much new VC money entered the stock market.</p></div><IpoChart /></section>
    <section className="evidence-table"><div><span>Company</span><span>Sector</span><span>IPO exit value</span></div>{topIpos2025.map((row) => <div key={row.company}><span className="company-identity"><a className={`entity-logo${row.company === "Netskope" ? " is-dark" : ""}`} href={row.logoSourceUrl} target="_blank" rel="noreferrer" aria-label={`${row.company} official website`}><Image src={row.logoPath} alt="" width={40} height={40} sizes="40px" unoptimized /></a><strong>{row.company}</strong></span><span>{row.sector}</span><span>${row.exitValueB.toFixed(1)}B</span></div>)}</section>
    <aside className="risk-note"><p><strong>⚠️ Risk:</strong> A large VC-backed IPO can improve exit liquidity without making the listed shares attractive. Valuation, lockups, and public-market demand still matter.</p></aside>
  </PageFrame>;
}
