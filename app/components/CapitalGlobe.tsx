"use client";

import createGlobe, { type COBEOptions } from "cobe";
import { useEffect, useRef } from "react";
import type { CountryFlow } from "../../data/narrative";

const THETA = 0.16;
/** Sphere radius as a fraction of canvas size — calibrated against cobe's render. */
const RADIUS = 0.435;

type GlobeTheme = {
  baseColor: [number, number, number];
  markerColor: [number, number, number];
  glowColor: [number, number, number];
  dark: number;
  mapBrightness: number;
  mapBaseBrightness: number;
};

function readNumber(styles: CSSStyleDeclaration, token: string) {
  return Number.parseFloat(styles.getPropertyValue(token)) || 0;
}

function readTheme(): GlobeTheme {
  const styles = getComputedStyle(document.documentElement);
  return {
    baseColor: [readNumber(styles, "--globe-base-r"), readNumber(styles, "--globe-base-g"), readNumber(styles, "--globe-base-b")],
    markerColor: [readNumber(styles, "--globe-marker-r"), readNumber(styles, "--globe-marker-g"), readNumber(styles, "--globe-marker-b")],
    glowColor: [readNumber(styles, "--globe-glow-r"), readNumber(styles, "--globe-glow-g"), readNumber(styles, "--globe-glow-b")],
    dark: readNumber(styles, "--globe-dark"),
    mapBrightness: readNumber(styles, "--globe-map-brightness"),
    mapBaseBrightness: readNumber(styles, "--globe-map-base-brightness"),
  };
}

/** Project a lat/lng to canvas pixels for the HTML pins, mirroring cobe's rotation. */
function project(lat: number, lng: number, phi: number, size: number) {
  const latR = (lat * Math.PI) / 180;
  const lngR = (lng * Math.PI) / 180;
  const x3 = Math.cos(latR) * Math.sin(lngR - phi);
  const y3 = Math.sin(latR);
  const z3 = Math.cos(latR) * Math.cos(lngR - phi);
  const y2 = y3 * Math.cos(THETA) - z3 * Math.sin(THETA);
  const z2 = y3 * Math.sin(THETA) + z3 * Math.cos(THETA);
  return { x: (0.5 + x3 * RADIUS) * size, y: (0.5 - y2 * RADIUS) * size, z: z2 };
}

const fmtVal = (v: number) => (v >= 10 ? `$${Math.round(v)}B` : `$${v}B`);

/** ISO code -> flag emoji via regional indicator symbols. */
const flagOf = (code: string) =>
  code
    .toUpperCase()
    .replace(/./g, (ch) => String.fromCodePoint(127397 + ch.charCodeAt(0)));

