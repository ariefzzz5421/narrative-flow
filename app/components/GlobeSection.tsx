"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { CapitalGlobe } from "./CapitalGlobe";
import { countryFlows } from "../../data/narrative";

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
                  {c.country} <small>{c.hub}</small>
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
          </div>
        ) : null}
      </section>
    </>
  );
}
