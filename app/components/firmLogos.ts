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

/** Official domains for the firms' notable portfolio companies. */
export const PORTFOLIO_DOMAINS: Record<string, string> = {
  Affirm: "affirm.com",
  Airbnb: "airbnb.com",
  Anduril: "anduril.com",
  Anthropic: "anthropic.com",
  "Anysphere (Cursor)": "cursor.com",
  Apple: "apple.com",
  Atlassian: "atlassian.com",
  Block: "block.xyz",
  ByteDance: "bytedance.com",
  Cerebras: "cerebras.ai",
  Coinbase: "coinbase.com",
  "Commonwealth Fusion Systems": "cfs.energy",
  CoreWeave: "coreweave.com",
  Coupang: "coupang.com",
  "Credit Karma": "creditkarma.com",
  CrowdStrike: "crowdstrike.com",
  Databricks: "databricks.com",
  DeepL: "deepl.com",
  Discord: "discord.com",
  DoorDash: "doordash.com",
  Dropbox: "dropbox.com",
  Facebook: "facebook.com",
  Figma: "figma.com",
  Flashbots: "flashbots.net",
  Flipkart: "flipkart.com",
  GitHub: "github.com",
  GitLab: "gitlab.com",
  Google: "google.com",
  HubSpot: "hubspot.com",
  Hyperliquid: "hyperliquid.xyz",
  Instacart: "instacart.com",
  Instagram: "instagram.com",
  Kalshi: "kalshi.com",
  "Mistral AI": "mistral.ai",
  "Monday.com": "monday.com",
  Netskope: "netskope.com",
  Neuralink: "neuralink.com",
  Notion: "notion.com",
  Nubank: "nubank.com.br",
  Nvidia: "nvidia.com",
  OpenAI: "openai.com",
  OpenSea: "opensea.io",
  Palantir: "palantir.com",
  Qualtrics: "qualtrics.com",
  Reddit: "reddit.com",
  Revolut: "revolut.com",
  Robinhood: "robinhood.com",
  Roblox: "roblox.com",
  Rubrik: "rubrik.com",
  "Scale AI": "scale.com",
  Shopify: "shopify.com",
  Slack: "slack.com",
  Snap: "snap.com",
  Snapchat: "snapchat.com",
  SpaceX: "spacex.com",
  Spotify: "spotify.com",
  Stripe: "stripe.com",
  Twitter: "x.com",
  Uber: "uber.com",
  Uniswap: "uniswap.org",
  Waymo: "waymo.com",
  WeWork: "wework.com",
  Wiz: "wiz.io",
  eBay: "ebay.com",
};

/** Resolve a portfolio company name to its logo (and dossier, when tracked). */
export function resolvePortfolio(name: string): ResolvedEntity {
  const company = companyProfiles.find((c) => c.name === name);
  if (company) return { name, href: `/companies/${company.slug}`, domain: company.domain };
  return { name, href: null, domain: PORTFOLIO_DOMAINS[name] };
}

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
