import { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useReducedMotion,
} from "framer-motion";
import {
  FaTimes,
  FaHandshake,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaProjectDiagram,
  FaRedoAlt,
  FaImage,
} from "react-icons/fa";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

/* =====================================================
   CONFIGURATION
===================================================== */

const GEOJSON_URL = `${import.meta.env.BASE_URL}maps/afghanistan-provinces.geojson`;

const COLORS = {
  active: "#087B5A",
  recorded: "#A7DCC5",
  none: "#E2E8F0",
  hover: "#F97316",
};

const EASE = [0.22, 1, 0.36, 1];

/* =====================================================
   ONLINE SAMPLE IMAGES

   These are illustrative landscape images.
   Replace with official DAFA photographs before publishing.
===================================================== */

const SAMPLE_IMAGES = [
  "photo-1464822759023-fed622ff2c3b",
  "photo-1500530855697-b586d89ba3ee",
  "photo-1472396961693-142e6e269027",
  "photo-1500534623283-312aade485b7",
  "photo-1464278533981-50106e6176b1",
  "photo-1519681393784-d120267933ba",
  "photo-1470252649378-9c29740c9fa8",
  "photo-1501785888041-af3ef285b470",
  "photo-1500534314209-a25ddb2bd429",
];

const getSampleImage = (index) =>
  `https://images.unsplash.com/${SAMPLE_IMAGES[index % SAMPLE_IMAGES.length]}?auto=format&fit=crop&w=900&q=80`;

/* =====================================================
   CURRENT OPERATIONS

   Confirm these details with DAFA before publication.
===================================================== */

const CURRENT_OPERATIONS = {
  kabul: {
    donor: null,
    project: null,
  },

  ghazni: {
    donor: "DRC",
    project: "DRC-Funded Project",
  },

  kandahar: {
    donor: "AFCDO",
    project: "AFCDO Project",
  },

  zabul: {
    donor: "AFCDO",
    project: "AFCDO Project",
  },
};

const CURRENT_DAFA_PROVINCES = Object.keys(CURRENT_OPERATIONS);

/* =====================================================
   TRANSLATIONS
===================================================== */

