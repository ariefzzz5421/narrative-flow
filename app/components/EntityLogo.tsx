"use client";

import { useState } from "react";

/**
 * Official entity logo (v15 §5.4): local repo asset first, then the logo
 * served from the entity's own domain via Clearbit, and a clean monogram
 * if both fail — never a broken image.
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
    ...(domain ? [`https://logo.clearbit.com/${domain}?size=128`] : []),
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
        style={{ width: size, height: size, fontSize: size * 0.38 }}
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
