import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { PageFrame } from "../../components/PageFrame";
import { SpeedCounter } from "../../components/SpeedCounter";
import { EntityLogo } from "../../components/EntityLogo";
import { PortfolioDonut } from "../../components/PortfolioDonut";
import { FIRM_LOGOS, resolvePortfolio } from "../../components/firmLogos";
import { megaRounds, researchFirms } from "../../../data/narrative";
import { sectorMeta } from "../../components/sectorMeta";

/** Lead-investor strings used in the mega-round data vs firm record names. */
const LEAD_ALIASES: Record<string, string[]> = {
  "softbank-vision-fund": ["SoftBank"],
  lightspeed: ["Lightspeed"],
  a16z: ["Andreessen Horowitz"],
  sequoia: ["Sequoia Capital"],
};

export function generateStaticParams() {
  return researchFirms.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const firm = researchFirms.find((f) => f.slug === slug);
  if (!firm) return { title: "Firm | Narrative Flow" };
  return {
    title: `${firm.name} | Narrative Flow`,
    description: `${firm.name} — founded ${firm.founded}, ${firm.hq}. Sector focus, notable portfolio, recent activity and the mega-rounds it leads.`,
  };
}

export default async function FirmDossier({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const firm = researchFirms.find((f) => f.slug === slug);
  if (!firm) notFound();

  const aliases = LEAD_ALIASES[slug] ?? [firm.name];
  const ledRounds = megaRounds
    .filter((r) => r.leadInvestors.some((l) => aliases.includes(l)))
    .sort((a, b) => b.amountUsdB - a.amountUsdB);
  const sectorSlices = Object.values(
    ledRounds.reduce<Record<string, { sector: string; value: number; count: number }>>((acc, r) => {
      const cur = acc[r.sector] ?? { sector: r.sector, value: 0, count: 0 };
      cur.value += r.amountUsdB;
      cur.count += 1;
      acc[r.sector] = cur;
      return acc;
    }, {}),
  ).sort((a, b) => b.value - a.value);

  return (
    <PageFrame>
      <Link className="back-link" href="/firms">
        <ArrowLeft size={14} aria-hidden="true" /> All firms
      </Link>

      <section className="dossier-banner">
        <EntityLogo name={firm.name} domain={firm.domain} localSrc={FIRM_LOGOS[firm.slug]} size={56} />
        <div className="dossier-banner-main">
          <h1>{firm.name}</h1>
          <p className="dossier-banner-sub">
            {firm.hq} · founded {firm.founded}
          </p>
        </div>
        <div className="dossier-metric">
          {firm.aumUsdB !== null ? (
            <>
              <SpeedCounter value={firm.aumUsdB} prefix="$" suffix="B" className="dossier-metric-value" />
              <span>
                {firm.aumBasis ?? "Assets under management"}
                {firm.aumAsOf ? ` · as of ${firm.aumAsOf}` : ""}
              </span>
              {firm.aumSourceUrl ? (
                <a className="source-pill" href={firm.aumSourceUrl} target="_blank" rel="noopener noreferrer">
                  {firm.aumSourceName?.split("—")[0].trim() ?? "Scale source"}
                </a>
              ) : null}
            </>
          ) : (
            <>
              <span className="dossier-metric-note">{firm.aumNote}</span>
              <span>Latest fundraise — firm does not publish a single AUM</span>
            </>
          )}
        </div>
      </section>

      <div className="bento-row">
        <section className="bento-card">
          <header className="bento-head">
            <div className="bento-title">
              <h3>Sector focus</h3>
              <p>Where this firm aims its capital</p>
            </div>
          </header>
          <div className="chip-cloud">
            {firm.focusSectors.map((s) => {
              const meta = sectorMeta(s);
              const Icon = meta.Icon;
              return (
                <Link key={s} href={`/sectors/${s}`} className="firm-chip" style={{ color: meta.color, borderColor: meta.color }}>
                  <Icon size={13} aria-hidden="true" /> {meta.label}
                  <ArrowRight size={12} aria-hidden="true" />
                </Link>
              );
            })}
          </div>
          <h4 className="dossier-h4">Notable portfolio</h4>
          <div className="chip-cloud">
            {firm.notablePortfolio.map((name) => {
              const e = resolvePortfolio(name);
              const inner = (
                <>
                  <EntityLogo name={name} domain={e.domain} localSrc={e.localSrc} size={22} />
                  {name}
                </>
              );
              return e.href ? (
                <Link key={name} href={e.href} className="firm-chip">
                  {inner}
                  <ArrowUpRight size={12} aria-hidden="true" />
                </Link>
              ) : (
                <span key={name} className="plain-chip">
                  {inner}
                </span>
              );
            })}
          </div>
        </section>

        <section className="bento-card">
          <header className="bento-head">
            <div className="bento-title">
              <h3>Mega-rounds led</h3>
              <p>Tracked rounds, Oct 2024 – May 2026</p>
            </div>
          </header>
          {ledRounds.length ? (
            <ul className="dossier-list">
              {ledRounds.map((r) => (
                <li key={`${r.company}-${r.date}`}>
                  <span>
                    <strong>{r.company}</strong>
                    <small>
                      {r.date} · {sectorMeta(r.sector).label}
                    </small>
                  </span>
                  <span className="dossier-list-value">
                    ${r.amountUsdB}B
                    <a href={r.sourceUrl} target="_blank" rel="noopener noreferrer" aria-label={`Source for ${r.company} round`}>
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="dossier-empty">No tracked mega-rounds led in the covered window.</p>
          )}
        </section>
      </div>

      {sectorSlices.length ? (
        <section className="bento-card">
          <header className="bento-head">
            <div className="bento-title">
              <h3>Tracked capital by sector</h3>
              <p>Where this firm&apos;s led mega-round money went — hover or tap a slice</p>
            </div>
          </header>
          <PortfolioDonut slices={sectorSlices} />
        </section>
      ) : null}

      <section className="bento-card">
        <header className="bento-head">
          <div className="bento-title">
            <h3>Best documented performance</h3>
            <p>Strongest fund in public LP disclosures</p>
          </div>
          {firm.bestPerformance ? (
            <div className="dossier-source">
              <span className="source-label">Source</span>
              <a className="source-pill" href={firm.bestPerformance.sourceUrl} target="_blank" rel="noopener noreferrer">
                {firm.bestPerformance.sourceName.split("—")[0].trim()}
              </a>
            </div>
          ) : null}
        </header>
        {firm.bestPerformance ? (
          <>
            <div className="perf-grid">
              <div className="perf-stat">
                <span>Fund</span>
                <strong>
                  {firm.bestPerformance.fundName}
                  {firm.bestPerformance.vintage ? ` · ${firm.bestPerformance.vintage}` : ""}
                </strong>
              </div>
              <div className="perf-stat">
                <span>Net IRR</span>
                <strong>{firm.bestPerformance.netIrrPct !== null ? `${firm.bestPerformance.netIrrPct}%` : "—"}</strong>
              </div>
              <div className="perf-stat">
                <span>Multiple</span>
                <strong>{firm.bestPerformance.multipleX !== null ? `${firm.bestPerformance.multipleX}x` : "—"}</strong>
              </div>
              <div className="perf-stat">
                <span>As of</span>
                <strong>{firm.bestPerformance.asOf}</strong>
              </div>
            </div>
            <p className="dossier-activity-note">{firm.bestPerformance.note}</p>
          </>
        ) : (
          <p className="dossier-empty">
            No public LP-disclosed fund performance found for this firm — it does not report into the public-pension
            disclosures this dataset draws on, so the field stays empty rather than estimated.
          </p>
        )}
      </section>

      <section className="bento-card">
        <header className="bento-head">
          <div className="bento-title">
            <h3>Recent activity</h3>
            <p>2024–2026, as reported</p>
          </div>
          <div className="dossier-source">
            <span className="source-label">Source</span>
            <a className="source-pill" href={firm.sourceUrl} target="_blank" rel="noopener noreferrer">
              {new URL(firm.sourceUrl).hostname.replace("www.", "")}
            </a>
          </div>
        </header>
        <p className="dossier-activity">{firm.activityNote}</p>
        {firm.aumUsdB !== null ? <p className="dossier-activity-note">{firm.aumNote}</p> : null}
      </section>
    </PageFrame>
  );
}
