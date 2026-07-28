import { ArrowUpRight, Braces, ShieldCheck } from "lucide-react";
import { PageFrame } from "../components/PageFrame";
import { VcLeaderboard } from "../components/VcLeaderboard";
import {
  CALPERS_PERFORMANCE_URL,
  vcFirms,
  vcLeaderboardAsOf,
  vcLeaderboardMethodology,
} from "../../data/vc-leaderboard";

export const metadata = {
  title: "VC Leaderboard — AUM & LP Performance | Narrative Flow",
  description:
    "A source-tagged comparison of disclosed VC firm AUM, selected LP-reported performance, and official portfolio examples.",
};

export default function VcLeaderboardPage() {
  const disclosedPerformance = vcFirms.filter(
    (firm) => firm.performance.status === "reported",
  ).length;

  return (
    <PageFrame>
      <section className="leaderboard-hero">
        <div>
          <p className="overline">Global capital allocators · source-tagged</p>
          <h1>VC scale is public. Gains usually are not.</h1>
        </div>
        <div className="leaderboard-hero-brief">
          <p>
            Rank firms by disclosed AUM, then inspect the small subset with a
            comparable public LP fund observation. Every metric keeps its scope and date.
          </p>
          <a className="primary-action" href="/api/vc-leaderboard">
            Open free JSON API <Braces size={15} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="leaderboard-kpis" aria-label="Leaderboard coverage">
        <article><span>Firms ranked</span><strong>{vcFirms.length}</strong><small>Official AUM / RAUM disclosure</small></article>
        <article><span>Selected LP metrics</span><strong>{disclosedPerformance}</strong><small>Comparable, source-linked observations</small></article>
        <article><span>Largest disclosure</span><strong>$126B</strong><small>General Atlantic · all strategies</small></article>
        <article><span>Dataset checked</span><strong className="date-value">{vcLeaderboardAsOf}</strong><small>Periodic, not real-time</small></article>
      </section>

      <VcLeaderboard firms={vcFirms} />

      <section className="source-ledger">
        <div>
          <p className="overline">Methodology</p>
          <h2>{vcLeaderboardMethodology.title}</h2>
        </div>
        <div className="method-list">
          {vcLeaderboardMethodology.notes.map((note, index) => (
            <p key={note}><span>{String(index + 1).padStart(2, "0")}</span>{note}</p>
          ))}
        </div>
        <div className="api-panel">
          <ShieldCheck size={20} aria-hidden="true" />
          <div>
            <strong>Free sourcing path</strong>
            <p>
              The JSON endpoint aggregates official firm disclosures and portfolios.
              The performance source is CalPERS’ public table; no API key or paid data is required.
            </p>
          </div>
          <a href={CALPERS_PERFORMANCE_URL} target="_blank" rel="noreferrer">
            Open CalPERS table <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      </section>

      <aside className="risk-note">
        <p><strong>Risk:</strong> Interim private-fund IRR can change materially as valuations and exits change. Do not read one selected fund as a firm-wide gain or investment recommendation.</p>
      </aside>
    </PageFrame>
  );
}