const TRANSLATIONS = {
  en: {
    label: "OUR GEOGRAPHIC IMPACT",
    title: "Where We Work",
    description:
      "Discover DAFA's humanitarian mine-action activities and project coverage across Afghanistan.",
    mapTitle: "DAFA Coverage Across Afghanistan",
    mapSubtitle: "Explore our operational areas and project locations",
    information: "Province Information",
    current: "Current Operations",
    recorded: "Recorded Clearance",
    none: "No Recorded Figure",
    operational: "Currently Operational",
    recordedStatus: "Recorded Clearance",
    donor: "Donor / Partner",
    project: "Project",
    area: "Area Cleared",
    areaUnit: "M m²",
    noArea: "No figure available",
    donorPending: "To be updated",
    projectPending: "To be updated",
    fieldPhoto: "ILLUSTRATIVE IMAGE",
    sample: "SAMPLE",
    close: "Close",
    reset: "Reset Map",
    loading: "Loading Afghanistan map...",
    error: "Unable to load the Afghanistan map.",
    retry: "Try Again",
    hint: "Hover over or select a province to explore.",
    note: "Sample photographs are for presentation purposes only.",
    selectProvince: "Select a province",
    selectDescription:
      "Explore the map to view province information, operational status and recorded clearance.",
    mapLegend: "MAP LEGEND",
    provinces: "34 Provinces",
  },

  fa: {
    label: "تأثیر جغرافیایی فعالیت‌های ما",
    title: "مناطق فعالیت ما",
    description:
      "فعالیت‌های بشردوستانه ماین‌پاکی دافا را در سراسر افغانستان مشاهده کنید.",
    mapTitle: "پوشش فعالیت‌های دافا در افغانستان",
    mapSubtitle: "مناطق عملیاتی و موقعیت پروژه‌ها",
    information: "معلومات ولایت",
    current: "فعالیت‌های فعلی",
    recorded: "پاک‌سازی ثبت‌شده",
    none: "معلومات ثبت نشده",
    operational: "دارای فعالیت فعلی",
    recordedStatus: "پاک‌سازی ثبت‌شده",
    donor: "تمویل‌کننده / شریک",
    project: "پروژه",
    area: "مساحت پاک‌سازی‌شده",
    areaUnit: "میلیون متر مربع",
    noArea: "معلومات موجود نیست",
    donorPending: "به‌روزرسانی خواهد شد",
    projectPending: "به‌روزرسانی خواهد شد",
    fieldPhoto: "تصویر نمایشی",
    sample: "نمونه",
    close: "بستن",
    reset: "بازنشانی نقشه",
    loading: "نقشه افغانستان در حال بارگذاری است...",
    error: "نقشه افغانستان بارگذاری نشد.",
    retry: "تلاش دوباره",
    hint: "برای مشاهده معلومات، یک ولایت را انتخاب کنید.",
    note: "عکس‌ها صرفاً برای نمایش نمونه هستند.",
    selectProvince: "یک ولایت انتخاب کنید",
    selectDescription:
      "برای مشاهده معلومات ولایت، وضعیت عملیاتی و ساحه پاک‌سازی‌شده، نقشه را بررسی کنید.",
    mapLegend: "راهنمای نقشه",
    provinces: "۳۴ ولایت",
  },

  ps: {
    label: "زموږ جغرافیایي اغېز",
    title: "زموږ د فعالیت سیمې",
    description: "په افغانستان کې د دافا بشري ماین پاکۍ فعالیتونه وګورئ.",
    mapTitle: "په افغانستان کې د دافا پوښښ",
    mapSubtitle: "زموږ عملیاتي سیمې او پروژې",
    information: "د ولایت معلومات",
    current: "اوسني فعالیتونه",
    recorded: "ثبت شوې پاکه شوې ساحه",
    none: "ثبت شوي معلومات نشته",
    operational: "اوس مهال فعال",
    recordedStatus: "ثبت شوې پاکه شوې ساحه",
    donor: "تمویل کوونکی / شریک",
    project: "پروژه",
    area: "پاکه شوې ساحه",
    areaUnit: "میلیون متر مربع",
    noArea: "معلومات نشته",
    donorPending: "وروسته به نوي شي",
    projectPending: "وروسته به نوي شي",
    fieldPhoto: "نمایشي انځور",
    sample: "نمونه",
    close: "بندول",
    reset: "نقشه بېرته تنظیم کړئ",
    loading: "د افغانستان نقشه پورته کېږي...",
    error: "د افغانستان نقشه پورته نه شوه.",
    retry: "بیا هڅه وکړئ",
    hint: "د معلوماتو لیدلو لپاره یو ولایت وټاکئ.",
    note: "انځورونه یوازې د نمونې ښودلو لپاره دي.",
    selectProvince: "یو ولایت وټاکئ",
    selectDescription:
      "د ولایت معلوماتو، عملیاتي حالت او پاکې شوې ساحې لیدلو لپاره نقشه وپلټئ.",
    mapLegend: "د نقشې لارښود",
    provinces: "۳۴ ولایتونه",
  },
};

const normalizeLanguage = (language) => {
  const lang = String(language || "en").toLowerCase();

  if (["fa", "fa-af", "dr", "dari"].includes(lang)) return "fa";
  if (["ps", "ps-af", "pas", "pashto"].includes(lang)) return "ps";

  return "en";
};

/* =====================================================
   PROVINCE DATA
   Area values are in million square metres.
===================================================== */

