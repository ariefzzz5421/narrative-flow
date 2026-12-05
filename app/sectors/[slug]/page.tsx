import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { PageFrame } from "../../components/PageFrame";
import { SectorSeriesChart } from "../../components/SectorSeriesChart";
import { megaRounds, researchFirms, rotations, sectorSeries } from "../../../data/narrative";
import { sectorMeta } from "../../components/sectorMeta";

export function generateStaticParams() {
  return sectorSeries.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = sectorSeries.find((x) => x.slug === slug);
  if (!s) return { title: "Sector | Narrative Flow" };
  const meta = sectorMeta(slug);
  return {
    title: `${meta.label} funding | Narrative Flow`,
    description: `Verified venture funding series for ${meta.label.toLowerCase()}, the mega-rounds inside it, and the firms funding it.`,
  };
}

export default async function SectorDossier({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const series = sectorSeries.find((x) => x.slug === slug);
  if (!series) notFound();
  const meta = sectorMeta(slug);
  const Icon = meta.Icon;

  const rounds = megaRounds.filter((r) => r.sector === slug).sort((a, b) => b.amountUsdB - a.amountUsdB);
  const firms = researchFirms.filter((f) => f.focusSectors.includes(slug));
  const related = rotations.filter((r) => r.fromSector === slug || r.toSector === slug);
  const verifiedYears = Object.values(series.byYear).filter((v) => v !== null).length;

  return (
    <PageFrame>
      <Link className="back-link" href="/sectors">
        <ArrowLeft size={14} aria-hidden="true" /> All sectors
      </Link>

      <section className="dossier-banner" style={{ ["--entity-accent" as string]: meta.color }}>
        <span className="dossier-icon" style={{ color: meta.color, borderColor: meta.color }}>
          <Icon size={26} aria-hidden="true" />
        </span>
        <div className="dossier-banner-main">
          <h1>{meta.label}</h1>
          <p className="dossier-banner-sub">
            {verifiedYears} verified year{verifiedYears === 1 ? "" : "s"} of funding data · {rounds.length} tracked
            mega-round{rounds.length === 1 ? "" : "s"} · {firms.length} tracked firm{firms.length === 1 ? "" : "s"} active
          </p>
        </div>
        <div className="dossier-source">
          <span className="source-label">Source</span>
          <a className="source-pill" href={series.sourceUrl} target="_blank" rel="noopener noreferrer">
            {series.sourceName}
          </a>
        </div>
      </section>

      <section className="bento-card">
        <header className="bento-head">
          <div className="bento-title">
            <h3>Funding series</h3>
            <p>Select a year to inspect it</p>
          </div>
        </header>
        <SectorSeriesChart series={series} color={meta.color} />
      </section>

      <div className="bento-row">
        <section className="bento-card">
          <header className="bento-head">
            <div className="bento-title">
              <h3>Mega-rounds</h3>
              <p>Largest tracked rounds in this sector</p>
            </div>
          </header>
          {rounds.length ? (
            <ul className="dossier-list">
              {rounds.map((r) => (
                <li key={`${r.company}-${r.date}`}>
                  <span>
                    <strong>{r.company}</strong>
                    <small>
                      {r.date} · led by {r.leadInvestors.join(", ")}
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
            <p className="dossier-empty">No tracked mega-rounds in this sector for the covered period.</p>
          )}
        </section>

        <section className="bento-card">
          <header className="bento-head">
            <div className="bento-title">
              <h3>Firms funding it</h3>
              <p>Tracked players with this sector in focus</p>
            </div>
          </header>
          {firms.length ? (
            <div className="chip-cloud">
              {firms.map((f) => (
                <Link key={f.slug} href={`/firms/${f.slug}`} className="firm-chip">
                  {f.name}
                  <ArrowRight size={12} aria-hidden="true" />
                </Link>
              ))}
            </div>
          ) : (
            <p className="dossier-empty">No tracked firm lists this sector as a core focus.</p>
          )}
          {related.length ? (
            <>
              <h4 className="dossier-h4">Rotations touching this sector</h4>
              <ul className="dossier-list">
                {related.map((r) => (
                  <li key={r.title}>
                    <span>
                      <strong>{r.title}</strong>
                      <small>{r.period}</small>
                    </span>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </section>
      </div>
    </PageFrame>
  );
}
