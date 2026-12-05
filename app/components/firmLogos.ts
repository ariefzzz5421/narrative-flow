import { companyProfiles, researchFirms } from "../../data/narrative";

/** Local official logo assets already in the repo, per firm slug. */
export const FIRM_LOGOS: Record<string, string> = {
  sequoia: "/vc-logos/global/sequoia.png",
  a16z: "/vc-logos/global/a16z.png",
  accel: "/vc-logos/global/accel.png",
  "general-catalyst": "/vc-logos/global/general-catalyst.png",
  lightspeed: "/vc-logos/global/lightspeed.svg",
  "index-ventures": "/vc-logos/global/index-ventures.svg",
  "softbank-vision-fund": "/vc-logos/global/softbank.png",
  "insight-partners": "/vc-logos/insight.png",
};

const FIRM_NAME_ALIASES: Record<string, string> = {
  Sequoia: "sequoia",
  "Sequoia Capital": "sequoia",
  Lightspeed: "lightspeed",
  "Lightspeed Venture Partners": "lightspeed",
  SoftBank: "softbank-vision-fund",
  "Andreessen Horowitz": "a16z",
};

export type ResolvedEntity = {
  name: string;
  href: string | null;
  localSrc?: string;
  domain?: string;
};

/** Resolve a free-text entity name (from news/rounds) to a dossier + logo. */
export function resolveEntity(name: string): ResolvedEntity {
  const firmSlug = FIRM_NAME_ALIASES[name] ?? researchFirms.find((f) => f.name === name)?.slug;
  if (firmSlug) {
    return { name, href: `/firms/${firmSlug}`, localSrc: FIRM_LOGOS[firmSlug] };
  }
  const company = companyProfiles.find((c) => c.name === name);
  if (company) {
    return { name, href: `/companies/${company.slug}`, domain: company.domain };
  }
  return { name, href: null };
}