const PROVINCE_ROWS = [
  ["badakhshan", "Badakhshan", "بدخشان", "بدخشان", 8.2],
  ["badghis", "Badghis", "بادغیس", "بادغیس", 7.6],
  ["baghlan", "Baghlan", "بغلان", "بغلان", 11.4],
  ["balkh", "Balkh", "بلخ", "بلخ", 13.8],
  ["bamyan", "Bamyan", "بامیان", "بامیان", 5.1],
  ["daykundi", "Daykundi", "دایکندی", "دایکندي", null],
  ["farah", "Farah", "فراه", "فراه", 10.3],
  ["faryab", "Faryab", "فاریاب", "فاریاب", 9.7],
  ["ghazni", "Ghazni", "غزنی", "غزني", 12.1],
  ["ghor", "Ghor", "غور", "غور", null],
  ["helmand", "Helmand", "هلمند", "هلمند", 21.6],
  ["herat", "Herat", "هرات", "هرات", 18.9],
  ["jowzjan", "Jowzjan", "جوزجان", "جوزجان", 6.8],
  ["kabul", "Kabul", "کابل", "کابل", 7.4],
  ["kandahar", "Kandahar", "کندهار", "کندهار", 19.5],
  ["kapisa", "Kapisa", "کاپیسا", "کاپیسا", 3.2],
  ["khost", "Khost", "خوست", "خوست", 8.6],
  ["kunar", "Kunar", "کنر", "کونړ", 7.1],
  ["kunduz", "Kunduz", "کندز", "کندز", 10.8],
  ["laghman", "Laghman", "لغمان", "لغمان", 5.9],
  ["logar", "Logar", "لوگر", "لوګر", 4.7],
  ["nangarhar", "Nangarhar", "ننگرهار", "ننګرهار", 16.2],
  ["nimroz", "Nimroz", "نیمروز", "نیمروز", 9.1],
  ["nuristan", "Nuristan", "نورستان", "نورستان", 2.8],
  ["paktia", "Paktia", "پکتیا", "پکتیا", 8.9],
  ["paktika", "Paktika", "پکتیکا", "پکتیکا", 10.7],
  ["panjshir", "Panjshir", "پنجشیر", "پنجشیر", 2.1],
  ["parwan", "Parwan", "پروان", "پروان", 4.5],
  ["samangan", "Samangan", "سمنگان", "سمنګان", 6.3],
  ["sar-e-pol", "Sar-e Pol", "سرپل", "سرپل", 7.9],
  ["takhar", "Takhar", "تخار", "تخار", 9.4],
  ["uruzgan", "Uruzgan", "ارزگان", "ارزګان", 8.1],
  ["wardak", "Maidan Wardak", "میدان وردک", "میدان وردګ", 6.7],
  ["zabul", "Zabul", "زابل", "زابل", 8.8],
];

const PROVINCES = PROVINCE_ROWS.map(
  ([id, name, nameFa, namePs, area], index) => ({
    id,
    name,
    nameFa,
    namePs,
    area,
    image: getSampleImage(index),
    current: CURRENT_DAFA_PROVINCES.includes(id),
    recorded: area !== null,
    operation: CURRENT_OPERATIONS[id] || null,
  }),
);

const PROVINCE_BY_ID = new Map(
  PROVINCES.map((province) => [province.id, province]),
);

/* =====================================================
   GEOJSON PROVINCE MATCHING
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
    if (province) return { label: value, province };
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

function getProvinceName(province, language) {
  if (!province) return "";

  if (language === "fa") return province.nameFa;
  if (language === "ps") return province.namePs;

  return province.name;
}

function getProvinceStyle(shape, hovered, selected) {
  return {
    fillColor: hovered
      ? COLORS.hover
      : shape.current
        ? COLORS.active
        : shape.recorded
          ? COLORS.recorded
          : COLORS.none,
    fillOpacity: hovered ? 0.96 : selected ? 0.95 : 0.85,
    color: hovered ? COLORS.hover : "#FFFFFF",
    weight: hovered ? 3.5 : selected ? 3 : 1.2,
    opacity: 1,
  };
}

/* =====================================================
   MAP CSS
===================================================== */

