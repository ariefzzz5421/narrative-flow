import type { AnnualFlow, LiveFlowEvent, SectorFlow } from "../lib/types";

export const SOURCE_URLS = {
  nvcaDataPack:
    "https://nvca.org/wp-content/uploads/2026/04/2026-YB-Public-PDF.pdf",
  nvcaYearbook: "https://nvca.org/2026-nvca-yearbook/",
  nvcaQ1:
    "https://nvca.org/wp-content/uploads/2026/04/Q1-2026-PitchBook-NVCA-Venture-Monitor.pdf",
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
  { year: 2015, valueB: 8.9, share: 10.1 },
  { year: 2016, valueB: 11.5, share: 13.8 },
  { year: 2017, valueB: 14.9, share: 15.9 },
  { year: 2018, valueB: 26.6, share: 17.8 },
  { year: 2019, valueB: 36.0, share: 23.1 },
  { year: 2020, valueB: 45.7, share: 26.1 },
  { year: 2021, valueB: 109.4, share: 30.5 },
  { year: 2022, valueB: 73.0, share: 30.9 },
  { year: 2023, valueB: 66.2, share: 39.2 },
  { year: 2024, valueB: 108.6, share: 50.9 },
  { year: 2025, valueB: 222.1, share: 65.4 },
];

export const currentYearSnapshot = {
  year: 2026,
  period: "Q1 confirmed",
  dealValueB: 267.2,
  exitValueB: 347.3,
  aiShare: 88.8,
  aiDealCountShare: 42.5,
  topFiveShare: 73.2,
  fedFundsUpper: 3.75,
  sourceAsOf: "2026-03-31",
};

export const seedLiveEvents: LiveFlowEvent[] = [
  {
    id: "q1-2026-capital",
    type: "capital",
    headline: "Q1 US venture deal value confirmed",
    detail: "Five deals explain 73.2% of the quarter, so breadth remains weak.",
    sector: "All sectors",
    amountB: 267.2,
    observedAt: "2026-04-15T13:00:00.000Z",
    sourceAsOf: "2026-03-31",
    source: "PitchBook-NVCA Venture Monitor",
    sourceUrl: SOURCE_URLS.nvcaQ1,
    confidence: "confirmed",
  },
  {
    id: "q1-2026-ai",
    type: "capital",
    headline: "AI absorbs 88.8% of Q1 deal value",
    detail: "AI represented 42.5% of deal count; dollars are more concentrated than deals.",
    sector: "AI & ML",
    amountB: 237.27,
    observedAt: "2026-04-15T13:01:00.000Z",
    sourceAsOf: "2026-03-31",
    source: "PitchBook-NVCA Venture Monitor",
    sourceUrl: SOURCE_URLS.nvcaQ1,
    confidence: "confirmed",
  },
  {
    id: "macro-fed-june",
    type: "macro",
    headline: "Policy rate remains restrictive",
    detail: "Fed target upper bound: 3.75%. Treat this as macro context, not a causal signal by itself.",
    sector: "Macro",
    observedAt: "2026-06-23T12:00:00.000Z",
    sourceAsOf: "2026-06-23",
    source: "Federal Reserve via FRED",
    sourceUrl: SOURCE_URLS.fred,
    confidence: "confirmed",
  },
];

export const sourceLedger = [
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
