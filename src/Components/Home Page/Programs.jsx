import { useEffect, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

/* =====================================================
   CONFIG
===================================================== */

// Vite env var. Change to process.env.REACT_APP_API_URL if you use CRA.
const API_URL = (import.meta.env?.VITE_API_URL || "").replace(/\/$/, "");
const CACHE_KEY = "dafa:activities";
const FRESH_MS = 60_000; // skip refetching if data was loaded less than a minute ago
const EASE = [0.22, 1, 0.36, 1];

/**
 * API contract for GET /api/activities (directly or inside `{ data }`):
 *   [ ...activities ]   or   { section?, activities: [ ... ] }
 *
 * activity: {
 *   _id?, slug, title, shortTitle, abbreviation, description, overview,
 *   images: [url or backend path, ...],   // first image is the card image
 *   activities: [string, ...],
 *   featured?: boolean,                   // shown on the home page
 *   order?: number                        // optional manual sorting
 * }
 * section: { label, title, highlight, description, categoryLabel, featuredCount }
 */

/* =====================================================
   DEFAULT DATA
   Used while loading or if the API fails. Exported so other pages
   (WhatWeDo, ActivityDetails) can reuse it.

   `images` is empty on purpose: cards fall back to a branded gradient.
   Add DAFA's own field photos here (or upload them in the admin panel).
===================================================== */

export const DEFAULT_ACTIVITIES = [
  {
    slug: "manual-demining-teams",
    title: "Manual Demining Teams",
    shortTitle: "Manual Demining",
    abbreviation: "MDT",
    description:
      "DAFA's manual demining teams conduct systematic clearance operations to identify and remove landmines and other explosive hazards from contaminated areas.",
    images: [],
    overview:
      "Manual demining is an important component of humanitarian mine action. DAFA's trained personnel work systematically to identify hazardous areas and safely clear explosive hazards in accordance with approved procedures and safety standards.",
    activities: [
      "Manual mine clearance",
      "Hazard identification",
      "Systematic search operations",
      "Ground preparation and clearance",
      "Quality assurance and safety procedures",
    ],
  },
  {
    slug: "mechanical-mdu",
    title: "Mechanical MDU",
    shortTitle: "Mechanical MDU",
    abbreviation: "MDU",
    description:
      "Mechanical demining units support the clearance of contaminated land through the use of specialized machinery and trained technical personnel.",
    images: [],
    overview:
      "Mechanical demining provides an important capability for supporting humanitarian mine action operations. Specialized machinery can be used in appropriate environments to assist with the preparation and clearance of contaminated areas.",
    activities: [
      "Mechanical ground preparation",
      "Mechanical clearance support",
      "Contaminated area preparation",
      "Operational safety procedures",
      "Machine-supported mine action operations",
    ],
  },
  {
    slug: "improvised-explosive-devices",
    title: "Improvised Explosive Devices",
    shortTitle: "Improvised Explosive Devices",
    abbreviation: "IED",
    description:
      "DAFA supports humanitarian mine action activities addressing risks associated with improvised explosive devices and other explosive hazards.",
    images: [],
    overview:
      "Improvised explosive devices can create serious risks for communities, humanitarian personnel and infrastructure. DAFA's trained personnel work within approved operational procedures to address explosive hazards safely.",
    activities: [
      "Explosive hazard identification",
      "Risk assessment",
      "Hazard management",
      "Operational safety",
      "Community risk reduction",
    ],
  },
  {
    slug: "explosive-ordnance-disposal",
    title: "Explosive Ordnance Disposal",
    shortTitle: "Explosive Ordnance Disposal",
    abbreviation: "EOD",
    description:
      "DAFA's EOD capability supports the safe identification, assessment and disposal of explosive ordnance and other hazardous items.",
    images: [],
    overview:
      "Explosive ordnance disposal requires specialized knowledge, trained personnel and strict safety procedures. DAFA's EOD activities contribute to reducing risks to communities and operational personnel.",
    activities: [
      "Explosive ordnance identification",
      "Hazard assessment",
      "EOD response",
      "Safe disposal operations",
      "Post-operation safety procedures",
    ],
  },
  {
    slug: "explosive-ordnance-risk-education",
    title: "Explosive Ordnance Risk Education",
    shortTitle: "Risk Education",
    abbreviation: "EORE",
    description:
      "Explosive Ordnance Risk Education helps communities understand explosive hazards and adopt safer behaviours in contaminated and potentially hazardous areas.",
    images: [],
    overview:
      "Risk education is an essential part of humanitarian mine action. DAFA works with communities to increase awareness of explosive hazards and reduce the likelihood of accidents.",
    activities: [
      "Community awareness",
      "Safety education",
      "Risk communication",
      "Community engagement",
      "Explosive hazard awareness",
    ],
  },
  {
    slug: "mine-detection-dog-teams",
    title: "Mine Detection Dog Teams",
    shortTitle: "Mine Detection Dog Teams",
    abbreviation: "MDD",
    description:
      "Mine Detection Dog Teams support mine action operations by using trained dogs and handlers to help identify areas that may contain explosive hazards.",
    images: [],
    overview:
      "Mine detection dogs can provide an important capability in humanitarian mine action. Working with trained handlers, the teams support the investigation and identification of potential explosive contamination.",
    activities: [
      "Mine detection",
      "Area investigation",
      "Dog and handler operations",
      "Operational verification",
      "Safety and quality procedures",
    ],
  },
  {
    slug: "natural-disaster-management",
    title: "Support to Natural Disaster Management",
    shortTitle: "Natural Disaster Management",
    abbreviation: "NDM",
    description:
      "DAFA provides appropriate operational support to humanitarian efforts related to natural disaster management and emergency response.",
    images: [],
    overview:
      "Natural disasters can create significant humanitarian challenges. DAFA's operational experience and field capabilities can support appropriate emergency and humanitarian response activities.",
    activities: [
      "Emergency support",
      "Field coordination",
      "Humanitarian response",
      "Operational assistance",
      "Community support",
    ],
  },
  {
    slug: "battle-area-clearance",
    title: "Battle Area Clearance",
    shortTitle: "Battle Area Clearance",
    abbreviation: "BAC",
    description:
      "Battle Area Clearance focuses on identifying and clearing explosive remnants of war and unexploded ordnance from areas affected by armed conflict.",
    images: [],
    overview:
      "Areas affected by conflict can contain unexploded ordnance and other explosive remnants. Battle Area Clearance helps reduce these hazards and supports the safe use of affected land.",
    activities: [
      "Battlefield investigation",
      "Explosive hazard identification",
      "Unexploded ordnance clearance",
      "Area reduction",
      "Quality and safety management",
    ],
  },
  {
    slug: "area-clearance",
    title: "Area Clearance",
    shortTitle: "Area Clearance",
    abbreviation: "AC",
    description:
      "DAFA conducts area clearance activities to identify and remove explosive hazards and help return contaminated land to safe use.",
    images: [],
    overview:
      "Area clearance involves systematic operations to address confirmed hazardous areas. These activities help communities safely access land for homes, agriculture, infrastructure and other purposes.",
    activities: [
      "Hazardous area clearance",
      "Systematic search",
      "Explosive hazard removal",
      "Land release support",
      "Quality assurance",
    ],
  },
  {
    slug: "non-technical-survey",
    title: "Non-Technical Survey",
    shortTitle: "Non-Technical Survey",
    abbreviation: "NTS",
    description:
      "Non-Technical Survey collects and analyses information to identify, assess and define suspected hazardous areas without physical intervention.",
    images: [],
    overview:
      "Non-Technical Survey is an important land release activity. Survey teams gather information from communities, historical records and other available sources to understand the possible presence of explosive hazards.",
    activities: [
      "Community interviews",
      "Historical information gathering",
      "Hazard assessment",
      "Suspected hazardous area identification",
      "Land release documentation",
    ],
  },
  {
    slug: "technical-survey",
    title: "Technical Survey",
    shortTitle: "Technical Survey",
    abbreviation: "TS",
    description:
      "Technical Survey investigates suspected hazardous areas through systematic field activities to determine the presence and extent of explosive contamination.",
    images: [],
    overview:
      "Technical Survey provides more detailed information about suspected hazardous areas. Survey teams conduct approved field activities to establish the nature and extent of contamination.",
    activities: [
      "Field investigation",
      "Hazard confirmation",
      "Boundary identification",
      "Contamination assessment",
      "Technical documentation",
    ],
  },
  {
    slug: "victim-assistance",
    title: "Victim Assistance",
    shortTitle: "Victim Assistance",
    abbreviation: "VA",
    description:
      "Victim Assistance supports people affected by landmines and explosive remnants of war by helping connect them with appropriate assistance and services.",
    images: [],
    overview:
      "Victim assistance aims to help individuals and communities affected by mine and explosive ordnance incidents access appropriate support, services and opportunities.",
    activities: [
      "Victim support",
      "Community engagement",
      "Referral to appropriate services",
      "Awareness and support activities",
      "Coordination with relevant stakeholders",
    ],
  },
  {
    slug: "integrated-technical-survey-clearance",
    title: "Integrated Technical Survey & Clearance",
    shortTitle: "Integrated Survey & Clearance",
    abbreviation: "ITSC",
    description:
      "Integrated Technical Survey and Clearance combines survey and clearance activities to investigate and address explosive hazards through an integrated operational approach.",
    images: [],
    overview:
      "Integrated survey and clearance allows technical investigation and clearance activities to work together within a coordinated operational process. This approach can support efficient identification and release of contaminated land.",
    activities: [
      "Technical investigation",
      "Hazard confirmation",
      "Clearance operations",
      "Land release support",
      "Quality assurance and documentation",
    ],
  },
];

const DEFAULT_SECTION = {
  label: "Our Programs",
  title: "Protecting Communities Through",
  highlight: "Humanitarian Mine Action",
  description:
    "Explore the key areas of work through which DAFA helps create safer communities across Afghanistan.",
  categoryLabel: "Humanitarian Mine Action",
  featuredCount: 3,
};

const DEFAULT_STATE = {
  activities: DEFAULT_ACTIVITIES,
  section: DEFAULT_SECTION,
};

/* =====================================================
   HELPERS
===================================================== */

const resolveAssetUrl = (src) => {
  if (typeof src !== "string" || !src.trim()) return "";
  if (/^(https?:|data:|blob:)/i.test(src)) return src;
  return `${API_URL}${src.startsWith("/") ? "" : "/"}${src}`;
};

function normalizeActivities(payload) {
  const list = Array.isArray(payload) ? payload : payload?.activities;

  const valid = Array.isArray(list)
    ? list
        .filter((a) => a?.slug && a?.title)
        .map((a) => ({
          ...a,
          images: (Array.isArray(a.images) ? a.images : [a.image])
            .map(resolveAssetUrl)
            .filter(Boolean),
          activities: Array.isArray(a.activities) ? a.activities : [],
        }))
        // Items with a numeric `order` come first; the rest keep API order.
        .sort((a, b) => {
          const ao = Number.isFinite(a.order) ? a.order : Infinity;
          const bo = Number.isFinite(b.order) ? b.order : Infinity;
          return ao === bo ? 0 : ao - bo;
        })
    : [];

  return {
    activities: valid.length ? valid : DEFAULT_ACTIVITIES,
    section: {
      ...DEFAULT_SECTION,
      ...(Array.isArray(payload) ? {} : payload?.section),
    },
  };
}

const readCache = () => {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    return raw ? normalizeActivities(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
};

const writeCache = (raw) => {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(raw));
  } catch {
    /* storage unavailable – ignore */
  }
};

