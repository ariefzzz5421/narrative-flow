import { ArrowUpRight } from "lucide-react";
import { PageFrame } from "../components/PageFrame";
import { AiConcentrationChart, TwentyYearChart } from "../components/TrendCharts";
import { annualFlows, SOURCE_URLS } from "../../data/flow-data";

export const metadata = {
  title: "20-Year VC History | Narrative Flow",
  description: "US and global venture capital deal flow from 2006 through 2025.",
};

export default function HistoryPage() {
  const start = annualFlows[0];
  const peak = annualFlows.reduce((highest, item) => item.globalDealValueB > highest.globalDealValueB ? item : highest);
  const latest = annualFlows.at(-1)!;

  return (
    <PageFrame>
      <section className="page-intro history-intro">
        <div><p className="overline">2006-2025 · confirmed annual series</p><h1>Twenty years of venture deployment.</h1></div>
        <p className="intro-copy">The chart shows deal value, not fund commitments or exits. Macro labels explain the regime around the allocation; they do not claim simple causation.</p>
      </section>

      <section className="history-stats" aria-label="Twenty year summary">
        <article><span>2006 global VC</span><strong>${start.globalDealValueB.toFixed(2)}B</strong><small>{start.usDealCount.toLocaleString()} US deals</small></article>
        <article><span>Cycle peak</span><strong>${peak.globalDealValueB.toFixed(2)}B</strong><small>{peak.year} · global deal value</small></article>
        <article><span>2025 global VC</span><strong>${latest.globalDealValueB.toFixed(2)}B</strong><small>${latest.usDealValueB.toFixed(2)}B deployed in US</small></article>
      </section>

      <section className="chart-section">
        <header><div><p className="overline">Capital cycle</p><h2>Global value vs US value</h2></div><div className="chart-legend"><span className="legend-global">Global</span><span className="legend-us">US</span></div></header>
        <TwentyYearChart />
        <div className="chart-source">USD billions · PitchBook-NVCA public data pack · <a href={SOURCE_URLS.nvcaDataPack} target="_blank" rel="noreferrer">open source <ArrowUpRight size={12} aria-hidden="true" /></a></div>
      </section>

      <section className="regime-ledger">
        <div className="section-heading compact-heading"><div><p className="overline">Narrative regimes</p><h2>The context around each turn</h2></div><p>Use these as orientation tags. For analysis, compare the tags with rates, liquidity, deal count, and sector breadth.</p></div>
        <div className="regime-grid">
          {[
            ["2006-2009", "Credit contraction", "Global deal value fell to $39.35B in 2009 after the financial crisis."],
            ["2010-2014", "ZIRP recovery", "Low rates and cloud/mobile adoption widened the investable software universe."],
            ["2015-2019", "Scale era", "Late-stage and software platforms pulled larger checks into private markets."],
            ["2020-2021", "Zero-rate surge", "Global deployment peaked at $753.05B in 2021."],
            ["2022-2023", "Rate reset", "Global deal value contracted as discount rates and exit uncertainty rose."],
            ["2024-2025", "AI concentration", "US AI share reached 65.4% of deal value in 2025."],
          ].map(([period, title, text]) => <article key={period}><span>{period}</span><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>

      <section className="dark-band">
        <div className="dark-band-copy"><p className="overline">Concentration lens</p><h2>AI moved from about 10% to 65.4%.</h2><p>Selected official checkpoints show the share of US VC deal value from 2015 to 2025. A rising share does not mean the rest of venture is healthy.</p></div>
        <AiConcentrationChart />
      </section>
    </PageFrame>
  );
}
