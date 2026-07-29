"use client";

import createGlobe, { type COBEOptions } from "cobe";
import { Move3D } from "lucide-react";
import { useEffect, useRef } from "react";

const markers = [
  { location: [40.7128, -74.006] as [number, number], size: 0.075, id: "new-york" },
  { location: [37.7749, -122.4194] as [number, number], size: 0.06, id: "san-francisco" },
  { location: [51.5072, -0.1276] as [number, number], size: 0.065, id: "london" },
  { location: [12.9716, 77.5946] as [number, number], size: 0.06, id: "bengaluru" },
  { location: [32.0853, 34.7818] as [number, number], size: 0.055, id: "tel-aviv" },
];

const arcs = [
  { from: markers[0].location, to: markers[2].location },
  { from: markers[1].location, to: markers[3].location },
  { from: markers[2].location, to: markers[4].location },
  { from: markers[3].location, to: markers[4].location },
];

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
    baseColor: [
      readNumber(styles, "--globe-base-r"),
      readNumber(styles, "--globe-base-g"),
      readNumber(styles, "--globe-base-b"),
    ],
    markerColor: [
      readNumber(styles, "--globe-marker-r"),
      readNumber(styles, "--globe-marker-g"),
      readNumber(styles, "--globe-marker-b"),
    ],
    glowColor: [
      readNumber(styles, "--globe-glow-r"),
      readNumber(styles, "--globe-glow-g"),
      readNumber(styles, "--globe-glow-b"),
    ],
    dark: readNumber(styles, "--globe-dark"),
    mapBrightness: readNumber(styles, "--globe-map-brightness"),
    mapBaseBrightness: readNumber(styles, "--globe-map-base-brightness"),
  };
}

export function CapitalGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sizeRef = useRef(640);
  const pointerRef = useRef<number | null>(null);
  const dragRef = useRef(0);
  const pausedRef = useRef(false);
  const themeRef = useRef<GlobeTheme | null>(null);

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

    const options = {
      devicePixelRatio: Math.min(window.devicePixelRatio, 2),
      width: sizeRef.current,
      height: sizeRef.current,
      phi,
      theta: 0.16,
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
      if (pointerRef.current === null && !pausedRef.current && !reducedMotion.matches) phi += 0.0024;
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
      frame = window.requestAnimationFrame(render);
    };
    frame = window.requestAnimationFrame(render);

    const pointerDown = (event: PointerEvent) => {
      pointerRef.current = event.clientX;
      lastPointer = event.clientX;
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
  }, []);

  return (
    <figure className="capital-globe">
      <canvas
        ref={canvasRef}
        tabIndex={0}
        aria-label="Interactive world globe showing capital hubs in the United States, United Kingdom, India, and Israel. Drag to rotate or use the left and right arrow keys."
      />
      <figcaption>
        <span><Move3D size={14} aria-hidden="true" /> Drag to rotate</span>
        <small>5 hubs · 4 capital corridors</small>
      </figcaption>
    </figure>
  );
}
