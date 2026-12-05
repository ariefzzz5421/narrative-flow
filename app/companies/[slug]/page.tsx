import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { PageFrame } from "../../components/PageFrame";
import { EntityLogo } from "../../components/EntityLogo";
import { SpeedCounter } from "../../components/SpeedCounter";
import { companyProfiles, megaRounds, researchFirms } from "../../../data/narrative";
import { sectorMeta } from "../../components/sectorMeta";

const FIRM_ALIASES: Record<string, string> = {
  SoftBank: "softbank-vision-fund",
  Lightspeed: "lightspeed",
  "Andreessen Horowitz": "a16z",
  "Sequoia Capital": "sequoia",
};

function firmSlugFor(leadName: string): string | null {
  if (FIRM_ALIASES[leadName]) return FIRM_ALIASES[leadName];
  const firm = researchFirms.find((f) => f.name === leadName);
  return firm ? firm.slug : null;
}

export function generateStaticParams() {
  return companyProfiles.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = companyProfiles.find((x) => x.slug === slug);
  if (!c) return { title: "Company | Narrative Flow" };
  return { title: `${c.name} | Narrative Flow`, description: c.whatTheyDo };
}

export default async function CompanyDossier({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const company = companyProfiles.find((x) => x.slug === slug);
  if (!company) notFound();

  const rounds = megaRounds.filter((r) => r.company === company.name).sort((a, b) => b.amountUsdB - a.amountUsdB);
  const sector = rounds[0]?.sector;
  const meta = sector ? sectorMeta(sector) : null;
  const SectorIcon = meta?.Icon;

  return (
    <PageFrame>
      <Link className="back-link" href="/companies">
        <ArrowLeft size={14} aria-hidden="true" /> All companies
      </Link>

      <section className="dossier-banner" style={meta ? { ["--entity-accent" as string]: meta.color } : undefined}>
        <EntityLogo name={company.name} domain={company.domain} size={56} />
        <div className="dossier-banner-main">
          <h1>{company.name}</h1>
          <p className="dossier-banner-sub">{company.whatTheyDo}</p>
        </div>
        <div className="dossier-source">
          <span className="source-label">Source</span>
          <a className="source-pill" href={company.sourceUrl} target="_blank" rel="noopener noreferrer">
            {company.sourceName}
          </a>
        </div>
      </section>

      <section className="hero-metrics" aria-label="Company facts">
        <article className="metric-card">
          <span className="metric-label">Total raised</span>
          {company.totalRaisedUsdB !== null ? (
            <SpeedCounter value={company.totalRaisedUsdB} prefix="$" suffix="B" className="metric-value" />
          ) : (
            <span className="metric-value">—</span>
          )}
          <span className="metric-sub">
            {company.totalRaisedUsdB !== null ? "Per the tracker cited above" : "No single clean figure — trackers diverge"}
          </span>
        </article>
        <article className="metric-card">
          <span className="metric-label">Headquarters</span>
          <span className="metric-value is-text">{company.hq.replace(", USA", "")}</span>
          <span className="metric-sub">Founded {company.founded}</span>
        </article>
        <article className="metric-card">
          <span className="metric-label">Sector</span>
          {meta && sector ? (
            <Link className="metric-value is-text" href={`/sectors/${sector}`} style={{ color: meta.color }}>
              {SectorIcon ? <SectorIcon size={22} aria-hidden="true" /> : null} {meta.label}
            </Link>
          ) : (
            <span className="metric-value is-text">—</span>
          )}
          <span className="metric-sub">{rounds.length} tracked mega-round{rounds.length === 1 ? "" : "s"}</span>
        </article>
      </section>

      <section className="bento-card">
        <header className="bento-head">
          <div className="bento-title">
            <h3>Tracked rounds</h3>
            <p>From the 18 largest verified rounds, Oct 2024 – May 2026</p>
          </div>
        </header>
        <ul className="dossier-list">
          {rounds.map((r) => (
            <li key={`${r.company}-${r.date}`}>
              <span>
                <strong>
                  ${r.amountUsdB}B round · {r.date}
                </strong>
                <small>Led by {r.leadInvestors.join(", ")}</small>
              </span>
              <span className="dossier-list-value">
                <a href={r.sourceUrl} target="_blank" rel="noopener noreferrer" aria-label={`Source for the ${r.company} round`}>
                  Source <ExternalLink size={12} aria-hidden="true" />
                </a>
              </span>
            </li>
          ))}
        </ul>
        <h4 className="dossier-h4">Lead investors</h4>
        <div className="chip-cloud">
          {[...new Set(rounds.flatMap((r) => r.leadInvestors))].map((lead) => {
            const firmSlug = firmSlugFor(lead);
            return firmSlug ? (
              <Link key={lead} href={`/firms/${firmSlug}`} className="firm-chip">
                {lead} <ArrowRight size={12} aria-hidden="true" />
              </Link>
            ) : (
              <span key={lead} className="plain-chip">
                {lead}
              </span>
            );
          })}
        </div>
      </section>
    </PageFrame>
  );
}
