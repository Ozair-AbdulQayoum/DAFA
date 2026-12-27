import { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useReducedMotion,
} from "framer-motion";
import { FaCheck, FaMapMarkerAlt, FaTimes } from "react-icons/fa";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

/* =====================================================
   CONFIGURATION
===================================================== */

const GEOJSON_URL = `${import.meta.env.BASE_URL}maps/afghanistan-provinces.geojson`;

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
   TRANSLATIONS
===================================================== */

const TRANSLATIONS = {
  en: {
    sectionLabel: "Where We Work",
    title: "Creating Safer Communities Across Afghanistan",
    description:
      "Explore where DAFA works and discover the geographic impact of our humanitarian mine-action activities.",
    loading: "Loading coverage map...",
    mapError: "The Afghanistan map could not be loaded.",
    invalidMap: "The map file contains no provinces.",
    tryAgain: "Try again",
    provincesCovered: "Provinces covered",
    countrywide: "Countrywide focus",
    country: "Afghanistan",
    interactive: "Interactive coverage",
    interactiveDescription:
      "Hover over or select a province to explore its information.",
    coverageMap: "Afghanistan coverage",
    covered: "Covered",
    noCoverage: "No current coverage",
    hover: "Hover",
    selected: "Selected",
    provinceDetails: "Province details",
    coverage: "DAFA coverage",
    areaCleared: "Area cleared in this province",
    noCurrentCoverage:
      "No current DAFA coverage is recorded for this province.",
    selectProvince: "Find a province",
    allProvinces: "All of Afghanistan",
    reset: "Reset map view",
    explore: "Hover over or select a province to explore its coverage.",
    clear: "Clear selected province",
    mobileInstruction:
      "Tap a province to view its coverage. Use two fingers to move the map.",
    desktopInstruction:
      "Click the map, then scroll to zoom. Zoom in to see labels for smaller provinces.",
    mapAccessible:
      "Map of DAFA coverage across Afghanistan. Use the province list beside the map for keyboard access.",
  },

  fa: {
    sectionLabel: "مناطق فعالیت ما",
    title: "ایجاد جوامع امن‌تر در سراسر افغانستان",
    description:
      "مناطق فعالیت دافا و تأثیر جغرافیایی فعالیت‌های بشردوستانه ماین‌پاکی ما را مشاهده کنید.",
    loading: "نقشه پوشش در حال بارگذاری است...",
    mapError: "نقشه افغانستان بارگذاری نشد.",
    invalidMap: "فایل نقشه شامل اطلاعات ولایت‌ها نیست.",
    tryAgain: "تلاش دوباره",
    provincesCovered: "ولایت‌های تحت پوشش",
    countrywide: "فعالیت در سراسر کشور",
    country: "افغانستان",
    interactive: "نقشه تعاملی پوشش",
    interactiveDescription:
      "برای مشاهده معلومات هر ولایت، روی آن بروید یا آن را انتخاب کنید.",
    coverageMap: "پوشش فعالیت در افغانستان",
    covered: "تحت پوشش",
    noCoverage: "بدون پوشش فعلی",
    hover: "انتخاب با اشاره",
    selected: "انتخاب‌شده",
    provinceDetails: "جزئیات ولایت",
    coverage: "فعالیت دافا",
    areaCleared: "مساحت پاک‌سازی‌شده در این ولایت",
    noCurrentCoverage:
      "در حال حاضر فعالیت ثبت‌شده دافا برای این ولایت موجود نیست.",
    selectProvince: "جستجوی ولایت",
    allProvinces: "تمام افغانستان",
    reset: "بازنشانی نقشه",
    explore: "برای مشاهده پوشش، روی یک ولایت بروید یا آن را انتخاب کنید.",
    clear: "پاک کردن ولایت انتخاب‌شده",
    mobileInstruction:
      "برای مشاهده معلومات، روی ولایت ضربه بزنید. برای حرکت نقشه از دو انگشت استفاده کنید.",
    desktopInstruction:
      "برای فعال‌سازی بزرگ‌نمایی روی نقشه کلیک کنید. برای دیدن نام ولایت‌های کوچک‌تر، بزرگ‌نمایی کنید.",
    mapAccessible:
      "نقشه پوشش فعالیت دافا در افغانستان. برای دسترسی با صفحه‌کلید از فهرست ولایت‌ها استفاده کنید.",
  },

  ps: {
    sectionLabel: "زموږ د فعالیت سیمې",
    title: "په ټول افغانستان کې د خوندي ټولنو رامنځته کول",
    description:
      "د دافا د فعالیت سیمې او د بشري ماین پاکۍ په برخه کې زموږ جغرافیایي اغېز وپېژنئ.",
    loading: "د پوښښ نقشه پورته کېږي...",
    mapError: "د افغانستان نقشه پورته نه شوه.",
    invalidMap: "د نقشې په فایل کې د ولایتونو معلومات نشته.",
    tryAgain: "بیا هڅه وکړئ",
    provincesCovered: "تر پوښښ لاندې ولایتونه",
    countrywide: "په ټول هېواد کې فعالیت",
    country: "افغانستان",
    interactive: "د پوښښ متقابله نقشه",
    interactiveDescription:
      "د معلوماتو لیدلو لپاره پر یوه ولایت کرسر کېږدئ یا هغه وټاکئ.",
    coverageMap: "په افغانستان کې د فعالیت پوښښ",
    covered: "تر پوښښ لاندې",
    noCoverage: "اوسنی پوښښ نشته",
    hover: "اشاره",
    selected: "ټاکل شوی",
    provinceDetails: "د ولایت معلومات",
    coverage: "د دافا فعالیت",
    areaCleared: "په دې ولایت کې پاکه شوې ساحه",
    noCurrentCoverage:
      "اوس مهال د دې ولایت لپاره د دافا د فعالیت ثبت شوي معلومات نشته.",
    selectProvince: "ولایت پیدا کړئ",
    allProvinces: "ټول افغانستان",
    reset: "نقشه بېرته تنظیم کړئ",
    explore: "د پوښښ د معلوماتو لپاره پر یوه ولایت کرسر کېږدئ یا هغه وټاکئ.",
    clear: "ټاکل شوی ولایت پاک کړئ",
    mobileInstruction:
      "د معلوماتو لیدلو لپاره پر ولایت ټک وکړئ. د نقشې د خوځولو لپاره دوه ګوتې وکاروئ.",
    desktopInstruction:
      "د لویولو لپاره پر نقشه کلیک وکړئ او بیا سکرول وکړئ. د کوچنیو ولایتونو نومونو لیدلو لپاره نقشه لویه کړئ.",
    mapAccessible:
      "په افغانستان کې د دافا د فعالیتونو نقشه. د کیبورډ له لارې د لاسرسي لپاره د ولایتونو له لېست څخه کار واخلئ.",
  },
};

