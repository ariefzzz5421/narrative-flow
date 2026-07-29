import type { CSSProperties } from "react";
import { Globe2 } from "lucide-react";

const countries = [
  {
    code: "US",
    name: "United States",
    reason: "Primary NVCA, SEC, and venture-history universe",
    position: "0%",
  },
  {
    code: "UK",
    name: "United Kingdom",
    reason: "Brexit event marker and market-context timeline",
    position: "33.333%",
  },
  {
    code: "IN",
    name: "India",
    reason: "Named footprint across selected global VC firms",
    position: "66.667%",
  },
  {
    code: "IL",
    name: "Israel",
    reason: "Named footprint across selected global VC firms",
    position: "100%",
  },
];

export function CountryAtlas() {
  return (
    <section className="country-atlas" aria-labelledby="country-atlas-title">
      <header>
        <div>
          <span><Globe2 size={15} aria-hidden="true" /> Country lens</span>
          <h2 id="country-atlas-title">Places named in the capital map.</h2>
        </div>
        <p>
          Generated editorial imagery gives each named country a visual anchor.
          It is context—not data, a map, or evidence of investment volume.
        </p>
      </header>
      <div className="country-atlas-grid">
        {countries.map((country, index) => (
          <article key={country.code}>
            <div
              className="country-atlas-image"
              role="img"
              aria-label={`Generated editorial cityscape representing ${country.name}`}
              style={{ "--atlas-position": country.position } as CSSProperties}
            />
            <div className="country-atlas-copy">
              <span>{String(index + 1).padStart(2, "0")} · {country.code}</span>
              <h3>{country.name}</h3>
              <p>{country.reason}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
