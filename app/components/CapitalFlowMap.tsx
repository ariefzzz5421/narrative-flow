"use client";

import { useMemo, useState } from "react";
import { sectors2025 } from "../../data/flow-data";

const allocatorFlows = [
  { name: "Nontraditional investors", share: 83, note: "Share of investment value with NTI participation" },
  { name: "Traditional / other", share: 17, note: "Residual participation share" },
];

export function CapitalFlowMap() {
  const [selected, setSelected] = useState(sectors2025[0].sector);
  const sector = useMemo(
    () => sectors2025.find((item) => item.sector === selected) ?? sectors2025[0],
    [selected],
  );
  const total = 319.97;

  return (
    <section className="flow-map" aria-label="2025 venture capital flow map">
      <div className="flow-column flow-origin">
        <p className="column-label">Allocator participation</p>
        {allocatorFlows.map((item) => (
          <div className="allocator-node" key={item.name}>
            <strong>{item.share}%</strong>
            <span>{item.name}</span>
            <small>{item.note}</small>
          </div>
        ))}
      </div>

      <div className="flow-core" aria-label="2025 US venture total">
        <div className="core-rings" aria-hidden="true"><i /><i /><i /></div>
        <span>US VC · 2025</span>
        <strong>$319.97B</strong>
        <small>15,352 deals · confirmed annual data</small>
      </div>

      <div className="flow-column flow-destinations">
        <p className="column-label">Sector destination</p>
        {sectors2025.slice(0, 7).map((item) => {
          const share = (item.valueB / total) * 100;
          return (
            <button
              key={item.sector}
              className={selected === item.sector ? "sector-node is-selected" : "sector-node"}
              type="button"
              onClick={() => setSelected(item.sector)}
              aria-pressed={selected === item.sector}
            >
              <span className="sector-node-head"><span>{item.sector}</span><strong>${item.valueB.toFixed(2)}B</strong></span>
              <span className="sector-track"><i style={{ transform: `scaleX(${share / 100})`, background: item.color }} /></span>
            </button>
          );
        })}
      </div>

      <aside className="flow-inspector" aria-live="polite">
        <span>Selected destination</span>
        <strong>{sector.sector}</strong>
        <p>${sector.valueB.toFixed(2)}B · {((sector.valueB / total) * 100).toFixed(1)}% of 2025 US VC deal value</p>
      </aside>
    </section>
  );
}
