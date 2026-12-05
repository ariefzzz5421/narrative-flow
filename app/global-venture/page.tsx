import { ArrowUpRight, Globe2 } from "lucide-react";
import Image from "next/image";
import { MarketReferenceCharts } from "../components/MarketReferenceCharts";
import { PageFrame } from "../components/PageFrame";
import { SectorIcon } from "../components/SectorIcon";
import {
  annualFlows,
  globalRegionalQ42025,
  globalVentureFirms,
  SOURCE_URLS,
} from "../../data/flow-data";

export const metadata = {
  title: "Global Venture Capital Map | Narrative Flow",
  description: "Global venture deal value, regional allocation, active firms, and event-aligned market reference charts.",
};

export default function GlobalVenturePage() {
  const latest = annualFlows.at(-1)!;

  return (
    <PageFrame>
      <section className="global-hero">
        <div className="global-figure">
          <span><Globe2 size={18} aria-hidden="true" /> 2025 global venture</span>
          <strong>$501.1B</strong>
        </div>
        <div className="global-hero-copy">
          <h1>Who moved the money?</h1>
          <p>
            Global venture value recovered above $500B in 2025, while capital concentrated in fewer, larger AI-led rounds. This route separates market totals, regional flow, and selected firms.
          </p>
          <a className="primary-action" href={SOURCE_URLS.kpmgGlobal} target="_blank" rel="noreferrer">
            Read KPMG global report <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="global-kpis" aria-label="Global venture capital summary">
        <article><span>Global deal value</span><strong>${(latest.globalDealValueB ?? 0).toFixed(1)}B</strong><small>2025 full year</small></article>
        <article><span>US deal value</span><strong>${latest.usDealValueB.toFixed(1)}B</strong><small>{((latest.usDealValueB / (latest.globalDealValueB ?? 1)) * 100).toFixed(1)}% of global value</small></article>
        <article><span>Q4 global value</span><strong>$138.1B</strong><small>7,981 deals · KPMG</small></article>
        <article><span>Signal</span><strong className="word-value">Fewer, larger</strong><small>AI-led concentration</small></article>
      </section>

      <section className="region-section">
        <header className="benchmark-heading">
          <div><p className="overline">Q4 2025 allocation</p><h2>Where global capital landed.</h2></div>
          <p>Regional numbers use KPMG’s quarter-level universe. They should not be added to annual NVCA sector totals.</p>
        </header>
        <div className="region-flow">
          {globalRegionalQ42025.map((row, index) => (
            <article key={row.region}>
              <SectorIcon sector={index === 0 ? "AI" : index === 1 ? "Software" : "Fintech"} size="lg" />
              <div><span>{row.region}</span><strong>${row.valueB.toFixed(1)}B</strong><small>{row.share.toFixed(1)}% of Q4 global value</small></div>
              <i style={{ transform: `scaleX(${row.share / 100})` }} />
            </article>
          ))}
        </div>
      </section>

      <section className="firm-directory">
        <header className="benchmark-heading">
          <div><p className="overline">Firm directory</p><h2>Selected global venture investors.</h2></div>
          <p>This orientation list links to official portfolios. Use the leaderboard for disclosed AUM and selected LP performance.</p>
        </header>
        <div className="firm-table" role="table" aria-label="Selected global venture capital firms">
          <div className="firm-row firm-header" role="row"><span>Firm</span><span>Footprint</span><span>Focus</span><span>Selected portfolio</span></div>
          {globalVentureFirms.map((firm) => (
            <a className="firm-row" role="row" href={firm.url} target="_blank" rel="noreferrer" key={firm.name}>
              <span className="firm-identity">
                <span className="entity-logo">
                  <Image src={firm.logoPath} alt="" width={36} height={36} sizes="36px" unoptimized />
                </span>
                <strong>{firm.name}</strong>
              </span>
              <span>{firm.footprint}</span>
              <span>{firm.focus}</span>
              <span>{firm.examples} <ArrowUpRight size={12} aria-hidden="true" /></span>
            </a>
          ))}
        </div>
        <a className="text-action directory-action" href="/vc-leaderboard">
          Open VC AUM leaderboard <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </section>

      <MarketReferenceCharts />

      <aside className="risk-note">
        <p><strong>Risk:</strong> Event markers align timing; they do not prove causality. Firm portfolios change, and public pages can omit undisclosed investments.</p>
      </aside>
    </PageFrame>
  );
}