/* =====================================================
   LANGUAGE HOOK
   Follows the DAFA navbar language selection.
===================================================== */

function useDafaLanguage() {
  const [language, setLanguage] = useState(() => {
    try {
      const saved = localStorage.getItem("dafa:language");
      return TRANSLATIONS[saved] ? saved : "en";
    } catch {
      return "en";
    }
  });

  useEffect(() => {
    const updateLanguage = () => {
      let current = "en";

      try {
        current =
          document.documentElement.lang ||
          localStorage.getItem("dafa:language") ||
          "en";
      } catch {
        current = document.documentElement.lang || "en";
      }

      setLanguage(TRANSLATIONS[current] ? current : "en");
    };

    updateLanguage();

    const observer = new MutationObserver(updateLanguage);

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang", "dir"],
    });

    window.addEventListener("storage", updateLanguage);

    return () => {
      observer.disconnect();
      window.removeEventListener("storage", updateLanguage);
    };
  }, []);

  return language;
}

/* =====================================================
   PROVINCE DATA

   Verify operational figures before publishing.
===================================================== */

const PROVINCE_ROWS = [
  ["badakhshan", "Badakhshan", "بدخشان", "بدخشان", "8.2M m²"],
  ["badghis", "Badghis", "بادغیس", "بادغیس", "7.6M m²"],
  ["baghlan", "Baghlan", "بغلان", "بغلان", "11.4M m²"],
  ["balkh", "Balkh", "بلخ", "بلخ", "13.8M m²"],
  ["bamyan", "Bamyan", "بامیان", "بامیان", "5.1M m²"],
  ["daykundi", "Daykundi", "دایکندی", "دایکندي", "—"],
  ["farah", "Farah", "فراه", "فراه", "10.3M m²"],
  ["faryab", "Faryab", "فاریاب", "فاریاب", "9.7M m²"],
  ["ghazni", "Ghazni", "غزنی", "غزني", "12.1M m²"],
  ["ghor", "Ghor", "غور", "غور", "—"],
  ["helmand", "Helmand", "هلمند", "هلمند", "21.6M m²"],
  ["herat", "Herat", "هرات", "هرات", "18.9M m²"],
  ["jowzjan", "Jowzjan", "جوزجان", "جوزجان", "6.8M m²"],
  ["kabul", "Kabul", "کابل", "کابل", "7.4M m²"],
  ["kandahar", "Kandahar", "کندهار", "کندهار", "19.5M m²"],
  ["kapisa", "Kapisa", "کاپیسا", "کاپیسا", "3.2M m²"],
  ["khost", "Khost", "خوست", "خوست", "8.6M m²"],
  ["kunar", "Kunar", "کنر", "کونړ", "7.1M m²"],
  ["kunduz", "Kunduz", "کندز", "کندز", "10.8M m²"],
  ["laghman", "Laghman", "لغمان", "لغمان", "5.9M m²"],
  ["logar", "Logar", "لوگر", "لوګر", "4.7M m²"],
  ["nangarhar", "Nangarhar", "ننگرهار", "ننګرهار", "16.2M m²"],
  ["nimroz", "Nimroz", "نیمروز", "نیمروز", "9.1M m²"],
  ["nuristan", "Nuristan", "نورستان", "نورستان", "2.8M m²"],
  ["paktia", "Paktia", "پکتیا", "پکتیا", "8.9M m²"],
  ["paktika", "Paktika", "پکتیکا", "پکتیکا", "10.7M m²"],
  ["panjshir", "Panjshir", "پنجشیر", "پنجشیر", "2.1M m²"],
  ["parwan", "Parwan", "پروان", "پروان", "4.5M m²"],
  ["samangan", "Samangan", "سمنگان", "سمنګان", "6.3M m²"],
  ["sar-e-pol", "Sar-e Pol", "سرپل", "سرپل", "7.9M m²"],
  ["takhar", "Takhar", "تخار", "تخار", "9.4M m²"],
  ["uruzgan", "Uruzgan", "ارزگان", "ارزګان", "8.1M m²"],
  ["wardak", "Maidan Wardak", "میدان وردک", "میدان وردګ", "6.7M m²"],
  ["zabul", "Zabul", "زابل", "زابل", "8.8M m²"],
];

