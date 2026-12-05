import { ArrowRight, ExternalLink } from "lucide-react";
import { rotations } from "../../data/narrative";
import { sectorMeta } from "./sectorMeta";

/** Documented capital rotations between sectors — the narrative layer. */
export function Rotations() {
  return (
    <section className="rotations-section" aria-label="Capital rotations between sectors">
      <div className="section-heading compact-heading">
        <div>
          <h2>Capital rotations</h2>
        </div>
        <p>Where money left, where it landed — each rotation is documented by the publisher tracker that recorded it.</p>
      </div>
      <div className="rotations-grid">
        {rotations.map((r) => {
          const from = sectorMeta(r.fromSector);
          const to = sectorMeta(r.toSector);
          const FromIcon = from.Icon;
          const ToIcon = to.Icon;
          return (
            <article className="rotation-card" key={r.title}>
              <div className="rotation-flow">
                <span className="rotation-chip" style={{ color: from.color, borderColor: from.color }}>
                  <FromIcon size={13} aria-hidden="true" /> {from.label}
                </span>
                <ArrowRight size={14} aria-hidden="true" className="rotation-arrow" />
                <span className="rotation-chip" style={{ color: to.color, borderColor: to.color }}>
                  <ToIcon size={13} aria-hidden="true" /> {to.label}
                </span>
                <span className="rotation-period">{r.period}</span>
              </div>
              <h3>{r.title}</h3>
              <p>{r.note}</p>
              <a className="rotation-source" href={r.sourceUrl} target="_blank" rel="noopener noreferrer">
                Source <ExternalLink size={11} aria-hidden="true" />
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}
