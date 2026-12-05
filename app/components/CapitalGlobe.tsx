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

type FlyTo = { code: string; seq: number } | null;

/**
 * Chip offsets (px) for dense clusters: a dot marks the hub exactly, the
 * chip floats clear of its neighbours — Europe especially (UK/NL/DE/FR
 * hubs sit ~100 km apart at globe scale).
 */
const CHIP_OFFSETS: Record<string, [number, number]> = {
  GB: [-24, -18],
  NL: [34, -34],
  DE: [42, -6],
  FR: [-38, -30],
  IL: [14, -16],
  SG: [20, -20],
  JP: [16, -12],
  KR: [-16, -18],
  AE: [-18, -14],
  IN: [4, -14],
};

/**
 * Earth globe (MapLibre globe projection over Esri satellite imagery, the
 * same stack as Singgah's map): slowly auto-rotates, drag to spin. The 16
 * tracked countries are tinted on the sphere itself; a dot marks each hub
 * and a ranked pin — flag, rank, VC value — floats beside it. Picking a
 * country flies the globe to it (flyTo prop), Singgah-flyover style.
 */
export function CapitalGlobe({
  countries,
  selected,
  flyTo,
  onSelect,
}: {
  countries: CountryFlow[];
  selected: string | null;
  flyTo: FlyTo;
  onSelect: (code: string) => void;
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
        maxZoom: 3.2,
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

      // Territory tint ("arsir") for the 16 tracked countries + a stronger
      // highlight for the selected one.
      map.on("load", () => {
        try {
          map.addSource("countries", { type: "geojson", data: "/countries-highlight.geojson" });
          map.addLayer({
            id: "country-fill",
            type: "fill",
            source: "countries",
            paint: { "fill-color": "#2fbf71", "fill-opacity": 0.16 },
          });
          map.addLayer({
            id: "country-line",
            type: "line",
            source: "countries",
            paint: { "line-color": "#2fbf71", "line-width": 1.1, "line-opacity": 0.55 },
          });
          map.addLayer({
            id: "country-fill-selected",
            type: "fill",
            source: "countries",
            filter: ["==", ["get", "code"], ""],
            paint: { "fill-color": "#2fbf71", "fill-opacity": 0.38 },
          });
          map.addLayer({
            id: "country-line-selected",
            type: "line",
            source: "countries",
            filter: ["==", ["get", "code"], ""],
            paint: { "line-color": "#7ce8ae", "line-width": 2, "line-opacity": 0.95 },
          });
        } catch {
          /* highlight is decorative; pins still carry the data */
        }
      });

      // Hub dots + ranked pins.
      countries.forEach((c, i) => {
        const dot = document.createElement("span");
        dot.className = "globe-dot";
        dot.setAttribute("aria-hidden", "true");
        new maplibregl.Marker({ element: dot, anchor: "center" }).setLngLat([c.lng, c.lat]).addTo(map);

        const el = document.createElement("button");
        el.type = "button";
        el.className = "globe-pin";
        el.setAttribute(
          "aria-label",
          `#${i + 1} ${c.country}: $${c.valueUsdB}B of venture funding in ${c.year}. Open its briefing.`,
        );
        el.innerHTML = `<span class="globe-pin-flag" aria-hidden="true">${flagOf(c.code)}</span><b>#${i + 1}</b><span class="globe-pin-name">${c.shortName}</span><em>${fmtVal(c.valueUsdB)}</em>`;
        el.addEventListener("click", (ev) => {
          ev.stopPropagation();
          onSelectRef.current(c.code);
        });
        new maplibregl.Marker({
          element: el,
          anchor: "bottom",
          offset: CHIP_OFFSETS[c.code] ?? [0, -10],
        })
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

  // --- selected pin + territory highlight ------------------------------------
  useEffect(() => {
    markersRef.current.forEach((el, code) => {
      el.classList.toggle("is-selected", code === selected);
    });
    const map = mapRef.current as {
      setFilter?: (layer: string, filter: unknown) => void;
    } | null;
    try {
      map?.setFilter?.("country-fill-selected", ["==", ["get", "code"], selected ?? ""]);
      map?.setFilter?.("country-line-selected", ["==", ["get", "code"], selected ?? ""]);
    } catch {
      /* layers may not exist yet on first paint */
    }
  }, [selected]);

  // --- fly to the picked country ----------------------------------------------
  useEffect(() => {
    if (!flyTo) return;
    const country = countries.find((c) => c.code === flyTo.code);
    const map = mapRef.current as { flyTo?: (o: object) => void } | null;
    if (!country || !map?.flyTo) return;
    map.flyTo({
      center: [country.lng, country.lat],
      zoom: 2.35,
      duration: 1900,
      curve: 1.35,
      essential: true,
    });
  }, [flyTo, countries]);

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