const UNCOVERED_IDS = new Set(["daykundi", "ghor"]);

const PROVINCES = PROVINCE_ROWS.map(
  ([id, name, nameFa, namePs, areasCleared]) => ({
    id,
    name,
    nameFa,
    namePs,
    areasCleared,
    dafaWork: !UNCOVERED_IDS.has(id),
  }),
);

const PROVINCE_BY_ID = new Map(
  PROVINCES.map((province) => [province.id, province]),
);

const PROVINCES_SORTED = [...PROVINCES].sort((a, b) =>
  a.name.localeCompare(b.name),
);

const COVERED_COUNT = PROVINCES.filter((p) => p.dafaWork).length;

/* =====================================================
   GEOJSON MATCHING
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
  "province",
  "PROVINCE",
  "Province",
  "province_name",
  "PROVINCE_NAME",
  "shapeName",
  "ShapeName",
  "admin1Name",
  "admin1",
  "region",
  "Region",
  "label",
  "LABEL",
  "nl_name",
  "varname_1",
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
  paktyka: "paktika",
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
};

function matchProvinceName(name) {
  const normalized = normalizeName(name);
  const compact = compactName(name);

  if (!compact) return null;

  if (compact.includes("wardak")) {
    return PROVINCE_BY_ID.get("wardak");
  }

  const alias = ALIASES[normalized] || ALIASES[compact];

  if (alias) return PROVINCE_BY_ID.get(alias) || null;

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
    if (province) return { label: name, province };
  }

  for (const value of Object.values(props)) {
    if (typeof value !== "string") continue;

    const province = matchProvinceName(value);

    if (province) return { label: names[0] || value, province };
  }

  return { label: names[0] || "", province: null };
}

/* =====================================================
   MAP HELPERS
===================================================== */

