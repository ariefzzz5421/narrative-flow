"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { megaRounds, type MegaRound } from "../../data/narrative";
import { sectorMeta } from "./sectorMeta";

/**
 * The money-flow map: lead investors -> sectors -> companies, built from the
 * 18 largest verified rounds (Oct 2024 – May 2026). Ribbon thickness stacks
 * proportionally inside each node; node heights use a sqrt scale so the
 * $110B OpenAI round and a $1B round stay readable in one frame. Every node
 * is labelled with its exact dollar total.
 */

type Sel = { type: "firm" | "sector" | "company"; key: string } | null;

const VB_W = 1160;
const VB_H = 620;
const COL_X = { firm: 8, sector: 486, company: 964 };
const NODE_W = 188;
const GAP = 12;

type Node = { key: string; label: string; total: number; y: number; h: number };
type LinkSeg = {
  from: string;
  to: string;
  value: number;
  sector: string;
  sy: number;
  sh: number;
  ty: number;
  th: number;
};

function layoutColumn(items: { key: string; label: string; total: number }[]): Node[] {
  const n = items.length;
  const sqrtSum = items.reduce((a, b) => a + Math.sqrt(b.total), 0);
  const avail = VB_H - 40 - GAP * (n - 1) - 26 * n;
  const k = sqrtSum > 0 ? avail / sqrtSum : 0;
  let y = 20;
  return items.map((it) => {
    const h = 26 + Math.sqrt(it.total) * k;
    const node = { ...it, y, h };
    y += h + GAP;
    return node;
  });
}

