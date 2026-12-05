"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { companyProfiles, megaRounds } from "../../data/narrative";
import { EntityLogo } from "./EntityLogo";
import { sectorMeta } from "./sectorMeta";

type SortKey = "round" | "raised" | "founded" | "name";

const roundOf = (name: string) =>
  megaRounds.filter((r) => r.company === name).sort((a, b) => b.amountUsdB - a.amountUsdB)[0];

/** The funded-companies table: what they do, where, and how much flow found them. */
export function CompaniesTable() {
  const [sortKey, setSortKey] = useState<SortKey>("round");
  const [dir, setDir] = useState<1 | -1>(-1);
  const [sector, setSector] = useState<string>("all");

  const sectors = useMemo(() => {
    const set = new Map<string, number>();
    for (const p of companyProfiles) {
      const r = roundOf(p.name);
      if (r) set.set(r.sector, (set.get(r.sector) ?? 0) + 1);
    }
    return [...set.entries()];
  }, []);

  const rows = useMemo(() => {
    const list = companyProfiles
      .map((p) => ({ profile: p, round: roundOf(p.name) }))
      .filter((r) => r.round && (sector === "all" || r.round.sector === sector));
    const val = (r: (typeof list)[number]): number | string => {
      switch (sortKey) {
        case "round":
          return r.round.amountUsdB;
        case "raised":
          return r.profile.totalRaisedUsdB ?? -1;
        case "founded":
          return r.profile.founded;
        case "name":
          return r.profile.name;
      }
    };
    return list.sort((a, b) => {
      const va = val(a);
      const vb = val(b);
      const cmp = typeof va === "string" ? va.localeCompare(vb as string) : va - (vb as number);
      return cmp * dir;
    });
  }, [sortKey, dir, sector]);

  const head = (label: string, key: SortKey, className = "") => (
    <th className={className}>
      <button
        type="button"
        className="th-sort"
        onClick={() => {
          if (sortKey === key) setDir((d) => (d === 1 ? -1 : 1));
          else {
            setSortKey(key);
            setDir(key === "name" ? 1 : -1);
          }
        }}
        aria-label={`Sort by ${label}`}
      >
        {label}
        {sortKey === key ? (
          dir === -1 ? (
            <ArrowDown size={12} aria-hidden="true" />
          ) : (
            <ArrowUp size={12} aria-hidden="true" />
          )
        ) : (
          <ArrowUpDown size={12} aria-hidden="true" className="th-sort-idle" />
        )}
      </button>
    </th>
  );

  return (
    <div className="companies-wrap">
      <div className="chip-row" role="group" aria-label="Filter by sector">
        <button type="button" className={`filter-chip ${sector === "all" ? "is-active" : ""}`} onClick={() => setSector("all")}>
          All sectors
        </button>
        {sectors.map(([slug, count]) => {
          const meta = sectorMeta(slug);
          const Icon = meta.Icon;
          return (
            <button
              key={slug}
              type="button"
              className={`filter-chip ${sector === slug ? "is-active" : ""}`}
              onClick={() => setSector(sector === slug ? "all" : slug)}
              style={sector === slug ? { borderColor: meta.color, color: meta.color } : undefined}
            >
              <Icon size={12} aria-hidden="true" /> {meta.label} · {count}
            </button>
          );
        })}
      </div>

      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              {head("Company", "name")}
              <th>What they do</th>
              <th>Sector</th>
              <th>HQ</th>
              {head("Founded", "founded", "num")}
              {head("Total raised", "raised", "num")}
              {head("Largest round", "round", "num")}
            </tr>
          </thead>
          <tbody>
            {rows.map(({ profile: p, round }) => {
              const meta = sectorMeta(round.sector);
              const Icon = meta.Icon;
              return (
                <tr key={p.slug}>
                  <td>
                    <Link className="company-cell" href={`/companies/${p.slug}`}>
                      <EntityLogo name={p.name} domain={p.domain} size={34} />
                      <span>
                        <strong>{p.name}</strong>
                        <small>{p.domain}</small>
                      </span>
                    </Link>
                  </td>
                  <td className="what-cell">{p.whatTheyDo}</td>
                  <td>
                    <Link className="sector-cell" href={`/sectors/${round.sector}`} style={{ color: meta.color }}>
                      <Icon size={13} aria-hidden="true" /> {meta.label}
                    </Link>
                  </td>
                  <td className="hq-cell">{p.hq.replace(", USA", "")}</td>
                  <td className="num">{p.founded}</td>
                  <td className="num">{p.totalRaisedUsdB !== null ? `$${p.totalRaisedUsdB}B` : "—"}</td>
                  <td className="num">
                    <strong>${round.amountUsdB}B</strong> <small>{round.date}</small>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="table-note">
        Total raised per the tracker cited on each company dossier — trackers are not audited and totals diverge
        between providers; an em dash means no single clean figure exists.
      </p>
    </div>
  );
}
