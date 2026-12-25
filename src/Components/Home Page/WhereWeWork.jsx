import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { FaCheck, FaMapMarkerAlt, FaTimes } from "react-icons/fa";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

/* =====================================================
   SETUP
   npm install leaflet
===================================================== */

const GEOJSON_URL = `${import.meta.env.BASE_URL}maps/afghanistan-provinces.geojson`;

// Free CARTO basemap. No API key required.
const TILE_URL =
  "https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png";

const TILE_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>';

const EASE = [0.22, 1, 0.36, 1];

const COLORS = {
  covered: "#087B5A",
  uncovered: "#64748B",
  border: "#0B3D2E",
  hover: "#F97316",
  selected: "#062F23",
};

/* =====================================================
   PROVINCE DATA
===================================================== */

const PROVINCE_ROWS = [
  ["badakhshan", "Badakhshan", "بدخشان", "8.2M m²"],
  ["badghis", "Badghis", "بادغیس", "7.6M m²"],
  ["baghlan", "Baghlan", "بغلان", "11.4M m²"],
  ["balkh", "Balkh", "بلخ", "13.8M m²"],
  ["bamyan", "Bamyan", "بامیان", "5.1M m²"],
  ["daykundi", "Daykundi", "دایکندی", "—"],
  ["farah", "Farah", "فراه", "10.3M m²"],
  ["faryab", "Faryab", "فاریاب", "9.7M m²"],
  ["ghazni", "Ghazni", "غزنی", "12.1M m²"],
  ["ghor", "Ghor", "غور", "—"],
  ["helmand", "Helmand", "هلمند", "21.6M m²"],
  ["herat", "Herat", "هرات", "18.9M m²"],
  ["jowzjan", "Jowzjan", "جوزجان", "6.8M m²"],
  ["kabul", "Kabul", "کابل", "7.4M m²"],
  ["kandahar", "Kandahar", "کندهار", "19.5M m²"],
  ["kapisa", "Kapisa", "کاپیسا", "3.2M m²"],
  ["khost", "Khost", "خوست", "8.6M m²"],
  ["kunar", "Kunar", "کنر", "7.1M m²"],
  ["kunduz", "Kunduz", "کندز", "10.8M m²"],
  ["laghman", "Laghman", "لغمان", "5.9M m²"],
  ["logar", "Logar", "لوگر", "4.7M m²"],
  ["nangarhar", "Nangarhar", "ننگرهار", "16.2M m²"],
  ["nimroz", "Nimroz", "نیمروز", "9.1M m²"],
  ["nuristan", "Nuristan", "نورستان", "2.8M m²"],
  ["paktia", "Paktia", "پکتیا", "8.9M m²"],
  ["paktika", "Paktika", "پکتیکا", "10.7M m²"],
  ["panjshir", "Panjshir", "پنجشیر", "2.1M m²"],
  ["parwan", "Parwan", "پروان", "4.5M m²"],
  ["samangan", "Samangan", "سمنگان", "6.3M m²"],
  ["sar-e-pol", "Sar-e Pol", "سرپل", "7.9M m²"],
  ["takhar", "Takhar", "تخار", "9.4M m²"],
  ["uruzgan", "Uruzgan", "ارزگان", "8.1M m²"],
  ["wardak", "Maidan Wardak", "میدان وردک", "6.7M m²"],
  ["zabul", "Zabul", "زابل", "8.8M m²"],
];

const UNCOVERED_IDS = new Set(["daykundi", "ghor"]);

const PROVINCES = PROVINCE_ROWS.map(([id, name, nameFa, areasCleared]) => ({
  id,
  name,
  nameFa,
  areasCleared,
  dafaWork: !UNCOVERED_IDS.has(id),
}));

const PROVINCE_BY_ID = new Map(
  PROVINCES.map((province) => [province.id, province]),
);

const PROVINCES_SORTED = [...PROVINCES].sort((a, b) =>
  a.name.localeCompare(b.name),
);

const COVERED_COUNT = PROVINCES.filter((province) => province.dafaWork).length;

/* =====================================================
   GEOJSON NAME MATCHING
===================================================== */

