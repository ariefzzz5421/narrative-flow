import type { AnnualFlow, LiveFlowEvent, SectorFlow } from "../lib/types";

export const SOURCE_URLS = {
  nvcaDataPack:
    "https://nvca.org/wp-content/uploads/2026/04/2026-YB-Public-PDF.pdf",
  nvcaYearbook: "https://nvca.org/2026-nvca-yearbook/",
  nvcaQ1:
    "https://nvca.org/wp-content/uploads/2026/04/Q1-2026-PitchBook-NVCA-Venture-Monitor.pdf",
  nvcaQ2:
    "https://nvca.org/pitchbook-nvca-venture-monitor/",
  galaxyCryptoQ1:
    "https://www.galaxy.com/insights/research/crypto-blockchain-vc-venture-capital-startups-fundraising-q1-2026",
  oecd:
    "https://data-explorer.oecd.org/vis?df%5Bag%5D=OECD.SDD.TPS&df%5Bds%5D=dsDisseminateFinalDMZ&df%5Bid%5D=DSD_VC%40DF_VC_INV",
  sec: "https://www.sec.gov/data-research/sec-markets-data/form-d-data-sets",
  fred: "https://fred.stlouisfed.org/series/DFEDTARU",
} as const;

const regimes = {
  crisis: ["Credit contraction", "Financial system"],
  recovery: ["ZIRP recovery", "Cloud + mobile"],
  scale: ["Late-cycle expansion", "SaaS + platform"],
  pandemic: ["Zero-rate surge", "Remote + digital"],
  reset: ["Rate shock", "Efficiency + deep tech"],
  concentration: ["Mega-round concentration", "AI infrastructure"],
} as const;

function regimeFor(year: number) {
  if (year <= 2009) return regimes.crisis;
  if (year <= 2014) return regimes.recovery;
  if (year <= 2019) return regimes.scale;
  if (year <= 2021) return regimes.pandemic;
  if (year <= 2023) return regimes.reset;
  return regimes.concentration;
}

const annualRaw = [
  [2006, 39.58, 30.46, 3518],
  [2007, 47.99, 36.75, 4637],
  [2008, 52.54, 37.63, 5005],
  [2009, 39.35, 28.4, 4742],
  [2010, 50.16, 32.58, 5703],
  [2011, 69.13, 45.64, 7115],
  [2012, 63.63, 41.94, 8238],
  [2013, 77.21, 49.79, 10151],
  [2014, 126.3, 75.09, 11386],
  [2015, 185.78, 87.63, 12157],
  [2016, 201.02, 83.69, 11312],
  [2017, 221.82, 93.55, 12083],
  [2018, 349.68, 149.7, 12912],
  [2019, 348.51, 156.51, 13976],
  [2020, 381.3, 175.58, 14151],
  [2021, 753.05, 358.53, 19648],
  [2022, 527.99, 236.39, 18288],
  [2023, 365.6, 167.15, 15385],
  [2024, 391.39, 211.48, 15240],
  [2025, 501.13, 319.97, 15352],
] as const;

export const annualFlows: AnnualFlow[] = annualRaw.map(
  ([year, globalDealValueB, usDealValueB, usDealCount]) => {
    const [macroRegime, narrative] = regimeFor(year);
    return {
      year,
      globalDealValueB,
      usDealValueB,
      usDealCount,
      macroRegime,
      narrative,
    };
  },
);

export const sectors2025: SectorFlow[] = [
  { sector: "Software", valueB: 166.56, color: "var(--color-accent)" },
  {
    sector: "Commercial products & services",
    valueB: 43.17,
    color: "var(--color-signal-2)",
  },
  { sector: "Pharma & biotech", valueB: 25.22, color: "var(--color-signal-3)" },
  { sector: "IT hardware", valueB: 19.69, color: "var(--color-signal-4)" },
  { sector: "Other", valueB: 17.45, color: "var(--color-ink-3)" },
  { sector: "HC services & systems", valueB: 15.97, color: "var(--color-signal-5)" },
  { sector: "Energy", valueB: 9.64, color: "var(--color-signal-6)" },
  { sector: "Consumer goods & services", valueB: 8.91, color: "var(--color-ink-4)" },
  { sector: "HC devices & supplies", valueB: 8.43, color: "var(--color-signal-7)" },
  { sector: "Transportation", valueB: 2.64, color: "var(--color-signal-8)" },
  { sector: "Media", valueB: 2.3, color: "var(--color-ink-5)" },
];

export const aiFlow = [
  { year: 2015, valueB: 8.8, share: 10.0 },
  { year: 2020, valueB: 34.0, share: 19.4 },
  { year: 2024, valueB: 108.6, share: 50.9 },
  { year: 2025, valueB: 222.1, share: 65.4 },
  { year: 2026, valueB: 355.9, share: 86.0, period: "H1" },
];

export const currentYearSnapshot = {
  year: 2026,
  period: "H1 confirmed",
  dealValueB: 412.7,
  aiValueB: 355.9,
  aiShare: 86.0,
  megaRoundShare: 87.5,
  q1ExitValueB: 347.3,
  q1DealValueB: 267.2,
  fedFundsUpper: 3.75,
  sourceAsOf: "2026-06-30",
  macroAsOf: "2026-07-20",
};

