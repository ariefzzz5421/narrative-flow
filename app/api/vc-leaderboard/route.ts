import { NextResponse } from "next/server";
import {
  CALPERS_PERFORMANCE_URL,
  vcFirms,
  vcLeaderboardAsOf,
  vcLeaderboardMethodology,
} from "../../../data/vc-leaderboard";

export const revalidate = 86400;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const sort = searchParams.get("sort") ?? "aum";
  const sector = searchParams.get("sector")?.trim().toLowerCase();

  const filtered = sector
    ? vcFirms.filter((firm) =>
        firm.investments.some((investment) =>
          investment.sector.toLowerCase().includes(sector),
        ),
      )
    : [...vcFirms];

  filtered.sort((a, b) => {
    if (sort === "irr") {
      return (b.performance.netIrrPct ?? -Infinity) - (a.performance.netIrrPct ?? -Infinity);
    }
    if (sort === "multiple") {
      return (b.performance.multipleX ?? -Infinity) - (a.performance.multipleX ?? -Infinity);
    }
    return b.aumB - a.aumB;
  });

  return NextResponse.json(
    {
      asOf: vcLeaderboardAsOf,
      currency: "USD",
      free: true,
      updateCadence: "Daily cache; underlying official sources update periodically.",
      sourcePolicy:
        "Official firm disclosures and portfolios, plus the free public CalPERS private-equity performance table. No paid API and no invented values.",
      performanceSource: CALPERS_PERFORMANCE_URL,
      methodology: vcLeaderboardMethodology,
      query: { sort, sector: sector ?? null },
      count: filtered.length,
      firms: filtered,
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
      },
    },
  );
}
