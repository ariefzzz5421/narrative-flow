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

export type FirmPerformance = {
  fundName: string;
  vintage: number | null;
  netIrrPct: number | null;
  multipleX: number | null;
  asOf: string;
  sourceUrl: string;
  sourceName: string;
  note: string;
};

export type ResearchFirm = {
  slug: string; name: string; founded: number; hq: string;
  aumUsdB: number | null; aumNote: string;
  aumBasis: string | null; aumAsOf: string | null;
  aumSourceName: string | null; aumSourceUrl: string | null;
  bestPerformance: FirmPerformance | null;
  domain: string;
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
    "slug": "sequoia",
    "name": "Sequoia Capital",
    "founded": 1972,
    "hq": "Menlo Park, CA",
    "aumUsdB": 82.2,
    "aumNote": "Does not publish a single AUM figure; raised $950M in new early-stage funds in Oct 2025 ($750M Venture 19 + $200M Seed VI)",
    "aumBasis": "RAUM (Form ADV)",
    "aumAsOf": "Jul 2026",
    "aumSourceName": "Praxis Rock \u2014 Largest Venture Capital Firms ranking (SEC Form ADV data, read Nov 30 2026)",
    "aumSourceUrl": "https://praxisrock.com/resources/investors/venture-capital-firms",
    "bestPerformance": {
      "asOf": "Jun 2025",
      "fundName": "Sequoia Capital US Venture XVII",
      "multipleX": 2.13,
      "netIrrPct": 27.2,
      "note": "UC Regents LP disclosure. An older UC/PitchBook figure for the same fund showed TVPI 1.34x at Jun 2024; the Jun 2025 disclosure (27.2% net IRR, 2.13x TVPI) supersedes it.",
      "sourceName": "Fundraising Fox \u2014 Sequoia Capital fund performance, compiled from University of California Regents LP disclosure",
      "sourceUrl": "https://fundraisingfox.com/investors/sequoia-capital",
      "vintage": 2020
    },
    "domain": "sequoiacap.com",
    "focusSectors": [
      "ai",
      "saas",
      "fintech",
      "consumer",
      "health",
      "cybersecurity"
    ],
    "notablePortfolio": [
      "Apple",
      "Google",
      "Airbnb",
      "Stripe",
      "Nvidia",
      "OpenAI",
      "DoorDash"
    ],
    "activityNote": "Stayed early-stage disciplined while writing big growth checks into the AI wave: co-led Waymo's $16B round (Feb 2026) and joined Anthropic's $65B Series H (May 2026) as a lead investor.",
    "sourceUrl": "https://techcrunch.com/2025/10/27/sequoia-unveils-950m-in-new-early-stage-funds-as-it-strives-to-be-only-as-good-as-our-next-investment/"
  },
  {
    "slug": "a16z",
    "name": "Andreessen Horowitz",
    "founded": 2009,
    "hq": "Menlo Park, CA",
    "aumUsdB": 106.5,
    "aumNote": "AUM passed $90B after raising just over $15B across five funds in Jan 2026 (growth $6.75B; apps and infrastructure $1.7B each; American Dynamism $1.176B; bio/health $700M) \u2014 over 18% of all US VC dollars allocated in 2025",
    "aumBasis": "RAUM (Form ADV)",
    "aumAsOf": "Mar 2026",
    "aumSourceName": "Praxis Rock \u2014 Largest Venture Capital Firms ranking (SEC Form ADV data, read Nov 30 2026)",
    "aumSourceUrl": "https://praxisrock.com/resources/investors/venture-capital-firms",
    "bestPerformance": {
      "asOf": "2025-09-30",
      "fundName": "Andreessen Horowitz Fund I",
      "multipleX": 13.3,
      "netIrrPct": null,
      "note": "Net TVPI 13.3x for the 2009 Fund I as of Sep 30, 2025 per Newcomer's returns analysis. A conflicting secondary summary cites Fund I at 11.3x (and Fund III at 9.4x) \u2014 see gaps. No net IRR for Fund I is published.",
      "sourceName": "Edgepedia \u2014 Andreessen Horowitz (summary of Eric Newcomer's a16z fund-returns analysis)",
      "sourceUrl": "https://edgepedia.org/andreessen-horowitz",
      "vintage": 2009
    },
    "domain": "a16z.com",
    "focusSectors": [
      "ai",
      "crypto",
      "fintech",
      "health",
      "defense",
      "saas",
      "consumer"
    ],
    "notablePortfolio": [
      "Facebook",
      "Airbnb",
      "Coinbase",
      "GitHub",
      "OpenAI",
      "SpaceX",
      "Anduril"
    ],
    "activityNote": "The January 2026 $15B raise made a16z the fundraising pace-setter of the cycle; it led Thinking Machines Lab's record $2B seed (Jul 2025) and co-led Anduril's $5B Series H (May 2026).",
    "sourceUrl": "https://techcrunch.com/2026/01/09/the-venture-firm-that-ate-silicon-valley/?ref=hackernoon.com"
  },
  {
    "slug": "tiger-global",
    "name": "Tiger Global",
    "founded": 2001,
    "hq": "New York, NY",
    "aumUsdB": 78.0,
    "aumNote": "Firm-wide AUM reported at ~$46B in 2025 (down from a ~$95B peak); venture arm shrunk hard \u2014 PIP 16 closed at $2.2B (2024) vs $12.7B for PIP 15 (2021); PIP 17 launched Dec 2025 targeting ~$2.2B",
    "aumBasis": "RAUM (Form ADV)",
    "aumAsOf": "Form ADV filed 2026-03-27",
    "aumSourceName": "FinancialAdvsr \u2014 Tiger Global Management LLC (SEC Form ADV)",
    "aumSourceUrl": "https://financialadvsr.com/rias/tiger-global-management-llc",
    "bestPerformance": {
      "asOf": "Q3 2022",
      "fundName": "Tiger Global Private Investment Partners X (PIP X)",
      "multipleX": null,
      "netIrrPct": 35,
      "note": "WSJ reported PIP X at a 35% IRR after Q3 2022 markdowns (down from 39% through Jun 2022); PIP 11 was cut to 13% and PIP 12 to 9% in the same report. No multiple published. CalPERS' only Tiger fund (PIP XV, 2022 vintage, -3.5% / 0.9x at Mar 2026) is not the firm's best and was not used.",
      "sourceName": "Devdiscourse \u2014 reproduction of Wall Street Journal reporting on Tiger Global fund returns",
      "sourceUrl": "https://www.devdiscourse.com/article/business/2382638-tiger-global-writes-down-venture-funds-bets-by-33-pc-in-2022-report",
      "vintage": 2018
    },
    "domain": "tigerglobal.com",
    "focusSectors": [
      "saas",
      "fintech",
      "consumer",
      "ai",
      "ecommerce"
    ],
    "notablePortfolio": [
      "Stripe",
      "ByteDance",
      "OpenAI",
      "Waymo",
      "Databricks",
      "Revolut",
      "Flipkart"
    ],
    "activityNote": "The emblem of the ZIRP-era unwind: from leading 212 rounds in 2021 to roughly 9 new private deals in 2025. PIP 16 was up 33% in 2025 on its 2021-vintage OpenAI, Waymo and Databricks positions.",
    "sourceUrl": "https://www.techinasia.com/news/tiger-global-targets-22b-venture-fund"
  },
  {
    "slug": "softbank-vision-fund",
    "name": "SoftBank Vision Fund",
    "founded": 2017,
    "hq": "Tokyo, Japan (fund managed from London)",
    "aumUsdB": 268.0,
    "aumNote": "Vision Fund 1 closed with $98.7B committed (2017); Vision Fund 2 (~$56B) was funded almost entirely from SoftBank's own balance sheet; no single current AUM is disclosed",
    "aumBasis": "Fund family total",
    "aumAsOf": "2026-09-30",
    "aumSourceName": "SoftBank Vision Funds investor briefing, Q2 FY2026 (reproduced at SlideDeck library)",
    "aumSourceUrl": "https://slidedeck.co/library/softbank-vision-funds-fund-2026/",
    "bestPerformance": {
      "asOf": "2026-09-30",
      "fundName": "SoftBank Vision Fund 1 (SVF1)",
      "multipleX": 1.27,
      "netIrrPct": null,
      "note": "TVPI 1.27x per SoftBank's own definition: (Distributions + NAV + Accrued PEC) / Paid-in Capital. SVF1 fair value $116.8B, SVF2 $144.7B, LatAm Fund $6.5B (combined $268.0B; total LP commitments $258.7B). SoftBank does not disclose a net IRR for SVF1.",
      "sourceName": "SoftBank Vision Funds investor briefing, Q2 FY2026 (reproduced at SlideDeck library)",
      "sourceUrl": "https://slidedeck.co/library/softbank-vision-funds-fund-2026/",
      "vintage": 2017
    },
    "domain": "visionfund.com",
    "focusSectors": [
      "ai",
      "robotics",
      "fintech",
      "ecommerce",
      "consumer"
    ],
    "notablePortfolio": [
      "OpenAI",
      "DoorDash",
      "Coupang",
      "Uber",
      "ByteDance",
      "WeWork"
    ],
    "activityNote": "Masayoshi Son repositioned the Vision Fund entirely around AI: it led and completed OpenAI's $40B round in Dec 2025 (~11% stake), added $30B in OpenAI's Feb 2026 round, co-anchors the $500B Stargate data-center venture, and sold SoftBank's entire $5.8B Nvidia stake to fund the push.",
    "sourceUrl": "https://group.softbank/media/Project/sbg/sbg/news/press/2025/20250401/pdf/20250401_0_en.pdf"
  },
  {
    "slug": "coatue",
    "name": "Coatue",
    "founded": 1999,
    "hq": "New York, NY",
    "aumUsdB": 92.7,
    "aumNote": "Approximately $73B AUM at Dec 31, 2025 per Coatue's own investor materials; crossover platform spanning public equities, venture, growth and structured capital",
    "aumBasis": "RAUM (Form ADV)",
    "aumAsOf": "2026",
    "aumSourceName": "Private Fund Data \u2014 Coatue Management LLC (SEC Form ADV 2026)",
    "aumSourceUrl": "https://privatefunddata.com/fund-companies/coatue-management-llc/",
    "bestPerformance": null,
    "domain": "coatue.com",
    "focusSectors": [
      "ai",
      "saas",
      "fintech",
      "robotics",
      "climate"
    ],
    "notablePortfolio": [
      "Anthropic",
      "OpenAI",
      "Databricks",
      "Anysphere (Cursor)",
      "CoreWeave",
      "DoorDash",
      "SpaceX"
    ],
    "activityNote": "Philippe Laffont's firm became a fixture at the top of the AI cap tables: co-led Anthropic's $30B Series G (Feb 2026) and Cursor's $2.3B Series D (Nov 2025), and co-led Anthropic's Series H.",
    "sourceUrl": "https://devcuration.com/articles/coatue-management"
  },
  {
    "slug": "lightspeed",
    "name": "Lightspeed Venture Partners",
    "founded": 2000,
    "hq": "Menlo Park, CA",
    "aumUsdB": 50.0,
    "aumNote": "Manages over $40B; closed a record $9B+ across six funds in Dec 2025 (incl. $3.3B Opportunity III)",
    "aumBasis": "RAUM (Form ADV)",
    "aumAsOf": "May 2026",
    "aumSourceName": "Praxis Rock \u2014 Largest Venture Capital Firms ranking (SEC Form ADV data, read Nov 30 2026)",
    "aumSourceUrl": "https://praxisrock.com/resources/investors/venture-capital-firms",
    "bestPerformance": {
      "asOf": "2026-03-31",
      "fundName": "Lightspeed Venture Partners XIV-A (Inception) L.P.",
      "multipleX": 2.6,
      "netIrrPct": 40.7,
      "note": "Best fund in CalPERS' Lightspeed holdings; Lightspeed Opportunity Fund II also disclosed at 37.1% net IRR / 2.2x. Interim mark for a 2022-vintage fund \u2014 will move as the fund matures.",
      "sourceName": "CalPERS Private Equity Program (PEP) fund performance disclosure",
      "sourceUrl": "https://www.calpers.ca.gov/investments/about-investment-office/investment-organization/pep-fund-performance",
      "vintage": 2022
    },
    "domain": "lsvp.com",
    "focusSectors": [
      "ai",
      "saas",
      "fintech",
      "consumer",
      "health",
      "cybersecurity"
    ],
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
    "activityNote": "Became Anthropic's defining early backer at scale \u2014 led the $3.5B Series E (Mar 2025) and co-led the $13B Series F (Sep 2025); says it has backed 165 AI-native companies with $5.5B invested in the category.",
    "sourceUrl": "https://techcrunch.com/2025/12/15/lightspeed-raises-record-9b-in-fresh-capital/"
  },
  {
    "slug": "accel",
    "name": "Accel",
    "founded": 1983,
    "hq": "Palo Alto, CA",
    "aumUsdB": 38.0,
    "aumNote": "Does not publish a firm-wide AUM; raised $650M Europe/Israel early-stage fund (May 2024, AI + security focus) and $650M India/SEA fund (Jan 2025); announced a $5B late-stage pool in Apr 2026",
    "aumBasis": "RAUM (Form ADV)",
    "aumAsOf": "Mar 2026",
    "aumSourceName": "Praxis Rock \u2014 Largest Venture Capital Firms ranking (SEC Form ADV data, read Nov 30 2026)",
    "aumSourceUrl": "https://praxisrock.com/resources/investors/venture-capital-firms",
    "bestPerformance": {
      "asOf": "Sep 2025",
      "fundName": "Accel VI-S, L.P.",
      "multipleX": 4.56,
      "netIrrPct": 14.3,
      "note": "TVPI 4.56x with DPI 4.43x (nearly fully realized). Best Accel fund in public LP disclosures; Accel's Facebook-era flagship funds are not held by disclosing public pensions, so no public figures exist for them.",
      "sourceName": "Fundraising Fox \u2014 Accel fund performance, compiled from LACERA and Michigan MERS LP disclosures",
      "sourceUrl": "https://fundraisingfox.com/investors/accel",
      "vintage": 2001
    },
    "domain": "accel.com",
    "focusSectors": [
      "saas",
      "ai",
      "cybersecurity",
      "fintech",
      "consumer"
    ],
    "notablePortfolio": [
      "Facebook",
      "Slack",
      "Atlassian",
      "Dropbox",
      "Spotify",
      "Flipkart",
      "CrowdStrike"
    ],
    "activityNote": "Co-led Cursor/Anysphere's $2.3B Series D (Nov 2025) and kept its regional early-stage machine running with dedicated Europe/Israel and India/SEA funds while peers consolidated into mega-funds.",
    "sourceUrl": "https://en.wikipedia.org/wiki/Accel_(company)"
  },
  {
    "slug": "benchmark",
    "name": "Benchmark",
    "founded": 1995,
    "hq": "San Francisco, CA",
    "aumUsdB": 7.6,
    "aumNote": "Equal-partnership firm that famously capped funds at ~$425M for two decades; broke the cap in 2026, closing $2B across a $750M early-stage fund and its first-ever $1.25B growth fund",
    "aumBasis": "AUM",
    "aumAsOf": "Mar 2026",
    "aumSourceName": "Praxis Rock \u2014 Largest Venture Capital Firms ranking (SEC Form ADV data, read Nov 30 2026)",
    "aumSourceUrl": "https://praxisrock.com/resources/investors/venture-capital-firms",
    "bestPerformance": null,
    "domain": "benchmark.com",
    "focusSectors": [
      "ai",
      "saas",
      "consumer",
      "fintech",
      "ecommerce"
    ],
    "notablePortfolio": [
      "eBay",
      "Uber",
      "Twitter",
      "Snapchat",
      "Dropbox",
      "Cerebras",
      "Instagram"
    ],
    "activityNote": "Skipped the foundation-model labs entirely and bet on the AI application layer (led Manus's $75M round; early in Sierra, Mercor, Fireworks); a $225M Cerebras SPV and the chipmaker's IPO (~$3.25B returned) pushed it into growth investing for the first time.",
    "sourceUrl": "https://techcrunch.com/2026/06/03/benchmark-raises-its-first-ever-growth-fund-as-part-of-2b-capital-raise/"
  },
  {
    "slug": "founders-fund",
    "name": "Founders Fund",
    "founded": 2005,
    "hq": "San Francisco, CA",
    "aumUsdB": 58.9,
    "aumNote": "Roughly $17B AUM (2025); closed the $4.6B Growth III in Apr 2025 and a $6B Growth IV in 2026, writing ~$460M average checks into ~10 companies per growth fund",
    "aumBasis": "AUM",
    "aumAsOf": "Mar 2026",
    "aumSourceName": "Praxis Rock \u2014 Largest Venture Capital Firms ranking (SEC Form ADV data, read Nov 30 2026)",
    "aumSourceUrl": "https://praxisrock.com/resources/investors/venture-capital-firms",
    "bestPerformance": {
      "asOf": "As reported 2024",
      "fundName": "Founders Fund II",
      "multipleX": 26.5,
      "netIrrPct": null,
      "note": "GROSS multiple (not net of fees/carry) for the $227M 2007 fund, from the firm's fund material as reported by The Generalist. The same reporting puts the 2010 fund at 15.2x gross and the 2011 fund at 15x gross. No net IRR is publicly disclosed.",
      "sourceName": "The Generalist \u2014 'No Rivals' Founders Fund deep dive (analysis of the firm's own fund material)",
      "sourceUrl": "https://www.generalist.com/p/founders-fund-1",
      "vintage": 2007
    },
    "domain": "foundersfund.com",
    "focusSectors": [
      "defense",
      "ai",
      "fintech",
      "robotics",
      "health"
    ],
    "notablePortfolio": [
      "SpaceX",
      "Palantir",
      "Facebook",
      "Anduril",
      "Stripe",
      "Airbnb",
      "Neuralink"
    ],
    "activityNote": "The anchor financier of the defense-tech boom: led Anduril's $2.5B Series G with a $1B check \u2014 the largest in firm history (Jun 2025) \u2014 and put ~$1.25B into Anthropic from Growth III, deploying that fund in under a year.",
    "sourceUrl": "https://en.wikipedia.org/wiki/Founders_Fund"
  },
  {
    "slug": "general-catalyst",
    "name": "General Catalyst",
    "founded": 2000,
    "hq": "Cambridge, MA",
    "aumUsdB": 45.5,
    "aumNote": "Reported AUM exceeded $43B as of Dec 2024; raised $8B for Fund XII in Oct 2024, its largest fundraise ever",
    "aumBasis": "RAUM (Form ADV)",
    "aumAsOf": "Oct 2026",
    "aumSourceName": "Praxis Rock \u2014 Largest Venture Capital Firms ranking (SEC Form ADV data, read Nov 30 2026)",
    "aumSourceUrl": "https://praxisrock.com/resources/investors/venture-capital-firms",
    "bestPerformance": {
      "asOf": "2026-03-31",
      "fundName": "General Catalyst Group XII \u2013 Creation L.P.",
      "multipleX": 1.8,
      "netIrrPct": 51.3,
      "note": "Interim mark on a 2024-vintage fund (J-curve era) \u2014 headline IRR is flattered by the fund's young age and should not be compared with mature funds.",
      "sourceName": "CalPERS Private Equity Program (PEP) fund performance disclosure",
      "sourceUrl": "https://www.calpers.ca.gov/investments/about-investment-office/investment-organization/pep-fund-performance",
      "vintage": 2024
    },
    "domain": "generalcatalyst.com",
    "focusSectors": [
      "ai",
      "health",
      "defense",
      "fintech",
      "saas"
    ],
    "notablePortfolio": [
      "Stripe",
      "Airbnb",
      "Snap",
      "HubSpot",
      "Anduril",
      "Anthropic",
      "Mistral AI"
    ],
    "activityNote": "Under CEO Hemant Taneja, GC is repositioning from VC firm to 'transformation company': an $8B Fund XII aimed at AI transformation of healthcare, defense, industrials, energy and financial services \u2014 including buying and operating the Summa Health hospital system through its HATCo arm.",
    "sourceUrl": "https://en.wikipedia.org/wiki/General_Catalyst"
  },
  {
    "slug": "khosla-ventures",
    "name": "Khosla Ventures",
    "founded": 2004,
    "hq": "Menlo Park, CA",
    "aumUsdB": 21.7,
    "aumNote": "Approximately $16B AUM (2024); closed $3.1B across three funds in Nov 2023 and began raising $3.5B more in Feb 2025",
    "aumBasis": "AUM",
    "aumAsOf": "May 2026",
    "aumSourceName": "Praxis Rock \u2014 Largest Venture Capital Firms ranking (SEC Form ADV data, read Nov 30 2026)",
    "aumSourceUrl": "https://praxisrock.com/resources/investors/venture-capital-firms",
    "bestPerformance": {
      "asOf": "Mar 2025",
      "fundName": "Khosla Ventures IV, L.P.",
      "multipleX": 4.07,
      "netIrrPct": 22.0,
      "note": "TVPI 4.07x with DPI 3.17x (largely realized). Khosla Ventures VI shows a slightly higher net IRR (22.8%) but a lower multiple (2.66x); KV IV is the strongest combined result in the disclosures.",
      "sourceName": "Fundraising Fox \u2014 Khosla Ventures fund performance, compiled from CalPERS, CalSTRS and UC Regents LP disclosures",
      "sourceUrl": "https://fundraisingfox.com/investors/khosla-ventures",
      "vintage": 2011
    },
    "domain": "khoslaventures.com",
    "focusSectors": [
      "ai",
      "climate",
      "health",
      "fintech",
      "robotics",
      "saas"
    ],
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
    "activityNote": "OpenAI's first institutional VC (2019, at a $1B valuation) raised a dedicated $405M SPV in Oct 2024 to add to the position, and continues Vinod Khosla's 'imprudent science experiments' strategy across fusion, humanoid robots and AI.",
    "sourceUrl": "http://seedlist.com/firms/khosla-ventures"
  },
  {
    "slug": "insight-partners",
    "name": "Insight Partners",
    "founded": 1995,
    "hq": "New York, NY",
    "aumUsdB": 92.2,
    "aumNote": "Regulatory AUM over $90B; closed Fund XIII plus Opportunities Fund II for a combined $12.5B in Jan 2025",
    "aumBasis": "RAUM (Form ADV)",
    "aumAsOf": "Mar 2026",
    "aumSourceName": "Praxis Rock \u2014 Largest Venture Capital Firms ranking (SEC Form ADV data, read Nov 30 2026)",
    "aumSourceUrl": "https://praxisrock.com/resources/investors/venture-capital-firms",
    "bestPerformance": {
      "asOf": "2026-03-31",
      "fundName": "Insight Venture Partners IX, L.P.",
      "multipleX": 4.0,
      "netIrrPct": 22.6,
      "note": "Chosen over Insight's Growth-Buyout Coinvestment Fund (B) (24.9% net IRR but 3.3x) because Fund IX pairs a top IRR with the firm's highest disclosed multiple (4.0x) in a flagship vehicle.",
      "sourceName": "CalPERS Private Equity Program (PEP) fund performance disclosure",
      "sourceUrl": "https://www.calpers.ca.gov/investments/about-investment-office/investment-organization/pep-fund-performance",
      "vintage": 2015
    },
    "domain": "insightpartners.com",
    "focusSectors": [
      "saas",
      "cybersecurity",
      "ai",
      "fintech"
    ],
    "notablePortfolio": [
      "Shopify",
      "Twitter",
      "Qualtrics",
      "Wiz",
      "Databricks",
      "Monday.com"
    ],
    "activityNote": "The software specialist stayed on offense in AI infrastructure, co-leading Databricks' >$4B Series L (Dec 2025) after closing its $12.5B Fund XIII; 2024 exits realized over $8B (Recorded Future to Mastercard, Own to Salesforce, WalkMe to SAP).",
    "sourceUrl": "https://www.insightpartners.com/ideas/global-software-investor-insight-partners-closes-on-12-5b-in-capital-to-invest-in-the-next-generation-of-software-leaders/"
  },
  {
    "slug": "paradigm",
    "name": "Paradigm",
    "founded": 2018,
    "hq": "San Francisco, CA",
    "aumUsdB": 11.9,
    "aumNote": "Approximately $12.7B under management (reported 2026); $2.5B flagship crypto fund (2021), $850M Fund III (Jun 2024), $1.2B Fund IV closed Jul 2026 with an expanded frontier-tech mandate",
    "aumBasis": "RAUM (Form ADV)",
    "aumAsOf": "Jun 2026",
    "aumSourceName": "Praxis Rock \u2014 Largest Venture Capital Firms ranking (SEC Form ADV data, read Nov 30 2026)",
    "aumSourceUrl": "https://praxisrock.com/resources/investors/venture-capital-firms",
    "bestPerformance": {
      "asOf": "H1 2021",
      "fundName": "Paradigm Fund I (first fund, open-ended)",
      "multipleX": null,
      "netIrrPct": 200,
      "note": "FT reported an annualized IRR of MORE than 200% through H1 2021, based on figures it viewed; 200 is recorded as the floor. The vehicle is an open-ended, hedge-fund-style fund (initial $400M raise in 2018); FT did not specify net vs gross basis, and the fund's assets had reached ~$10B at their peak per people familiar with its holdings. Paradigm declined to comment to the FT.",
      "sourceName": "Financial Times reporting (republished by NYTech Media), Nov 2021",
      "sourceUrl": "https://nytech.media/coinbase-co-founder-launches-biggest-vc-fund-in-crypto/",
      "vintage": 2018
    },
    "domain": "paradigm.xyz",
    "focusSectors": [
      "crypto",
      "ai",
      "robotics",
      "fintech"
    ],
    "notablePortfolio": [
      "Uniswap",
      "Coinbase",
      "OpenSea",
      "Flashbots",
      "Kalshi",
      "Hyperliquid",
      "Tempo"
    ],
    "activityNote": "Crypto's flagship firm followed its capital into adjacent frontiers: led Kalshi's $1B Series E (Q4 2025), then closed a $1.2B fourth fund in Jul 2026 formally expanding beyond crypto into AI, robotics and hard tech (Zipline, Antares Nuclear, True Anomaly).",
    "sourceUrl": "https://cointelegraph.com/news/crypto-vc-paradigm-invest-ai-robotics-frontier-tech?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound"
  },
  {
    "slug": "ribbit-capital",
    "name": "Ribbit Capital",
    "founded": 2012,
    "hq": "Palo Alto, CA",
    "aumUsdB": 20.8,
    "aumNote": "Approximately $12B regulatory AUM (2024 SEC filings); Fund VII closed at $1.15B (2022) and Fund X at $800M (2023), with further vehicles (Funds Y/Z) filed in 2025-2026",
    "aumBasis": "RAUM (Form ADV)",
    "aumAsOf": "Mar 2026",
    "aumSourceName": "Praxis Rock \u2014 Largest Venture Capital Firms ranking (SEC Form ADV data, read Nov 30 2026)",
    "aumSourceUrl": "https://praxisrock.com/resources/investors/venture-capital-firms",
    "bestPerformance": null,
    "domain": "ribbitcap.com",
    "focusSectors": [
      "fintech",
      "crypto"
    ],
    "notablePortfolio": [
      "Robinhood",
      "Coinbase",
      "Nubank",
      "Affirm",
      "Credit Karma",
      "Revolut"
    ],
    "activityNote": "The fintech-only specialist kept deploying through the fintech downturn \u2014 roughly 24 new investments in the trailing 12 months \u2014 and co-led Walmart fintech One's $300M round (Dec 2024, $2.5B valuation).",
    "sourceUrl": "https://techcrunch.com/2022/01/03/fintech-focused-ribbit-capital-raises-1-15b-in-seventh-fund-according-to-sec-filing/"
  },
  {
    "slug": "index-ventures",
    "name": "Index Ventures",
    "founded": 1996,
    "hq": "San Francisco, CA & London, UK",
    "aumUsdB": 25.3,
    "aumNote": "Total capital raised since founding reached $15B with the Jul 2024 funds ($800M venture + $1.5B growth); added $2B more in Jul 2026 ($400M seed, $900M venture, $700M growth top-up)",
    "aumBasis": "AUM",
    "aumAsOf": "Mar 2026",
    "aumSourceName": "Praxis Rock \u2014 Largest Venture Capital Firms ranking (SEC Form ADV data, read Nov 30 2026)",
    "aumSourceUrl": "https://praxisrock.com/resources/investors/venture-capital-firms",
    "bestPerformance": null,
    "domain": "indexventures.com",
    "focusSectors": [
      "ai",
      "fintech",
      "saas",
      "consumer",
      "cybersecurity"
    ],
    "notablePortfolio": [
      "Revolut",
      "Figma",
      "Roblox",
      "Discord",
      "Wiz",
      "DeepL",
      "Notion"
    ],
    "activityNote": "The Geneva-founded, SF/London firm raised its 2024 funds explicitly around AI and, at its 30-year mark in Jul 2026, topped up with $2B more; 108 Index-backed startups have reached $1B valuations.",
    "sourceUrl": "https://www.indexventures.com/perspectives/relationships-that-reshape-industries-index-launches-23bn-in-new-funds/"
  },
  {
    "slug": "y-combinator",
    "name": "Y Combinator",
    "founded": 2005,
    "hq": "San Francisco, CA",
    "aumUsdB": 22.0,
    "aumNote": "Accelerator model \u2014 no comparable AUM; standard deal is $500K per company ($125K for 7% on a post-money SAFE + $375K uncapped MFN SAFE); 5,000+ companies funded since 2005 with a combined valuation above $600B",
    "aumBasis": "AUM",
    "aumAsOf": "Mar 2026",
    "aumSourceName": "Praxis Rock \u2014 Largest Venture Capital Firms ranking (SEC Form ADV data, read Nov 30 2026)",
    "aumSourceUrl": "https://praxisrock.com/resources/investors/venture-capital-firms",
    "bestPerformance": null,
    "domain": "ycombinator.com",
    "focusSectors": [
      "ai",
      "saas",
      "fintech",
      "consumer",
      "health",
      "climate"
    ],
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
    "activityNote": "Under CEO Garry Tan, YC runs four batches a year (~250 companies each) and its intake has swung decisively to AI: roughly 60%+ of recent 2025-2026 batches are AI companies, making batch composition a leading indicator of where seed money flows next.",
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

export type CountryCompany = {
  name: string; sector: string; note: string; figure: string | null; sourceUrl: string;
};

/** Top VC-backed companies per country (researched, sourced per entry). */
export const countryCompanies: Record<string, CountryCompany[]> = {
  "AE": [
    {
      "figure": "$5B valuation",
      "name": "G42",
      "note": "AI and cloud computing group",
      "sector": "ai",
      "sourceUrl": "https://dealroom.co/unicorns/united-arab-emirates/"
    },
    {
      "figure": "$2B valuation",
      "name": "Property Finder",
      "note": "Real estate listings portal",
      "sector": "ecommerce",
      "sourceUrl": "https://dealroom.co/unicorns/united-arab-emirates/"
    },
    {
      "figure": "$1.5B valuation",
      "name": "Kitopi",
      "note": "Cloud kitchen operator",
      "sector": "consumer",
      "sourceUrl": "https://startuprise.org/middle-easts-biggest-unicorns-10-startups-valued-at-1-billion-and-above/"
    },
    {
      "figure": "$1.4B valuation",
      "name": "Dubizzle Group",
      "note": "Online classifieds group",
      "sector": "ecommerce",
      "sourceUrl": "https://startuprise.org/middle-easts-biggest-unicorns-10-startups-valued-at-1-billion-and-above/"
    },
    {
      "figure": "$1.35B valuation (2025)",
      "name": "XPANCEO",
      "note": "Smart contact lens developer",
      "sector": "other",
      "sourceUrl": "https://startuprise.org/middle-easts-biggest-unicorns-10-startups-valued-at-1-billion-and-above/"
    }
  ],
  "AU": [
    {
      "figure": "$42B valuation (2025)",
      "name": "Canva",
      "note": "Online design and visual communication platform",
      "sector": "saas",
      "sourceUrl": "https://dealroom.co/unicorns/australia/"
    },
    {
      "figure": "$3.5B valuation (2022)",
      "name": "Immutable",
      "note": "Blockchain gaming and NFT platform",
      "sector": "crypto",
      "sourceUrl": "https://www.airwallex.com/en-au/blog/aussie-unicorns-2025"
    },
    {
      "figure": "$2B valuation",
      "name": "Employment Hero",
      "note": "HR, payroll and benefits platform",
      "sector": "saas",
      "sourceUrl": "https://lawpath.com.au/blog/6-australian-unicorn-startup-that-have-had-global-success"
    },
    {
      "figure": "$1.6B valuation",
      "name": "SafetyCulture",
      "note": "Workplace safety and operations software",
      "sector": "saas",
      "sourceUrl": "https://dealroom.co/unicorns/australia/"
    },
    {
      "figure": "$1.5B valuation",
      "name": "Culture Amp",
      "note": "Employee feedback and engagement platform",
      "sector": "saas",
      "sourceUrl": "https://dealroom.co/unicorns/australia/"
    }
  ],
  "BR": [
    {
      "figure": "$5.4B valuation",
      "name": "iFood",
      "note": "Food delivery platform",
      "sector": "ecommerce",
      "sourceUrl": "https://dealroom.co/unicorns/brazil/"
    },
    {
      "figure": "$5.1B valuation",
      "name": "QuintoAndar",
      "note": "Rental real estate platform",
      "sector": "ecommerce",
      "sourceUrl": "https://www.failory.com/startups/brazil-unicorns"
    },
    {
      "figure": "$5.05B valuation (2020)",
      "name": "C6 Bank",
      "note": "Digital bank",
      "sector": "fintech",
      "sourceUrl": "https://www.failory.com/startups/brazil-unicorns"
    },
    {
      "figure": "$3.1B valuation (2021)",
      "name": "Nuvemshop",
      "note": "E-commerce platform for SMBs",
      "sector": "ecommerce",
      "sourceUrl": "https://www.failory.com/startups/brazil-unicorns"
    },
    {
      "figure": "$3B valuation (2020)",
      "name": "Wildlife Studios",
      "note": "Mobile games developer and publisher",
      "sector": "consumer",
      "sourceUrl": "https://www.failory.com/startups/brazil-unicorns"
    }
  ],
  "CA": [
    {
      "figure": "$6.8B valuation (2025)",
      "name": "Cohere",
      "note": "Enterprise large language models",
      "sector": "ai",
      "sourceUrl": "https://venturecapitaltracker.com/canada-unicorn-startups-2026"
    },
    {
      "figure": "C$10B valuation (2025)",
      "name": "Wealthsimple",
      "note": "Investing and banking platform",
      "sector": "fintech",
      "sourceUrl": "https://www.flowpartners.io/vc-fundraising/canada"
    },
    {
      "figure": "$8B valuation (2021)",
      "name": "Dapper Labs",
      "note": "Blockchain collectibles and NBA Top Shot",
      "sector": "crypto",
      "sourceUrl": "https://www.failory.com/startups/canada-unicorns"
    },
    {
      "figure": "$5B valuation (2025)",
      "name": "Clio",
      "note": "Legal practice management software",
      "sector": "saas",
      "sourceUrl": "https://venturecapitaltracker.com/canada-unicorn-startups-2026"
    },
    {
      "figure": null,
      "name": "1Password",
      "note": "Password and access management for businesses",
      "sector": "cybersecurity",
      "sourceUrl": "https://venturecapitaltracker.com/canada-unicorn-startups-2026"
    }
  ],
  "CN": [
    {
      "figure": "$300B valuation (2025)",
      "name": "ByteDance",
      "note": "TikTok and short-video platforms",
      "sector": "consumer",
      "sourceUrl": "https://thestatedtruth.com/?p=28706"
    },
    {
      "figure": "$20B valuation (2026)",
      "name": "Moonshot AI",
      "note": "Kimi large language models",
      "sector": "ai",
      "sourceUrl": "https://crossingriver.substack.com/p/crossing-the-river-2026-top-25-private"
    },
    {
      "figure": "$17B valuation (2025)",
      "name": "Xiaohongshu",
      "note": "Social commerce and lifestyle sharing",
      "sector": "consumer",
      "sourceUrl": "https://thestatedtruth.com/?p=28706"
    },
    {
      "figure": "$15B valuation (2025)",
      "name": "DJI",
      "note": "Consumer and commercial drones",
      "sector": "robotics",
      "sourceUrl": "https://thestatedtruth.com/?p=28706"
    },
    {
      "figure": "$15B valuation",
      "name": "Bitmain",
      "note": "Bitcoin mining hardware maker",
      "sector": "crypto",
      "sourceUrl": "https://dealroom.co/unicorns/china/"
    }
  ],
  "DE": [
    {
      "figure": "$18B valuation (2026)",
      "name": "Helsing",
      "note": "AI software for defense systems",
      "sector": "defense",
      "sourceUrl": "https://www.capfinch.com/largest-german-startups.html"
    },
    {
      "figure": "~$13B valuation (2022)",
      "name": "Celonis",
      "note": "Process mining and intelligence platform",
      "sector": "saas",
      "sourceUrl": "https://www.capfinch.com/largest-german-startups.html"
    },
    {
      "figure": "\u20ac12.5B valuation (2025)",
      "name": "Trade Republic",
      "note": "Retail investing and banking app",
      "sector": "fintech",
      "sourceUrl": "https://www.capfinch.com/largest-german-startups.html"
    },
    {
      "figure": "~$9B valuation (2021)",
      "name": "N26",
      "note": "Mobile digital bank",
      "sector": "fintech",
      "sourceUrl": "https://www.capfinch.com/largest-german-startups.html"
    },
    {
      "figure": "$8.5B valuation (2022)",
      "name": "Personio",
      "note": "HR software for SMEs",
      "sector": "saas",
      "sourceUrl": "https://www.capfinch.com/largest-german-startups.html"
    }
  ],
  "FR": [
    {
      "figure": "~$24B valuation (2026)",
      "name": "Mistral AI",
      "note": "Open large language models",
      "sector": "ai",
      "sourceUrl": "https://www.capfinch.com/largest-french-startups.html"
    },
    {
      "figure": "\u20ac5.8B valuation (2022)",
      "name": "Doctolib",
      "note": "Doctor appointment booking platform",
      "sector": "health",
      "sourceUrl": "https://www.capfinch.com/largest-french-startups.html"
    },
    {
      "figure": "$5.7B valuation (2022)",
      "name": "Back Market",
      "note": "Marketplace for refurbished electronics",
      "sector": "ecommerce",
      "sourceUrl": "https://www.capfinch.com/largest-french-startups.html"
    },
    {
      "figure": "\u20ac5.5B valuation (2026)",
      "name": "Alan",
      "note": "Digital health insurance",
      "sector": "health",
      "sourceUrl": "https://www.capfinch.com/largest-french-startups.html"
    },
    {
      "figure": "$5B valuation (2022)",
      "name": "Qonto",
      "note": "Business banking for SMEs",
      "sector": "fintech",
      "sourceUrl": "https://www.capfinch.com/largest-french-startups.html"
    }
  ],
  "GB": [
    {
      "figure": "$75B valuation (2025)",
      "name": "Revolut",
      "note": "Digital banking and global money app",
      "sector": "fintech",
      "sourceUrl": "https://www.idea-london.co.uk/british-startup-valuation-tracker/"
    },
    {
      "figure": "$12B valuation (2025)",
      "name": "Checkout.com",
      "note": "Online payments processing platform",
      "sector": "fintech",
      "sourceUrl": "https://www.idea-london.co.uk/british-startup-valuation-tracker/"
    },
    {
      "figure": "$11B valuation (2026)",
      "name": "ElevenLabs",
      "note": "AI voice and audio generation",
      "sector": "ai",
      "sourceUrl": "https://www.idea-london.co.uk/british-startup-valuation-tracker/"
    },
    {
      "figure": "$8.6B valuation (2026)",
      "name": "Wayve",
      "note": "AI software for autonomous driving",
      "sector": "ai",
      "sourceUrl": "https://www.idea-london.co.uk/british-startup-valuation-tracker/"
    },
    {
      "figure": "$4B valuation (2026)",
      "name": "Synthesia",
      "note": "AI video avatars for business",
      "sector": "ai",
      "sourceUrl": "https://www.idea-london.co.uk/british-startup-valuation-tracker/"
    }
  ],
  "ID": [
    {
      "figure": "$3B valuation",
      "name": "Traveloka",
      "note": "Travel and lifestyle booking platform",
      "sector": "consumer",
      "sourceUrl": "https://www.failory.com/startups/indonesia-unicorns"
    },
    {
      "figure": "$1.8B valuation",
      "name": "Akulaku",
      "note": "Digital credit and consumer finance platform",
      "sector": "fintech",
      "sourceUrl": "https://dealroom.co/unicorns/indonesia/"
    },
    {
      "figure": "$1.8B valuation",
      "name": "Xendit",
      "note": "Payments infrastructure for businesses",
      "sector": "fintech",
      "sourceUrl": "https://dealroom.co/unicorns/indonesia/"
    },
    {
      "figure": "$1B valuation (2021)",
      "name": "Kopi Kenangan",
      "note": "Tech-enabled coffee chain",
      "sector": "consumer",
      "sourceUrl": "https://dealroom.co/unicorns/indonesia/"
    },
    {
      "figure": null,
      "name": "Ajaib",
      "note": "Retail stock and crypto investing app",
      "sector": "fintech",
      "sourceUrl": "https://www.failory.com/startups/indonesia-unicorns"
    }
  ],
  "IL": [
    {
      "figure": "$8.5B valuation (2026)",
      "name": "DriveNets",
      "note": "Cloud networking software for carriers",
      "sector": "saas",
      "sourceUrl": "https://www.calcalistech.com/ctechnews/article/bk0wrsudze"
    },
    {
      "figure": "$8B valuation",
      "name": "StarkWare",
      "note": "Ethereum scaling with zero-knowledge proofs",
      "sector": "crypto",
      "sourceUrl": "https://www.vccafe.com/israeli-unicorns/"
    },
    {
      "figure": "$4.8B valuation (2025)",
      "name": "Cato Networks",
      "note": "Cloud-native SASE network security",
      "sector": "cybersecurity",
      "sourceUrl": "https://www.calcalistech.com/ctechnews/article/bk0wrsudze"
    },
    {
      "figure": "$3.5B valuation",
      "name": "HiBob",
      "note": "HR platform for modern companies",
      "sector": "saas",
      "sourceUrl": "https://www.calcalistech.com/ctechnews/article/bk0wrsudze"
    },
    {
      "figure": "$2.7B valuation",
      "name": "AppsFlyer",
      "note": "Mobile marketing attribution and analytics",
      "sector": "saas",
      "sourceUrl": "https://www.calcalistech.com/ctechnews/article/bk0wrsudze"
    }
  ],
  "IN": [
    {
      "figure": "$36B valuation (2026)",
      "name": "Flipkart",
      "note": "India's largest e-commerce marketplace",
      "sector": "ecommerce",
      "sourceUrl": "https://entrepreneurbus.com/top-unicorn-startups-india-2026/"
    },
    {
      "figure": "$13B valuation (2026)",
      "name": "PhonePe",
      "note": "UPI digital payments platform",
      "sector": "fintech",
      "sourceUrl": "https://entrepreneurbus.com/top-unicorn-startups-india-2026/"
    },
    {
      "figure": "$7.5B valuation (2021)",
      "name": "Razorpay",
      "note": "Payments gateway for businesses",
      "sector": "fintech",
      "sourceUrl": "https://fintechnews.sg/108940/fintech-india/the-complete-list-of-india-fintech-unicorns-2025/"
    },
    {
      "figure": "$7B valuation (2025)",
      "name": "Zepto",
      "note": "10-minute grocery delivery",
      "sector": "ecommerce",
      "sourceUrl": "https://www.businessoutreach.in/top-10-startups-in-india/"
    },
    {
      "figure": "$6.4B valuation (2025)",
      "name": "CRED",
      "note": "Credit card rewards and payments",
      "sector": "fintech",
      "sourceUrl": "https://fintechnews.sg/108940/fintech-india/the-complete-list-of-india-fintech-unicorns-2025/"
    }
  ],
  "JP": [
    {
      "figure": "$2.65B valuation (2025)",
      "name": "Sakana AI",
      "note": "Nature-inspired AI model research",
      "sector": "ai",
      "sourceUrl": "https://www.eweek.com/news/sakana-ai-japan-unicorn"
    },
    {
      "figure": null,
      "name": "Preferred Networks",
      "note": "Deep learning for industry and robotics",
      "sector": "ai",
      "sourceUrl": "https://venturecapitaltracker.com/japan-unicorn-startups-2026"
    },
    {
      "figure": null,
      "name": "SmartHR",
      "note": "Cloud HR and labor management software",
      "sector": "saas",
      "sourceUrl": "https://venturecapitaltracker.com/japan-unicorn-startups-2026"
    },
    {
      "figure": null,
      "name": "SmartNews",
      "note": "AI news discovery app",
      "sector": "consumer",
      "sourceUrl": "https://venturecapitaltracker.com/japan-unicorn-startups-2026"
    },
    {
      "figure": null,
      "name": "Spiber",
      "note": "Brewed protein biomaterials",
      "sector": "climate",
      "sourceUrl": "https://venturecapitaltracker.com/japan-unicorn-startups-2026"
    }
  ],
  "KR": [
    {
      "figure": "$13.9B valuation (2026)",
      "name": "Viva Republica (Toss)",
      "note": "Financial super app Toss",
      "sector": "fintech",
      "sourceUrl": "https://www.newstopkorea.com/en-us/articles/48770"
    },
    {
      "figure": "$13B valuation (2026)",
      "name": "Dunamu",
      "note": "Operates Upbit crypto exchange",
      "sector": "crypto",
      "sourceUrl": "https://dealroom.co/unicorns/south-korea/"
    },
    {
      "figure": "$9B valuation",
      "name": "Yanolja",
      "note": "Travel and leisure booking platform",
      "sector": "consumer",
      "sourceUrl": "https://www.failory.com/startups/south-korea-unicorns"
    },
    {
      "figure": "$2.3B valuation (2026)",
      "name": "Rebellions",
      "note": "AI inference accelerator chips",
      "sector": "ai",
      "sourceUrl": "https://venturecapitaltracker.com/south-korea-unicorn-startups-2026"
    },
    {
      "figure": null,
      "name": "Musinsa",
      "note": "Fashion e-commerce platform",
      "sector": "ecommerce",
      "sourceUrl": "https://venturecapitaltracker.com/south-korea-unicorn-startups-2026"
    }
  ],
  "NL": [
    {
      "figure": "$3.8B valuation",
      "name": "Bird",
      "note": "Omnichannel customer communications platform",
      "sector": "saas",
      "sourceUrl": "https://dealroom.co/unicorns/netherlands/"
    },
    {
      "figure": "$3.3B valuation",
      "name": "Mollie",
      "note": "Payments platform for online businesses",
      "sector": "fintech",
      "sourceUrl": "https://dealroom.co/unicorns/netherlands/"
    },
    {
      "figure": "$3.3B valuation",
      "name": "Picnic",
      "note": "App-only online supermarket",
      "sector": "ecommerce",
      "sourceUrl": "https://dealroom.co/unicorns/netherlands/"
    },
    {
      "figure": "$2.5B valuation",
      "name": "Mews",
      "note": "Cloud property management for hotels",
      "sector": "saas",
      "sourceUrl": "https://dealroom.co/unicorns/netherlands/"
    },
    {
      "figure": "$1.8B valuation",
      "name": "bunq",
      "note": "Mobile neobank for digital nomads",
      "sector": "fintech",
      "sourceUrl": "https://dealroom.co/unicorns/netherlands/"
    }
  ],
  "SG": [
    {
      "figure": "$66B valuation (2025)",
      "name": "SHEIN",
      "note": "Fast-fashion e-commerce marketplace",
      "sector": "ecommerce",
      "sourceUrl": "https://www.failory.com/startups/singapore-unicorns"
    },
    {
      "figure": "$11B valuation (2026)",
      "name": "Airwallex",
      "note": "Global payments and business accounts",
      "sector": "fintech",
      "sourceUrl": "https://dealroom.co/unicorns/singapore/"
    },
    {
      "figure": "$11B valuation (2026)",
      "name": "Supabase",
      "note": "Open-source backend platform for developers",
      "sector": "saas",
      "sourceUrl": "https://dealroom.co/unicorns/singapore/"
    },
    {
      "figure": "$1.1B valuation",
      "name": "Carousell",
      "note": "Consumer marketplace for secondhand goods",
      "sector": "ecommerce",
      "sourceUrl": "https://dealroom.co/unicorns/singapore/"
    },
    {
      "figure": "$1B valuation",
      "name": "PatSnap",
      "note": "Patent and innovation intelligence platform",
      "sector": "saas",
      "sourceUrl": "https://dealroom.co/unicorns/singapore/"
    }
  ],
  "US": [
    {
      "figure": "$500B valuation (2025)",
      "name": "OpenAI",
      "note": "AI foundation models and ChatGPT",
      "sector": "ai",
      "sourceUrl": "https://forgeglobal.com/insights/startup-trends-10-most-valuable-private-companies-2025/"
    },
    {
      "figure": "$350B valuation (2024)",
      "name": "SpaceX",
      "note": "Reusable rockets and Starlink satellites",
      "sector": "other",
      "sourceUrl": "https://worldostats.com/global-stats/richest-startups-by-valuation/"
    },
    {
      "figure": "$100B valuation (2025)",
      "name": "Databricks",
      "note": "Data and AI platform for enterprises",
      "sector": "saas",
      "sourceUrl": "https://forgeglobal.com/insights/startup-trends-10-most-valuable-private-companies-2025/"
    },
    {
      "figure": "$91.5B valuation (2025)",
      "name": "Stripe",
      "note": "Online payments infrastructure",
      "sector": "fintech",
      "sourceUrl": "https://worldostats.com/global-stats/richest-startups-by-valuation/"
    },
    {
      "figure": "Raised $13B Series F (2025)",
      "name": "Anthropic",
      "note": "AI safety and Claude models",
      "sector": "ai",
      "sourceUrl": "https://vfuturemedia.com/startups/2025-startup-recap-biggest-successes-mega-funding-breakthrough-ipos-and-ai-dominance/"
    }
  ]
};