export const cryptoSnapshot = {
  year: 2026,
  period: "Q1",
  investedB: 4.0,
  dealCount: 355,
  tradingB: 2.6,
  walletB: 0.27,
  laterStageShare: 57,
  earlyStageShare: 43,
  usCapitalShare: 70.2,
  usDealShare: 43.5,
  fundsRaisedB: 1.1,
  sourceAsOf: "2026-03-31",
};

export const cryptoCategories2026 = [
  { sector: "Trading / exchange / lending", valueB: 2.6, note: "74 deals" },
  { sector: "Wallet", valueB: 0.27, note: "second by capital" },
  { sector: "Other tracked categories", valueB: 1.13, note: "infrastructure, tokenization, payments, DeFi and more" },
];

export const publicMarketSnapshot = {
  year: 2025,
  totalExitValueB: 217.1,
  ipoExitValueB: 105.2,
  disclosedMaValueB: 109.0,
  ipoCount: 49,
  totalExitCount: 1463,
  medianIpoPreMoneyB: 1.05,
  sourceAsOf: "2025-12-31",
};

export const topIpos2025 = [
  { company: "CoreWeave", sector: "AI / cloud", exitValueB: 17.1 },
  { company: "Figma", sector: "Design software", exitValueB: 15.7 },
  { company: "Chime", sector: "Fintech", exitValueB: 9.1 },
  { company: "BETA Technologies", sector: "Electric aviation", exitValueB: 6.6 },
  { company: "Circle", sector: "Crypto", exitValueB: 6.4 },
  { company: "Netskope", sector: "Cybersecurity", exitValueB: 6.4 },
];

export const seedLiveEvents: LiveFlowEvent[] = [
  {
    id: "h1-2026-capital",
    type: "capital",
    headline: "H1 US venture deal value reached $412.7B",
    detail: "The half-year total exceeded every prior full-year US venture total, while mega-rounds kept breadth narrow.",
    sector: "All sectors",
    amountB: 412.7,
    observedAt: "2026-07-09T13:00:00.000Z",
    sourceAsOf: "2026-06-30",
    source: "PitchBook-NVCA Venture Monitor",
    sourceUrl: SOURCE_URLS.nvcaQ2,
    confidence: "confirmed",
  },
  {
    id: "h1-2026-ai",
    type: "capital",
    headline: "AI absorbed $355.9B in H1",
    detail: "AI represented about 86% of US venture deal value through June.",
    sector: "AI & ML",
    amountB: 355.9,
    observedAt: "2026-07-09T13:01:00.000Z",
    sourceAsOf: "2026-06-30",
    source: "PitchBook-NVCA Venture Monitor",
    sourceUrl: SOURCE_URLS.nvcaQ2,
    confidence: "confirmed",
  },
  {
    id: "q1-2026-crypto",
    type: "capital",
    headline: "Crypto startups raised roughly $4B in Q1",
    detail: "Trading, exchange, investing and lending captured roughly $2.6B across the quarter.",
    sector: "Crypto",
    amountB: 4,
    observedAt: "2026-05-28T12:00:00.000Z",
    sourceAsOf: "2026-03-31",
    source: "Galaxy Research",
    sourceUrl: SOURCE_URLS.galaxyCryptoQ1,
    confidence: "confirmed",
  },
  {
    id: "macro-fed-july",
    type: "macro",
    headline: "Policy rate remains restrictive",
    detail: "Fed target upper bound: 3.75%. Treat this as macro context, not a causal signal by itself.",
    sector: "Macro",
    observedAt: "2026-07-20T12:00:00.000Z",
    sourceAsOf: "2026-07-20",
    source: "Federal Reserve via FRED",
    sourceUrl: SOURCE_URLS.fred,
    confidence: "confirmed",
  },
];

export const sourceLedger = [
  {
    name: "Galaxy Research",
    role: "Crypto startup capital, deal count, stage and category allocation",
    cadence: "Quarterly",
    coverage: "2016 onward",
    access: "Public research summary",
    url: SOURCE_URLS.galaxyCryptoQ1,
  },
  {
    name: "NVCA / PitchBook",
    role: "20-year deal values, counts, sector and stage splits",
    cadence: "Quarterly / annual",
    coverage: "2004-2026",
    access: "Public report + licensed underlying data",
    url: SOURCE_URLS.nvcaDataPack,
  },
  {
    name: "OECD",
    role: "Cross-country VC market statistics and GDP-normalized comparison",
    cadence: "Annual",
    coverage: "2007 onward",
    access: "Public SDMX API",
    url: SOURCE_URLS.oecd,
  },
  {
    name: "SEC Form D",
    role: "US exempt-offering filings; proxy signal, not pure VC",
    cadence: "Quarterly",
    coverage: "2008 onward",
    access: "Public flat files",
    url: SOURCE_URLS.sec,
  },
  {
    name: "FRED",
    role: "Rates, liquidity and recession context",
    cadence: "Daily / monthly",
    coverage: "Series-dependent",
    access: "Public API key required",
    url: SOURCE_URLS.fred,
  },
];
