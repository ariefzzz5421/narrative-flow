/* Narrative research dataset — converted from the verified research pass
   (~/workspace/narrative-flow-research.json). Every figure carries its own
   source; nulls are unverifiable years and are never rendered as numbers. */

export type SectorSeries = {
  slug: string;
  sector: string;
  byYear: Record<string, number | null>;
  sourceUrl: string;
  sourceName: string;
};

export type ResearchFirm = {
  slug: string; name: string; founded: number; hq: string;
  aumUsdB: number | null; aumNote: string;
  focusSectors: string[]; notablePortfolio: string[];
  activityNote: string; sourceUrl: string;
};

export type MegaRound = {
  company: string; amountUsdB: number; date: string;
  sector: string; leadInvestors: string[]; sourceUrl: string;
};

export type Rotation = {
  title: string; period: string; fromSector: string; toSector: string;
  note: string; sourceUrl: string;
};

export const sectorSeriesNote = "Annual global venture funding by sector, in USD billions, as published in each tracker's own year-end reporting. Primary spine is Crunchbase News' annual global funding reviews (sector tags as Crunchbase defines them); fintech and defense use CB Insights equity-funding series; climate uses PitchBook-NVCA Venture Monitor figures for North America + Europe only. Trackers restate prior years as late rounds arrive, so figures are the values as published at the time (see gaps). Null = no consistent, publicly citable figure found; nothing is interpolated.";

export const flowYears: number[] = [2019, 2020, 2021, 2022, 2023, 2024, 2025];

export const globalTotalByYear: { byYear: Record<string, number>; sourceName: string; sourceUrl: string } = {"byYear": {"2019": 294.8, "2020": 335, "2021": 643, "2022": 462, "2023": 285, "2024": 328, "2025": 425}, "sourceName": "Crunchbase News annual global VC reviews", "sourceUrl": "https://news.crunchbase.com/venture/funding-data-third-largest-year-2025/"};

export const sectorSeries: SectorSeries[] = [
  {
    "byYear": {
      "2019": null,
      "2020": null,
      "2021": null,
      "2022": 45.8,
      "2023": 50,
      "2024": 114,
      "2025": 211
    },
    "sector": "Artificial Intelligence",
    "slug": "ai",
    "sourceName": "Crunchbase News",
    "sourceUrl": "https://news.crunchbase.com/venture/funding-data-third-largest-year-2025/"
  },
  {
    "byYear": {
      "2019": null,
      "2020": null,
      "2021": 143.6,
      "2022": 80.7,
      "2023": 41.9,
      "2024": 33.7,
      "2025": 52.7
    },
    "sector": "Fintech",
    "slug": "fintech",
    "sourceName": "CB Insights State of Fintech",
    "sourceUrl": "https://www.cbinsights.com/research/report/fintech-trends-2025/"
  },
  {
    "byYear": {
      "2019": null,
      "2020": null,
      "2021": null,
      "2022": null,
      "2023": null,
      "2024": null,
      "2025": 71.7
    },
    "sector": "Healthcare & Biotech",
    "slug": "health",
    "sourceName": "Crunchbase News",
    "sourceUrl": "https://news.crunchbase.com/venture/funding-data-third-largest-year-2025/"
  },
  {
    "byYear": {
      "2019": null,
      "2020": null,
      "2021": null,
      "2022": 28,
      "2023": 7.6,
      "2024": 8.5,
      "2025": null
    },
    "sector": "Crypto / Web3",
    "slug": "crypto",
    "sourceName": "Crunchbase News Web3 tracker",
    "sourceUrl": "https://news.crunchbase.com/web3/crypto-blockchain-vc-dollars-fall-q4-2024/"
  },
  {
    "byYear": {
      "2019": null,
      "2020": null,
      "2021": 41,
      "2022": null,
      "2023": null,
      "2024": 24,
      "2025": null
    },
    "sector": "Climate Tech",
    "slug": "climate",
    "sourceName": "PitchBook-NVCA Venture Monitor (North America + Europe scope)",
    "sourceUrl": "https://pitchbook.com/news/articles/climate-tech-vc-deals-fell-for-3rd-straight-year"
  },
  {
    "byYear": {
      "2019": null,
      "2020": null,
      "2021": null,
      "2022": null,
      "2023": null,
      "2024": 7.3,
      "2025": 17.9
    },
    "sector": "Defense Tech",
    "slug": "defense",
    "sourceName": "CB Insights data via Defense News",
    "sourceUrl": "https://www.defensenews.com/industry/2026/01/20/defense-tech-startups-had-their-best-funding-year-ever-in-2025/"
  },
  {
    "byYear": {
      "2019": 13.2,
      "2020": 13.1,
      "2021": 30.9,
      "2022": 21.1,
      "2023": 10.5,
      "2024": 14.2,
      "2025": 18.1
    },
    "sector": "Cybersecurity",
    "slug": "cybersecurity",
    "sourceName": "Crunchbase data via CyberReviewed",
    "sourceUrl": "https://cyberreviewed.com/research/cybersecurity-startup-funding-statistics-2026/"
  },
  {
    "byYear": {
      "2019": null,
      "2020": null,
      "2021": 13.1,
      "2022": null,
      "2023": null,
      "2024": 8.2,
      "2025": 14
    },
    "sector": "Robotics",
    "slug": "robotics",
    "sourceName": "Crunchbase News",
    "sourceUrl": "https://news.crunchbase.com/venture/ai-humanoid-robot-funding-apptronik/"
  },
  {
    "byYear": {
      "2019": null,
      "2020": 31.19,
      "2021": 92.46,
      "2022": 36.06,
      "2023": 16.54,
      "2024": 10.61,
      "2025": 7.3
    },
    "sector": "E-commerce",
    "slug": "ecommerce",
    "sourceName": "Crunchbase News sector snapshot",
    "sourceUrl": "https://news.crunchbase.com/fintech-ecommerce/2025-funding-down-ai-amzn/"
  }
];