const NAME_KEYS = [
  "name",
  "NAME",
  "Name",
  "NAME_1",
  "Name_1",
  "name_1",
  "name_en",
  "NAME_EN",
  "Name_EN",
  "province",
  "PROVINCE",
  "Province",
  "province_name",
  "PROVINCE_NAME",
  "shapeName",
  "ShapeName",
  "shapeName_en",
  "ShapeName_EN",
  "admin1Name",
  "admin1",
  "region",
  "Region",
  "label",
  "LABEL",
  "nl_name",
  "NL_NAME",
  "varname_1",
  "VARNAME_1",
];

const normalizeName = (name = "") =>
  String(name)
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’'`]/g, "")
    .replace(/province|wilayat|ولایت/g, "")
    .replace(/[-_]/g, " ")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

const compactName = (name = "") => normalizeName(name).replace(/\s+/g, "");

const ALIASES = {
  badakshan: "badakhshan",
  badahkshan: "badakhshan",
  badgis: "badghis",
  baglan: "baghlan",
  bamian: "bamyan",
  bamiyan: "bamyan",
  daikundi: "daykundi",
  daikondi: "daykundi",
  daykandi: "daykundi",
  fariab: "faryab",
  ghazna: "ghazni",
  gour: "ghor",
  ghur: "ghor",
  hilmand: "helmand",
  helmnd: "helmand",
  hirat: "herat",
  jawzjan: "jowzjan",
  jozjan: "jowzjan",
  kandhar: "kandahar",
  qandahar: "kandahar",
  konar: "kunar",
  qunduz: "kunduz",
  lagman: "laghman",
  loghar: "logar",
  nangrahar: "nangarhar",
  nimruz: "nimroz",
  nooristan: "nuristan",
  paktya: "paktia",
  paktiya: "paktia",
  paktyah: "paktia",
  paktyka: "paktika",
  paktiqa: "paktika",
  panjsher: "panjshir",
  panjsheer: "panjshir",
  parvan: "parwan",
  sarepol: "sar-e-pol",
  sarepul: "sar-e-pol",
  saripol: "sar-e-pol",
  saripul: "sar-e-pol",
  sarpol: "sar-e-pol",
  sarpul: "sar-e-pol",
  oruzgan: "uruzgan",
  urzgan: "uruzgan",
  maidanwardak: "wardak",
  maidan: "wardak",
};

function matchProvinceName(name) {
  const normalized = normalizeName(name);
  const compact = compactName(name);

  if (!compact) return null;

  if (compact.includes("wardak")) {
    return PROVINCE_BY_ID.get("wardak");
  }

  const aliasId = ALIASES[normalized] || ALIASES[compact];

  if (aliasId) {
    return PROVINCE_BY_ID.get(aliasId) || null;
  }

  return (
    PROVINCES.find(
      (province) =>
        normalizeName(province.id) === normalized ||
        normalizeName(province.name) === normalized ||
        compactName(province.name) === compact,
    ) || null
  );
}

function matchFeature(feature) {
  const props = feature?.properties || {};

  const names = NAME_KEYS.map((key) => props[key]).filter(
    (value) => typeof value === "string" && value.trim(),
  );

  for (const name of names) {
    const province = matchProvinceName(name);

    if (province) {
      return { label: names[0], province };
    }
  }

  for (const value of Object.values(props)) {
    if (typeof value !== "string") continue;

    const province = matchProvinceName(value);

    if (province) {
      return {
        label: names[0] || province.name,
        province,
      };
    }
  }

  return {
    label: names[0] || "",
    province: null,
  };
}

/* =====================================================
   MAP HELPERS
===================================================== */

const escapeHtml = (text = "") =>
  String(text).replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character],
  );

// Area-weighted centre of the largest polygon.
function featureCentroid(feature) {
  const geometry = feature?.geometry;

  if (!geometry) return null;

  const polygons =
    geometry.type === "Polygon"
      ? [geometry.coordinates]
      : geometry.type === "MultiPolygon"
        ? geometry.coordinates
        : [];

  let best = null;
  let bestArea = 0;

  for (const polygon of polygons) {
    const ring = polygon[0];

    if (!ring || ring.length < 3) continue;

    let area = 0;
    let cx = 0;
    let cy = 0;

    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [x1, y1] = ring[j];
      const [x2, y2] = ring[i];

      const factor = x1 * y2 - x2 * y1;

      area += factor;
      cx += (x1 + x2) * factor;
      cy += (y1 + y2) * factor;
    }

    area /= 2;

    if (!area || Math.abs(area) <= bestArea) continue;

    bestArea = Math.abs(area);

    best = [cx / (6 * area), cy / (6 * area)];
  }

  return best;
}

