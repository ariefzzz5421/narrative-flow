"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

/**
 * Reactive kinetic numeral (v15 §6.3). Digit columns stay mounted for the
 * life of the component; a new value rolls each column by the shortest
 * continuous offset via springValue.set() inside useEffect — the component
 * is NEVER remounted with key={value}, so digits always spin to the new
 * figure when a chart bar, filter, or period changes.
 *
 * Props are plain serializable values (prefix / suffix / decimals) so the
 * counter can be rendered from Server Components.
 */
function DigitColumn({ digit }: { digit: number }) {
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 220, damping: 24, mass: 0.9 });
  const turnsRef = useRef(0);
  // Start from 0 so the mount effect rolls every column 0 -> digit on load;
  // initialising to `digit` would make the first delta 0 and freeze the
  // counter at $000 (the bug this fixes).
  const prevRef = useRef(0);
  const y = useTransform(spring, (v) => `${-v}em`);

  useEffect(() => {
    let delta = digit - prevRef.current;
    if (delta > 5) delta -= 10;
    else if (delta < -5) delta += 10;
    turnsRef.current += delta;
    prevRef.current = digit;
    // Re-base by whole cycles (strip repeats every 10) so the spring target
    // stays bounded without any visual jump.
    if (turnsRef.current >= 20) {
      turnsRef.current -= 10;
      mv.jump(mv.get() - 10);
    } else if (turnsRef.current < 0) {
      turnsRef.current += 10;
      mv.jump(mv.get() + 10);
    }
    mv.set(turnsRef.current);
  }, [digit, mv]);

  return (
    <span className="sc-column" aria-hidden="true">
      <motion.span className="sc-strip" style={{ y }}>
        {Array.from({ length: 30 }, (_, i) => (
          <span key={i} className="sc-glyph">
            {i % 10}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

export function SpeedCounter({
  value,
  prefix = "",
  suffix = "",
  decimals = 2,
  trim = true,
  className,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  /** trim=true drops trailing zeros (211 -> "211", 45.80 -> "45.8"). */
  trim?: boolean;
  className?: string;
}) {
  const num = value.toLocaleString("en-US", {
    minimumFractionDigits: trim ? 0 : decimals,
    maximumFractionDigits: decimals,
  });
  const text = `${prefix}${num}${suffix}`;
  return (
    <span className={`speed-counter ${className ?? ""}`} role="img" aria-label={text} title={text}>
      {text.split("").map((ch, i) =>
        ch >= "0" && ch <= "9" ? (
          <DigitColumn key={i} digit={Number(ch)} />
        ) : (
          <span key={i} className="sc-static" aria-hidden="true">
            {ch}
          </span>
        ),
      )}
    </span>
  );
}