export const researchFirms: ResearchFirm[] = [
  {
    "activityNote": "Stayed early-stage disciplined while writing big growth checks into the AI wave: co-led Waymo's $16B round (Feb 2026) and joined Anthropic's $65B Series H (May 2026) as a lead investor.",
    "aumNote": "Does not publish a single AUM figure; raised $950M in new early-stage funds in Oct 2025 ($750M Venture 19 + $200M Seed VI)",
    "aumUsdB": null,
    "focusSectors": [
      "ai",
      "saas",
      "fintech",
      "consumer",
      "health",
      "cybersecurity"
    ],
    "founded": 1972,
    "hq": "Menlo Park, CA",
    "name": "Sequoia Capital",
    "notablePortfolio": [
      "Apple",
      "Google",
      "Airbnb",
      "Stripe",
      "Nvidia",
      "OpenAI",
      "DoorDash"
    ],
    "slug": "sequoia",
    "sourceUrl": "https://techcrunch.com/2025/10/27/sequoia-unveils-950m-in-new-early-stage-funds-as-it-strives-to-be-only-as-good-as-our-next-investment/"
  },
  {
    "activityNote": "The January 2026 $15B raise made a16z the fundraising pace-setter of the cycle; it led Thinking Machines Lab's record $2B seed (Jul 2025) and co-led Anduril's $5B Series H (May 2026).",
    "aumNote": "AUM passed $90B after raising just over $15B across five funds in Jan 2026 (growth $6.75B; apps and infrastructure $1.7B each; American Dynamism $1.176B; bio/health $700M) \u2014 over 18% of all US VC dollars allocated in 2025",
    "aumUsdB": 90,
    "focusSectors": [
      "ai",
      "crypto",
      "fintech",
      "health",
      "defense",
      "saas",
      "consumer"
    ],
    "founded": 2009,
    "hq": "Menlo Park, CA",
    "name": "Andreessen Horowitz",
    "notablePortfolio": [
      "Facebook",
      "Airbnb",
      "Coinbase",
      "GitHub",
      "OpenAI",
      "SpaceX",
      "Anduril"
    ],
    "slug": "a16z",
    "sourceUrl": "https://techcrunch.com/2026/01/09/the-venture-firm-that-ate-silicon-valley/?ref=hackernoon.com"
  },
  {
    "activityNote": "The emblem of the ZIRP-era unwind: from leading 212 rounds in 2021 to roughly 9 new private deals in 2025. PIP 16 was up 33% in 2025 on its 2021-vintage OpenAI, Waymo and Databricks positions.",
    "aumNote": "Firm-wide AUM reported at ~$46B in 2025 (down from a ~$95B peak); venture arm shrunk hard \u2014 PIP 16 closed at $2.2B (2024) vs $12.7B for PIP 15 (2021); PIP 17 launched Dec 2025 targeting ~$2.2B",
    "aumUsdB": 46,
    "focusSectors": [
      "saas",
      "fintech",
      "consumer",
      "ai",
      "ecommerce"
    ],
    "founded": 2001,
    "hq": "New York, NY",
    "name": "Tiger Global",
    "notablePortfolio": [
      "Stripe",
      "ByteDance",
      "OpenAI",
      "Waymo",
      "Databricks",
      "Revolut",
      "Flipkart"
    ],
    "slug": "tiger-global",
    "sourceUrl": "https://www.techinasia.com/news/tiger-global-targets-22b-venture-fund"
  },
  {
    "activityNote": "Masayoshi Son repositioned the Vision Fund entirely around AI: it led and completed OpenAI's $40B round in Dec 2025 (~11% stake), added $30B in OpenAI's Feb 2026 round, co-anchors the $500B Stargate data-center venture, and sold SoftBank's entire $5.8B Nvidia stake to fund the push.",
    "aumNote": "Vision Fund 1 closed with $98.7B committed (2017); Vision Fund 2 (~$56B) was funded almost entirely from SoftBank's own balance sheet; no single current AUM is disclosed",
    "aumUsdB": null,
    "focusSectors": [
      "ai",
      "robotics",
      "fintech",
      "ecommerce",
      "consumer"
    ],
    "founded": 2017,
    "hq": "Tokyo, Japan (fund managed from London)",
    "name": "SoftBank Vision Fund",
    "notablePortfolio": [
      "OpenAI",
      "DoorDash",
      "Coupang",
      "Uber",
      "ByteDance",
      "WeWork"
    ],
    "slug": "softbank-vision-fund",
    "sourceUrl": "https://group.softbank/media/Project/sbg/sbg/news/press/2025/20250401/pdf/20250401_0_en.pdf"
  },
  {
    "activityNote": "Philippe Laffont's firm became a fixture at the top of the AI cap tables: co-led Anthropic's $30B Series G (Feb 2026) and Cursor's $2.3B Series D (Nov 2025), and co-led Anthropic's Series H.",
    "aumNote": "Approximately $73B AUM at Dec 31, 2025 per Coatue's own investor materials; crossover platform spanning public equities, venture, growth and structured capital",
    "aumUsdB": 73,
    "focusSectors": [
      "ai",
      "saas",
      "fintech",
      "robotics",
      "climate"
    ],
    "founded": 1999,
    "hq": "New York, NY",
    "name": "Coatue",
    "notablePortfolio": [
      "Anthropic",
      "OpenAI",
      "Databricks",
      "Anysphere (Cursor)",
      "CoreWeave",
      "DoorDash",
      "SpaceX"
    ],
    "slug": "coatue",
    "sourceUrl": "https://devcuration.com/articles/coatue-management"
  },
  {
    "activityNote": "Became Anthropic's defining early backer at scale \u2014 led the $3.5B Series E (Mar 2025) and co-led the $13B Series F (Sep 2025); says it has backed 165 AI-native companies with $5.5B invested in the category.",
    "aumNote": "Manages over $40B; closed a record $9B+ across six funds in Dec 2025 (incl. $3.3B Opportunity III)",
    "aumUsdB": 40,
    "focusSectors": [
      "ai",
      "saas",
      "fintech",
      "consumer",
      "health",
      "cybersecurity"
    ],
    "founded": 2000,
    "hq": "Menlo Park, CA",
    "name": "Lightspeed Venture Partners",
    "notablePortfolio": [
      "Anthropic",
      "Snap",
      "Affirm",
      "Rubrik",
      "Netskope",
      "Mistral AI",
      "Databricks",
      "Wiz"
    ],
    "slug": "lightspeed",
    "sourceUrl": "https://techcrunch.com/2025/12/15/lightspeed-raises-record-9b-in-fresh-capital/"
  },
  {
    "activityNote": "Co-led Cursor/Anysphere's $2.3B Series D (Nov 2025) and kept its regional early-stage machine running with dedicated Europe/Israel and India/SEA funds while peers consolidated into mega-funds.",
    "aumNote": "Does not publish a firm-wide AUM; raised $650M Europe/Israel early-stage fund (May 2024, AI + security focus) and $650M India/SEA fund (Jan 2025); announced a $5B late-stage pool in Apr 2026",
    "aumUsdB": null,
    "focusSectors": [
      "saas",
      "ai",
      "cybersecurity",
      "fintech",
      "consumer"
    ],
    "founded": 1983,
    "hq": "Palo Alto, CA",
    "name": "Accel",
    "notablePortfolio": [
      "Facebook",
      "Slack",
      "Atlassian",
      "Dropbox",
      "Spotify",
      "Flipkart",
      "CrowdStrike"
    ],
    "slug": "accel",
    "sourceUrl": "https://en.wikipedia.org/wiki/Accel_(company)"
  },
  {
    "activityNote": "Skipped the foundation-model labs entirely and bet on the AI application layer (led Manus's $75M round; early in Sierra, Mercor, Fireworks); a $225M Cerebras SPV and the chipmaker's IPO (~$3.25B returned) pushed it into growth investing for the first time.",
    "aumNote": "Equal-partnership firm that famously capped funds at ~$425M for two decades; broke the cap in 2026, closing $2B across a $750M early-stage fund and its first-ever $1.25B growth fund",
    "aumUsdB": null,
    "focusSectors": [
      "ai",
      "saas",
      "consumer",
      "fintech",
      "ecommerce"
    ],
    "founded": 1995,
    "hq": "San Francisco, CA",
    "name": "Benchmark",
    "notablePortfolio": [
      "eBay",
      "Uber",
      "Twitter",
      "Snapchat",
      "Dropbox",
      "Cerebras",
      "Instagram"
    ],
    "slug": "benchmark",
    "sourceUrl": "https://techcrunch.com/2026/06/03/benchmark-raises-its-first-ever-growth-fund-as-part-of-2b-capital-raise/"
  },
  {
    "activityNote": "The anchor financier of the defense-tech boom: led Anduril's $2.5B Series G with a $1B check \u2014 the largest in firm history (Jun 2025) \u2014 and put ~$1.25B into Anthropic from Growth III, deploying that fund in under a year.",
    "aumNote": "Roughly $17B AUM (2025); closed the $4.6B Growth III in Apr 2025 and a $6B Growth IV in 2026, writing ~$460M average checks into ~10 companies per growth fund",
    "aumUsdB": 17,
    "focusSectors": [
      "defense",
      "ai",
      "fintech",
      "robotics",
      "health"
    ],
    "founded": 2005,
    "hq": "San Francisco, CA",
    "name": "Founders Fund",
    "notablePortfolio": [
      "SpaceX",
      "Palantir",
      "Facebook",
      "Anduril",
      "Stripe",
      "Airbnb",
      "Neuralink"
    ],
    "slug": "founders-fund",
    "sourceUrl": "https://en.wikipedia.org/wiki/Founders_Fund"
  },
  {
    "activityNote": "Under CEO Hemant Taneja, GC is repositioning from VC firm to 'transformation company': an $8B Fund XII aimed at AI transformation of healthcare, defense, industrials, energy and financial services \u2014 including buying and operating the Summa Health hospital system through its HATCo arm.",
    "aumNote": "Reported AUM exceeded $43B as of Dec 2024; raised $8B for Fund XII in Oct 2024, its largest fundraise ever",
    "aumUsdB": 43,
    "focusSectors": [
      "ai",
      "health",
      "defense",
      "fintech",
      "saas"
    ],
    "founded": 2000,
    "hq": "Cambridge, MA",
    "name": "General Catalyst",
    "notablePortfolio": [
      "Stripe",
      "Airbnb",
      "Snap",
      "HubSpot",
      "Anduril",
      "Anthropic",
      "Mistral AI"
    ],
    "slug": "general-catalyst",
    "sourceUrl": "https://en.wikipedia.org/wiki/General_Catalyst"
  },
  {
    "activityNote": "OpenAI's first institutional VC (2019, at a $1B valuation) raised a dedicated $405M SPV in Oct 2024 to add to the position, and continues Vinod Khosla's 'imprudent science experiments' strategy across fusion, humanoid robots and AI.",
    "aumNote": "Approximately $16B AUM (2024); closed $3.1B across three funds in Nov 2023 and began raising $3.5B more in Feb 2025",
    "aumUsdB": 16,
    "focusSectors": [
      "ai",
      "climate",
      "health",
      "fintech",
      "robotics",
      "saas"
    ],
    "founded": 2004,
    "hq": "Menlo Park, CA",
    "name": "Khosla Ventures",
    "notablePortfolio": [
      "OpenAI",
      "DoorDash",
      "Stripe",
      "Block",
      "Instacart",
      "Affirm",
      "GitLab",
      "Commonwealth Fusion Systems"
    ],
    "slug": "khosla-ventures",
    "sourceUrl": "http://seedlist.com/firms/khosla-ventures"
  },
  {
    "activityNote": "The software specialist stayed on offense in AI infrastructure, co-leading Databricks' >$4B Series L (Dec 2025) after closing its $12.5B Fund XIII; 2024 exits realized over $8B (Recorded Future to Mastercard, Own to Salesforce, WalkMe to SAP).",
    "aumNote": "Regulatory AUM over $90B; closed Fund XIII plus Opportunities Fund II for a combined $12.5B in Jan 2025",
    "aumUsdB": 90,
    "focusSectors": [
      "saas",
      "cybersecurity",
      "ai",
      "fintech"
    ],
    "founded": 1995,
    "hq": "New York, NY",
    "name": "Insight Partners",
    "notablePortfolio": [
      "Shopify",
      "Twitter",
      "Qualtrics",
      "Wiz",
      "Databricks",
      "Monday.com"
    ],
    "slug": "insight-partners",
    "sourceUrl": "https://www.insightpartners.com/ideas/global-software-investor-insight-partners-closes-on-12-5b-in-capital-to-invest-in-the-next-generation-of-software-leaders/"
  },
  {
    "activityNote": "Crypto's flagship firm followed its capital into adjacent frontiers: led Kalshi's $1B Series E (Q4 2025), then closed a $1.2B fourth fund in Jul 2026 formally expanding beyond crypto into AI, robotics and hard tech (Zipline, Antares Nuclear, True Anomaly).",
    "aumNote": "Approximately $12.7B under management (reported 2026); $2.5B flagship crypto fund (2021), $850M Fund III (Jun 2024), $1.2B Fund IV closed Jul 2026 with an expanded frontier-tech mandate",
    "aumUsdB": 12.7,
    "focusSectors": [
      "crypto",
      "ai",
      "robotics",
      "fintech"
    ],
    "founded": 2018,
    "hq": "San Francisco, CA",
    "name": "Paradigm",
    "notablePortfolio": [
      "Uniswap",
      "Coinbase",
      "OpenSea",
      "Flashbots",
      "Kalshi",
      "Hyperliquid",
      "Tempo"
    ],
    "slug": "paradigm",
    "sourceUrl": "https://cointelegraph.com/news/crypto-vc-paradigm-invest-ai-robotics-frontier-tech?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound"
  },
  {
    "activityNote": "The fintech-only specialist kept deploying through the fintech downturn \u2014 roughly 24 new investments in the trailing 12 months \u2014 and co-led Walmart fintech One's $300M round (Dec 2024, $2.5B valuation).",
    "aumNote": "Approximately $12B regulatory AUM (2024 SEC filings); Fund VII closed at $1.15B (2022) and Fund X at $800M (2023), with further vehicles (Funds Y/Z) filed in 2025-2026",
    "aumUsdB": 12,
    "focusSectors": [
      "fintech",
      "crypto"
    ],
    "founded": 2012,
    "hq": "Palo Alto, CA",
    "name": "Ribbit Capital",
    "notablePortfolio": [
      "Robinhood",
      "Coinbase",
      "Nubank",
      "Affirm",
      "Credit Karma",
      "Revolut"
    ],
    "slug": "ribbit-capital",
    "sourceUrl": "https://techcrunch.com/2022/01/03/fintech-focused-ribbit-capital-raises-1-15b-in-seventh-fund-according-to-sec-filing/"
  },
  {
    "activityNote": "The Geneva-founded, SF/London firm raised its 2024 funds explicitly around AI and, at its 30-year mark in Jul 2026, topped up with $2B more; 108 Index-backed startups have reached $1B valuations.",
    "aumNote": "Total capital raised since founding reached $15B with the Jul 2024 funds ($800M venture + $1.5B growth); added $2B more in Jul 2026 ($400M seed, $900M venture, $700M growth top-up)",
    "aumUsdB": null,
    "focusSectors": [
      "ai",
      "fintech",
      "saas",
      "consumer",
      "cybersecurity"
    ],
    "founded": 1996,
    "hq": "San Francisco, CA & London, UK",
    "name": "Index Ventures",
    "notablePortfolio": [
      "Revolut",
      "Figma",
      "Roblox",
      "Discord",
      "Wiz",
      "DeepL",
      "Notion"
    ],
    "slug": "index-ventures",
    "sourceUrl": "https://www.indexventures.com/perspectives/relationships-that-reshape-industries-index-launches-23bn-in-new-funds/"
  },
  {
    "activityNote": "Under CEO Garry Tan, YC runs four batches a year (~250 companies each) and its intake has swung decisively to AI: roughly 60%+ of recent 2025-2026 batches are AI companies, making batch composition a leading indicator of where seed money flows next.",
    "aumNote": "Accelerator model \u2014 no comparable AUM; standard deal is $500K per company ($125K for 7% on a post-money SAFE + $375K uncapped MFN SAFE); 5,000+ companies funded since 2005 with a combined valuation above $600B",
    "aumUsdB": null,
    "focusSectors": [
      "ai",
      "saas",
      "fintech",
      "consumer",
      "health",
      "climate"
    ],
    "founded": 2005,
    "hq": "San Francisco, CA",
    "name": "Y Combinator",
    "notablePortfolio": [
      "Airbnb",
      "Stripe",
      "Coinbase",
      "DoorDash",
      "Dropbox",
      "Reddit",
      "OpenAI",
      "Scale AI"
    ],
    "slug": "y-combinator",
    "sourceUrl": "https://www.openalmanac.org/w/venture-capital/y-combinator"
  }
];

