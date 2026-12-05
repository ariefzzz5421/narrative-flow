"use client";

import { motion } from "motion/react";

/**
 * Narrative Flow brand mark: three capital streams (sources) converge
 * through one node into a single outflow — the product in one glyph.
 * The animated variant doubles as the brand-derived preloader (v15 §5).
 */
export function Logo({
  size = 30,
  animated = false,
  className,
}: {
  size?: number;
  animated?: boolean;
  className?: string;
}) {
  const streams = [
    "M3 7 C 11 7, 15 16, 23 16",
    "M3 16 H23",
    "M3 25 C 11 25, 15 16, 23 16",
  ];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
      role="presentation"
    >
      {streams.map((d, i) =>
        animated ? (
          <motion.path
            key={d}
            d={d}
            stroke="var(--color-accent)"
            strokeWidth="2.2"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] }}
          />
        ) : (
          <path key={d} d={d} stroke="var(--color-accent)" strokeWidth="2.2" strokeLinecap="round" />
        ),
      )}
      {animated ? (
        <motion.path
          d="M23 16 H29"
          stroke="var(--color-accent-2)"
          strokeWidth="2.2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
        />
      ) : (
        <path d="M23 16 H29" stroke="var(--color-accent-2)" strokeWidth="2.2" strokeLinecap="round" />
      )}
      {animated ? (
        <motion.circle
          cx="23"
          cy="16"
          r="3"
          fill="var(--color-accent)"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "23px 16px" }}
        />
      ) : (
        <circle cx="23" cy="16" r="3" fill="var(--color-accent)" />
      )}
      <circle cx="3" cy="7" r="1.6" fill="var(--color-ink-3)" />
      <circle cx="3" cy="16" r="1.6" fill="var(--color-ink-3)" />
      <circle cx="3" cy="25" r="1.6" fill="var(--color-ink-3)" />
    </svg>
  );
}
