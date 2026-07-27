const iconAliases: Record<string, string> = {
  ai: "ai",
  "ai & ml": "ai",
  crypto: "crypto",
  blockchain: "crypto",
  software: "software",
  "commercial products & services": "software",
  "it hardware": "software",
  biotech: "biotech",
  "pharma & biotech": "biotech",
  "hc services & systems": "biotech",
  "hc devices & supplies": "biotech",
  climate: "climate",
  energy: "climate",
  fintech: "fintech",
  transportation: "mobility",
  mobility: "mobility",
  space: "space",
  "deep tech": "space",
};

export function SectorIcon({ sector, size = "md" }: { sector: string; size?: "sm" | "md" | "lg" }) {
  const icon = iconAliases[sector.toLowerCase()] ?? "software";
  return <span className={`sector-icon sector-icon-${icon} sector-icon-${size}`} aria-hidden="true" />;
}
