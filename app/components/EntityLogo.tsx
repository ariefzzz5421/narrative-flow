"use client";

import { useState } from "react";

/**
 * Official entity logo (v15 §5.4): local repo asset first, then the brand
 * favicon served for the entity's own domain (DuckDuckGo icons, then the
 * Google favicon service), and a clean monogram if all fail — never a
 * broken image.
 */
export function EntityLogo({
  name,
  domain,
  localSrc,
  size = 34,
}: {
  name: string;
  domain?: string;
  localSrc?: string;
  size?: number;
}) {
  const [stage, setStage] = useState(0);
  const sources = [
    ...(localSrc ? [localSrc] : []),
    ...(domain
      ? [
          `https://icons.duckduckgo.com/ip3/${domain}.ico`,
          `https://www.google.com/s2/favicons?domain=${domain}&sz=128`,
        ]
      : []),
  ];
  const initials = name
    .replace(/[()]/g, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  if (stage >= sources.length) {
    return (
      <span
        className="entity-logo is-monogram"
        style={{ width: size, height: size, fontSize: Math.max(8, size * 0.4) }}
        aria-hidden="true"
      >
        {initials}
      </span>
    );
  }
  return (
    <span className="entity-logo" style={{ width: size, height: size }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={sources[stage]}
        alt={`${name} logo`}
        width={size}
        height={size}
        loading="lazy"
        onError={() => setStage((s) => s + 1)}
      />
    </span>
  );
}
