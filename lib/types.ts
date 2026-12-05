export type Confidence = "confirmed" | "provisional" | "replay";

export type AnnualFlow = {
  year: number;
  globalDealValueB: number | null;
  usDealValueB: number;
  usDealCount: number;
  macroRegime: string;
  narrative: string;
};

export type SectorFlow = {
  sector: string;
  valueB: number;
  color: string;
};

export type LiveFlowEvent = {
  id: string;
  type: "capital" | "macro" | "source";
  headline: string;
  detail: string;
  sector: string;
  amountB?: number;
  observedAt: string;
  sourceAsOf: string;
  source: string;
  sourceUrl: string;
  confidence: Confidence;
};