export const megaRounds: MegaRound[] = [
  {
    "amountUsdB": 110,
    "company": "OpenAI",
    "date": "2026-02",
    "leadInvestors": [
      "Amazon",
      "Nvidia",
      "SoftBank"
    ],
    "sector": "ai",
    "sourceUrl": "https://openai.com/index/scaling-ai-for-everyone/"
  },
  {
    "amountUsdB": 65,
    "company": "Anthropic",
    "date": "2026-05",
    "leadInvestors": [
      "Altimeter Capital",
      "Dragoneer",
      "Greenoaks",
      "Sequoia Capital"
    ],
    "sector": "ai",
    "sourceUrl": "https://www.nextfin.ai/en/news/amazon-google-investors-anthropic-965-billion-bet-cef5ee63a8"
  },
  {
    "amountUsdB": 40,
    "company": "OpenAI",
    "date": "2025-03",
    "leadInvestors": [
      "SoftBank"
    ],
    "sector": "ai",
    "sourceUrl": "https://news.crunchbase.com/venture/funding-data-third-largest-year-2025/"
  },
  {
    "amountUsdB": 30,
    "company": "Anthropic",
    "date": "2026-02",
    "leadInvestors": [
      "GIC",
      "Coatue"
    ],
    "sector": "ai",
    "sourceUrl": "https://www.qia.qa/en/Newsroom/Pages/QIA%E2%80%AFIncreases-Investment-in%C2%A0Anthropic-Through%C2%A0$30%C2%A0Billion%C2%A0Series-G%C2%A0Financing.aspx"
  },
  {
    "amountUsdB": 20,
    "company": "xAI",
    "date": "2026-01",
    "leadInvestors": [
      "Valor Equity Partners",
      "Nvidia",
      "Qatar Investment Authority"
    ],
    "sector": "ai",
    "sourceUrl": "https://techcrunch.com/2026/01/06/xai-says-it-raised-20b-in-series-e-funding/"
  },
  {
    "amountUsdB": 16,
    "company": "Waymo",
    "date": "2026-02",
    "leadInvestors": [
      "Dragoneer Investment Group",
      "DST Global",
      "Sequoia Capital"
    ],
    "sector": "robotics",
    "sourceUrl": "https://waymo.com/blog/2026/02/waymo-raises-usd16-billion-investment-round/"
  },
  {
    "amountUsdB": 14.3,
    "company": "Scale AI",
    "date": "2025-06",
    "leadInvestors": [
      "Meta"
    ],
    "sector": "ai",
    "sourceUrl": "https://news.crunchbase.com/ai/big-funding-trends-charts-eoy-2025/"
  },
  {
    "amountUsdB": 13,
    "company": "Anthropic",
    "date": "2025-09",
    "leadInvestors": [
      "ICONIQ",
      "Fidelity",
      "Lightspeed"
    ],
    "sector": "ai",
    "sourceUrl": "https://tech.eu/2025/09/02/anthropic-raises-13-billion-at-183-billion-valuation-tripling-its-value-in-six-months/"
  },
  {
    "amountUsdB": 10,
    "company": "Databricks",
    "date": "2024-12",
    "leadInvestors": [
      "Thrive Capital"
    ],
    "sector": "ai",
    "sourceUrl": "https://news.crunchbase.com/venture/global-funding-data-analysis-ai-eoy-2024/"
  },
  {
    "amountUsdB": 6.6,
    "company": "OpenAI",
    "date": "2024-10",
    "leadInvestors": [
      "Thrive Capital"
    ],
    "sector": "ai",
    "sourceUrl": "https://news.crunchbase.com/venture/global-funding-data-analysis-ai-eoy-2024/"
  },
  {
    "amountUsdB": 5.6,
    "company": "Waymo",
    "date": "2024-10",
    "leadInvestors": [
      "Alphabet"
    ],
    "sector": "robotics",
    "sourceUrl": "https://sacra.com/c/waymo/"
  },
  {
    "amountUsdB": 4,
    "company": "Databricks",
    "date": "2025-12",
    "leadInvestors": [
      "Insight Partners",
      "Fidelity",
      "J.P. Morgan Asset Management"
    ],
    "sector": "ai",
    "sourceUrl": "https://techcrunch.com/2025/12/16/databricks-raises-4b-at-134b-valuation-as-its-ai-business-heats-up/"
  },
  {
    "amountUsdB": 2.5,
    "company": "Anduril",
    "date": "2025-06",
    "leadInvestors": [
      "Founders Fund"
    ],
    "sector": "defense",
    "sourceUrl": "https://techcrunch.com/2025/06/05/anduril-raises-2-5b-at-30-5b-valuation-led-by-founders-fund/"
  },
  {
    "amountUsdB": 2.3,
    "company": "Anysphere (Cursor)",
    "date": "2025-11",
    "leadInvestors": [
      "Accel",
      "Coatue"
    ],
    "sector": "ai",
    "sourceUrl": "https://news.crunchbase.com/venture/biggest-funding-rounds-ai-defense-tech-anysphere/"
  },
  {
    "amountUsdB": 2,
    "company": "Thinking Machines Lab",
    "date": "2025-07",
    "leadInvestors": [
      "Andreessen Horowitz"
    ],
    "sector": "ai",
    "sourceUrl": "https://aimagazine.com/news/thinking-machines-lab-hits-a-us-100m-run-rate-on-tinker"
  },
  {
    "amountUsdB": 2,
    "company": "Mistral AI",
    "date": "2025-09",
    "leadInvestors": [
      "ASML"
    ],
    "sector": "ai",
    "sourceUrl": "https://theteardown.co/mistral"
  },
  {
    "amountUsdB": 2,
    "company": "Polymarket",
    "date": "2025-10",
    "leadInvestors": [
      "Intercontinental Exchange (ICE)"
    ],
    "sector": "fintech",
    "sourceUrl": "https://blockworks.com/news/intercontinental-exchange-polymarket"
  },
  {
    "amountUsdB": 1,
    "company": "Figure AI",
    "date": "2025-09",
    "leadInvestors": [
      "Parkway Venture Capital"
    ],
    "sector": "robotics",
    "sourceUrl": "https://news.crunchbase.com/robotics/ai-funding-high-figure-raise-data/"
  }
];

