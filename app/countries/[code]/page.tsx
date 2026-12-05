import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { PageFrame } from "../../components/PageFrame";
import { EntityLogo } from "../../components/EntityLogo";
import { SpeedCounter } from "../../components/SpeedCounter";
import { FIRM_LOGOS } from "../../components/firmLogos";
import { sectorMeta } from "../../components/sectorMeta";
import {
  companyProfiles,
  countryCompanies,
  countryFlows,
  researchFirms,
} from "../../../data/narrative";

const flagOf = (code: string) =>
  code
    .toUpperCase()
    .replace(/./g, (ch) => String.fromCodePoint(127397 + ch.charCodeAt(0)));

const CITY_HINTS: Record<string, string[]> = {
  US: ["California", "New York", "Massachusetts", "San Francisco", "Menlo Park", "Palo Alto", "Austin"],
  GB: ["London"],
  JP: ["Tokyo"],
  SG: ["Singapore"],
  IN: ["Bengaluru", "Bangalore", "Mumbai", "India"],
  CN: ["Beijing", "Shanghai", "Hong Kong", "China"],
  IL: ["Tel Aviv", "Israel"],
  DE: ["Berlin", "Munich", "Germany"],
  FR: ["Paris", "France"],
  KR: ["Seoul"],
  CA: ["Toronto", "Waterloo", "Canada"],
  AU: ["Sydney", "Melbourne", "Australia"],
  NL: ["Amsterdam"],
  BR: ["São Paulo", "Sao Paulo", "Brazil"],
  AE: ["Dubai", "Abu Dhabi"],
  ID: ["Jakarta", "Indonesia"],
};

const findCountry = (code: string) => countryFlows.find((c) => c.code === code.toUpperCase());

export function generateStaticParams() {
  return countryFlows.map((c) => ({ code: c.code.toLowerCase() }));
}

export async function generateMetadata({ params }: { params: Promise<{ code: string }> }): Promise<Metadata> {
  const { code } = await params;
  const country = findCountry(code);
  if (!country) return { title: "Country | Narrative Flow" };
  return {
    title: `${country.country} — VC briefing | Narrative Flow`,
    description: `Venture capital in ${country.country}: $${country.valueUsdB}B in ${country.year}, the top startups and companies, and the firms based there.`,
  };
}