/* =====================================================
   DATA HOOK (exported so WhatWeDo / ActivityDetails can use it too)
   Cached data renders instantly; fresh data replaces it when it arrives.
   All components share one request and one in-memory copy.
   Returns { activities, section, isLoading, error }.
===================================================== */

let memoryState = null;
let lastFetched = 0;
let inflight = null;

function loadActivities() {
  if (!API_URL) return Promise.resolve(null);
  if (inflight) return inflight;

  inflight = fetch(`${API_URL}/api/activities`, {
    headers: { Accept: "application/json" },
  })
    .then((res) => {
      if (!res.ok) throw new Error(`Activities request failed: ${res.status}`);
      return res.json();
    })
    .then((json) => {
      const raw = json?.data ?? json;
      memoryState = normalizeActivities(raw);
      lastFetched = Date.now();
      writeCache(raw);
      return memoryState;
    })
    .finally(() => {
      inflight = null;
    });

  return inflight;
}

export function useActivities() {
  const [state, setState] = useState(
    () => memoryState ?? readCache() ?? DEFAULT_STATE,
  );
  const [status, setStatus] = useState({ isLoading: false, error: null });

  useEffect(() => {
    if (!API_URL) return;
    if (memoryState && Date.now() - lastFetched < FRESH_MS) {
      setState(memoryState);
      return;
    }

    let cancelled = false;
    setStatus({ isLoading: true, error: null });

    loadActivities()
      .then((next) => {
        if (cancelled) return;
        if (next) setState(next);
        setStatus({ isLoading: false, error: null });
      })
      .catch((error) => {
        if (cancelled) return;
        console.error(error);
        setStatus({ isLoading: false, error });
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { ...state, ...status };
}

/* =====================================================
   PROGRAM CARD
===================================================== */

function ProgramCard({ program, index, categoryLabel }) {
  const [imageFailed, setImageFailed] = useState(false);

  const title = program.title || program.shortTitle || "DAFA program";
  const image = program.images?.[0] || "";
  const showImage = image && !imageFailed;
  const chips = (program.activities || []).slice(0, 3);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      // Stagger within a row only, so cards further down never wait long.
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: EASE }}
      className="group relative isolate flex min-h-[460px] flex-col justify-end overflow-hidden rounded-2xl border border-[#0B3D2E]/10 bg-[#0B3D2E] shadow-[0_14px_35px_rgba(15,23,42,0.10)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_26px_55px_rgba(15,23,42,0.20)] motion-reduce:transition-none motion-reduce:hover:transform-none sm:min-h-[490px] sm:rounded-3xl md:last:odd:col-span-2 lg:min-h-[540px] lg:last:odd:col-span-1"
    >
      {/* ---------- IMAGE (decorative: the heading names the program) ---------- */}
      {showImage ? (
        <img
          src={image}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
          className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-br from-[#0B3D2E] via-[#0A5A42] to-[#087B5A]"
        >
          {/* Large faded abbreviation fills the card when there is no photo */}
          {program.abbreviation && (
            <span className="absolute -right-3 top-10 select-none text-[7rem] font-extrabold leading-none tracking-tighter text-white/[0.06] sm:text-[9rem]">
              {program.abbreviation}
            </span>
          )}
        </div>
      )}

      {/* ---------- OVERLAYS (keep text readable on any photo) ---------- */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#031F18] via-[#0B3D2E]/35 to-[#031F18]/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-4/5 bg-gradient-to-t from-[#031F18]/95 via-[#031F18]/55 to-transparent"
      />

      {/* ---------- ABBREVIATION ---------- */}
      {program.abbreviation && (
        <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-[#031F18]/55 px-3 py-1.5 text-xs font-semibold tracking-wide text-white backdrop-blur-md sm:left-6 sm:top-6">
          {program.abbreviation}
        </span>
      )}

      {/* ---------- CONTENT ---------- */}
      <div className="p-5 sm:p-6 lg:p-7">
        <div className="mb-3 flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-[3px] w-7 rounded-full bg-[#F97316] transition-[width] duration-500 group-hover:w-12 motion-reduce:transition-none"
          />
          <span className="text-xs font-medium text-white/75">
            {categoryLabel}
          </span>
        </div>

        <h3 className="max-w-[94%] text-xl font-extrabold leading-[1.15] tracking-[-0.025em] text-white sm:text-2xl">
          {title}
        </h3>

        {program.description && (
          <p className="mt-3 line-clamp-3 max-w-[95%] text-[13px] leading-6 text-white/80 sm:text-sm">
            {program.description}
          </p>
        )}

        {/* Key activities: always visible (hover-only content is unreachable on touch screens) */}
        {chips.length > 0 && (
          <ul
            aria-label={`Key activities of ${title}`}
            className="mt-4 flex flex-wrap gap-1.5"
          >
            {chips.map((activity, i) => (
              <li
                key={`${activity}-${i}`}
                className="max-w-full truncate rounded-full border border-white/15 bg-white/[0.08] px-2.5 py-1 text-[11px] font-medium text-white/90 backdrop-blur-sm"
              >
                {activity}
              </li>
            ))}
          </ul>
        )}

        {/* Stretched link: the whole card is clickable. The focus ring is drawn
            around the whole card, and only for keyboard users. */}
        <Link
          to={`/what-we-do/${encodeURIComponent(program.slug)}`}
          className="mt-5 inline-flex min-h-[40px] items-center gap-3 border-b border-white/25 pb-1 text-xs font-bold text-white transition-[gap,color,border-color] duration-300 after:absolute after:inset-0 after:rounded-2xl after:content-[''] hover:gap-4 hover:border-[#F97316] hover:text-[#FDBA74] focus:outline-none focus-visible:after:ring-2 focus-visible:after:ring-[#F97316] focus-visible:after:ring-offset-2 motion-reduce:transition-none sm:after:rounded-3xl"
        >
          <span>
            Explore program
            <span className="sr-only">: {title}</span>
          </span>
          <FaArrowRight
            aria-hidden="true"
            className="text-[10px] transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
          />
        </Link>
      </div>
    </motion.article>
  );
}

/* =====================================================
   PROGRAMS SECTION
===================================================== */

export default function Programs() {
  const { activities, section } = useActivities();

  // Prefer activities flagged `featured: true` in the admin panel,
  // otherwise show the first few.
  const flagged = activities.filter((a) => a.featured);
  const count = Number(section.featuredCount);
  const featured = (flagged.length ? flagged : activities).slice(
    0,
    count > 0 ? count : DEFAULT_SECTION.featuredCount,
  );

  return (
    // Respects the visitor's reduced-motion setting for every animation inside
    <MotionConfig reducedMotion="user">
      <section
        id="programs"
        aria-labelledby="programs-section-title"
        className="overflow-hidden bg-[#F7FBF8] py-16 font-[Poppins] sm:py-20 lg:py-24"
      >
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-12">
          {/* ============ HEADER ============ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mx-auto mb-10 max-w-3xl text-center sm:mb-12 lg:mb-14"
          >
            <div className="mb-4 flex items-center justify-center gap-3">
              <span
                aria-hidden="true"
                className="h-[2px] w-8 rounded-full bg-[#F97316] sm:w-10"
              />
              <p className="text-sm font-semibold text-[#0B3D2E]">
                {section.label}
              </p>
              <span
                aria-hidden="true"
                className="h-[2px] w-8 rounded-full bg-[#F97316] sm:w-10"
              />
            </div>

            <h2
              id="programs-section-title"
              className="text-[1.75rem] font-extrabold leading-[1.1] tracking-[-0.035em] text-[#0F172A] sm:text-4xl lg:text-[2.9rem]"
            >
              {section.title}
              {section.highlight && (
                <span className="block text-[#087B5A]">
                  {section.highlight}
                </span>
              )}
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              {section.description}
            </p>
          </motion.div>

          {/* ============ CARDS ============ */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {featured.map((program, index) => (
              <ProgramCard
                key={program._id ?? program.slug}
                program={program}
                index={index}
                categoryLabel={section.categoryLabel}
              />
            ))}
          </div>

          {/* ============ VIEW ALL ============ */}
          <div className="mt-10 flex justify-center sm:mt-12">
            <Link
              to="/what-we-do"
              className="group inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-xl bg-[#0B3D2E] px-7 text-sm font-bold text-white shadow-[0_8px_22px_rgba(11,61,46,0.18)] transition-[transform,background-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:bg-[#0A5A42] hover:shadow-[0_12px_28px_rgba(11,61,46,0.24)] active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:transform-none sm:w-auto"
            >
              <span>View all {activities.length} programs</span>
              <FaArrowRight
                aria-hidden="true"
                className="text-xs transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