export const rotations: Rotation[] = [
  {
    "fromSector": "crypto",
    "note": "After the FTX collapse, Crunchbase's Web3 tracker shows crypto/blockchain VC collapsing from $28B in 2022 to $7.6B in 2023, while AI funding climbed from $45.8B to roughly $50B and then doubled to $114B in 2024. Crypto-native firms themselves followed the money \u2014 Paradigm, the largest crypto VC, later expanded its mandate into AI and robotics.",
    "period": "2022-2024",
    "sourceUrl": "https://news.crunchbase.com/venture/global-funding-data-analysis-ai-eoy-2023/",
    "title": "Crypto winter rotation into AI",
    "toSector": "ai"
  },
  {
    "fromSector": "ecommerce",
    "note": "Global VC peaked at $643B in 2021, when e-commerce alone drew $92.5B; by 2025 e-commerce funding had fallen to $7.3B while AI took $211B \u2014 about half of all venture dollars. The pandemic-era categories (e-commerce, consumer delivery, broad fintech) never recovered their 2021 share.",
    "period": "2021-2025",
    "sourceUrl": "https://news.crunchbase.com/fintech-ecommerce/2025-funding-down-ai-amzn/",
    "title": "ZIRP darlings deflate as AI absorbs the growth dollar",
    "toSector": "ai"
  },
  {
    "fromSector": "fintech",
    "note": "CB Insights puts fintech equity funding at $143.6B in 2021, crashing to $33.7B by 2024 before its first rise in five years to $52.7B in 2025. The rebound is narrower and more AI- and infrastructure-led \u2014 payments, stablecoins and prediction markets (Polymarket's $2B ICE deal, Kalshi's $1B Paradigm-led round) rather than the broad neobank/lending wave of 2021.",
    "period": "2021-2025",
    "sourceUrl": "https://www.cbinsights.com/research/report/fintech-trends-2025/",
    "title": "Fintech's boom, bust and selective rebound",
    "toSector": "ai"
  },
  {
    "fromSector": "other",
    "note": "Russia's invasion of Ukraine pulled defense tech from the margins of VC to a headline category: CB Insights counts equity funding doubling from $7.3B in 2024 to a record $17.9B in 2025, with Founders Fund's $1B check into Anduril's $2.5B round the emblematic deal. Firms that once avoided defense (and dedicated vehicles like a16z's American Dynamism) now compete for the rounds.",
    "period": "2022-2025",
    "sourceUrl": "https://www.defensenews.com/industry/2026/01/20/defense-tech-startups-had-their-best-funding-year-ever-in-2025/",
    "title": "Defense tech goes mainstream",
    "toSector": "defense"
  },
  {
    "fromSector": "climate",
    "note": "PitchBook-NVCA Venture Monitor data shows climate-tech VC in North America and Europe falling for a third straight year, from $41B in 2021 to $24B in 2024, as LP and GP attention (and data-center energy demand) shifted to AI. PitchBook explicitly attributes part of the decline to capital and talent being pulled into generative AI.",
    "period": "2021-2024",
    "sourceUrl": "https://pitchbook.com/news/articles/climate-tech-vc-deals-fell-for-3rd-straight-year",
    "title": "Climate capital siphoned by the AI build-out",
    "toSector": "ai"
  },
  {
    "fromSector": "saas",
    "note": "Funding didn't just rotate sectors, it concentrated: AI's share of global VC rose from ~18% in 2023 to ~50% in 2025, the US share jumped from ~48% to 64%, and the five largest recipients alone (led by OpenAI and Anthropic) took $84B \u2014 20% of all 2025 venture dollars. Broad software/SaaS rounds were correspondingly starved of late-stage capital.",
    "period": "2023-2025",
    "sourceUrl": "https://news.crunchbase.com/venture/funding-data-third-largest-year-2025/",
    "title": "Concentration: money pools in US foundation models",
    "toSector": "ai"
  }
];