export default async function CountryPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const country = findCountry(code);
  if (!country) notFound();

  const rank = countryFlows.indexOf(country) + 1;
  const total = countryFlows.reduce((s, c) => s + c.valueUsdB, 0);
  const share = ((country.valueUsdB / total) * 100).toFixed(1);
  const startups = countryCompanies[country.code] ?? [];
  const tracked = companyProfiles.filter((p) =>
    country.code === "US" ? p.hq.includes("USA") : p.hq.includes(country.country),
  );
  const hints = CITY_HINTS[country.code] ?? [];
  const localFirms = researchFirms.filter((f) => hints.some((h) => f.hq.includes(h)));

  return (
    <PageFrame>
      <Link className="back-link" href="/">
        <ArrowLeft size={14} aria-hidden="true" /> Back to the globe
      </Link>

      <section className="dossier-banner">
        <span className="country-flag" aria-hidden="true">
          {flagOf(country.code)}
        </span>
        <div className="dossier-banner-main">
          <h1>{country.country}</h1>
          <p className="dossier-banner-sub">
            Ranked #{rank} of {countryFlows.length} · hub: {country.hub}
          </p>
        </div>
        <div className="dossier-source">
          <span className="source-label">Source</span>
          <a className="source-pill" href={country.sourceUrl} target="_blank" rel="noopener noreferrer">
            {country.sourceName}
          </a>
        </div>
      </section>

      <section className="hero-metrics" aria-label="Country funding facts">
        <article className="metric-card">
          <span className="metric-label">VC funding · {country.year}</span>
          <SpeedCounter value={country.valueUsdB} prefix="$" suffix="B" decimals={2} className="metric-value" />
          <span className="metric-sub">{share}% of the {countryFlows.length}-country total shown</span>
        </article>
        <article className="metric-card">
          <span className="metric-label">Primary hub</span>
          <span className="metric-value is-text">{country.hub}</span>
          <span className="metric-sub">Where the ecosystem concentrates</span>
        </article>
        <article className="metric-card">
          <span className="metric-label">Tracked top companies</span>
          <span className="metric-value is-text">{startups.length}</span>
          <span className="metric-sub">Researched below, each with its source</span>
        </article>
      </section>

      <section className="bento-card">
        <header className="bento-head">
          <div className="bento-title">
            <h3>Top startups &amp; companies</h3>
            <p>The names that define {country.country}&apos;s venture scene</p>
          </div>
        </header>
        <ul className="country-company-rows">
          {startups.map((cc) => {
            const meta = sectorMeta(cc.sector);
            const Icon = meta.Icon;
            const profile = companyProfiles.find((p) => p.name === cc.name);
            const inner = (
              <>
                <span className="sector-cell" style={{ color: meta.color }}>
                  <Icon size={15} aria-hidden="true" /> {meta.label}
                </span>
                <span className="cc-main">
                  <strong>{cc.name}</strong>
                  <small>{cc.note}</small>
                </span>
                {cc.figure ? <span className="cc-figure">{cc.figure}</span> : null}
                {profile ? (
                  <ArrowUpRight size={14} aria-hidden="true" className="cc-arrow" />
                ) : (
                  <a
                    className="cc-source"
                    href={cc.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Source for ${cc.name}`}
                  >
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                )}
              </>
            );
            return (
              <li key={cc.name}>
                {profile ? (
                  <Link href={`/companies/${profile.slug}`} className="cc-row">
                    {inner}
                  </Link>
                ) : (
                  <span className="cc-row">{inner}</span>
                )}
              </li>
            );
          })}
        </ul>
        {tracked.length ? (
          <>
            <h4 className="dossier-h4">Tracked mega-round companies based here</h4>
            <div className="chip-cloud">
              {tracked.map((p) => (
                <Link key={p.slug} href={`/companies/${p.slug}`} className="firm-chip">
                  <EntityLogo name={p.name} domain={p.domain} size={17} />
                  {p.name}
                  {p.totalRaisedUsdB !== null ? <small>${p.totalRaisedUsdB}B raised</small> : null}
                  <ArrowUpRight size={12} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </>
        ) : null}
      </section>

      {localFirms.length ? (
        <section className="bento-card">
          <header className="bento-head">
            <div className="bento-title">
              <h3>VC firms based in {country.country}</h3>
              <p>From the tracked players board</p>
            </div>
          </header>
          <div className="chip-cloud">
            {localFirms.map((f) => (
              <Link key={f.slug} href={`/firms/${f.slug}`} className="firm-chip">
                <EntityLogo name={f.name} domain={f.domain} localSrc={FIRM_LOGOS[f.slug]} size={17} />
                {f.name}
                {f.aumUsdB !== null ? <small>${f.aumUsdB}B scale</small> : null}
                <ArrowUpRight size={12} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section className="bento-card">
        <header className="bento-head">
          <div className="bento-title">
            <h3>How the headline figure is counted</h3>
          </div>
        </header>
        <p className="dossier-activity-note">{country.basis}</p>
      </section>

      <nav className="country-switcher" aria-label="Other countries">
        {countryFlows.map((c) => (
          <Link
            key={c.code}
            href={`/countries/${c.code.toLowerCase()}`}
            className={`country-chip ${c.code === country.code ? "is-active" : ""}`}
          >
            <span aria-hidden="true">{flagOf(c.code)}</span> {c.shortName}
            <small>${c.valueUsdB}B</small>
          </Link>
        ))}
      </nav>
    </PageFrame>
  );
}
