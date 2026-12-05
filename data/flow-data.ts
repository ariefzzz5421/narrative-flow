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
  sp500: "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html",
  sp500Official: "https://www.spglobal.com/spdji/en/indices/equity/sp-500/",
  sp500MarketCap:
    "https://www.spglobal.com/spdji/en/commentary/article/us-equities-market-attributes",
  coinMetrics: "https://docs.coinmetrics.io/api/v4/",
  coinMetricsMarketCap:
    "https://gitbook-docs.coinmetrics.io/network-data/network-data-overview/market/market-capitalization",
  kpmgGlobal:
    "https://kpmg.com/xx/en/media/press-releases/2026/01/global-vc-investment-surges-to-138-billion-in-q4-25.html",
  fedGfc:
    "https://www.federalreservehistory.org/essays/great-recession-and-its-aftermath",
  bankOfEnglandBrexit:
    "https://www.bankofengland.co.uk/news/2016/june/eu-referendum-your-questions-answered",
  whoPandemic:
    "https://www.who.int/news-room/speeches/item/who-director-general-s-opening-remarks-at-the-media-briefing-on-covid-19---11-march-2020",
  fedHikes:
    "https://www.federalreserve.gov/newsevents/pressreleases/monetary20220316a.htm",
  fdicSvb: "https://www.fdic.gov/news/press-releases/2023/pr23019.html",
} as const;

const regimes = {
  dotcomPeak: ["Dot-com peak", "Internet mania"],
  dotcomBust: ["Dot-com bust", "IPO window shut"],
  bottoming: ["Bust bottoming out", "Funds downsize"],
  trough: ["The trough", "Software + biotech"],
  recoveryEarly: ["Cautious recovery", "Exits reopen"],
  lateStageTilt: ["Late-stage tilt", "Later-stage dollars"],
  crisis: ["Credit contraction", "Financial system"],
  recovery: ["ZIRP recovery", "Cloud + mobile"],
  scale: ["Late-cycle expansion", "SaaS + platform"],
  pandemic: ["Zero-rate surge", "Remote + digital"],
  reset: ["Rate shock", "Efficiency + deep tech"],
  concentration: ["Mega-round concentration", "AI infrastructure"],
} as const;

function regimeFor(year: number) {
  if (year === 2000) return regimes.dotcomPeak;
  if (year === 2001) return regimes.dotcomBust;
  if (year === 2002) return regimes.bottoming;
  if (year === 2003) return regimes.trough;
  if (year === 2004) return regimes.recoveryEarly;
  if (year === 2005) return regimes.lateStageTilt;
  if (year <= 2009) return regimes.crisis;
  if (year <= 2014) return regimes.recovery;
  if (year <= 2019) return regimes.scale;
  if (year <= 2021) return regimes.pandemic;
  if (year <= 2023) return regimes.reset;
  return regimes.concentration;
}

