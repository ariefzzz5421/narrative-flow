"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CapitalGlobe } from "./CapitalGlobe";
import { countryFlows } from "../../data/narrative";

const flagOf = (code: string) =>
  code
    .toUpperCase()
    .replace(/./g, (ch) => String.fromCodePoint(127397 + ch.charCodeAt(0)));

/**
 * Overview hero + the ranked country board. Picking a pin or a board row
 * flies the globe to that country (Singgah-style flyover with a caption),
 * then routes to the country's briefing page: /countries/[code].
 */
export function GlobeSection() {
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);
  const [flyTo, setFlyTo] = useState<{ code: string; seq: number } | null>(null);
  const timerRef = useRef<number | null>(null);

  const total = useMemo(() => countryFlows.reduce((a, c) => a + c.valueUsdB, 0), []);
  const flying = countryFlows.find((c) => c.code === selected) ?? null;
  const flyingRank = flying ? countryFlows.indexOf(flying) + 1 : 0;

  const pick = (code: string) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setSelected(code);
    setFlyTo({ code, seq: Date.now() });
    timerRef.current = window.setTimeout(() => {
      router.push(`/countries/${code.toLowerCase()}`);
    }, 2050);
  };

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    [],
  );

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
        <div className="globe-wrap">
          <CapitalGlobe countries={countryFlows} selected={selected} flyTo={flyTo} onSelect={pick} />
          {flying ? (
            <div className="fly-overlay" aria-hidden="true">
              <span className="fly-kicker">Flying to</span>
              <strong className="fly-name">
                <span aria-hidden="true">{flagOf(flying.code)}</span> {flying.country}
              </strong>
              <span className="fly-sub">
                #{flyingRank} · ${flying.valueUsdB}B VC · {flying.year}
              </span>
            </div>
          ) : null}
        </div>
      </section>

      <section className="country-board" aria-label="Venture capital funding by country">
        <header className="bento-head">
          <div className="bento-title">
            <h3>VC funding by country</h3>
            <p>
              {countryFlows.length} largest recipient countries · ${total.toFixed(0)}B combined · select a country to
              fly to its briefing
            </p>
          </div>
        </header>

        <div className="country-grid">
          {countryFlows.map((c, i) => (
            <button
              key={c.code}
              type="button"
              className={`country-row ${selected === c.code ? "is-selected" : ""}`}
              onClick={() => pick(c.code)}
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
              <ArrowUpRight size={14} aria-hidden="true" className="country-row-arrow" />
            </button>
          ))}
        </div>
      </section>
    </>
  );
}