export function CapitalGlobe({
  countries,
  selected,
  focus,
  onSelect,
}: {
  countries: CountryFlow[];
  selected: string | null;
  focus: { code: string; seq: number } | null;
  onSelect: (code: string | null) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sizeRef = useRef(640);
  const pointerRef = useRef<number | null>(null);
  const dragRef = useRef(0);
  const pausedRef = useRef(false);
  const themeRef = useRef<GlobeTheme | null>(null);
  const pinRefs = useRef(new Map<string, HTMLButtonElement>());
  const selectedRef = useRef<string | null>(selected);
  const focusRef = useRef<{ lngRad: number } | null>(null);
  selectedRef.current = selected;

  useEffect(() => {
    if (!focus) return;
    const country = countries.find((c) => c.code === focus.code);
    if (country) focusRef.current = { lngRad: (country.lng * Math.PI) / 180 };
  }, [focus, countries]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    themeRef.current = readTheme();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let phi = -1.57;
    let lastPointer = 0;

    const resize = new ResizeObserver(([entry]) => {
      sizeRef.current = Math.max(280, Math.floor(entry.contentRect.width));
    });
    resize.observe(canvas);

    const refreshTheme = () => {
      themeRef.current = readTheme();
    };
    window.addEventListener("narrative-theme-change", refreshTheme);

    const byCode = new Map(countries.map((c) => [c.code, c]));
    const markers = countries.map((c) => ({
      location: [c.lat, c.lng] as [number, number],
      size: 0.028 + 0.06 * Math.sqrt(c.valueUsdB / 320),
      id: c.code.toLowerCase(),
    }));
    const arcPairs: [string, string][] = [
      ["US", "GB"],
      ["US", "CN"],
      ["US", "IN"],
      ["US", "SG"],
      ["GB", "IL"],
    ];
    const arcs = arcPairs
      .filter(([a, b]) => byCode.has(a) && byCode.has(b))
      .map(([a, b]) => ({
        from: [byCode.get(a)!.lat, byCode.get(a)!.lng] as [number, number],
        to: [byCode.get(b)!.lat, byCode.get(b)!.lng] as [number, number],
      }));

    const options = {
      devicePixelRatio: Math.min(window.devicePixelRatio, 2),
      width: sizeRef.current,
      height: sizeRef.current,
      phi,
      theta: THETA,
      dark: themeRef.current.dark,
      diffuse: 1.25,
      scale: 1.08,
      mapSamples: 16000,
      mapBrightness: themeRef.current.mapBrightness,
      mapBaseBrightness: themeRef.current.mapBaseBrightness,
      baseColor: themeRef.current.baseColor,
      markerColor: themeRef.current.markerColor,
      glowColor: themeRef.current.glowColor,
      opacity: 0.96,
      offset: [0, 0] as [number, number],
      markers,
      arcs,
      arcColor: themeRef.current.markerColor,
      arcWidth: 0.62,
      arcHeight: 0.2,
      markerElevation: 0.03,
    } satisfies COBEOptions;

    const globe = createGlobe(canvas, options);
    let frame = 0;
    let renderedSize = sizeRef.current;
    const render = () => {
      // Focus animation: ease the total rotation toward the target longitude.
      if (focusRef.current) {
        const total = phi + dragRef.current;
        let delta = focusRef.current.lngRad - total;
        delta = Math.atan2(Math.sin(delta), Math.cos(delta));
        dragRef.current += delta * 0.075;
        if (Math.abs(delta) < 0.004) focusRef.current = null;
      } else if (pointerRef.current === null && !pausedRef.current && !selectedRef.current && !reducedMotion.matches) {
        phi += 0.0024;
      }
      const theme = themeRef.current ?? readTheme();
      const state: Partial<COBEOptions> = {
        phi: phi + dragRef.current,
        baseColor: theme.baseColor,
        markerColor: theme.markerColor,
        glowColor: theme.glowColor,
        arcColor: theme.markerColor,
        dark: theme.dark,
        mapBrightness: theme.mapBrightness,
        mapBaseBrightness: theme.mapBaseBrightness,
      };
      if (renderedSize !== sizeRef.current) {
        renderedSize = sizeRef.current;
        state.width = renderedSize;
        state.height = renderedSize;
      }
      globe.update(state);

      // Position the HTML pins.
      const totalPhi = phi + dragRef.current;
      const size = sizeRef.current;
      for (const c of countries) {
        const el = pinRefs.current.get(c.code);
        if (!el) continue;
        const p = project(c.lat, c.lng, totalPhi, size);
        const visible = p.z > 0.03;
        el.style.transform = `translate(-50%, -118%) translate(${p.x}px, ${p.y}px)`;
        el.style.opacity = visible ? String(Math.min(1, Math.max(0.25, p.z * 1.6))) : "0";
        el.style.pointerEvents = visible ? "auto" : "none";
        el.style.zIndex = String(10 + Math.round(p.z * 10));
      }

      frame = window.requestAnimationFrame(render);
    };
    frame = window.requestAnimationFrame(render);

    const pointerDown = (event: PointerEvent) => {
      pointerRef.current = event.clientX;
      lastPointer = event.clientX;
      focusRef.current = null;
      canvas.setPointerCapture(event.pointerId);
      canvas.dataset.dragging = "true";
    };
    const pointerMove = (event: PointerEvent) => {
      if (pointerRef.current === null) return;
      const delta = event.clientX - lastPointer;
      dragRef.current += delta / 180;
      lastPointer = event.clientX;
    };
    const pointerUp = (event: PointerEvent) => {
      pointerRef.current = null;
      canvas.dataset.dragging = "false";
      if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
    };
    const keyDown = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      dragRef.current += event.key === "ArrowLeft" ? -0.18 : 0.18;
    };
    const pause = () => {
      pausedRef.current = true;
    };
    const resume = () => {
      pausedRef.current = false;
    };

    canvas.addEventListener("pointerenter", pause);
    canvas.addEventListener("pointerleave", resume);
    canvas.addEventListener("focus", pause);
    canvas.addEventListener("blur", resume);
    canvas.addEventListener("pointerdown", pointerDown);
    canvas.addEventListener("pointermove", pointerMove);
    canvas.addEventListener("pointerup", pointerUp);
    canvas.addEventListener("pointercancel", pointerUp);
    canvas.addEventListener("keydown", keyDown);

    return () => {
      window.cancelAnimationFrame(frame);
      globe.destroy();
      resize.disconnect();
      window.removeEventListener("narrative-theme-change", refreshTheme);
      canvas.removeEventListener("pointerenter", pause);
      canvas.removeEventListener("pointerleave", resume);
      canvas.removeEventListener("focus", pause);
      canvas.removeEventListener("blur", resume);
      canvas.removeEventListener("pointerdown", pointerDown);
      canvas.removeEventListener("pointermove", pointerMove);
      canvas.removeEventListener("pointerup", pointerUp);
      canvas.removeEventListener("pointercancel", pointerUp);
      canvas.removeEventListener("keydown", keyDown);
    };
  }, [countries]);

  return (
    <figure className="capital-globe">
      <div className="globe-stage">
        <canvas
          ref={canvasRef}
          tabIndex={0}
          aria-label="Interactive world globe with ranked venture capital pins by country. Drag to rotate or use the left and right arrow keys."
        />
        {countries.map((c, i) => (
          <button
            key={c.code}
            type="button"
            ref={(el) => {
              if (el) pinRefs.current.set(c.code, el);
              else pinRefs.current.delete(c.code);
            }}
            className={`globe-pin ${selected === c.code ? "is-selected" : ""}`}
            onClick={() => onSelect(selected === c.code ? null : c.code)}
            aria-label={`Rank ${i + 1}: ${c.country}, $${c.valueUsdB}B venture funding in ${c.year}`}
          >
            <span className="globe-pin-flag" aria-hidden="true">
              {flagOf(c.code)}
            </span>
            <b>#{i + 1}</b>
            <span className="globe-pin-name">{c.shortName}</span>
            <em>{fmtVal(c.valueUsdB)}</em>
          </button>
        ))}
      </div>
    </figure>
  );
}