const layerStyle = (shape, isHovered, isSelected) => ({
  fillColor: shape.covered ? COLORS.covered : COLORS.uncovered,

  fillOpacity: shape.covered
    ? isHovered
      ? 0.72
      : isSelected
        ? 0.62
        : 0.5
    : isHovered
      ? 0.38
      : isSelected
        ? 0.3
        : 0.18,

  color: isHovered
    ? COLORS.hover
    : isSelected
      ? COLORS.selected
      : COLORS.border,

  weight: isHovered ? 2.6 : isSelected ? 3 : 1,

  opacity: 1,
});

// Permanent bilingual labels.
const labelHtml = (shape) =>
  `<div class="dafa-label-inner">
    <span class="dafa-label-en">
      ${escapeHtml(shape.name)}
    </span>
    ${
      shape.nameFa
        ? `<span class="dafa-label-fa" lang="fa" dir="rtl">
            ${escapeHtml(shape.nameFa)}
          </span>`
        : ""
    }
  </div>`;

/* =====================================================
   MAP CSS
===================================================== */

const MAP_CSS = `
.dafa-map .leaflet-container {
  background: #FFFFFF;
  font-family: inherit;
}

.dafa-map .leaflet-control-zoom {
  border: 0;
  box-shadow: 0 4px 14px rgba(0,0,0,.15);
}

.dafa-map .leaflet-control-zoom a {
  color: #0B3D2E;
}

.dafa-map .leaflet-control-attribution {
  font-size: 10px;
  background: rgba(255,255,255,.85);
}

.dafa-label {
  background: none;
  border: 0;
  pointer-events: none;
}

.dafa-label-inner {
  position: absolute;
  left: 0;
  top: 0;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
  white-space: nowrap;
  line-height: 1.15;
  color: #0B2A20;
  text-shadow:
    0 0 3px #fff,
    0 0 3px #fff,
    0 0 2px #fff,
    0 0 2px #fff;
}

.dafa-label-en {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.dafa-label-fa {
  font-size: 11px;
  font-weight: 600;
  font-family: Vazirmatn, "Noto Naskh Arabic",
    "Noto Sans Arabic", Tahoma, sans-serif;
}
`;

/* =====================================================
   SMALL UI COMPONENTS
===================================================== */

function SectionShell({ label, children }) {
  return (
    <section
      aria-label={label}
      className="bg-[#F7FBF8] py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-12">
        {children}
      </div>
    </section>
  );
}

function StatCard({ value, label }) {
  return (
    <div className="rounded-xl border border-[#0B3D2E]/10 bg-white p-4 shadow-[0_5px_18px_rgba(15,23,42,0.04)] sm:rounded-2xl sm:p-5">
      <p className="text-2xl font-extrabold tracking-[-0.04em] text-[#0B3D2E] sm:text-3xl">
        {value}
      </p>

      <p className="mt-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-500">
        {label}
      </p>
    </div>
  );
}

function LegendItem({ color, label, outline = false }) {
  return (
    <div className="flex items-center gap-2">
      <span
        aria-hidden="true"
        className="h-2.5 w-2.5 rounded-sm"
        style={
          outline
            ? {
                border: `2px solid ${color}`,
                backgroundColor: "transparent",
              }
            : {
                backgroundColor: color,
                opacity: 0.85,
              }
        }
      />

      <span className="text-[10px] font-semibold text-slate-700">{label}</span>
    </div>
  );
}

