import Link from "next/link";
import { ArrowUpRight, TrendingUp } from "lucide-react";
import { researchFirms, type ResearchFirm } from "../../data/narrative";
import { EntityLogo } from "./EntityLogo";
import { FIRM_LOGOS } from "./firmLogos";
import { sectorMeta } from "./sectorMeta";

const basisShort = (firm: ResearchFirm) =>
  firm.aumBasis?.startsWith("RAUM") ? "RAUM" : firm.aumBasis?.startsWith("Fund") ? "Fund value" : "AUM";

/**
 * The players board: the firms moving the money, ranked by verified scale.
 * Each firm's figure keeps its own reporting basis (RAUM per Form ADV,
 * gross AUM, or fund fair value) — labelled per row, never blended.
 */
export function PlayersBoard({ limit = 8 }: { limit?: number }) {
  const ranked = [...researchFirms]
    .filter((f) => f.aumUsdB !== null)
    .sort((a, b) => (b.aumUsdB ?? 0) - (a.aumUsdB ?? 0));
  const shown = ranked.slice(0, limit);
  const max = ranked[0]?.aumUsdB ?? 1;

  return (
    <section className="bento-card players-card" aria-label="Top venture firms">
      <header className="bento-head">
        <div className="bento-title">
          <h3>The players</h3>
          <p>Firms moving the money, by verified scale</p>
        </div>
        <Link className="text-action small" href="/firms">
          All firms <ArrowUpRight size={13} aria-hidden="true" />
        </Link>
      </header>

      <div className="players-list">
        {shown.map((firm, i) => {
          const perf = firm.bestPerformance;
          return (
            <Link key={firm.slug} href={`/firms/${firm.slug}`} className="player-row">
              <span className="ranked-rank">{String(i + 1).padStart(2, "0")}</span>
              <EntityLogo name={firm.name} domain={firm.domain} localSrc={FIRM_LOGOS[firm.slug]} size={36} />
              <span className="player-main">
                <span className="player-name">{firm.name}</span>
                <span className="player-meta">
                  {firm.hq} · est. {firm.founded}
                </span>
                <span className="ranked-track">
                  <span className="ranked-fill is-static" style={{ width: `${((firm.aumUsdB ?? 0) / max) * 100}%` }} />
                </span>
                {perf ? (
                  <span className="player-perf">
                    <TrendingUp size={11} aria-hidden="true" />
                    Best: {perf.fundName}
                    {perf.netIrrPct !== null ? ` · ${perf.netIrrPct}% IRR` : ""}
                    {perf.multipleX !== null ? ` · ${perf.multipleX}x` : ""}
                  </span>
                ) : null}
              </span>
              <span className="player-value">
                ${firm.aumUsdB}B<small>{basisShort(firm)}</small>
              </span>
              <span className="player-sectors">
                {firm.focusSectors.slice(0, 3).map((slug) => {
                  const Icon = sectorMeta(slug).Icon;
                  return (
                    <span key={slug} className="mini-chip" style={{ color: sectorMeta(slug).color }}>
                      <Icon size={12} aria-hidden="true" />
                    </span>
                  );
                })}
              </span>
            </Link>
          );
        })}
      </div>

      <footer className="bento-foot">
        <span className="source-label">Basis</span>
        <span className="source-note">
          SEC Form ADV (RAUM), firm-reported AUM, or fund fair value per firm — labelled per row; best-performance
          figures are public LP disclosures, detailed on each dossier
        </span>
      </footer>
    </section>
  );
}
