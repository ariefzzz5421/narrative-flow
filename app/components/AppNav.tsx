"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

const destinations = [
  { href: "/vc-leaderboard", label: "VC leaderboard", detail: "AUM, selected LP performance and portfolios" },
  { href: "/global-venture", label: "Global venture", detail: "Firms, regions, events and market references" },
  { href: "/stock", label: "Stock", detail: "VC-backed exits and IPO handoff" },
  { href: "/crypto", label: "Crypto", detail: "Startup funding and category flow" },
  { href: "/ai", label: "AI", detail: "Capital concentration and checkpoints" },
  { href: "/history", label: "20-year history", detail: "Annual capital cycle and regime map" },
  { href: "/current-year", label: "2026 pulse", detail: "WebSocket feed and current macro condition" },
];

export function AppNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  return (
    <header className="site-nav">
      <Link className="wordmark" href="/" aria-label="Narrative Flow home">NARRATIVE<span>/FLOW</span></Link>
      <Link className="nav-signal" href="/current-year"><i /> 2026 signal desk</Link>
      <div className="nav-tools">
        <ThemeToggle />
        <button className="menu-toggle" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="sector-panel" aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}<span>{open ? "Close" : "Explore"}</span>
        </button>
      </div>
      {open ? (
        <>
          <div className="nav-backdrop" aria-hidden="true" onClick={() => setOpen(false)} />
          <div className="sector-panel" id="sector-panel">
            <div className="sector-panel-intro"><span>Research routes</span><strong>Follow the allocation.</strong><p>Choose a market or time horizon. Every route keeps its source universe and period visible.</p></div>
            <nav className="sector-links" aria-label="Research routes">
              {destinations.map((item, index) => (
                <Link className={pathname === item.href ? "is-current" : undefined} href={item.href} key={item.href} onClick={() => setOpen(false)}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span><strong>{item.label}</strong><small>{item.detail}</small></span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              ))}
            </nav>
          </div>
        </>
      ) : null}
    </header>
  );
}
