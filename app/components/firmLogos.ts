import { companyProfiles, researchFirms } from "../../data/narrative";

/**
 * Local official logo assets already in the repo, per firm slug.
 * (Lightspeed's local asset is a wide wordmark — illegible in square tiles —
 * so it resolves through its domain favicon instead.)
 */
export const FIRM_LOGOS: Record<string, string> = {
  sequoia: "/vc-logos/global/sequoia.png",
  a16z: "/vc-logos/global/a16z.png",
  accel: "/vc-logos/global/accel.png",
  "general-catalyst": "/vc-logos/global/general-catalyst.png",
  "index-ventures": "/vc-logos/global/index-ventures.svg",
  "softbank-vision-fund": "/vc-logos/global/softbank.png",
  "insight-partners": "/vc-logos/insight.png",
};

/** Domains for entities named in news/rounds that have no dossier. */
const ENTITY_DOMAINS: Record<string, string> = {
  CrowdStrike: "crowdstrike.com",
  Zscaler: "zscaler.com",
  "Goldman Sachs": "goldmansachs.com",
  "Morgan Stanley": "morganstanley.com",
  Google: "google.com",
  Alphabet: "abc.xyz",
  Nvidia: "nvidia.com",
  NVIDIA: "nvidia.com",
  Salesforce: "salesforce.com",
  Sierra: "sierra.ai",
  Cognition: "cognition.com",
  Mercor: "mercor.com",
  Felicis: "felicis.com",
  "Kleiner Perkins": "kleinerperkins.com",
  "Isomorphic Labs": "isomorphiclabs.com",
  "QED Investors": "qedinvestors.com",
  Forerunner: "forerunnerventures.com",
  Crusoe: "crusoe.ai",
  "Clearlake Capital": "clearlake.com",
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
    const firm = researchFirms.find((f) => f.slug === firmSlug);
    return { name, href: `/firms/${firmSlug}`, localSrc: FIRM_LOGOS[firmSlug], domain: firm?.domain };
  }
  const company = companyProfiles.find((c) => c.name === name);
  if (company) {
    return { name, href: `/companies/${company.slug}`, domain: company.domain };
  }
  return { name, href: null, domain: ENTITY_DOMAINS[name] };
}
