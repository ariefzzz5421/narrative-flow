"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Command, Search, X } from "lucide-react";

const destinations = [
  { href: "/", label: "Flow map", detail: "Latest confirmed allocation map" },
  { href: "/history", label: "20-year history", detail: "US and global VC from 2006-2025" },
  { href: "/current-year", label: "2026 pulse", detail: "Current-year macro and live feed" },
];

export function AppNav() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const filtered = useMemo(
    () =>
      destinations.filter((item) =>
        `${item.label} ${item.detail}`.toLowerCase().includes(query.toLowerCase()),
      ),
    [query],
  );
  const closePalette = () => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
      if (event.key === "Escape") {
        setOpen(false);
        setQuery("");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (open) window.setTimeout(() => inputRef.current?.focus(), 0);
  }, [open]);

  return (
    <>
      <header className="site-nav">
        <Link className="wordmark" href="/" aria-label="Narrative Flow home">
          NARRATIVE<span>/FLOW</span>
        </Link>
        <button
          className="command-trigger"
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={open}
        >
          <Search size={15} aria-hidden="true" />
          <span>Navigate research</span>
          <kbd><Command size={12} aria-hidden="true" />K</kbd>
        </button>
        <Link className="nav-current" href="/current-year">
          2026 pulse <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </header>

      {open ? (
        <div className="command-backdrop" role="presentation" onMouseDown={closePalette}>
          <section
            className="command-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Navigate Narrative Flow"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="command-input-row">
              <Search size={18} aria-hidden="true" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => { setQuery(event.target.value); setActiveIndex(0); }}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown") {
                    event.preventDefault();
                    setActiveIndex((value) => Math.min(value + 1, filtered.length - 1));
                  }
                  if (event.key === "ArrowUp") {
                    event.preventDefault();
                    setActiveIndex((value) => Math.max(value - 1, 0));
                  }
                  if (event.key === "Enter" && filtered[activeIndex]) {
                    window.location.href = filtered[activeIndex].href;
                  }
                }}
                placeholder="Search routes"
                aria-label="Search routes"
                aria-controls="route-results"
                aria-activedescendant={filtered[activeIndex] ? `route-${activeIndex}` : undefined}
              />
              <button className="icon-button" type="button" onClick={closePalette} aria-label="Close navigation">
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <div className="command-results" id="route-results">
              {filtered.length ? filtered.map((item, index) => (
                <Link id={`route-${index}`} className={index === activeIndex ? "is-active" : undefined} key={item.href} href={item.href} onClick={closePalette}>
                  <span>{item.label}</span>
                  <small>{item.detail}</small>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              )) : (
                <p className="command-empty">No route matches that search.</p>
              )}
            </div>
          </section>
        </div>
      ) : null}
    </>
  );
}