export type CountryFlow = {
  country: string; code: string; shortName: string; hub: string;
  lat: number; lng: number; valueUsdB: number; year: number;
  basis: string; sourceName: string; sourceUrl: string;
};

export const countryFlows: CountryFlow[] = [
  {
    "basis": "VC deal value into US companies: $320B across 15,352 deals (PitchBook data); AI took 65.4% of deal value",
    "code": "US",
    "country": "United States",
    "hub": "San Francisco",
    "lat": 37.7749,
    "lng": -122.4194,
    "sourceName": "NVCA 2026 Yearbook (PitchBook data)",
    "sourceUrl": "https://nvca.org/press_releases/nvca-releases-2026-yearbook-charts-a-venture-industry-in-transition/",
    "valueUsdB": 320,
    "year": 2025,
    "shortName": "United States"
  },
  {
    "basis": "Reported venture funding to China-based startups, seed through growth stages; fell 32% vs 2023 to the lowest total since 2014",
    "code": "CN",
    "country": "China",
    "hub": "Beijing",
    "lat": 39.9042,
    "lng": 116.4074,
    "sourceName": "Crunchbase News",
    "sourceUrl": "https://news.crunchbase.com/venture/china-leads-asia-downturn-ai-ev-data-centers/",
    "valueUsdB": 33.2,
    "year": 2024,
    "shortName": "China"
  },
  {
    "basis": "VC investment into UK startups (Dealroom equity-round definition, excl. debt/grants); London took $17.7B of the total",
    "code": "GB",
    "country": "United Kingdom",
    "hub": "London",
    "lat": 51.5074,
    "lng": -0.1278,
    "sourceName": "Dealroom \u2014 UK startups & VC landscape evidence pack (DSIT/CST)",
    "sourceUrl": "https://www.gov.uk/government/publications/letter-to-the-prime-minister-on-investment-in-innovative-science-and-technology-companies/uk-startups-vc-landscape-evidence-pack-html",
    "valueUsdB": 23.7,
    "year": 2025,
    "shortName": "United Kingdom"
  },
  {
    "basis": "VC and growth-equity investment into Indian startups, ~1,300+ deals; reported as 'approximately $16 billion'",
    "code": "IN",
    "country": "India",
    "hub": "Bengaluru",
    "lat": 12.9716,
    "lng": 77.5946,
    "sourceName": "Bain & Company / IVCA \u2014 India Venture Capital Report 2026",
    "sourceUrl": "https://india.entrepreneur.com/news-and-trends/india-vc-investments-hit-usd-16-bn-in-2025-deal-activity/503830",
    "valueUsdB": 16,
    "year": 2025,
    "shortName": "India"
  },
  {
    "basis": "Estimated private funding raised by Israeli tech companies across 717 rounds (SNC Finder data, as of 17 Dec 2025); excludes the separate $10.3B raised by public companies",
    "code": "IL",
    "country": "Israel",
    "hub": "Tel Aviv",
    "lat": 32.0853,
    "lng": 34.7818,
    "sourceName": "Startup Nation Central \u2014 Annual Report 2025",
    "sourceUrl": "https://startupnationcentral.org/hub/news/pr-israeli-tech-annual-report-2025/",
    "valueUsdB": 15.6,
    "year": 2025,
    "shortName": "Israel"
  },
  {
    "basis": "New venture investment of KRW 13.6 trillion across a record 8,542 deals; USD figure as stated by the Ministry ('approximately USD 9.3 billion')",
    "code": "KR",
    "country": "South Korea",
    "hub": "Seoul",
    "lat": 37.5665,
    "lng": 126.978,
    "sourceName": "Ministry of SMEs and Startups, Republic of Korea (via Korea.net)",
    "sourceUrl": "https://www.korea.net/Government/Briefing-Room/Press-Releases/view?articleId=1065679&insttCode=A260117&type=N",
    "valueUsdB": 9.3,
    "year": 2025,
    "shortName": "S. Korea"
  },
  {
    "basis": "Reported venture funding to France-based startups, seed through growth stages (Crunchbase); cross-checks with EY France barometer's \u20ac7.4B for the same year",
    "code": "FR",
    "country": "France",
    "hub": "Paris",
    "lat": 48.8566,
    "lng": 2.3522,
    "sourceName": "Crunchbase News \u2014 European venture funding 2025 review",
    "sourceUrl": "https://news.crunchbase.com/venture/european-funding-nudged-higher-ai-led-2025/",
    "valueUsdB": 8.5,
    "year": 2025,
    "shortName": "France"
  },
  {
    "basis": "Reported venture funding to Germany-based startups, seed through growth stages (Crunchbase); EY Startup-Barometer reports \u20ac8.4B on its own perimeter for the same year",
    "code": "DE",
    "country": "Germany",
    "hub": "Berlin",
    "lat": 52.52,
    "lng": 13.405,
    "sourceName": "Crunchbase News \u2014 European venture funding 2025 review",
    "sourceUrl": "https://news.crunchbase.com/venture/european-funding-nudged-higher-ai-led-2025/",
    "valueUsdB": 8.4,
    "year": 2025,
    "shortName": "Germany"
  },
  {
    "basis": "CAD $8.0B invested across 571 VC deals (excl. secondary transactions, per CVCA's updated methodology); US$5.8B is the approximate USD equivalent of the CAD total",
    "code": "CA",
    "country": "Canada",
    "hub": "Toronto",
    "lat": 43.6532,
    "lng": -79.3832,
    "sourceName": "CVCA \u2014 Year-End 2025 Market Overview",
    "sourceUrl": "https://www.cvca.ca/insights/market-reports/year-end-2025/",
    "valueUsdB": 5.8,
    "year": 2025,
    "shortName": "Canada"
  },
  {
    "basis": "\u00a5761.3B in startup equity funding excluding debt (Speeda); US$4.85B at the \u00a5156.876/US$1 rate used in reporting of the release",
    "code": "JP",
    "country": "Japan",
    "hub": "Tokyo",
    "lat": 35.6762,
    "lng": 139.6503,
    "sourceName": "Speeda (INITIAL) \u2014 Japan Startup Finance 2025",
    "sourceUrl": "https://www.thepickool.com/japanese-startup-funding-flat-in-2025-investors-selective/",
    "valueUsdB": 4.9,
    "year": 2025,
    "shortName": "Japan"
  },
  {
    "basis": "Venture funding into Singapore-based firms: S$5.9B across 472 deals; US$4.6B is the report's own USD equivalent",
    "code": "SG",
    "country": "Singapore",
    "hub": "Singapore",
    "lat": 1.3521,
    "lng": 103.8198,
    "sourceName": "Enterprise Singapore / EY-Parthenon \u2014 Singapore Venture Funding Landscape 2025",
    "sourceUrl": "https://www.startupsg.gov.sg/news/14029956/singapore-s-venture-funding-shows-resilience-amid-sea-slowdown-deep-tech-and-ai-gaining-momentum",
    "valueUsdB": 4.6,
    "year": 2025,
    "shortName": "Singapore"
  },
  {
    "basis": "A$5.4B raised across 390 announced deals (VC, angel and venture debt into Australian-founded startups); \u2248US$3.5B at 2025 AUD/USD rates",
    "code": "AU",
    "country": "Australia",
    "hub": "Sydney",
    "lat": -33.8688,
    "lng": 151.2093,
    "sourceName": "Cut Through Venture / Folklore Ventures \u2014 State of Australian Startup Funding 2025",
    "sourceUrl": "https://cutthrough.com/insights/state-of-australian-startup-funding-2025",
    "valueUsdB": 3.5,
    "year": 2025,
    "shortName": "Australia"
  },
  {
    "basis": "VC funding into Dutch startups, all stages (Dealroom); Amsterdam accounted for $1.7B. Techleap's State of Dutch Tech reports \u20ac2.64B on a narrower tech-company perimeter",
    "code": "NL",
    "country": "Netherlands",
    "hub": "Amsterdam",
    "lat": 52.3676,
    "lng": 4.9041,
    "sourceName": "Dealroom \u2014 Netherlands ecosystem guide",
    "sourceUrl": "https://dealroom.co/guides/netherlands/",
    "valueUsdB": 3.3,
    "year": 2025,
    "shortName": "Netherlands"
  },
  {
    "basis": "Reported venture funding to Brazil-based startups, seed through growth stages; up 10.5% from $1.9B in 2024",
    "code": "BR",
    "country": "Brazil",
    "hub": "S\u00e3o Paulo",
    "lat": -23.5505,
    "lng": -46.6333,
    "sourceName": "Crunchbase News \u2014 LatAm startup funding 2025 review",
    "sourceUrl": "https://news.crunchbase.com/venture/vcs-bullish-latam-startup-funding-rebounds-2025/",
    "valueUsdB": 2.1,
    "year": 2025,
    "shortName": "Brazil"
  },
  {
    "basis": "VC funding into UAE-based startups across 231 deals; second-largest MENA market behind Saudi Arabia ($1.72B) in MAGNiTT's FY2025 emerging-markets report",
    "code": "AE",
    "country": "United Arab Emirates",
    "hub": "Dubai",
    "lat": 25.2048,
    "lng": 55.2708,
    "sourceName": "MAGNiTT \u2014 State of Venture Capital in Emerging Venture Markets FY2025 (via Sharikat Mubasher)",
    "sourceUrl": "https://www.decypha.com/en/news/details/Middle-East-VC-funding-jumps-by-89---Saudi-Arabia-seizes-largest-share/21528107?TSID=&EDT=&L=EN",
    "valueUsdB": 1.57,
    "year": 2025,
    "shortName": "UAE"
  },
  {
    "basis": "Equity funding into Indonesia-based startups: US$340M across 66 transactions (6.3% of Southeast Asia's total equity funding value)",
    "code": "ID",
    "country": "Indonesia",
    "hub": "Jakarta",
    "lat": -6.2088,
    "lng": 106.8456,
    "sourceName": "DealStreetAsia / Kickstart Ventures \u2014 Southeast Asia Startup Funding Report 2025 (via e27)",
    "sourceUrl": "https://e27.co/the-end-of-southeast-asias-unified-startup-funding-story-20260901/",
    "valueUsdB": 0.34,
    "year": 2025,
    "shortName": "Indonesia"
  }
];