function ProvinceDetails({ active, canClear, onClear, reduceMotion }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      {active ? (
        <motion.div
          key={active.id}
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{
            duration: reduceMotion ? 0 : 0.2,
          }}
          className="mt-5"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="text-2xl font-extrabold leading-tight tracking-[-0.03em] text-white">
                {active.name}
              </h3>

              {active.nameFa && (
                <p
                  lang="fa"
                  dir="rtl"
                  className="mt-1 text-left text-xl font-semibold text-[#A7F3D0]"
                >
                  {active.nameFa}
                </p>
              )}
            </div>

            {canClear && (
              <button
                type="button"
                onClick={onClear}
                aria-label="Clear selected province"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors duration-300 hover:border-white/30 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 focus-visible:ring-offset-[#082F24]"
              >
                <FaTimes size={10} />
              </button>
            )}
          </div>

          {active.province?.dafaWork ? (
            <div className="mt-6">
              <div className="flex items-center gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#A7F3D0]/10">
                  <FaCheck className="text-[#A7F3D0]" size={9} />
                </div>

                <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#A7F3D0]">
                  DAFA coverage
                </span>
              </div>

              <p className="mt-4 text-3xl font-extrabold tracking-[-0.04em] text-white">
                {active.province.areasCleared || "—"}
              </p>

              <p className="mt-1 text-xs text-white/60">
                Area cleared in this province
              </p>
            </div>
          ) : (
            <div className="mt-6">
              <div
                aria-hidden="true"
                className="h-[2px] w-7 rounded-full bg-[#F97316]"
              />

              <p className="mt-4 text-sm leading-6 text-white/65">
                No current DAFA coverage is recorded for this province.
              </p>
            </div>
          )}
        </motion.div>
      ) : (
        <motion.div
          key="empty"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.2,
          }}
          className="mt-6"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/45">
            <FaMapMarkerAlt size={13} />
          </div>

          <p className="mt-4 max-w-[210px] text-sm leading-6 text-white/60">
            Hover over or select a province to explore its coverage.
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* =====================================================
   MAIN COMPONENT
===================================================== */

export default function WhereWeWork() {
  const reduceMotion = useReducedMotion();

  const [geoData, setGeoData] = useState(null);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  const [hoveredId, setHoveredId] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const boundsRef = useRef(null);
  const entriesRef = useRef([]);
  const labelsRef = useRef([]);

  /* ---------- LOAD GEOJSON ---------- */

  useEffect(() => {
    const controller = new AbortController();

    setGeoData(null);
    setError(null);

    fetch(GEOJSON_URL, {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Could not load map (${response.status}).`);
        }

        return response.json().catch(() => {
          throw new Error("The map file is not valid JSON.");
        });
      })
      .then(setGeoData)
      .catch((err) => {
        if (err.name === "AbortError") return;

        console.error("GeoJSON error:", err);

        setError(err.message || "Could not load the map.");
      });

    return () => controller.abort();
  }, [reloadKey]);

  /* ---------- MATCH GEOJSON FEATURES ---------- */

  const mapData = useMemo(() => {
    if (!geoData) return null;

    const features =
      geoData.type === "FeatureCollection" && Array.isArray(geoData.features)
        ? geoData.features
        : geoData.type === "Feature"
          ? [geoData]
          : [];

    if (!features.length) return null;

    const shapeByFeature = new Map();

    const shapes = features.map((feature, index) => {
      const { label, province } = matchFeature(feature);

      const name = province?.name || label || `Province ${index + 1}`;

      const shape = {
        key: `${province?.id ?? name}-${index}`,
        id: province?.id ?? name,
        name,
        nameFa: province?.nameFa || "",
        province,
        covered: Boolean(province?.dafaWork),
      };

      shapeByFeature.set(feature, shape);

      return shape;
    });

    return {
      shapes,
      shapeByFeature,
      collection: {
        type: "FeatureCollection",
        features,
      },
    };
  }, [geoData]);

  /* ---------- DEVELOPMENT WARNINGS ---------- */

  useEffect(() => {
    if (!mapData || !import.meta.env.DEV) return;

    const unmatched = mapData.shapes
      .filter((shape) => !shape.province)
      .map((shape) => shape.name);

    if (unmatched.length) {
      console.warn("[WhereWeWork] Unmatched GeoJSON provinces:", unmatched);
    }
  }, [mapData]);

  /* ---------- UPDATE LABEL VISIBILITY ---------- */

  const updateLabels = () => {
    const map = mapRef.current;

    if (!map) return;

    labelsRef.current.forEach(({ shape, marker, bounds }) => {
      const element = marker.getElement();

      if (!element) return;

      const southWest = map.latLngToContainerPoint(bounds.getSouthWest());

      const northEast = map.latLngToContainerPoint(bounds.getNorthEast());

      const boxW = Math.abs(northEast.x - southWest.x);

      const boxH = Math.abs(southWest.y - northEast.y);

      const textW = Math.max(
        shape.name.length * 5.6,
        shape.nameFa ? shape.nameFa.length * 5.8 : 0,
      );

      const textH = shape.nameFa ? 28 : 15;

      element.style.display =
        boxW >= textW * 0.85 && boxH >= textH ? "" : "none";
    });
  };

  /* ---------- BUILD LEAFLET MAP ---------- */

  useEffect(() => {
    if (!mapData || !containerRef.current) return;

    const map = L.map(containerRef.current, {
      zoomControl: false,
      zoomSnap: 0.25,
      zoomDelta: 0.5,
      scrollWheelZoom: false,
      dragging: !L.Browser.mobile,
      zoomAnimation: !reduceMotion,
      fadeAnimation: !reduceMotion,
      markerZoomAnimation: !reduceMotion,
    });

    mapRef.current = map;

    L.control
      .zoom({
        position: "topright",
      })
      .addTo(map);

    // White/light basemap without labels.
    L.tileLayer(TILE_URL, {
      attribution: TILE_ATTRIBUTION,
      subdomains: "abcd",
      maxZoom: 12,
    }).addTo(map);

    const entries = [];

    const geoLayer = L.geoJSON(mapData.collection, {
      style: (feature) =>
        layerStyle(mapData.shapeByFeature.get(feature), false, false),

      onEachFeature: (feature, layer) => {
        const shape = mapData.shapeByFeature.get(feature);

        entries.push({
          shape,
          layer,
          feature,
        });

        layer.on({
          mouseover: () => setHoveredId(shape.id),

          mouseout: () => setHoveredId(null),

          click: () =>
            setSelectedId((current) =>
              current === shape.id ? null : shape.id,
            ),
        });
      },
    }).addTo(map);

    entriesRef.current = entries;

    /* ---------- BILINGUAL MAP LABELS ---------- */

    const labelGroup = L.layerGroup().addTo(map);

    labelsRef.current = entries.map(({ shape, layer, feature }) => {
      const center = featureCentroid(feature);

      const latlng = center
        ? L.latLng(center[1], center[0])
        : layer.getBounds().getCenter();

      const marker = L.marker(latlng, {
        interactive: false,
        keyboard: false,

        icon: L.divIcon({
          className: "dafa-label",
          html: labelHtml(shape),
          iconSize: [0, 0],
        }),
      }).addTo(labelGroup);

      return {
        shape,
        marker,
        bounds: layer.getBounds(),
      };
    });

    /* ---------- MAP BOUNDS ---------- */

    const bounds = geoLayer.getBounds();

    boundsRef.current = bounds;

    map.fitBounds(bounds, {
      padding: [20, 20],
      animate: false,
    });

    map.setMinZoom(map.getZoom() - 1);
    map.setMaxBounds(bounds.pad(0.4));

    /* ---------- MAP INTERACTIONS ---------- */

    map.on("click", () => {
      map.scrollWheelZoom.enable();
    });

    map.on("mouseout", () => {
      map.scrollWheelZoom.disable();
    });

    map.on("zoomend moveend", updateLabels);

    updateLabels();

    /* ---------- RESPONSIVE MAP ---------- */

    const observer = new ResizeObserver(() => {
      map.invalidateSize();
      updateLabels();
    });

    observer.observe(containerRef.current);

    /* ---------- CLEANUP ---------- */

    return () => {
      observer.disconnect();

      map.remove();

      mapRef.current = null;
      entriesRef.current = [];
      labelsRef.current = [];
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mapData, reduceMotion]);

  /* ---------- RESTYLE PROVINCES ---------- */

  useEffect(() => {
    entriesRef.current.forEach(({ shape, layer }) => {
      layer.setStyle(
        layerStyle(shape, shape.id === hoveredId, shape.id === selectedId),
      );
    });

    entriesRef.current.forEach(({ shape, layer }) => {
      if (shape.id === selectedId) {
        layer.bringToFront();
      }
    });

    entriesRef.current.forEach(({ shape, layer }) => {
      if (shape.id === hoveredId) {
        layer.bringToFront();
      }
    });
  }, [hoveredId, selectedId, mapData]);

  /* ---------- ACTIONS ---------- */

  const animate = !reduceMotion;

  const selectFromList = (id) => {
    setHoveredId(null);
    setSelectedId(id || null);

    const map = mapRef.current;

    if (!map) return;

    const layers = entriesRef.current.filter((entry) => entry.shape.id === id);

    if (!layers.length) return;

    const bounds = L.latLngBounds([]);

    layers.forEach(({ layer }) => {
      bounds.extend(layer.getBounds());
    });

    map.fitBounds(bounds, {
      padding: [40, 40],
      maxZoom: 8,
      animate,
    });
  };

  const resetView = () => {
    setHoveredId(null);
    setSelectedId(null);

    if (mapRef.current && boundsRef.current) {
      mapRef.current.fitBounds(boundsRef.current, {
        padding: [20, 20],
        animate,
      });
    }
  };

  const activeId = hoveredId ?? selectedId;

  const activeShape =
    activeId == null
      ? null
      : mapData?.shapes.find((shape) => shape.id === activeId) || null;

  /* ---------- LOADING ---------- */

  if (!geoData && !error) {
    return (
      <SectionShell label="Where We Work">
        <div
          role="status"
          className="flex min-h-[300px] items-center justify-center rounded-2xl border border-[#0B3D2E]/10 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.05)] sm:rounded-3xl"
        >
          <div className="text-center">
            <div
              aria-hidden="true"
              className="mx-auto h-9 w-9 animate-spin rounded-full border-[3px] border-[#0B3D2E]/10 border-t-[#0B3D2E] motion-reduce:animate-none"
            />

            <p className="mt-4 text-sm font-medium text-slate-500">
              Loading coverage map…
            </p>
          </div>
        </div>
      </SectionShell>
    );
  }

  /* ---------- ERROR ---------- */

  const failure =
    error || (!mapData ? "The map file contains no provinces." : null);

  if (failure) {
    return (
      <SectionShell label="Where We Work">
        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-white p-8 text-center sm:rounded-3xl"
        >
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-600">
            <FaTimes size={14} />
          </div>

          <p className="mt-4 font-bold text-red-700">
            The Afghanistan map could not be loaded.
          </p>

          <p className="mt-2 text-sm text-red-600">{failure}</p>

          <button
            type="button"
            onClick={() => setReloadKey((key) => key + 1)}
            className="mt-5 inline-flex min-h-[40px] items-center rounded-lg bg-[#0B3D2E] px-5 text-sm font-bold text-white transition-colors duration-300 hover:bg-[#0A5A42] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
          >
            Try again
          </button>
        </div>
      </SectionShell>
    );
  }

  /* ---------- MAIN SECTION ---------- */

  return (
    <section
      aria-labelledby="where-we-work-title"
      className="relative overflow-hidden bg-[#F7FBF8] py-10 sm:py-12 lg:py-14"
    >
      <style>{MAP_CSS}</style>

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* HEADER */}

        <motion.div
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.55,
            ease: EASE,
          }}
          className="mb-8 sm:mb-9 lg:mb-10"
        >
          <div className="mb-3 flex items-center justify-center gap-3">
            <span
              aria-hidden="true"
              className="h-[2px] w-8 rounded-full bg-[#F97316] sm:w-10"
            />

            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#0B3D2E] sm:text-xs sm:tracking-[0.22em]">
              Where We Work
            </span>

            <span
              aria-hidden="true"
              className="h-[2px] w-8 rounded-full bg-[#F97316] sm:w-10"
            />
          </div>

          <h2
            id="where-we-work-title"
            className="text-center text-2xl font-extrabold leading-[1.1] tracking-[-0.035em] text-[#0F172A] sm:text-3xl lg:text-[2.7rem]"
          >
            Creating Safer Communities Across Afghanistan
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
            Explore where DAFA works and discover the geographic impact of our
            humanitarian mine-action activities.
          </p>
        </motion.div>

        {/* IMPACT SUMMARY */}

        <div className="mb-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          <StatCard
            value={`${COVERED_COUNT} of ${PROVINCES.length}`}
            label="Provinces covered"
          />

          <StatCard value="Afghanistan" label="Countrywide focus" />

          <div className="col-span-2 rounded-xl border border-[#F97316]/20 bg-[#FFF8F3] p-4 sm:rounded-2xl sm:p-5 lg:col-span-1">
            <p className="text-sm font-extrabold text-[#0B3D2E] sm:text-base">
              Interactive coverage
            </p>

            <p className="mt-1.5 text-xs leading-5 text-slate-600">
              Hover or select a province to explore its information.
            </p>
          </div>
        </div>

        {/* MAP + PROVINCE DETAILS */}

        <motion.div
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.1,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
            ease: EASE,
          }}
          className="overflow-hidden rounded-2xl border border-[#0B3D2E]/10 bg-[#0B3D2E] shadow-[0_16px_45px_rgba(15,23,42,0.10)] sm:rounded-3xl"
        >
          <div className="grid lg:grid-cols-[minmax(0,1fr)_300px]">
            {/* MAP */}

            <div className="dafa-map relative isolate min-h-[440px] overflow-hidden sm:min-h-[520px] lg:min-h-[620px]">
              {/* Leaflet map container */}

              <div
                ref={containerRef}
                className="absolute inset-0 isolate z-0"
                role="region"
                aria-label="Map of DAFA coverage across Afghanistan. Use the province list beside the map for keyboard access."
              />

              {/* MAP TITLE */}

              <div className="pointer-events-none absolute left-4 top-4 z-10 sm:left-5 sm:top-5">
                <span className="inline-flex items-center gap-2 rounded-lg border border-[#0B3D2E]/10 bg-white/90 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#0B3D2E] shadow-sm backdrop-blur-sm">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#F97316]"
                  />
                  Afghanistan coverage
                </span>
              </div>

              {/* LEGEND */}

              <div className="pointer-events-none absolute bottom-7 left-4 z-10 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-lg border border-[#0B3D2E]/10 bg-white/90 px-3 py-2.5 shadow-sm backdrop-blur-sm sm:left-5 sm:px-4">
                <LegendItem color={COLORS.covered} label="Covered" />

                <LegendItem
                  color={COLORS.uncovered}
                  label="No current coverage"
                />

                <LegendItem color={COLORS.hover} label="Hover" outline />

                <LegendItem color={COLORS.selected} label="Selected" outline />
              </div>
            </div>

            {/* PROVINCE INFORMATION */}

            <aside className="border-t border-white/10 bg-[#082F24] p-5 sm:p-7 lg:border-l lg:border-t-0">
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#F97316]"
                />

                <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/60">
                  Province details
                </span>
              </div>

              {/* SELECTED PROVINCE */}

              <div aria-live="polite">
                <ProvinceDetails
                  active={activeShape}
                  canClear={
                    selectedId != null && activeShape?.id === selectedId
                  }
                  onClear={() => setSelectedId(null)}
                  reduceMotion={reduceMotion}
                />
              </div>

              {/* PROVINCE SELECT */}

              <div className="mt-7">
                <label
                  htmlFor="province-select"
                  className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/60"
                >
                  Find a province
                </label>

                <select
                  id="province-select"
                  value={PROVINCE_BY_ID.has(selectedId) ? selectedId : ""}
                  onChange={(event) => selectFromList(event.target.value)}
                  className="mt-2 w-full rounded-lg border border-white/15 bg-[#0B3D2E] px-3 py-2.5 text-sm font-medium text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
                >
                  <option value="">All of Afghanistan</option>

                  {PROVINCES_SORTED.map((province) => (
                    <option key={province.id} value={province.id}>
                      {province.name} — {province.nameFa}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={resetView}
                  className="mt-2 text-xs font-semibold text-white/70 underline-offset-4 transition-colors hover:text-white hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
                >
                  Reset map view
                </button>
              </div>

              {/* COVERAGE SUMMARY */}

              <div className="mt-7 border-t border-white/10 pt-5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[0.13em] text-white/55">
                    Provinces covered
                  </span>

                  <span className="text-sm font-extrabold text-white">
                    {COVERED_COUNT} of {PROVINCES.length}
                  </span>
                </div>
              </div>
            </aside>
          </div>
        </motion.div>

        {/* MAP INSTRUCTIONS */}

        <p className="mt-3 text-center text-[11px] font-medium text-slate-500">
          <span className="lg:hidden">
            Tap a province to view its coverage. Use two fingers to move the
            map.
          </span>

          <span className="hidden lg:inline">
            Click the map, then scroll to zoom. Zoom in to see labels for
            smaller provinces.
          </span>
        </p>
      </div>
    </section>
  );
}

// No API key requirement. behind title i meant remove chnage color of it
