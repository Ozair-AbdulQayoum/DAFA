import { useEffect, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

/* =====================================================
   DEFAULT DATA
   Same content as ActivitiesData.js. Used while loading
   or if the API fails. Exported so other pages
   (WhatWeDo, ActivityDetails) can reuse it.
===================================================== */

export const DEFAULT_ACTIVITIES = [
  {
    slug: "manual-demining-teams",
    title: "Manual Demining Teams",
    shortTitle: "Manual Demining",
    abbreviation: "MDT",
    description:
      "DAFA's manual demining teams conduct systematic clearance operations to identify and remove landmines and other explosive hazards from contaminated areas.",
    images: [
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1578496781985-452d4a934d50?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=1200&q=85",
    ],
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
    images: [
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1590274853856-f22d5ee3d228?auto=format&fit=crop&w=1200&q=85",
    ],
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
    images: [
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=85",
    ],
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
    images: [
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1581091870622-3e6e9c7b9f2b?auto=format&fit=crop&w=1200&q=85",
    ],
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
    images: [
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1494386346843-e12284507169?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=1200&q=85",
    ],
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
    images: [
      "https://images.unsplash.com/photo-1558788353-f76d92427f16?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1200&q=85",
    ],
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
    images: [
      "https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=1200&q=85",
    ],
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
    images: [
      "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=85",
    ],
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
    images: [
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=85",
    ],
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
    images: [
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85",
    ],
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
    images: [
      "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85",
    ],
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
    images: [
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=85",
    ],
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
    images: [
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=85",
    ],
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

// Vite env var. Change to process.env.REACT_APP_API_URL if you use CRA.
const API_URL = import.meta.env?.VITE_API_URL || "";

const EASE = [0.22, 1, 0.36, 1];

/* =====================================================
   DATA HOOK (exported so WhatWeDo / ActivityDetails can use it too)
   GET /api/activities  →  [ ...activities ]
                        or { section?, activities: [ ... ] }
===================================================== */

export function useActivities() {
  const [state, setState] = useState({
    activities: DEFAULT_ACTIVITIES,
    section: DEFAULT_SECTION,
  });

  useEffect(() => {
    if (!API_URL) return;

    const controller = new AbortController();

    fetch(`${API_URL}/api/activities`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok)
          throw new Error(`Activities request failed: ${res.status}`);
        return res.json();
      })
      .then((json) => {
        const payload = json?.data ?? json;
        const list = Array.isArray(payload) ? payload : payload?.activities;
        const valid = Array.isArray(list)
          ? list.filter((a) => a?.slug && a?.title)
          : [];

        setState({
          activities: valid.length ? valid : DEFAULT_ACTIVITIES,
          section: {
            ...DEFAULT_SECTION,
            ...(Array.isArray(payload) ? {} : payload?.section),
          },
        });
      })
      .catch((err) => {
        if (err.name !== "AbortError") console.error(err);
      });

    return () => controller.abort();
  }, []);

  return state;
}

/* =====================================================
   PROGRAM CARD
===================================================== */

function ProgramCard({ program, index, categoryLabel }) {
  const images = Array.isArray(program.images) ? program.images : [];
  const primary = images[0] || program.image || "";
  const secondary = images[1] || "";
  const title = program.title || program.shortTitle || "DAFA Program";
  const chips = (program.activities || []).slice(0, 3);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: EASE }}
      className="group relative isolate flex min-h-[460px] flex-col justify-end overflow-hidden rounded-2xl border border-[#0B3D2E]/10 bg-[#0B3D2E] shadow-[0_14px_35px_rgba(15,23,42,0.10)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_26px_55px_rgba(15,23,42,0.20)] focus-within:ring-2 focus-within:ring-[#F97316] focus-within:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:transform-none sm:min-h-[490px] sm:rounded-3xl md:last:odd:col-span-2 lg:min-h-[540px] lg:last:odd:col-span-1"
    >
      {/* ---------- IMAGES (second one fades in on hover) ---------- */}
      {primary ? (
        <img
          src={primary}
          alt={title}
          loading={index === 0 ? "eager" : "lazy"}
          decoding="async"
          className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      ) : (
        <div className="absolute inset-0 -z-10 flex items-center justify-center bg-[#0B3D2E] px-6 text-center">
          <span className="text-sm font-semibold leading-6 text-white/80">
            DAFA Humanitarian Mine Action
          </span>
        </div>
      )}

      {secondary && (
        <img
          src={secondary}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100 motion-reduce:transition-none"
        />
      )}

      {/* ---------- OVERLAYS ---------- */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#031F18] via-[#0B3D2E]/35 to-[#031F18]/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-4/5 bg-gradient-to-t from-[#031F18]/95 via-[#031F18]/55 to-transparent"
      />

      {/* Orange accent that sweeps across the top on hover */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[#F97316] transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
      />

      {/* ---------- TOP META ---------- */}
      <div className="absolute inset-x-5 top-5 flex items-start justify-between sm:inset-x-6 sm:top-6">
        <div className="flex items-center gap-3">
          <span className="text-3xl font-light leading-none tracking-[-0.05em] text-white/90 tabular-nums sm:text-4xl">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span aria-hidden="true" className="h-px w-8 bg-white/30 sm:w-10" />
        </div>

        {program.abbreviation && (
          <span className="rounded-full border border-white/20 bg-[#031F18]/45 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/95 backdrop-blur-md">
            {program.abbreviation}
          </span>
        )}
      </div>

      {/* ---------- CONTENT ---------- */}
      <div className="p-5 sm:p-6 lg:p-7">
        <div className="mb-3 flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-[3px] w-7 rounded-full bg-[#F97316] transition-all duration-500 group-hover:w-12 motion-reduce:transition-none"
          />
          <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/70">
            {categoryLabel}
          </span>
        </div>

        <h3 className="max-w-[94%] text-xl font-extrabold leading-[1.15] tracking-[-0.025em] text-white sm:text-2xl">
          {title}
        </h3>

        {program.description && (
          <p className="mt-3 line-clamp-3 max-w-[95%] text-[13px] leading-6 text-white/75 sm:text-sm">
            {program.description}
          </p>
        )}

        {/* Key activities: always visible on small screens,
            revealed on hover/focus on large screens */}
        {chips.length > 0 && (
          <ul
            aria-label={`Key activities of ${title}`}
            className="mt-4 flex flex-wrap gap-1.5 transition-all duration-500 motion-reduce:transition-none lg:max-h-0 lg:overflow-hidden lg:opacity-0 lg:group-focus-within:mt-4 lg:group-focus-within:max-h-24 lg:group-focus-within:opacity-100 lg:group-hover:max-h-24 lg:group-hover:opacity-100"
          >
            {chips.map((activity) => (
              <li
                key={activity}
                className="max-w-full truncate rounded-full border border-white/15 bg-white/[0.08] px-2.5 py-1 text-[10px] font-medium text-white/85 backdrop-blur-sm"
              >
                {activity}
              </li>
            ))}
          </ul>
        )}

        {/* Stretched link: the whole card is clickable */}
        <Link
          to={`/what-we-do/${program.slug}`}
          aria-label={`Explore ${title}`}
          className="mt-5 inline-flex min-h-[40px] items-center gap-3 border-b border-white/25 pb-1 text-xs font-bold text-white transition-all duration-300 after:absolute after:inset-0 after:content-[''] hover:gap-4 hover:border-[#F97316] hover:text-[#F97316] focus:outline-none motion-reduce:transition-none"
        >
          <span>Explore Program</span>
          <FaArrowRight
            aria-hidden="true"
            className="text-[10px] transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
          />
        </Link>
      </div>

      {/* Hover border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl border border-white/0 transition-colors duration-500 group-hover:border-white/20 motion-reduce:transition-none sm:rounded-3xl"
      />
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
  const featured = (flagged.length ? flagged : activities).slice(
    0,
    section.featuredCount,
  );

  return (
    // Respects the visitor's reduced-motion setting for every animation inside
    <MotionConfig reducedMotion="user">
      <section
        id="programs"
        aria-labelledby="programs-section-title"
        className="relative overflow-hidden bg-[#F7FBF8] py-16 font-[Poppins] sm:py-20 lg:py-24"
      >
        {/* Soft background accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute -right-32 top-0 h-80 w-80 rounded-full bg-[#087B5A]/[0.06] blur-3xl" />
          <div className="absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[#F97316]/[0.05] blur-3xl" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-12">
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
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0B3D2E] sm:text-xs sm:tracking-[0.22em]">
                {section.label}
              </span>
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
                <span className="block bg-gradient-to-r from-[#0B3D2E] to-[#087B5A] bg-clip-text text-transparent">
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
                key={program.slug}
                program={program}
                index={index}
                categoryLabel={section.categoryLabel}
              />
            ))}
          </div>

          {/* ============ VIEW ALL ============ */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-10 flex flex-col items-center gap-3 sm:mt-12"
          >
            <Link
              to="/what-we-do"
              className="group inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-xl bg-[#0B3D2E] px-7 text-sm font-bold text-white shadow-[0_8px_22px_rgba(11,61,46,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0A5A42] hover:shadow-[0_12px_28px_rgba(11,61,46,0.24)] active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:transform-none sm:w-auto"
            >
              <span>View All {activities.length} Programs</span>
              <FaArrowRight
                aria-hidden="true"
                className="text-xs transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