const MAP_CSS = `
.dafa-map .leaflet-container {
  background: #FFFFFF !important;
  font-family: inherit;
}

.dafa-map .leaflet-control-zoom {
  border: 1px solid #E2E8F0 !important;
  border-radius: 10px !important;
  overflow: hidden;
  box-shadow: 0 3px 12px rgba(15,23,42,.08);
}

.dafa-map .leaflet-control-zoom a {
  color: #0B3D2E;
}

.dafa-map .leaflet-control-attribution {
  display: none;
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
  text-shadow: 0 0 3px #fff, 0 0 3px #fff;
}

.dafa-label-en {
  font-size: 9px;
  font-weight: 800;
}

.dafa-label-fa {
  font-size: 10px;
  font-weight: 700;
  font-family: "Noto Naskh Arabic", Tahoma, sans-serif;
}

.dafa-map .dafa-province-hover {
  stroke: #F97316 !important;
  stroke-width: 3.5px !important;
  stroke-dasharray: 7 5;
  animation: dafa-border-flow .7s linear infinite;
  filter: drop-shadow(0 0 4px rgba(249,115,22,.4));
}

@keyframes dafa-border-flow {
  to { stroke-dashoffset: -24; }
}

.dafa-map .leaflet-interactive {
  transition: fill 180ms ease, fill-opacity 180ms ease,
    stroke 180ms ease, stroke-width 180ms ease;
}

@media (prefers-reduced-motion: reduce) {
  .dafa-map .dafa-province-hover {
    animation: none;
  }
}
`;

/* =====================================================
   LEGEND
===================================================== */

function LegendItem({ color, label }) {
  return (
    <div className="flex items-center gap-2">
      <span
        className="h-3 w-3 shrink-0 rounded-sm"
        style={{ backgroundColor: color }}
      />
      <span className="text-[10px] font-bold text-slate-600 sm:text-[11px]">
        {label}
      </span>
    </div>
  );
}

/* =====================================================
   PROVINCE INFORMATION CARD
===================================================== */

