"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

const sectors = [
  { href: "/stock", label: "Stock", detail: "VC-backed exits and IPO handoff" },
  { href: "/crypto", label: "Crypto", detail: "Startup funding and category flow" },
  { href: "/ai", label: "AI", detail: "Capital concentration and checkpoints" },
];

const research = [
  { href: "/history", label: "20-year history" },
  { href: "/current-year", label: "2026 pulse" },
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
      <nav className="desktop-nav" aria-label="Primary navigation">
        <Link className={pathname === "/" ? "is-current" : undefined} href="/">Overview</Link>
        <button type="button" className="sector-trigger" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="sector-panel">
          Sectors <ChevronDown size={14} aria-hidden="true" />
        </button>
        {research.map((item) => <Link className={pathname === item.href ? "is-current" : undefined} href={item.href} key={item.href}>{item.label}</Link>)}
      </nav>
      <div className="nav-tools">
        <ThemeToggle />
        <button className="menu-toggle" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="sector-panel" aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
        </button>
      </div>
      {open ? (
        <div className="sector-panel" id="sector-panel">
          <div className="sector-panel-intro"><span>Research desk</span><strong>Where is private capital moving?</strong><p>Separate source sets keep overlapping markets from being added into a misleading total.</p></div>
          <div className="sector-links">
            {sectors.map((item, index) => (
              <Link href={item.href} key={item.href} onClick={() => setOpen(false)}><span>0{index + 1}</span><strong>{item.label}</strong><small>{item.detail}</small></Link>
            ))}
            <div className="mobile-research-links">{research.map((item) => <Link href={item.href} key={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}</div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
