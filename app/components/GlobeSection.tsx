"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { CapitalGlobe } from "./CapitalGlobe";
import { EntityLogo } from "./EntityLogo";
import { sectorMeta } from "./sectorMeta";
import { companyProfiles, countryCompanies, countryFlows, type CountryFlow } from "../../data/narrative";

const flagOf = (code: string) =>
  code
    .toUpperCase()
    .replace(/./g, (ch) => String.fromCodePoint(127397 + ch.charCodeAt(0)));

/** Tracked mega-round companies headquartered in a country. */
const companiesIn = (c: CountryFlow) =>
  companyProfiles.filter((p) => (c.code === "US" ? p.hq.includes("USA") : p.hq.includes(c.country)));

/**
 * Overview hero + the ranked country board. Selection is shared: clicking a
 * globe pin or a board row selects the country, focuses the globe on it, and
 * opens its sourced detail strip.
 */
export function GlobeSection() {
  const [selected, setSelected] = useState<string | null>(null);
  const [focus, setFocus] = useState<{ code: string; seq: number } | null>(null);

  const total = useMemo(() => countryFlows.reduce((a, c) => a + c.valueUsdB, 0), []);
  const active = countryFlows.find((c) => c.code === selected) ?? null;
  const activeRank = active ? countryFlows.indexOf(active) + 1 : 0;

  const pick = (code: string | null) => {
    setSelected(code);
    if (code) setFocus({ code, seq: Date.now() });
  };

  return (
    <>
      <section className="orbital-hero">
        <div className="orbital-hero-copy">
          <h1>Money reveals the narrative.</h1>
          <p>
            Track where venture capital actually flows — which sectors absorb it, how it rotates between them, and
            which firms move it.
          </p>
          <div className="orbital-actions">
            <Link className="primary-action" href="/sectors">
              Explore sector flows <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link className="text-action" href="/firms">
              Meet the players
            </Link>
          </div>
        </div>
        <CapitalGlobe countries={countryFlows} selected={selected} focus={focus} onSelect={pick} />
      </section>

      <section className="country-board" aria-label="Venture capital funding by country">
        <header className="bento-head">
          <div className="bento-title">
            <h3>VC funding by country</h3>
            <p>
              {countryFlows.length} largest recipient countries · ${total.toFixed(0)}B combined · each figure keeps its
              own source and year
            </p>
          </div>
        </header>

        <div className="country-grid">
          {countryFlows.map((c, i) => (
            <button
              key={c.code}
              type="button"
              className={`country-row ${selected === c.code ? "is-selected" : ""}`}
              onClick={() => pick(selected === c.code ? null : c.code)}
              aria-pressed={selected === c.code}
            >
              <span className="ranked-rank">#{i + 1}</span>
              <span className="country-row-main">
                <span className="country-row-name">
                  <span aria-hidden="true">{flagOf(c.code)}</span> {c.country} <small>{c.hub}</small>
                </span>
                <span className="ranked-track">
                  <span className="ranked-fill is-static" style={{ width: `${(c.valueUsdB / countryFlows[0].valueUsdB) * 100}%` }} />
                </span>
              </span>
              <span className="ranked-value">
                ${c.valueUsdB}B<small>{c.year}</small>
              </span>
            </button>
          ))}
        </div>

        {active ? (
          <div className="country-detail">
            <div className="country-detail-main">
              <span className="inspector-label">
                #{activeRank} · {active.country} · hub: {active.hub}
              </span>
              <strong className="country-detail-value">
                ${active.valueUsdB}B <small>in {active.year}</small>
              </strong>
              <span className="inspector-sub">
                {((active.valueUsdB / total) * 100).toFixed(1)}% of the {countryFlows.length}-country total shown
              </span>
            </div>
            <p className="country-detail-basis">{active.basis}</p>
            <div className="dossier-source">
              <span className="source-label">Source</span>
              <a className="source-pill" href={active.sourceUrl} target="_blank" rel="noopener noreferrer">
                {active.sourceName} <ExternalLink size={11} aria-hidden="true" />
              </a>
            </div>
            {(countryCompanies[active.code] ?? []).length ? (
              <div className="country-companies">
                <span className="inspector-label">Top companies from {active.country}</span>
                <ul className="country-company-rows">
                  {(countryCompanies[active.code] ?? []).map((cc) => {
                    const meta = sectorMeta(cc.sector);
                    const Icon = meta.Icon;
                    const profile = companyProfiles.find((p) => p.name === cc.name);
                    const inner = (
                      <>
                        <span className="sector-cell" style={{ color: meta.color }}>
                          <Icon size={14} aria-hidden="true" />
                        </span>
                        <span className="cc-main">
                          <strong>{cc.name}</strong>
                          <small>{cc.note}</small>
                        </span>
                        {cc.figure ? <span className="cc-figure">{cc.figure}</span> : null}
                        {profile ? <ArrowUpRight size={13} aria-hidden="true" className="cc-arrow" /> : null}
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
                {companiesIn(active).filter(
                  (p) => !(countryCompanies[active.code] ?? []).some((cc) => cc.name === p.name),
                ).length ? (
                  <div className="chip-cloud">
                    {companiesIn(active)
                      .filter((p) => !(countryCompanies[active.code] ?? []).some((cc) => cc.name === p.name))
                      .map((p) => (
                        <Link key={p.slug} href={`/companies/${p.slug}`} className="firm-chip">
                          <EntityLogo name={p.name} domain={p.domain} size={17} />
                          {p.name}
                          {p.totalRaisedUsdB !== null ? <small>${p.totalRaisedUsdB}B raised</small> : null}
                          <ArrowUpRight size={12} aria-hidden="true" />
                        </Link>
                      ))}
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        ) : null}
      </section>
    </>
  );
}