function ProvinceDetails({ active, language, t, onClose, onSelectDefault }) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [active?.id]);

  const province = active?.province;

  if (!province) {
    return (
      <div
        className="flex min-h-[390px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center"
        dir={language === "en" ? "ltr" : "rtl"}
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
          <FaMapMarkerAlt size={22} />
        </div>

        <h3 className="mt-4 text-base font-extrabold text-[#102A22]">
          {t.selectProvince}
        </h3>

        <p className="mt-2 max-w-[240px] text-xs leading-6 text-slate-500">
          {t.selectDescription}
        </p>

        <button
          type="button"
          onClick={onSelectDefault}
          className="mt-5 rounded-lg bg-[#087B5A] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#065F46]"
        >
          Badakhshan
        </button>
      </div>
    );
  }

  const operation = province.operation;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={province.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.22, ease: EASE }}
        className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_30px_rgba(15,23,42,.07)]"
        dir={language === "en" ? "ltr" : "rtl"}
      >
        {/* IMAGE */}

        <div className="relative h-[145px] overflow-hidden bg-[#0B3D2E] sm:h-[165px]">
          {!imageFailed ? (
            <img
              src={province.image}
              alt={`${province.name} illustrative landscape`}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div className="flex h-full items-center justify-center text-white/80">
              <FaImage size={30} />
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

          <div className="absolute bottom-3 left-4 right-4">
            <span className="inline-flex items-center gap-1 rounded bg-white/90 px-2 py-1 text-[8px] font-extrabold tracking-wider text-slate-700">
              <FaImage size={9} />
              {t.fieldPhoto} · {t.sample}
            </span>

            <h3 className="mt-2 text-xl font-extrabold text-white sm:text-2xl">
              {getProvinceName(province, language)}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            title={t.close}
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-black/35 text-white transition hover:bg-black/70"
          >
            <FaTimes size={11} />
          </button>
        </div>

        {/* DETAILS */}

        <div className="p-4 sm:p-5">
          {/* STATUS */}

          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              {t.information}
            </span>

            {province.current ? (
              <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1.5 text-[9px] font-extrabold text-emerald-700">
                <FaCheckCircle size={10} />
                {t.operational}
              </span>
            ) : province.recorded ? (
              <span className="rounded-full bg-green-50 px-2.5 py-1.5 text-[9px] font-bold text-green-700">
                {t.recordedStatus}
              </span>
            ) : (
              <span className="rounded-full bg-slate-100 px-2.5 py-1.5 text-[9px] font-bold text-slate-600">
                {t.none}
              </span>
            )}
          </div>

          {/* DONOR */}

          <div className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F0F8F3] text-[#087B5A]">
              <FaHandshake size={14} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                {t.donor}
              </p>
              <p className="mt-1 truncate text-xs font-extrabold text-[#0B3D2E]">
                {operation?.donor || t.donorPending}
              </p>
            </div>
          </div>

          {/* PROJECT */}

          {province.current && (
            <div className="mt-3 flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-500">
                <FaProjectDiagram size={13} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                  {t.project}
                </p>
                <p className="mt-1 truncate text-xs font-semibold text-slate-700">
                  {operation?.project || t.projectPending}
                </p>
              </div>
            </div>
          )}

          {/* AREA */}

          <div className="mt-4 rounded-xl border border-emerald-100 bg-[#F3F8F5] p-3.5">
            <p className="text-[9px] font-bold uppercase tracking-wider text-slate-500">
              {t.area}
            </p>

            <div className="mt-1.5 flex items-end gap-2">
              <span className="text-2xl font-extrabold tracking-tight text-[#087B5A]">
                {province.area != null ? province.area.toFixed(1) : "—"}
              </span>

              <span className="pb-1 text-[10px] font-bold text-emerald-700">
                {province.area != null ? t.areaUnit : t.noArea}
              </span>
            </div>
          </div>

          {/* SAMPLE NOTE */}

          <p className="mt-3 text-[9px] leading-5 text-slate-400">{t.note}</p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

/* =====================================================
   MAIN COMPONENT
===================================================== */

export default function WhereWeWork({ language = "en" }) {
  const currentLanguage = normalizeLanguage(language);
  const t = TRANSLATIONS[currentLanguage];
  const isRTL = currentLanguage !== "en";
  const reduceMotion = useReducedMotion();
  const animate = !reduceMotion;

  const [geoData, setGeoData] = useState(null);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  const [hoveredId, setHoveredId] = useState(null);
  const [selectedId, setSelectedId] = useState("badakhshan");

  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const boundsRef = useRef(null);
  const entriesRef = useRef([]);
  const labelsRef = useRef([]);

  const langAttribute =
    currentLanguage === "fa"
      ? "fa-AF"
      : currentLanguage === "ps"
        ? "ps-AF"
        : "en";

  /* ===================================================
     LOAD GEOJSON
  =================================================== */

  useEffect(() => {
    const controller = new AbortController();

    setGeoData(null);
    setError(null);

    fetch(GEOJSON_URL, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Map file error: ${response.status}`);
        }

        return response.json();
      })
      .then((data) => {
        if (!data || !["FeatureCollection", "Feature"].includes(data.type)) {
          throw new Error("Invalid GeoJSON structure.");
        }

        setGeoData(data);
      })
      .catch((err) => {
        if (err.name === "AbortError") return;

        console.error("DAFA map error:", err);
        setError(err.message);
      });

    return () => controller.abort();
  }, [reloadKey]);

  /* ===================================================
     PREPARE MAP DATA
  =================================================== */

  const mapData = useMemo(() => {
    if (!geoData) return null;

    const features =
      geoData.type === "FeatureCollection" ? geoData.features || [] : [geoData];

    if (!features.length) return null;

    const shapeByFeature = new Map();

    const shapes = features.map((feature, index) => {
      const { label, province } = matchFeature(feature);

      const shape = {
        key: `${province?.id || label}-${index}`,
        id: province?.id || `unknown-${index}`,
        name: province?.name || label || `Province ${index + 1}`,
        province,
        current: Boolean(province?.current),
        recorded: Boolean(province?.recorded),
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

  /* ===================================================
     CREATE LEAFLET MAP
  =================================================== */

  useEffect(() => {
    if (!mapData || !containerRef.current) return;

    const map = L.map(containerRef.current, {
      zoomControl: false,
      zoomSnap: 0.25,
      zoomDelta: 0.5,
      scrollWheelZoom: false,
      zoomAnimation: !reduceMotion,
      fadeAnimation: !reduceMotion,
      attributionControl: false,
    });

    mapRef.current = map;

    L.control.zoom({ position: "topleft" }).addTo(map);

    const entries = [];

    const geoLayer = L.geoJSON(mapData.collection, {
      style: (feature) =>
        getProvinceStyle(mapData.shapeByFeature.get(feature), false, false),

      onEachFeature: (feature, layer) => {
        const shape = mapData.shapeByFeature.get(feature);

        entries.push({ shape, layer, feature });

        layer.on({
          mouseover: () => {
            setHoveredId(shape.id);

            layer.getElement()?.classList.add("dafa-province-hover");
            layer.bringToFront();
          },

          mouseout: () => {
            setHoveredId((current) => (current === shape.id ? null : current));

            layer.getElement()?.classList.remove("dafa-province-hover");
          },

          click: () => {
            setHoveredId(null);

            setSelectedId(shape.id);
          },
        });

        if (shape.province) {
          layer.bindTooltip(getProvinceName(shape.province, currentLanguage), {
            sticky: true,
            direction: "top",
            className: "dafa-province-tooltip",
          });
        }
      },
    }).addTo(map);

    entriesRef.current = entries;

    /* PROVINCE LABELS */

    const labelGroup = L.layerGroup().addTo(map);

    labelsRef.current = entries.map(({ shape, layer, feature }) => {
      const center = featureCentroid(feature);

      const latlng = center
        ? L.latLng(center[1], center[0])
        : layer.getBounds().getCenter();

      const secondary =
        currentLanguage === "ps"
          ? shape.province?.namePs
          : shape.province?.nameFa;

      const html = `
        <div class="dafa-label-inner">
          <span class="dafa-label-en">${escapeHtml(shape.name)}</span>
          ${
            secondary
              ? `<span class="dafa-label-fa" dir="rtl">${escapeHtml(secondary)}</span>`
              : ""
          }
        </div>
      `;

      const marker = L.marker(latlng, {
        interactive: false,
        keyboard: false,
        icon: L.divIcon({
          className: "dafa-label",
          html,
          iconSize: [0, 0],
        }),
      }).addTo(labelGroup);

      return {
        shape,
        marker,
        bounds: layer.getBounds(),
      };
    });

    const bounds = geoLayer.getBounds();
    boundsRef.current = bounds;

    map.fitBounds(bounds, {
      padding: [25, 25],
      animate: false,
    });

    map.setMinZoom(map.getZoom() - 1);
    map.setMaxBounds(bounds.pad(0.4));

    map.on("click", () => {
      map.scrollWheelZoom.enable();
    });

    /* RESPONSIVE LABEL VISIBILITY */

    const updateLabels = () => {
      labelsRef.current.forEach(({ shape, marker, bounds }) => {
        const element = marker.getElement();

        if (!element) return;

        const sw = map.latLngToContainerPoint(bounds.getSouthWest());
        const ne = map.latLngToContainerPoint(bounds.getNorthEast());

        const width = Math.abs(ne.x - sw.x);
        const height = Math.abs(sw.y - ne.y);

        const secondary =
          currentLanguage === "ps"
            ? shape.province?.namePs
            : shape.province?.nameFa;

        const textWidth = Math.max(
          shape.name.length * 5.2,
          secondary ? secondary.length * 5.5 : 0,
        );

        element.style.display =
          width >= textWidth * 0.85 && height >= 14 ? "" : "none";
      });
    };

    map.on("zoomend moveend", updateLabels);
    updateLabels();

    const observer = new ResizeObserver(() => {
      map.invalidateSize();
      updateLabels();
    });

    observer.observe(containerRef.current);

    return () => {
      observer.disconnect();
      map.remove();

      mapRef.current = null;
      boundsRef.current = null;
      entriesRef.current = [];
      labelsRef.current = [];
    };
  }, [mapData, reduceMotion, currentLanguage]);

  /* ===================================================
     UPDATE PROVINCE COLORS
  =================================================== */

  useEffect(() => {
    entriesRef.current.forEach(({ shape, layer }) => {
      const hovered = shape.id === hoveredId;
      const selected = shape.id === selectedId;

      layer.setStyle(getProvinceStyle(shape, hovered, selected));

      layer.getElement()?.classList.toggle("dafa-province-hover", hovered);
    });

    entriesRef.current.forEach(({ shape, layer }) => {
      if (shape.id === hoveredId || shape.id === selectedId) {
        layer.bringToFront();
      }
    });
  }, [hoveredId, selectedId, mapData]);

  /* ===================================================
     ACTIVE PROVINCE
  =================================================== */

  const activeId = hoveredId || selectedId;

  const activeShape = useMemo(
    () => mapData?.shapes.find((shape) => shape.id === activeId) || null,
    [mapData, activeId],
  );

  /* ===================================================
     RESET MAP
  =================================================== */

  const resetView = () => {
    setHoveredId(null);
    setSelectedId("badakhshan");

    if (mapRef.current && boundsRef.current) {
      mapRef.current.fitBounds(boundsRef.current, {
        padding: [25, 25],
        animate,
      });
    }
  };

  /* ===================================================
     SUMMARY DATA
  =================================================== */

  const summary = useMemo(
    () => ({
      total: PROVINCES.length,
      current: CURRENT_DAFA_PROVINCES.length,
      recorded: PROVINCES.filter((province) => province.recorded).length,
    }),
    [],
  );

  /* ===================================================
     LOADING
  =================================================== */

  if (!geoData && !error) {
    return (
      <section
        dir={isRTL ? "rtl" : "ltr"}
        lang={langAttribute}
        className="bg-white px-5 py-16"
      >
        <div
          role="status"
          className="flex min-h-[300px] items-center justify-center"
        >
          <div className="text-center">
            <div className="mx-auto h-9 w-9 animate-spin rounded-full border-[3px] border-slate-200 border-t-[#087B5A]" />

            <p className="mt-4 text-sm text-slate-500">{t.loading}</p>
          </div>
        </div>
      </section>
    );
  }

  /* ===================================================
     ERROR
  =================================================== */

  if (error || !mapData) {
    return (
      <section
        dir={isRTL ? "rtl" : "ltr"}
        lang={langAttribute}
        className="bg-white px-5 py-16"
      >
        <div
          role="alert"
          className="mx-auto max-w-xl rounded-2xl border border-red-200 p-8 text-center"
        >
          <p className="font-bold text-red-700">{t.error}</p>

          <p className="mt-2 text-sm text-slate-500">
            {error || "Invalid map data."}
          </p>

          <button
            type="button"
            onClick={() => setReloadKey((key) => key + 1)}
            className="mt-5 rounded-lg bg-[#0B3D2E] px-5 py-2.5 text-sm font-bold text-white"
          >
            {t.retry}
          </button>
        </div>
      </section>
    );
  }

  /* ===================================================
     MAIN UI
  =================================================== */

  return (
    <MotionConfig reducedMotion="user">
      <section
        dir={isRTL ? "rtl" : "ltr"}
        lang={langAttribute}
        aria-labelledby="where-we-work-title"
        className="relative overflow-hidden bg-white py-12 sm:py-14 lg:py-16"
        style={{
          fontFamily: isRTL
            ? "'Noto Naskh Arabic', serif"
            : "Poppins, sans-serif",
        }}
      >
        <style>{`
          ${MAP_CSS}

          .dafa-province-tooltip {
            border: 1px solid #087B5A !important;
            border-radius: 7px !important;
            background: #064E3B !important;
            color: #fff !important;
            font-size: 10px !important;
            font-weight: 700 !important;
            padding: 6px 10px !important;
            box-shadow: 0 4px 12px rgba(0,0,0,.15) !important;
          }

          .dafa-province-tooltip::before {
            border-top-color: #064E3B !important;
          }
        `}</style>

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-12">
          {/* SECTION HEADER */}

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="mb-8 text-center lg:mb-10"
          >
            <div className="mb-3 flex items-center justify-center gap-3">
              <span className="h-[2px] w-9 rounded-full bg-[#F97316]" />

              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#087B5A] sm:text-xs">
                {t.label}
              </span>

              <span className="h-[2px] w-9 rounded-full bg-[#F97316]" />
            </div>

            <h2
              id="where-we-work-title"
              className="text-3xl font-extrabold tracking-[-0.04em] text-[#102A22] sm:text-4xl lg:text-[2.8rem]"
            >
              {t.title}
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
              {t.description}
            </p>
          </motion.div>

          {/* SUMMARY */}

          <div className="mb-5 grid grid-cols-3 gap-3">
            {[
              {
                value: summary.total,
                label: t.provinces,
              },
              {
                value: summary.current,
                label: t.current,
              },
              {
                value: summary.recorded,
                label: t.recorded,
              },
            ].map((item, index) => (
              <div
                key={index}
                className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-center shadow-sm sm:px-4 sm:py-4"
              >
                <p className="text-xl font-extrabold text-[#087B5A] sm:text-2xl">
                  {item.value}
                </p>

                <p className="mt-1 text-[9px] font-bold text-slate-500 sm:text-xs">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          {/* =================================================
              MAIN LAYOUT
              LEFT: MAP
              RIGHT: INFORMATION CARD
          ================================================= */}

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[minmax(0,1.8fr)_minmax(280px,0.9fr)] lg:gap-6"
          >
            {/* LEFT COLUMN: MAP */}

            <div className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_40px_rgba(15,23,42,.055)] lg:rounded-3xl">
              {/* MAP HEADER */}

              <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:px-6">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#087B5A]" />

                    <span className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#087B5A]">
                      Afghanistan
                    </span>
                  </div>

                  <h3 className="mt-1 text-sm font-extrabold text-[#102A22] sm:text-base">
                    {t.mapTitle}
                  </h3>

                  <p className="mt-1 text-[10px] text-slate-500 sm:text-xs">
                    {t.mapSubtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={resetView}
                  className="flex shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[9px] font-bold text-[#0B3D2E] transition hover:border-[#087B5A] hover:bg-[#F1F8F4] sm:text-[10px]"
                >
                  <FaRedoAlt size={10} />
                  <span className="hidden sm:inline">{t.reset}</span>
                </button>
              </div>

              {/* MAP AREA */}

              <div
                ref={containerRef}
                className="dafa-map relative z-0 h-[420px] w-full bg-white sm:h-[540px] lg:h-[590px] xl:h-[620px]"
                role="region"
                aria-label="Interactive DAFA map of Afghanistan"
              />

              {/* MAP LEGEND */}

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-100 px-4 py-3 sm:px-6">
                <span className="mr-1 text-[9px] font-extrabold uppercase tracking-wider text-slate-400">
                  {t.mapLegend}
                </span>

                <LegendItem color={COLORS.active} label={t.current} />

                <LegendItem color={COLORS.recorded} label={t.recorded} />

                <LegendItem color={COLORS.none} label={t.none} />
              </div>

              <div className="border-t border-slate-100 px-4 py-3 text-center sm:px-6">
                <p className="text-[10px] leading-5 text-slate-400">{t.hint}</p>
              </div>
            </div>

            {/* RIGHT COLUMN: PROVINCE INFORMATION */}

            <aside className="flex min-w-0 flex-col">
              {/* CARD HEADER */}

              <div className="mb-3 flex items-center justify-between gap-2">
                <div>
                  <p className="text-[9px] font-extrabold uppercase tracking-[0.15em] text-[#087B5A]">
                    DAFA
                  </p>

                  <h3 className="mt-1 text-base font-extrabold text-[#102A22]">
                    {t.information}
                  </h3>
                </div>

                <span className="rounded-full bg-emerald-50 px-2.5 py-1.5 text-[8px] font-extrabold uppercase tracking-wide text-emerald-700">
                  {t.provinces}
                </span>
              </div>

              {/* INFORMATION CARD */}

              <div className="flex-1">
                <ProvinceDetails
                  active={activeShape}
                  language={currentLanguage}
                  t={t}
                  onClose={() => {
                    setHoveredId(null);
                    setSelectedId("badakhshan");
                  }}
                  onSelectDefault={() => {
                    setHoveredId(null);
                    setSelectedId("badakhshan");
                  }}
                />
              </div>

              {/* CARD FOOTER */}

              <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                <div className="flex items-start gap-2">
                  <FaMapMarkerAlt className="mt-0.5 shrink-0 text-[#087B5A]" />

                  <p className="text-[10px] leading-5 text-slate-500">
                    {t.hint}
                  </p>
                </div>
              </div>
            </aside>
          </motion.div>

          {/* DISCLAIMER */}

          <p className="mt-5 text-center text-[10px] leading-5 text-slate-400">
            {t.note}
          </p>
        </div>
      </section>
    </MotionConfig>
  );
}