export type CompanyProfile = {
  name: string; slug: string; whatTheyDo: string; hq: string;
  founded: number; domain: string; totalRaisedUsdB: number | null;
  sourceUrl: string; sourceName: string;
};

export const companyProfiles: CompanyProfile[] = [
  {
    "domain": "openai.com",
    "founded": 2015,
    "hq": "San Francisco, California, USA",
    "name": "OpenAI",
    "slug": "openai",
    "sourceName": "Tracxn",
    "sourceUrl": "https://tracxn.com/d/companies/openai/__kElhSG7uVGeFk1i71Co9-nwFtmtyMVT7f-YHMn4TFBg",
    "totalRaisedUsdB": 191,
    "whatTheyDo": "Builds the GPT family of large language models and the ChatGPT product line, and sells model access to developers and enterprises through its API and subscriptions."
  },
  {
    "domain": "anthropic.com",
    "founded": 2021,
    "hq": "San Francisco, California, USA",
    "name": "Anthropic",
    "slug": "anthropic",
    "sourceName": "Tracxn",
    "sourceUrl": "https://tracxn.com/d/companies/anthropic/__SzoxXDMin-NK5tKB7ks8yHr6S9Mz68pjVCzFEcGFZ08",
    "totalRaisedUsdB": 132,
    "whatTheyDo": "AI safety and research company that builds the Claude family of large language models and AI assistant products for consumers and enterprises."
  },
  {
    "domain": "x.ai",
    "founded": 2023,
    "hq": "Palo Alto, California, USA",
    "name": "xAI",
    "slug": "xai",
    "sourceName": "Tracxn",
    "sourceUrl": "https://tracxn.com/d/companies/xai/__saKrxbHN3TRWW-I4lYH6zkx6N5P_kMTqlLcKTzWs2ug",
    "totalRaisedUsdB": 45,
    "whatTheyDo": "Builds the Grok family of large language models and AI chatbot products, integrated with the X social media platform, and sells API access to its models."
  },
  {
    "domain": "databricks.com",
    "founded": 2013,
    "hq": "San Francisco, California, USA",
    "name": "Databricks",
    "slug": "databricks",
    "sourceName": "Tracxn",
    "sourceUrl": "https://tracxn.com/d/companies/databricks/__h71WlGEvmuefCzSdZogxaGihmuCYu0rBKj3hkmJQF7M",
    "totalRaisedUsdB": 25.2,
    "whatTheyDo": "Provides a unified data and AI platform (the Data Intelligence Platform, built on the lakehouse architecture) for data engineering, analytics, and building AI applications."
  },
  {
    "domain": "waymo.com",
    "founded": 2009,
    "hq": "Mountain View, California, USA",
    "name": "Waymo",
    "slug": "waymo",
    "sourceName": "Tracxn",
    "sourceUrl": "https://tracxn.com/d/companies/waymo/__UpAa92cu6I3nD1pKiAq6mTvC9D6vw8mva0A5vvool5M",
    "totalRaisedUsdB": 27.1,
    "whatTheyDo": "Develops self-driving technology (the Waymo Driver) and operates Waymo One, a commercial fully autonomous ride-hailing service."
  },
  {
    "domain": "anduril.com",
    "founded": 2017,
    "hq": "Costa Mesa, California, USA",
    "name": "Anduril",
    "slug": "anduril",
    "sourceName": "GTM Unpacked",
    "sourceUrl": "https://gtmunpacked.com/what-is/anduril/",
    "totalRaisedUsdB": null,
    "whatTheyDo": "Defense technology company that builds autonomous systems \u2014 drones, surveillance towers, counter-drone weapons, and underwater vehicles \u2014 connected by its Lattice software platform for the US and allied militaries."
  },
  {
    "domain": "scale.com",
    "founded": 2016,
    "hq": "San Francisco, California, USA",
    "name": "Scale AI",
    "slug": "scale-ai",
    "sourceName": "PitchBook",
    "sourceUrl": "https://pitchbook.com/profiles/company/163154-17",
    "totalRaisedUsdB": 15.9,
    "whatTheyDo": "Provides AI data infrastructure \u2014 labeled training data, a data engine, and platforms for training, fine-tuning, and evaluating AI models for AI labs, enterprises, and government agencies."
  },
  {
    "domain": "mistral.ai",
    "founded": 2023,
    "hq": "Paris, France",
    "name": "Mistral AI",
    "slug": "mistral-ai",
    "sourceName": "Tracxn",
    "sourceUrl": "https://tracxn.com/d/explore/generative-ai-startups-in-western-europe/__JYvohyOZikljlt5x5bz6FKQRMfLA97eK7loldVMUwuw",
    "totalRaisedUsdB": 6.54,
    "whatTheyDo": "Develops open-weight and proprietary large language models (the Mistral model family) and the Le Chat assistant, selling API access and enterprise AI deployments."
  },
  {
    "domain": "figure.ai",
    "founded": 2022,
    "hq": "San Jose, California, USA",
    "name": "Figure AI",
    "slug": "figure-ai",
    "sourceName": "Tracxn",
    "sourceUrl": "https://tracxn.com/d/companies/figure/__mGB8ifRJofxLs0K1QhT-K0x9b67g4bQIEIT7bBN3B7c",
    "totalRaisedUsdB": 1.75,
    "whatTheyDo": "Builds general-purpose humanoid robots (Figure 01, 02, and 03) powered by its Helix vision-language-action AI model, for manufacturing, logistics, and home tasks."
  },
  {
    "domain": "cursor.com",
    "founded": 2022,
    "hq": "San Francisco, California, USA",
    "name": "Anysphere (Cursor)",
    "slug": "anysphere-cursor",
    "sourceName": "Wikipedia",
    "sourceUrl": "https://en.wikipedia.org/w/index.php?title=Cursor_(company)&oldid=1372729086",
    "totalRaisedUsdB": 3.4,
    "whatTheyDo": "Builds Cursor, an AI-first code editor (based on VS Code) that uses generative AI to help developers write and edit code from natural-language instructions."
  },
  {
    "domain": "polymarket.com",
    "founded": 2020,
    "hq": "New York, New York, USA",
    "name": "Polymarket",
    "slug": "polymarket",
    "sourceName": "PitchBook",
    "sourceUrl": "https://pitchbook.com/profiles/company/436089-07",
    "totalRaisedUsdB": 3.86,
    "whatTheyDo": "Operates a prediction-market platform where users trade on the outcomes of real-world events such as politics, sports, and economics, producing market-based forecasts."
  },
  {
    "domain": "thinkingmachines.ai",
    "founded": 2025,
    "hq": "San Francisco, California, USA",
    "name": "Thinking Machines Lab",
    "slug": "thinking-machines-lab",
    "sourceName": "Wikipedia",
    "sourceUrl": "https://en.wikipedia.org/wiki/Thinking_Machines_Lab",
    "totalRaisedUsdB": 2,
    "whatTheyDo": "AI research and product company building customizable, multimodal AI systems; its first product, Tinker, is a cloud API for fine-tuning open-weight language models."
  }
];