function ribbon(x1: number, y1: number, h1: number, x2: number, y2: number, h2: number) {
  const mx = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2} L ${x2} ${y2 + h2} C ${mx} ${y2 + h2}, ${mx} ${y1 + h1}, ${x1} ${y1 + h1} Z`;
}

const fmt = (v: number) => (v >= 10 ? `$${v.toFixed(0)}B` : `$${v.toFixed(1)}B`);
const trunc = (s: string, n = 21) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);

export function MoneyFlowMap() {
  const [sel, setSel] = useState<Sel>(null);

  const model = useMemo(() => {
    // Firm attribution: round amount split equally across its lead investors.
    const firmTotals = new Map<string, number>();
    const sectorTotals = new Map<string, number>();
    for (const r of megaRounds) {
      sectorTotals.set(r.sector, (sectorTotals.get(r.sector) ?? 0) + r.amountUsdB);
      const split = r.amountUsdB / r.leadInvestors.length;
      for (const f of r.leadInvestors) firmTotals.set(f, (firmTotals.get(f) ?? 0) + split);
    }
    const firmItems = [...firmTotals.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 7)
      .map(([name, total]) => ({ key: `firm:${name}`, label: name, total }));
    const topFirmNames = new Set(firmItems.map((f) => f.label));
    const sectorItems = [...sectorTotals.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([slug, total]) => ({ key: `sector:${slug}`, label: sectorMeta(slug).label, total }));
    const companyItems = [...megaRounds]
      .sort((a, b) => b.amountUsdB - a.amountUsdB)
      .slice(0, 10)
      .map((r) => ({ key: `company:${r.company}`, label: r.company, total: r.amountUsdB }));

    const firms = layoutColumn(firmItems);
    const sectors = layoutColumn(sectorItems);
    const companies = layoutColumn(companyItems);
    const firmByKey = new Map(firms.map((n) => [n.key, n]));
    const sectorByKey = new Map(sectors.map((n) => [n.key, n]));
    const companyByKey = new Map(companies.map((n) => [n.key, n]));

    // firm -> sector links (only top firms; others flow invisibly from off-map)
    const fsAgg = new Map<string, number>();
    for (const r of megaRounds) {
      const split = r.amountUsdB / r.leadInvestors.length;
      for (const f of r.leadInvestors) {
        if (!topFirmNames.has(f)) continue;
        const k = `firm:${f}|sector:${r.sector}`;
        fsAgg.set(k, (fsAgg.get(k) ?? 0) + split);
      }
    }
    const fsLinks: LinkSeg[] = [];
    const fsByFrom = new Map<string, LinkSeg[]>();
    for (const [k, value] of fsAgg) {
      const [from, to] = k.split("|");
      const seg: LinkSeg = { from, to, value, sector: to.replace("sector:", ""), sy: 0, sh: 0, ty: 0, th: 0 };
      fsLinks.push(seg);
      fsByFrom.set(from, [...(fsByFrom.get(from) ?? []), seg]);
    }
    for (const [from, segs] of fsByFrom) {
      const node = firmByKey.get(from)!;
      let y = node.y;
      for (const seg of segs.sort((a, b) => b.value - a.value)) {
        seg.sy = y;
        seg.sh = (seg.value / node.total) * node.h;
        y += seg.sh;
      }
    }
    const fsByTo = new Map<string, LinkSeg[]>();
    for (const seg of fsLinks) fsByTo.set(seg.to, [...(fsByTo.get(seg.to) ?? []), seg]);
    for (const [to, segs] of fsByTo) {
      const node = sectorByKey.get(to)!;
      // target stack accounts only for mapped links; scale into the node height share they represent
      const mapped = segs.reduce((a, s) => a + s.value, 0);
      let y = node.y;
      for (const seg of segs.sort((a, b) => b.value - a.value)) {
        seg.ty = y;
        seg.th = (seg.value / node.total) * node.h;
        y += seg.th;
      }
    }

    // sector -> company links (top-10 companies only)
    const topCompanies = new Set(companyItems.map((c) => c.label));
    const scLinks: LinkSeg[] = [];
    for (const r of megaRounds) {
      if (!topCompanies.has(r.company)) continue;
      scLinks.push({
        from: `sector:${r.sector}`,
        to: `company:${r.company}`,
        value: r.amountUsdB,
        sector: r.sector,
        sy: 0,
        sh: 0,
        ty: 0,
        th: 0,
      });
    }
    const scByFrom = new Map<string, LinkSeg[]>();
    for (const seg of scLinks) scByFrom.set(seg.from, [...(scByFrom.get(seg.from) ?? []), seg]);
    for (const [from, segs] of scByFrom) {
      const node = sectorByKey.get(from)!;
      let y = node.y;
      for (const seg of segs.sort((a, b) => b.value - a.value)) {
        seg.sy = y;
        seg.sh = (seg.value / node.total) * node.h;
        y += seg.sh;
      }
    }
    for (const seg of scLinks) {
      const node = companyByKey.get(seg.to)!;
      seg.ty = node.y;
      seg.th = node.h;
    }

    return { firms, sectors, companies, fsLinks, scLinks };
  }, []);

  const active = (key: string) => sel?.key === key;
  const dimmed = (link: LinkSeg) =>
    sel !== null && link.from !== sel.key && link.to !== sel.key && link.sector !== sel.key.replace("sector:", "");

  const inspector = useMemo(() => {
    if (!sel) return null;
    if (sel.type === "firm") {
      const name = sel.key.replace("firm:", "");
      const rounds = megaRounds.filter((r) => r.leadInvestors.includes(name));
      const total = rounds.reduce((a, r) => a + r.amountUsdB / r.leadInvestors.length, 0);
      return { title: name, total, rounds, note: "Attributed share of rounds led" };
    }
    if (sel.type === "sector") {
      const slug = sel.key.replace("sector:", "");
      const rounds = megaRounds.filter((r) => r.sector === slug);
      const total = rounds.reduce((a, r) => a + r.amountUsdB, 0);
      return { title: sectorMeta(slug).label, total, rounds, note: "Combined size of tracked mega-rounds", slug };
    }
    const r = megaRounds.find((x) => `company:${x.company}` === sel.key);
    if (!r) return null;
    return { title: r.company, total: r.amountUsdB, rounds: [r], note: `${r.date} · led by ${r.leadInvestors.join(", ")}`, slug: r.sector, round: r };
  }, [sel]);

  const nodeRect = (
    node: Node,
    x: number,
    type: NonNullable<Sel>["type"],
    color?: string,
  ) => (
    <g
      key={node.key}
      className={`flow-node ${active(node.key) ? "is-active" : ""}`}
      onClick={() => setSel(active(node.key) ? null : { type, key: node.key })}
    >
      <rect x={x} y={node.y} width={NODE_W} height={node.h} rx="6" className="flow-node-box" style={color ? { stroke: color } : undefined} />
      <text x={x + 12} y={node.y + 20} className="flow-node-name">
        {trunc(node.label)}
      </text>
      <text x={x + 12} y={node.y + 38} className="flow-node-value">
        {fmt(node.total)}
      </text>
    </g>
  );

  return (
    <section className="bento-card money-flow-card" aria-label="Money flow map of the largest recent venture rounds">
      <header className="bento-head">
        <div className="bento-title">
          <h3>Where the money moved</h3>
          <p>Lead investors → sectors → companies · 18 largest verified rounds, Oct 2024 – May 2026</p>
        </div>
      </header>

      <div className="flow-scroll">
        <svg className="money-flow" viewBox={`0 0 ${VB_W} ${VB_H}`} role="img" aria-label="Flow diagram from lead investors through sectors to companies">
          <text x={COL_X.firm + 2} y={14} className="flow-col-label">LEAD INVESTORS</text>
          <text x={COL_X.sector + 2} y={14} className="flow-col-label">SECTORS</text>
          <text x={COL_X.company + 2} y={14} className="flow-col-label">COMPANIES</text>

          {model.fsLinks.map((l, i) => {
            const from = model.firms.find((n) => n.key === l.from)!;
            const to = model.sectors.find((n) => n.key === l.to)!;
            void from;
            void to;
            return (
              <path
                key={`fs-${i}`}
                d={ribbon(COL_X.firm + NODE_W, l.sy, l.sh, COL_X.sector, l.ty, l.th)}
                className="flow-ribbon"
                style={{ fill: sectorMeta(l.sector).color, opacity: dimmed(l) ? 0.08 : sel ? 0.75 : 0.45 }}
              />
            );
          })}
          {model.scLinks.map((l, i) => (
            <path
              key={`sc-${i}`}
              d={ribbon(COL_X.sector + NODE_W, l.sy, l.sh, COL_X.company, l.ty, l.th)}
              className="flow-ribbon"
              style={{ fill: sectorMeta(l.sector).color, opacity: dimmed(l) ? 0.08 : sel ? 0.75 : 0.45 }}
            />
          ))}

          {model.firms.map((n) => nodeRect(n, COL_X.firm, "firm"))}
          {model.sectors.map((n) => nodeRect(n, COL_X.sector, "sector", sectorMeta(n.key.replace("sector:", "")).color))}
          {model.companies.map((n) => nodeRect(n, COL_X.company, "company"))}
        </svg>
      </div>

      {inspector ? (
        <div className="flow-inspector-panel">
          <div className="flow-inspector-main">
            <span className="inspector-label">{inspector.note}</span>
            <strong className="flow-inspector-title">{inspector.title}</strong>
            <span className="flow-inspector-total">{fmt(inspector.total)}</span>
            {inspector.slug ? (
              <Link className="text-action small" href={`/sectors/${inspector.slug}`}>
                Open sector dossier <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            ) : null}
          </div>
          <ul className="flow-rounds">
            {inspector.rounds.slice(0, 5).map((r: MegaRound) => (
              <li key={`${r.company}-${r.date}`}>
                <span className="flow-round-company">{r.company}</span>
                <span className="flow-round-meta">
                  {r.date} · {fmt(r.amountUsdB)}
                </span>
                <a href={r.sourceUrl} target="_blank" rel="noopener noreferrer" aria-label={`Source for ${r.company} round`}>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="flow-hint">Select any investor, sector, or company to trace its rounds.</p>
      )}

      <footer className="bento-foot">
        <span className="source-label">Basis</span>
        <span className="source-note">Round size split equally across lead investors · Company announcements, TechCrunch, Crunchbase</span>
      </footer>
    </section>
  );
}