const escapeHtml = (value = "") =>
  String(value).replace(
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

const labelHtml = (shape, language) => {
  const secondary = language === "ps" ? shape.namePs : shape.nameFa;

  return `
    <div class="dafa-label-inner">
      <span class="dafa-label-en">${escapeHtml(shape.name)}</span>
      ${
        secondary
          ? `<span class="dafa-label-fa" dir="rtl">${escapeHtml(secondary)}</span>`
          : ""
      }
    </div>
  `;
};

/* =====================================================
   MAP STYLES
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
  text-shadow: 0 0 3px #fff, 0 0 3px #fff, 0 0 2px #fff;
}

.dafa-label-en {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.dafa-label-fa {
  font-size: 11px;
  font-weight: 600;
  font-family: "Noto Naskh Arabic", Vazirmatn, Tahoma, sans-serif;
}
`;

/* =====================================================
   UI COMPONENTS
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
            ? { border: `2px solid ${color}`, backgroundColor: "transparent" }
            : { backgroundColor: color, opacity: 0.85 }
        }
      />
      <span className="text-[10px] font-semibold text-slate-700">{label}</span>
    </div>
  );
}

function ProvinceDetails({
  active,
  canClear,
  onClear,
  reduceMotion,
  t,
  language,
}) {
  const isRTL = language !== "en";

  const provinceName =
    language === "ps"
      ? active?.namePs
      : language === "fa"
        ? active?.nameFa
        : "";

  return (
    <AnimatePresence mode="wait" initial={false}>
      {active ? (
        <motion.div
          key={active.id}
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
          className="mt-5"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="text-2xl font-extrabold leading-tight tracking-[-0.03em] text-white">
                {active.name}
              </h3>

              {provinceName && (
                <p
                  dir="rtl"
                  className="mt-1 text-left text-xl font-semibold text-[#A7F3D0]"
                >
                  {provinceName}
                </p>
              )}
            </div>

            {canClear && (
              <button
                type="button"
                onClick={onClear}
                aria-label={t.clear}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors hover:border-white/30 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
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
                  {t.coverage}
                </span>
              </div>

              <p className="mt-4 text-3xl font-extrabold tracking-[-0.04em] text-white">
                {active.province.areasCleared || "—"}
              </p>

              <p className="mt-1 text-xs text-white/60">{t.areaCleared}</p>
            </div>
          ) : (
            <div className="mt-6">
              <div
                aria-hidden="true"
                className="h-[2px] w-7 rounded-full bg-[#F97316]"
              />
              <p className="mt-4 text-sm leading-6 text-white/65">
                {t.noCurrentCoverage}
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
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
          className="mt-6"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/45">
            <FaMapMarkerAlt size={13} />
          </div>
          <p className="mt-4 max-w-[210px] text-sm leading-6 text-white/60">
            {t.explore}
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
  const language = useDafaLanguage();
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const isRTL = language !== "en";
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

  /* ---------- LOAD LOCAL GEOJSON ---------- */

  useEffect(() => {
    const controller = new AbortController();

    setGeoData(null);
    setError(null);

    fetch(GEOJSON_URL, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Map file could not be loaded (${response.status}).`);
        }
        return response.json();
      })
      .then((data) => {
        if (!data || !["FeatureCollection", "Feature"].includes(data.type)) {
          throw new Error("The GeoJSON file has an invalid structure.");
        }
        setGeoData(data);
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        console.error("GeoJSON error:", err);
        setError(err.message || "Could not load the map.");
      });

    return () => controller.abort();
  }, [reloadKey]);

  /* ---------- PREPARE MAP DATA ---------- */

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

      const shape = {
        key: `${province?.id ?? label}-${index}`,
        id: province?.id ?? label,
        name: province?.name || label || `Province ${index + 1}`,
        nameFa: province?.nameFa || "",
        namePs: province?.namePs || "",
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

  /* ---------- MAP LABEL VISIBILITY ---------- */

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

      const secondary = language === "ps" ? shape.namePs : shape.nameFa;

      const textW = Math.max(
        shape.name.length * 5.6,
        secondary ? secondary.length * 5.8 : 0,
      );

      const textH = secondary ? 28 : 15;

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

    L.control.zoom({ position: "topright" }).addTo(map);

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

        entries.push({ shape, layer, feature });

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

    /* BILINGUAL / TRILINGUAL LABELS */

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
          html: labelHtml(shape, language),
          iconSize: [0, 0],
        }),
      }).addTo(labelGroup);

      return { shape, marker, bounds: layer.getBounds() };
    });

    /* MAP BOUNDS */

    const bounds = geoLayer.getBounds();
    boundsRef.current = bounds;

    map.fitBounds(bounds, {
      padding: [20, 20],
      animate: false,
    });

    map.setMinZoom(map.getZoom() - 1);
    map.setMaxBounds(bounds.pad(0.4));

    /* INTERACTIONS */

    map.on("click", () => map.scrollWheelZoom.enable());
    map.on("mouseout", () => map.scrollWheelZoom.disable());
    map.on("zoomend moveend", updateLabels);

    updateLabels();

    /* RESPONSIVE SIZE */

    const observer = new ResizeObserver(() => {
      map.invalidateSize();
      updateLabels();
    });

    observer.observe(containerRef.current);

    return () => {
      observer.disconnect();
      map.remove();

      mapRef.current = null;
      entriesRef.current = [];
      labelsRef.current = [];
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mapData, reduceMotion, language]);

  /* ---------- RESTYLE PROVINCES ---------- */

  useEffect(() => {
    entriesRef.current.forEach(({ shape, layer }) => {
      layer.setStyle(
        layerStyle(shape, shape.id === hoveredId, shape.id === selectedId),
      );
    });

    entriesRef.current.forEach(({ shape, layer }) => {
      if (shape.id === selectedId || shape.id === hoveredId) {
        layer.bringToFront();
      }
    });
  }, [hoveredId, selectedId, mapData]);

  /* ---------- MAP ACTIONS ---------- */

  const animate = !reduceMotion;

  const selectFromList = (id) => {
    setHoveredId(null);
    setSelectedId(id || null);

    const map = mapRef.current;
    if (!map || !id) return;

    const layers = entriesRef.current.filter((entry) => entry.shape.id === id);

    if (!layers.length) return;

    const bounds = L.latLngBounds([]);

    layers.forEach(({ layer }) => bounds.extend(layer.getBounds()));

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
      <SectionShell label={t.sectionLabel}>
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
              {t.loading}
            </p>
          </div>
        </div>
      </SectionShell>
    );
  }

  /* ---------- ERROR ---------- */

  const failure = error || (!mapData ? t.invalidMap : null);

  if (failure) {
    return (
      <SectionShell label={t.sectionLabel}>
        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-white p-8 text-center sm:rounded-3xl"
        >
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-600">
            <FaTimes size={14} />
          </div>

          <p className="mt-4 font-bold text-red-700">{t.mapError}</p>
          <p className="mt-2 text-sm text-red-600">{failure}</p>

          <button
            type="button"
            onClick={() => setReloadKey((key) => key + 1)}
            className="mt-5 inline-flex min-h-[40px] items-center rounded-lg bg-[#0B3D2E] px-5 text-sm font-bold text-white transition-colors hover:bg-[#0A5A42] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
          >
            {t.tryAgain}
          </button>
        </div>
      </SectionShell>
    );
  }

  /* ---------- MAIN SECTION ---------- */

  return (
    <MotionConfig reducedMotion="user">
      <section
        dir={isRTL ? "rtl" : "ltr"}
        lang={language}
        aria-labelledby="where-we-work-title"
        className="relative overflow-hidden bg-[#F7FBF8] py-10 sm:py-12 lg:py-14"
        style={{
          fontFamily: isRTL
            ? "'Noto Naskh Arabic', serif"
            : "Poppins, sans-serif",
        }}
      >
        <style>{MAP_CSS}</style>

        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-12">
          {/* HEADER */}

          <motion.div
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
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

              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#0B3D2E] sm:text-xs">
                {t.sectionLabel}
              </span>

              <span
                aria-hidden="true"
                className="h-[2px] w-8 rounded-full bg-[#F97316] sm:w-10"
              />
            </div>

            {/* Clean title: no colored background or highlight */}

            <h2
              id="where-we-work-title"
              className="text-center text-2xl font-extrabold leading-[1.2] tracking-[-0.035em] text-[#0F172A] sm:text-3xl lg:text-[2.7rem]"
            >
              {t.title}
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-7 text-slate-600 sm:text-base">
              {t.description}
            </p>
          </motion.div>

          {/* IMPACT SUMMARY */}

          <div className="mb-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            <StatCard
              value={`${COVERED_COUNT} / ${PROVINCES.length}`}
              label={t.provincesCovered}
            />

            <StatCard value={t.country} label={t.countrywide} />

            <div className="col-span-2 rounded-xl border border-[#F97316]/20 bg-[#FFF8F3] p-4 sm:rounded-2xl sm:p-5 lg:col-span-1">
              <p className="text-sm font-extrabold text-[#0B3D2E] sm:text-base">
                {t.interactive}
              </p>
              <p className="mt-1.5 text-xs leading-5 text-slate-600">
                {t.interactiveDescription}
              </p>
            </div>
          </div>

          {/* MAP + PROVINCE DETAILS */}

          <motion.div
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: reduceMotion ? 0 : 0.6,
              ease: EASE,
            }}
            className="overflow-hidden rounded-2xl border border-[#0B3D2E]/10 bg-[#0B3D2E] shadow-[0_16px_45px_rgba(15,23,42,0.10)] sm:rounded-3xl"
          >
            <div className="grid lg:grid-cols-[minmax(0,1fr)_300px]">
              {/* MAP */}

              <div className="dafa-map relative isolate min-h-[440px] overflow-hidden sm:min-h-[520px] lg:min-h-[620px]">
                <div
                  ref={containerRef}
                  className="absolute inset-0 isolate z-0"
                  role="region"
                  aria-label={t.mapAccessible}
                />

                {/* MAP TITLE */}

                <div className="pointer-events-none absolute left-4 top-4 z-10 sm:left-5 sm:top-5">
                  <span className="inline-flex items-center gap-2 rounded-lg border border-[#0B3D2E]/10 bg-white/90 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#0B3D2E] shadow-sm backdrop-blur-sm">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#F97316]"
                    />
                    {t.coverageMap}
                  </span>
                </div>

                {/* LEGEND */}

                <div className="pointer-events-none absolute bottom-7 left-4 z-10 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-lg border border-[#0B3D2E]/10 bg-white/90 px-3 py-2.5 shadow-sm backdrop-blur-sm sm:left-5 sm:px-4">
                  <LegendItem color={COLORS.covered} label={t.covered} />
                  <LegendItem color={COLORS.uncovered} label={t.noCoverage} />
                  <LegendItem color={COLORS.hover} label={t.hover} outline />
                  <LegendItem
                    color={COLORS.selected}
                    label={t.selected}
                    outline
                  />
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
                    {t.provinceDetails}
                  </span>
                </div>

                <div aria-live="polite">
                  <ProvinceDetails
                    active={activeShape}
                    canClear={
                      selectedId != null && activeShape?.id === selectedId
                    }
                    onClear={() => setSelectedId(null)}
                    reduceMotion={reduceMotion}
                    t={t}
                    language={language}
                  />
                </div>

                {/* PROVINCE SELECT */}

                <div className="mt-7">
                  <label
                    htmlFor="province-select"
                    className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/60"
                  >
                    {t.selectProvince}
                  </label>

                  <select
                    id="province-select"
                    value={PROVINCE_BY_ID.has(selectedId) ? selectedId : ""}
                    onChange={(event) => selectFromList(event.target.value)}
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#0B3D2E] px-3 py-2.5 text-sm font-medium text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
                  >
                    <option value="">{t.allProvinces}</option>

                    {PROVINCES_SORTED.map((province) => (
                      <option key={province.id} value={province.id}>
                        {language === "ps"
                          ? province.namePs
                          : language === "fa"
                            ? province.nameFa
                            : province.name}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={resetView}
                    className="mt-3 text-xs font-semibold text-white/70 underline-offset-4 transition-colors hover:text-white hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
                  >
                    {t.reset}
                  </button>
                </div>

                {/* COVERAGE SUMMARY */}

                <div className="mt-7 border-t border-white/10 pt-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-[0.13em] text-white/55">
                      {t.provincesCovered}
                    </span>
                    <span className="text-sm font-extrabold text-white">
                      {COVERED_COUNT} / {PROVINCES.length}
                    </span>
                  </div>
                </div>
              </aside>
            </div>
          </motion.div>

          {/* MAP INSTRUCTIONS */}

          <p className="mt-3 text-center text-[11px] font-medium leading-6 text-slate-500">
            <span className="lg:hidden">{t.mobileInstruction}</span>
            <span className="hidden lg:inline">{t.desktopInstruction}</span>
          </p>
        </div>
      </section>
    </MotionConfig>
  );
}
