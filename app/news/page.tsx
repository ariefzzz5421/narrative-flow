import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { PageFrame } from "../components/PageFrame";
import { EntityLogo } from "../components/EntityLogo";
import { newsArticles, type NewsArticle } from "../../data/narrative";
import { sectorMeta } from "../components/sectorMeta";
import { resolveEntity } from "../components/firmLogos";

export const metadata: Metadata = {
  title: "VC News | Narrative Flow",
  description:
    "Curated venture capital news — the mega-rounds, firm fundraises and sector flow reports that actually move the narrative, each with its date and source.",
};

const fmtDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const fmtMonth = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });

function EntityBadges({ entities }: { entities: string[] }) {
  return (
    <span className="news-entities">
      {entities.slice(0, 4).map((name) => {
        const e = resolveEntity(name);
        const badge = (
          <>
            <EntityLogo name={name} domain={e.domain} localSrc={e.localSrc} size={20} />
            {name}
          </>
        );
        return e.href ? (
          <Link key={name} href={e.href} className="news-entity">
            {badge}
          </Link>
        ) : (
          <span key={name} className="news-entity is-plain">
            {badge}
          </span>
        );
      })}
    </span>
  );
}

function ArticleRow({ article }: { article: NewsArticle }) {
  const meta = sectorMeta(article.sector);
  const Icon = meta.Icon;
  return (
    <article className="news-row">
      <time className="news-date" dateTime={article.date}>
        {fmtDate(article.date)}
      </time>
      <div className="news-row-main">
        <a className="news-title" href={article.url} target="_blank" rel="noopener noreferrer">
          {article.title} <ExternalLink size={13} aria-hidden="true" />
        </a>
        <p className="news-summary">{article.summary}</p>
        <div className="news-meta">
          <Link className="sector-cell" href={`/sectors/${article.sector}`} style={{ color: meta.color }}>
            <Icon size={13} aria-hidden="true" /> {meta.label}
          </Link>
          <EntityBadges entities={article.entities} />
        </div>
      </div>
      <div className="news-row-side">
        {article.amountUsdB !== null ? <span className="news-amount">${article.amountUsdB}B</span> : null}
        <span className="source-pill is-static">{article.publisher}</span>
      </div>
    </article>
  );
}

export default function NewsPage() {
  const [featured, ...rest] = newsArticles;
  const featuredMeta = sectorMeta(featured.sector);
  const FeaturedIcon = featuredMeta.Icon;
  const months: { label: string; items: NewsArticle[] }[] = [];
  for (const a of rest) {
    const label = fmtMonth(a.date);
    const group = months.find((m) => m.label === label);
    if (group) group.items.push(a);
    else months.push({ label, items: [a] });
  }

  return (
    <PageFrame>
      <section className="page-intro">
        <div>
          <h1>The flow, as it happens.</h1>
        </div>
        <div className="intro-copy">
          <p>
            A curated cut of venture news — only the rounds, fundraises and flow reports big enough to move the
            narrative. Every item carries its publication date and publisher; summaries state the flow, not the hype.
          </p>
        </div>
      </section>

      <article className="news-featured" style={{ ["--entity-accent" as string]: featuredMeta.color }}>
        <div className="news-featured-top">
          <time className="news-date" dateTime={featured.date}>
            {fmtDate(featured.date)}
          </time>
          <span className="source-pill is-static">{featured.publisher}</span>
          {featured.amountUsdB !== null ? <span className="news-amount">${featured.amountUsdB}B</span> : null}
        </div>
        <a className="news-featured-title" href={featured.url} target="_blank" rel="noopener noreferrer">
          {featured.title} <ArrowUpRight size={20} aria-hidden="true" />
        </a>
        <p className="news-featured-summary">{featured.summary}</p>
        <div className="news-meta">
          <Link className="sector-cell" href={`/sectors/${featured.sector}`} style={{ color: featuredMeta.color }}>
            <FeaturedIcon size={13} aria-hidden="true" /> {featuredMeta.label}
          </Link>
          <EntityBadges entities={featured.entities} />
        </div>
      </article>

      {months.map((group) => (
        <section key={group.label} className="news-month">
          <h2 className="news-month-label">{group.label}</h2>
          <div className="news-list">
            {group.items.map((a) => (
              <ArticleRow key={`${a.date}-${a.title}`} article={a} />
            ))}
          </div>
        </section>
      ))}

      <p className="table-note">
        Curation window: Oct–Dec 2026. Figures are as reported by each publisher at publication; where a story's
        headline figure needs context (fundraising targets vs closes, tenders inside rounds), the dossier data on
        this site keeps the verified basis.
      </p>
    </PageFrame>
  );
}