const annualRaw = [
  // 2000-2005: US on the PwC/NVCA MoneyTree basis (Federal Reserve tabulation,
  // Oct 2007). No consistent global VC-only series exists for this era, so
  // global stays null rather than blending in buyout-inclusive PE totals.
  [2000, null, 104.23, 7905],
  [2001, null, 40.54, 4478],
  [2002, null, 21.76, 3083],
  [2003, null, 19.63, 2895],
  [2004, null, 22.03, 3031],
  [2005, null, 22.64, 3100],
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

function decimalYear(isoDate: string) {
  const date = new Date(isoDate);
  const year = date.getUTCFullYear();
  const start = Date.UTC(year, 0, 1);
  const end = Date.UTC(year + 1, 0, 1);
  return Number((year + (date.getTime() - start) / (end - start)).toFixed(4));
}

export const globalEvents = [
  {
    year: 2008,
    occurredAt: "2008-09-15",
    timelineX: decimalYear("2008-09-15"),
    dateLabel: "15 Sep 2008",
    timeLabel: "Date confirmed · time not standardized",
    precision: "date",
    code: "GFC",
    title: "Lehman files for bankruptcy",
    detail: "Lehman Brothers’ bankruptcy became a defining escalation of the global financial crisis.",
    sourceUrl: SOURCE_URLS.fedGfc,
  },
  {
    year: 2016,
    occurredAt: "2016-06-23",
    timelineX: decimalYear("2016-06-23"),
    dateLabel: "23 Jun 2016",
    timeLabel: "Referendum day · event spans the voting period",
    precision: "date",
    code: "BREXIT",
    title: "UK votes to leave the EU",
    detail: "The referendum added a new period of policy and market uncertainty.",
    sourceUrl: SOURCE_URLS.bankOfEnglandBrexit,
  },
  {
    year: 2020,
    occurredAt: "2020-03-11",
    timelineX: decimalYear("2020-03-11"),
    dateLabel: "11 Mar 2020",
    timeLabel: "Date confirmed · briefing page has no UTC timestamp",
    precision: "date",
    code: "COVID",
    title: "WHO characterizes COVID-19 as a pandemic",
    detail: "WHO’s media briefing marked the pandemic characterization; emergency policy easing followed.",
    sourceUrl: SOURCE_URLS.whoPandemic,
  },
  {
    year: 2022,
    occurredAt: "2022-03-16T18:00:00Z",
    timelineX: decimalYear("2022-03-16T18:00:00Z"),
    dateLabel: "16 Mar 2022",
    timeLabel: "14:00 ET · 18:00 UTC",
    precision: "minute",
    code: "HIKES",
    title: "Federal Reserve starts hiking cycle",
    detail: "The FOMC raised the target range by 25 basis points as inflation stayed elevated.",
    sourceUrl: SOURCE_URLS.fedHikes,
  },
  {
    year: 2023,
    occurredAt: "2023-03-10",
    timelineX: decimalYear("2023-03-10"),
    dateLabel: "10 Mar 2023",
    timeLabel: "Date confirmed · closure notice has no UTC timestamp",
    precision: "date",
    code: "SVB",
    title: "Silicon Valley Bank is closed",
    detail: "SVB was closed on 10 March 2023 and the FDIC was appointed receiver.",
    sourceUrl: SOURCE_URLS.fdicSvb,
  },
] as const;

const sp500YearEndRaw = [
  [2006, 1418.3], [2007, 1468.36], [2008, 903.25], [2009, 1115.1],
  [2010, 1257.64], [2011, 1257.6], [2012, 1426.19], [2013, 1848.36],
  [2014, 2058.9], [2015, 2043.9], [2016, 2238.83], [2017, 2673.61],
  [2018, 2506.85], [2019, 3230.78], [2020, 3756.07], [2021, 4766.18],
  [2022, 3839.5], [2023, 4769.8], [2024, 5881.63], [2025, 6845.5],
] as const;

const sp500Base = sp500YearEndRaw[0][1];
export const sp500Reference = sp500YearEndRaw.map(([year, value]) => ({
  year,
  value,
  indexed: Number(((value / sp500Base) * 100).toFixed(1)),
}));

const btcYearEndRaw = [
  [2010, 0.3], [2011, 4.71], [2012, 13.55], [2013, 729.56],
  [2014, 320.66], [2015, 429.68], [2016, 968.97], [2017, 13921.48],
  [2018, 3687.2], [2019, 7167.4], [2020, 29022.67], [2021, 46355.12],
  [2022, 16524.22], [2023, 42217.16], [2024, 93389.73], [2025, 87516.98],
] as const;

export const btcReference = btcYearEndRaw.map(([year, value]) => ({ year, value }));

export const marketCapSnapshots = {
  asOf: "31 Dec 2025",
  sp500T: 58.438,
  bitcoinT: 1.7476878978360682,
} as const;

export const globalRegionalQ42025 = [
  { region: "Americas", valueB: 95.1, share: 68.9 },
  { region: "Asia", valueB: 21.4, share: 15.5 },
  { region: "Europe", valueB: 21.1, share: 15.3 },
] as const;

export const globalVentureFirms = [
  {
    name: "Sequoia Capital",
    logoPath: "/vc-logos/global/sequoia.png",
    logoSourceUrl: "https://sequoiacap.com/",
    footprint: "US · Europe",
    focus: "AI, enterprise, consumer, fintech, deep tech",
    examples: "Anthropic · Stripe · SpaceX",
    url: "https://sequoiacap.com/our-companies/",
  },
  {
    name: "Andreessen Horowitz",
    logoPath: "/vc-logos/global/a16z.png",
    logoSourceUrl: "https://a16z.com/",
    footprint: "US · global portfolio",
    focus: "AI, enterprise, consumer, bio, crypto, fintech",
    examples: "Databricks · Coinbase · GitHub",
    url: "https://a16z.com/investments/",
  },
  {
    name: "Accel",
    logoPath: "/vc-logos/global/accel.png",
    logoSourceUrl: "https://www.accel.com/",
    footprint: "US · Europe · India",
    focus: "Enterprise software, security, consumer, fintech",
    examples: "Slack · Spotify · Flipkart",
    url: "https://www.accel.com/companies",
  },
  {
    name: "General Catalyst",
    logoPath: "/vc-logos/global/general-catalyst.png",
    logoSourceUrl: "https://www.generalcatalyst.com/",
    footprint: "US · Europe · India",
    focus: "Applied AI, healthcare, climate, resilience",
    examples: "Airbnb · Stripe · Anduril",
    url: "https://www.generalcatalyst.com/portfolio",
  },
  {
    name: "Lightspeed",
    logoPath: "/vc-logos/global/lightspeed.svg",
    logoSourceUrl: "https://lsvp.com/",
    footprint: "US · Europe · India · Southeast Asia",
    focus: "Enterprise, consumer, fintech, health",
    examples: "Affirm · Rubrik · Mulesoft",
    url: "https://lsvp.com/portfolio/",
  },
  {
    name: "Index Ventures",
    logoPath: "/vc-logos/global/index-ventures.svg",
    logoSourceUrl: "https://www.indexventures.com/",
    footprint: "US · Europe",
    focus: "AI, SaaS, fintech, gaming, security",
    examples: "Figma · Revolut · Discord",
    url: "https://www.indexventures.com/companies/",
  },
  {
    name: "Bessemer Venture Partners",
    logoPath: "/vc-logos/global/bessemer.svg",
    logoSourceUrl: "https://www.bvp.com/",
    footprint: "US · Europe · India · Israel",
    focus: "Cloud, fintech, healthcare, cybersecurity",
    examples: "Shopify · Twilio · Toast",
    url: "https://www.bvp.com/portfolio",
  },
  {
    name: "SoftBank Vision Fund",
    logoPath: "/vc-logos/global/softbank.png",
    logoSourceUrl: "https://group.softbank/en/segments/svf",
    footprint: "Global growth",
    focus: "AI, fintech, commerce, logistics",
    examples: "Coupang · Grab · ByteDance",
    url: "https://group.softbank/en/vision-fund/portfolio",
  },
] as const;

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
  { company: "CoreWeave", sector: "AI / cloud", exitValueB: 17.1, logoPath: "/company-logos/coreweave.png", logoSourceUrl: "https://www.coreweave.com/" },
  { company: "Figma", sector: "Design software", exitValueB: 15.7, logoPath: "/company-logos/figma.svg", logoSourceUrl: "https://www.figma.com/" },
  { company: "Chime", sector: "Fintech", exitValueB: 9.1, logoPath: "/company-logos/chime.svg", logoSourceUrl: "https://www.chime.com/" },
  { company: "BETA Technologies", sector: "Electric aviation", exitValueB: 6.6, logoPath: "/company-logos/beta-technologies.svg", logoSourceUrl: "https://beta.team/" },
  { company: "Circle", sector: "Crypto", exitValueB: 6.4, logoPath: "/company-logos/circle.svg", logoSourceUrl: "https://www.circle.com/pressroom/" },
  { company: "Netskope", sector: "Cybersecurity", exitValueB: 6.4, logoPath: "/company-logos/netskope.svg", logoSourceUrl: "https://www.netskope.com/" },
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