export type NewsArticle = {
  title: string; publisher: string; date: string; url: string;
  sector: string; entities: string[]; summary: string; amountUsdB: number | null;
};

export const newsArticles: NewsArticle[] = [
  {
    "amountUsdB": 3,
    "date": "2026-12-03",
    "entities": [
      "Cognition",
      "Founders Fund",
      "General Catalyst",
      "Lightspeed",
      "Khosla Ventures",
      "Avenir"
    ],
    "publisher": "TechCrunch",
    "sector": "ai",
    "summary": "AI coding startup Cognition, maker of the Devin agent, raised over $3 billion at a $78 billion valuation \u2014 its third round of 2026, just three months after raising $2 billion at $48 billion. The company says its revenue run-rate grew from nearly $900 million to over $1.4 billion since September, underlining how late-stage capital keeps concentrating in AI application-layer winners with real revenue.",
    "title": "Cognition reaches $78B valuation just 3 months after hitting $48B",
    "url": "https://techcrunch.com/2026/12/03/cognition-reaches-78b-valuation-just-3-months-after-hitting-48b/"
  },
  {
    "amountUsdB": 6.2,
    "date": "2026-12-01",
    "entities": [
      "Khosla Ventures"
    ],
    "publisher": "TechCrunch",
    "sector": "other",
    "summary": "Khosla Ventures filed SEC Form D notices on November 30 to raise $6.2 billion across three funds \u2014 a $4 billion Fund X, a $1.5 billion Opportunity Fund IV and a $700 million seed fund \u2014 more than the $5.5 billion Bloomberg reported it was targeting this summer. The filings are targets rather than closes, but they show how much fresh dry powder top firms are lining up behind AI-era bets.",
    "title": "Khosla Ventures files to raise more than $6B across three new funds",
    "url": "https://techcrunch.com/2026/12/01/khosla-ventures-files-to-raise-more-than-6b-across-three-new-funds/"
  },
  {
    "amountUsdB": 1.75,
    "date": "2026-11-23",
    "entities": [
      "Sierra",
      "Greenoaks",
      "Lightspeed Venture Partners",
      "Benchmark",
      "Sequoia",
      "Tiger Global"
    ],
    "publisher": "TechCrunch",
    "sector": "ai",
    "summary": "Enterprise customer-experience company Sierra raised $1.75 billion in a Series F led by Greenoaks and Lightspeed, doubling its valuation to $30 billion within six months. With annual recurring revenue above $400 million, Sierra shows that AI agent startups with visible enterprise revenue can still command mega-round pricing.",
    "title": "Sierra doubles valuation to $30B within six months as demand for AI in CX takes off",
    "url": "https://techcrunch.com/2026/11/23/sierra-doubles-valuation-to-30b-within-six-months-as-demand-for-ai-in-cx-takes-off/"
  },
  {
    "amountUsdB": 43.9,
    "date": "2026-11-23",
    "entities": [
      "CrowdStrike",
      "Zscaler"
    ],
    "publisher": "TechCrunch",
    "sector": "cybersecurity",
    "summary": "CrowdStrike agreed to acquire Zscaler in a $43.9 billion all-stock deal \u2014 the largest cybersecurity acquisition on record \u2014 at an implied premium of about 34% to Zscaler's prior close. The deal signals accelerating platform consolidation in security as AI-driven threats push buyers toward fewer, broader vendors.",
    "title": "CrowdStrike to acquire Zscaler for $44 billion",
    "url": "https://techcrunch.com/2026/11/23/crowdstrike-to-acquire-zscaler-for-44-billion/"
  },
  {
    "amountUsdB": 81.3,
    "date": "2026-11-18",
    "entities": [
      "Anthropic",
      "Goldman Sachs",
      "Morgan Stanley",
      "Google",
      "Nvidia"
    ],
    "publisher": "Anthropic",
    "sector": "ai",
    "summary": "Anthropic priced its IPO at $83 per share, above its $70\u2013$78 marketed range, selling 980 million shares for about $81.3 billion \u2014 the largest IPO ever by proceeds \u2014 at a valuation of roughly $1.5 trillion. A concurrent $26 billion private placement from strategic partners including Google and Nvidia made the total capital event far larger still, resetting expectations for what an AI exit can look like.",
    "title": "Anthropic prices initial public offering",
    "url": "https://www.anthropic.com/news/anthropic-prices-initial-public-offering"
  },
  {
    "amountUsdB": 5,
    "date": "2026-11-17",
    "entities": [
      "Isomorphic Labs",
      "Greenoaks",
      "Sequoia Capital",
      "Andreessen Horowitz",
      "Alphabet"
    ],
    "publisher": "PR Newswire",
    "sector": "health",
    "summary": "Alphabet spinout Isomorphic Labs announced a $5 billion Series C co-led by Greenoaks and Sequoia Capital, with Andreessen Horowitz joining as a new investor \u2014 the largest private biotech round on record, just six months after its $2.1 billion Series B. AI drug discovery is now absorbing capital at frontier-lab scale even though the company has yet to put a drug into human trials.",
    "title": "Isomorphic Labs announces $5 Billion Series C funding",
    "url": "https://technode.global/prnasia/isomorphic-labs-announces-5-billion-series-c-funding/"
  },
  {
    "amountUsdB": 0.5,
    "date": "2026-11-17",
    "entities": [
      "Genesis AI",
      "Premji Invest",
      "Khosla Ventures",
      "Eclipse"
    ],
    "publisher": "Crunchbase News",
    "sector": "robotics",
    "summary": "General-purpose robotics startup Genesis AI raised a $500 million Series A at a $3.5 billion valuation, co-led by Premji Invest, Khosla Ventures and Eclipse, to scale production of its Eno robot. Crunchbase data cited in the article puts global venture funding to robotics at $9.9 billion in Q3 2026 alone, more than double the year-earlier quarter.",
    "title": "Genesis AI Raises $500M At $3.5B Valuation To Bring Its Robots To Factories And Warehouses",
    "url": "https://news.crunchbase.com/venture/robot-factory-workers-genesis-ai-fundraise"
  },
  {
    "amountUsdB": 1,
    "date": "2026-11-12",
    "entities": [
      "Mirendil",
      "Kleiner Perkins",
      "Clearlake Capital",
      "Google"
    ],
    "publisher": "PR Newswire",
    "sector": "ai",
    "summary": "San Francisco AI lab Mirendil, founded by former Anthropic researchers, raised a $1 billion Series A co-led by Kleiner Perkins and Clearlake Capital, five months after a $200 million seed round. A billion-dollar Series A shows early-stage rounds for frontier AI research talent now price like late-stage financings.",
    "title": "Mirendil Raises $1B to Democratize Frontier AI R&D",
    "url": "https://tools.prnewswire.com:443/en-us/live/21481/release/20261112SF96115?filter=21481"
  },
  {
    "amountUsdB": 0.7,
    "date": "2026-11-12",
    "entities": [
      "UFORCE",
      "Valor Equity Partners",
      "UK National Wealth Fund",
      "U.S.-Ukraine Reconstruction Investment Fund"
    ],
    "publisher": "Reuters",
    "sector": "defense",
    "summary": "Ukrainian-founded drone maker UFORCE raised $700 million at a $6 billion valuation, co-led by Valor Equity Partners and Britain's National Wealth Fund, with participation from the U.S.-Ukraine Reconstruction Investment Fund. Sovereign and state-linked capital is now co-leading defense-tech rounds alongside private venture money.",
    "title": "Ukraine-founded drone startup UForce secures $700 million funding round at $6 billion valuation",
    "url": "https://live.euronext.com/en/financial-news/ukraine-founded-drone-startup-uforce-secures-700-million-funding-round-6-billion"
  },
  {
    "amountUsdB": 0.75,
    "date": "2026-11-10",
    "entities": [
      "Mercor",
      "Benchmark",
      "Felicis",
      "General Catalyst",
      "NVIDIA",
      "Salesforce"
    ],
    "publisher": "Business Wire",
    "sector": "ai",
    "summary": "AI data company Mercor raised a $750 million Series D at a $20 billion valuation, double its October 2025 mark, with Benchmark, Felicis and General Catalyst joined by strategic investors Nvidia, Salesforce and Zoom. Human-expert training and evaluation data has become one of the most capital-hungry layers of the AI stack.",
    "title": "Mercor Raises $750 Million Series D at $20 Billion Valuation to Help Enterprises Own Their Intelligence",
    "url": "https://www.businesswire.com/news/home/20261110410031/en/Mercor-Raises-$750-Million-Series-D-at-$20-Billion-Valuation-to-Help-Enterprises-Own-Their-Intelligence"
  },
  {
    "amountUsdB": 10,
    "date": "2026-11-04",
    "entities": [
      "Sequoia Capital"
    ],
    "publisher": "TechCrunch",
    "sector": "other",
    "summary": "Sequoia Capital disclosed it has raised roughly $10 billion in new funds while closing its London office, shutting down its Arc accelerator and Scouts program, and merging its early-stage and growth teams into one. One of venture's defining firms is concentrating capital and attention back on Silicon Valley even as its fund sizes keep growing.",
    "title": "Sequoia hits rewind, undoing 20 years of expansion",
    "url": "https://techcrunch.com/2026/11/04/sequoia-hits-rewind-undoing-20-years-of-expansion/"
  },
  {
    "amountUsdB": 10.6,
    "date": "2026-10-20",
    "entities": [
      "Ant International",
      "QED Investors",
      "Forerunner"
    ],
    "publisher": "Crunchbase News",
    "sector": "fintech",
    "summary": "Crunchbase data shows global fintech funding fell 21.4% year over year in Q3 2026 to $10.6 billion, with deal count at its lowest since 2018 and funding from rounds of $100 million or more down 43.3% quarter over quarter. Outside AI, capital is narrowing into fewer, larger bets \u2014 the quarter's five largest fintech rounds were all based outside the United States.",
    "title": "Fintech Funding Fell 21% In Q3 As Deals Grew Scarcer",
    "url": "https://news.crunchbase.com/venture/q3-2026-fintech-startup-funding-deal-count-fell-ai/"
  },
  {
    "amountUsdB": 159,
    "date": "2026-10-05",
    "entities": [
      "Databricks",
      "Safe Superintelligence",
      "Crusoe"
    ],
    "publisher": "Crunchbase News",
    "sector": "ai",
    "summary": "Global venture funding totaled $159 billion in Q3 2026, with AI startups taking $102 billion \u2014 64% of all dollars \u2014 and a record 27 companies raising rounds of $1 billion or more that absorbed about a third of the quarter's capital. Nine-month 2026 funding of $679 billion already exceeds the entire 2021 peak year, even as the market's breadth keeps shrinking.",
    "title": "Crunchbase Data: Q3 2026 Posted A Record Count Of Billion-Dollar Rounds As The Global AI Race Heats Up",
    "url": "https://news.crunchbase.com/venture/q3-2026-global-startup-funding-ai-billion-dollar-rounds-exits-data/"
  }
];
