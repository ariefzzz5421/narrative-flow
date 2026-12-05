"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  Brain,
  Building2,
  CandlestickChart,
  Coins,
  Globe,
  History,
  Landmark,
  Layers,
  LayoutGrid,
  Menu,
  Newspaper,
  Trophy,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

type NavItem = { href: string; label: string; Icon: LucideIcon };
type NavGroup = { label: string; items: NavItem[] };

const GROUPS: NavGroup[] = [
  {
    label: "Platform",
    items: [
      { href: "/", label: "Overview", Icon: LayoutGrid },
      { href: "/current-year", label: "2026 Pulse", Icon: Activity },
      { href: "/news", label: "VC News", Icon: Newspaper },
      { href: "/global-venture", label: "Global Venture", Icon: Globe },
      { href: "/history", label: "20-Year History", Icon: History },
    ],
  },
  {
    label: "Capital Flows",
    items: [
      { href: "/sectors", label: "Sectors", Icon: Layers },
      { href: "/companies", label: "Companies", Icon: Building2 },
      { href: "/ai", label: "AI", Icon: Brain },
      { href: "/crypto", label: "Crypto", Icon: Coins },
      { href: "/stock", label: "Stock & Exits", Icon: CandlestickChart },
    ],
  },
  {
    label: "Players",
    items: [
      { href: "/firms", label: "Firms", Icon: Landmark },
      { href: "/vc-leaderboard", label: "VC Leaderboard", Icon: Trophy },
    ],
  },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function SidebarBody({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return (
    <>
      {GROUPS.map((group) => (
        <div className="side-group" key={group.label}>
          <p className="side-group-label">{group.label}</p>
          {group.items.map(({ href, label, Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              className={`side-item ${isActive(pathname, href) ? "is-active" : ""}`}
              aria-current={isActive(pathname, href) ? "page" : undefined}
            >
              <Icon size={16} aria-hidden="true" />
              <span>{label}</span>
            </Link>
          ))}
        </div>
      ))}
      <div className="side-theme">
        <span>Appearance</span>
        <ThemeToggle />
      </div>
      <div className="side-foot">
        <span>Data checked</span>
        <strong>28 Jul 2026</strong>
        <span>Research only · Not investment advice</span>
      </div>
    </>
  );
}

export function AppNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open ]);

  return (
    <>
      <header className="topbar">
        <div className="topbar-left">
          <button
            className="icon-button menu-button"
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open navigation"
          >
            <Menu size={18} aria-hidden="true" />
          </button>
          <Link className="brand" href="/" aria-label="Narrative Flow home">
            <Logo size={28} />
            <span className="brand-name">
              Narrative<strong>Flow</strong>
            </span>
          </Link>
        </div>
        <div className="topbar-right">
          <Link className="nav-signal" href="/current-year">
            <i /> 2026 signal desk
          </Link>
        </div>
      </header>

      <aside className="sidebar" aria-label="Primary">
        <SidebarBody pathname={pathname} />
      </aside>

      {open ? (
        <>
          <div className="drawer-backdrop" aria-hidden="true" onClick={() => setOpen(false)} />
          <aside className="drawer" aria-label="Navigation menu">
            <div className="drawer-head">
              <span className="brand-name">
                Narrative<strong>Flow</strong>
              </span>
              <button className="icon-button" type="button" onClick={() => setOpen(false)} aria-label="Close navigation">
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <SidebarBody pathname={pathname} onNavigate={() => setOpen(false)} />
          </aside>
        </>
      ) : null}
    </>
  );
}
