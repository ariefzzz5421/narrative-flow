import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { researchFirms } from "../../data/narrative";
import { sectorMeta } from "./sectorMeta";

/**
 * The players board: the firms moving the money, ranked by disclosed AUM.
 * Firms that do not publish a comparable AUM show their latest fundraise
 * instead — the two are never blended into one bar.
 */
export function PlayersBoard({ limit = 8 }: { limit?: number }) {
  const withAum = researchFirms.filter((f) => f.aumUsdB !== null).sort((a, b) => (b.aumUsdB ?? 0) - (a.aumUsdB ?? 0));
  const withoutAum = researchFirms.filter((f) => f.aumUsdB === null);
  const shown = [...withAum, ...withoutAum].slice(0, limit);
  const max = withAum[0]?.aumUsdB ?? 1;

  return (
    <section className="bento-card players-card" aria-label="Top venture firms">
      <header className="bento-head">
        <div className="bento-title">
          <h3>The players</h3>
          <p>Firms moving the money</p>
        </div>
        <Link className="text-action small" href="/firms">
          All firms <ArrowUpRight size={13} aria-hidden="true" />
        </Link>
      </header>

      <div className="players-list">
        {shown.map((firm, i) => (
          <Link key={firm.slug} href={`/firms/${firm.slug}`} className="player-row">
            <span className="ranked-rank">{String(i + 1).padStart(2, "0")}</span>
            <span className="player-main">
              <span className="player-name">{firm.name}</span>
              <span className="player-meta">
                {firm.hq} · est. {firm.founded}
              </span>
              {firm.aumUsdB !== null ? (
                <span className="ranked-track">
                  <span className="ranked-fill is-static" style={{ width: `${(firm.aumUsdB / max) * 100}%` }} />
                </span>
              ) : null}
            </span>
            <span className="player-value">
              {firm.aumUsdB !== null ? (
                <>
                  ${firm.aumUsdB}B<small>AUM</small>
                </>
              ) : (
                <small className="player-note">{firm.aumNote}</small>
              )}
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
        ))}
      </div>

      <footer className="bento-foot">
        <span className="source-label">Basis</span>
        <span className="source-note">Firm disclosures &amp; fund announcements — per-firm source on each dossier</span>
      </footer>
    </section>
  );
}
