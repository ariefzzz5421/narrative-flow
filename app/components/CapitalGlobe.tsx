"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect, useRef } from "react";
import type { CountryFlow } from "../../data/narrative";

const fmtVal = (v: number) => (v >= 10 ? `$${Math.round(v)}B` : `$${v}B`);

/** ISO code -> flag emoji via regional indicator symbols. */
const flagOf = (code: string) =>
  code
    .toUpperCase()
    .replace(/./g, (ch) => String.fromCodePoint(127397 + ch.charCodeAt(0)));

type Focus = { code: string; seq: number } | null;

/**
 * Earth globe (MapLibre globe projection over Esri satellite imagery, the
 * same stack as Singgah's map): slowly auto-rotates, drag to spin, and
 * carries one ranked pin per country — flag, rank and VC value — anchored
 * to the hub's real coordinates. Selecting a pin eases the globe to it.
 */
export function CapitalGlobe({
  countries,
  selected,
  focus,
  onSelect,
}: {
  countries: CountryFlow[];
  selected: string | null;
  focus: Focus;
  onSelect: (code: string | null) => void;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<unknown>(null);
  const markersRef = useRef<Map<string, HTMLElement>>(new Map());
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;
  const selectedRef = useRef<string | null>(selected);
  selectedRef.current = selected;

  // --- init once ------------------------------------------------------------
  useEffect(() => {
    let cancelled = false;
    let raf = 0;
    (async () => {
      const maplibregl = await import("maplibre-gl");
      if (cancelled || !containerRef.current) return;
      const map = new maplibregl.Map({
        container: containerRef.current,
        style: {
          version: 8,
          sources: {
            satellite: {
              type: "raster",
              tiles: [
                "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
              ],
              tileSize: 256,
              attribution: "Imagery © Esri, Maxar, Earthstar Geographics",
            },
          },
          layers: [{ id: "satellite", type: "raster", source: "satellite" }],
          projection: { type: "globe" },
        },
        center: [-30, 24],
        zoom: 1.45,
        minZoom: 1.45,
        maxZoom: 1.45,
        attributionControl: { compact: true },
        dragRotate: false,
        pitchWithRotate: false,
        touchPitch: false,
      });
      mapRef.current = map;
      map.scrollZoom.disable();
      map.doubleClickZoom.disable();
      map.touchZoomRotate.disable();
      map.boxZoom.disable();
      map.keyboard.disable();
      try {
        map.setSky({
          "sky-color": "#0a1526",
          "horizon-color": "#9db8d6",
          "fog-color": "#0a1526",
          "sky-horizon-blend": 0.6,
          "horizon-fog-blend": 0.6,
          "fog-ground-blend": 0.4,
          "atmosphere-blend": [
            "interpolate",
            ["linear"],
            ["zoom"],
            0,
            1,
            4,
            0,
          ] as never,
        });
      } catch {
        /* sky is decorative; older builds skip it */
      }

      // Ranked pins as map markers — MapLibre anchors them to the sphere.
      countries.forEach((c, i) => {
        const el = document.createElement("button");
        el.type = "button";
        el.className = "globe-pin";
        el.setAttribute(
          "aria-label",
          `#${i + 1} ${c.country}: $${c.valueUsdB}B of venture funding in ${c.year}`,
        );
        el.innerHTML = `<span class="globe-pin-flag" aria-hidden="true">${flagOf(c.code)}</span><b>#${i + 1}</b><span class="globe-pin-name">${c.shortName}</span><em>${fmtVal(c.valueUsdB)}</em>`;
        el.addEventListener("click", (ev) => {
          ev.stopPropagation();
          onSelectRef.current(selectedRef.current === c.code ? null : c.code);
        });
        new maplibregl.Marker({ element: el, anchor: "bottom" })
          .setLngLat([c.lng, c.lat])
          .addTo(map);
        markersRef.current.set(c.code, el);
      });

      // Gentle auto-rotation while nothing is selected and nobody is dragging.
      let interacting = false;
      let idleTimer = 0;
      map.on("mousedown", () => {
        interacting = true;
      });
      map.on("touchstart", () => {
        interacting = true;
      });
      const release = () => {
        window.clearTimeout(idleTimer);
        idleTimer = window.setTimeout(() => {
          interacting = false;
        }, 2400);
      };
      map.on("mouseup", release);
      map.on("touchend", release);
      const spin = () => {
        if (!interacting && !selectedRef.current) {
          const center = map.getCenter();
          center.lng -= 0.028;
          map.setCenter(center);
        }
        raf = requestAnimationFrame(spin);
      };
      raf = requestAnimationFrame(spin);
    })().catch(() => {
      /* WebGL unavailable: the ranked board below still carries the data. */
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      const map = mapRef.current as { remove?: () => void } | null;
      map?.remove?.();
      mapRef.current = null;
      markersRef.current.clear();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // --- selected pin highlight ------------------------------------------------
  useEffect(() => {
    markersRef.current.forEach((el, code) => {
      el.classList.toggle("is-selected", code === selected);
    });
  }, [selected]);

  // --- ease to the focused country -------------------------------------------
  useEffect(() => {
    if (!focus) return;
    const country = countries.find((c) => c.code === focus.code);
    const map = mapRef.current as { easeTo?: (o: object) => void } | null;
    if (!country || !map?.easeTo) return;
    map.easeTo({ center: [country.lng, country.lat], duration: 1500, essential: true });
  }, [focus, countries]);

  return (
    <figure className="globe-figure">
      <div
        ref={containerRef}
        className="globe-stage globe-map"
        role="img"
        aria-label="Satellite Earth globe with ranked venture capital pins by country. Drag to rotate, or pick a country from the board."
      />
    </figure>
  );
}
