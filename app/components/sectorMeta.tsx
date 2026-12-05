import {
  Brain,
  Bot,
  Coins,
  HeartPulse,
  Landmark,
  Layers,
  Leaf,
  Rocket,
  Server,
  ShieldCheck,
  ShoppingBag,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

/** Semantic icon + accent colour per sector slug (v15 §5.3). */
export const SECTOR_META: Record<string, { label: string; color: string; Icon: LucideIcon }> = {
  ai: { label: "Artificial Intelligence", color: "#8b7cff", Icon: Brain },
  fintech: { label: "Fintech", color: "#34d399", Icon: Wallet },
  health: { label: "Healthcare & Biotech", color: "#fb7185", Icon: HeartPulse },
  crypto: { label: "Crypto / Web3", color: "#f5b544", Icon: Coins },
  climate: { label: "Climate Tech", color: "#4ade80", Icon: Leaf },
  defense: { label: "Defense Tech", color: "#38bdf8", Icon: Rocket },
  cybersecurity: { label: "Cybersecurity", color: "#22d3ee", Icon: ShieldCheck },
  robotics: { label: "Robotics", color: "#fb923c", Icon: Bot },
  ecommerce: { label: "E-commerce", color: "#f472b6", Icon: ShoppingBag },
  saas: { label: "Enterprise SaaS", color: "#60a5fa", Icon: Server },
  consumer: { label: "Consumer", color: "#facc71", Icon: Users },
  other: { label: "Other", color: "#9ca3af", Icon: Layers },
};

export function sectorMeta(slug: string) {
  return SECTOR_META[slug] ?? { label: slug, color: "#9ca3af", Icon: Landmark };
}
