import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { FaArrowRight, FaChevronDown, FaChevronUp } from "react-icons/fa";

// ============================================================
// ACTIVITIES DATA
// ============================================================

const whatWeDoData = [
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

// ============================================================
// ACTIVITIES COMPONENT
// ============================================================

export default function Activities() {
  const [showAll, setShowAll] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const visibleActivities = showAll ? whatWeDoData : whatWeDoData.slice(0, 4);

  return (
    <main className="bg-[#F7FBF8]">
      <section className="py-10 sm:py-12 lg:py-14">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-12">
          {/* HEADER */}

          <motion.div
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mx-auto mb-8 max-w-3xl text-center sm:mb-9 lg:mb-10"
          >
            <div className="mb-3 flex items-center justify-center gap-3">
              <span
                aria-hidden="true"
                className="h-[2px] w-8 rounded-full bg-[#F97316] sm:w-10"
              />

              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0B3D2E] sm:text-xs">
                Our Capabilities
              </span>

              <span
                aria-hidden="true"
                className="h-[2px] w-8 rounded-full bg-[#F97316] sm:w-10"
              />
            </div>

            <h1 className="text-2xl font-extrabold leading-[1.08] tracking-[-0.04em] text-[#0F172A] sm:text-3xl lg:text-[2.7rem]">
              Humanitarian Mine Action
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base sm:leading-7">
              Explore the activities and technical capabilities through which
              DAFA supports communities affected by mines and explosive hazards.
            </p>
          </motion.div>

          {/* ACTIVITIES GRID */}

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {visibleActivities.map((activity, index) => {
              const image = activity?.images?.[0] || "";
              const title = activity?.title || "DAFA Activity";
              const slug = activity?.slug || "";

              return (
                <motion.article
                  key={slug || `activity-${index}`}
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 25 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.55,
                    delay: shouldReduceMotion ? 0 : (index % 3) * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group"
                >
                  <Link
                    to={`/what-we-do/${slug}`}
                    aria-label={`Explore ${title}`}
                    className="
                      relative block h-[450px] overflow-hidden rounded-2xl
                      border border-[#0B3D2E]/10 bg-[#0B3D2E]
                      shadow-[0_14px_35px_rgba(15,23,42,0.09)]
                      transition-all duration-500
                      hover:-translate-y-1
                      hover:shadow-[0_22px_50px_rgba(15,23,42,0.15)]
                      focus:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-[#F97316]
                      focus-visible:ring-offset-2
                      sm:h-[480px] sm:rounded-3xl lg:h-[500px]
                    "
                  >
                    {/* IMAGE */}

                    {image ? (
                      <img
                        src={image}
                        alt={title}
                        loading={index === 0 ? "eager" : "lazy"}
                        decoding="async"
                        className="
                          absolute inset-0 h-full w-full object-cover
                          transition-transform duration-[900ms] ease-out
                          group-hover:scale-[1.045]
                        "
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-[#0B3D2E]">
                        <span className="max-w-xs px-6 text-center text-sm font-semibold leading-6 text-white/70">
                          DAFA Humanitarian Mine Action
                        </span>
                      </div>
                    )}

                    {/* IMAGE OVERLAY */}

                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#031F18]/95 via-[#0B3D2E]/25 to-black/5"
                    />

                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[68%] bg-gradient-to-t from-[#031F18] via-[#031F18]/75 to-transparent"
                    />

                    {/* TOP META */}

                    <div className="absolute left-5 right-5 top-5 flex items-start justify-between sm:left-6 sm:right-6 sm:top-6">
                      <span className="text-3xl font-light leading-none tracking-[-0.05em] text-white/90 sm:text-4xl">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="rounded-full border border-white/20 bg-[#031F18]/40 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.16em] text-white/95 backdrop-blur-md">
                        Activity
                      </span>
                    </div>

                    {/* CONTENT */}

                    <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 lg:p-7">
                      <div
                        aria-hidden="true"
                        className="mb-4 h-[3px] w-8 rounded-full bg-[#F97316] transition-all duration-500 group-hover:w-14"
                      />

                      <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white/60">
                        <span>Humanitarian Mine Action</span>

                        <span aria-hidden="true" className="text-white/25">
                          /
                        </span>

                        <span>DAFA</span>
                      </div>

                      <h2 className="max-w-[94%] text-xl font-extrabold leading-[1.15] tracking-[-0.025em] text-white sm:text-2xl">
                        {title}
                      </h2>

                      {activity?.description && (
                        <p className="mt-3 line-clamp-3 max-w-[95%] text-xs leading-5 text-white/70 sm:text-sm sm:leading-6">
                          {activity.description}
                        </p>
                      )}

                      <span className="mt-5 inline-flex min-h-10 items-center gap-3 border-b border-white/30 pb-1 text-xs font-bold text-white transition-all duration-300 group-hover:gap-4 group-hover:border-[#F97316] group-hover:text-[#F97316]">
                        <span>Explore Activity</span>

                        <FaArrowRight
                          aria-hidden="true"
                          className="text-[10px] transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </span>
                    </div>

                    {/* HOVER BORDER */}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-2xl border border-white/0 transition-colors duration-500 group-hover:border-white/20 sm:rounded-3xl"
                    />
                  </Link>
                </motion.article>
              );
            })}
          </div>

          {/* SHOW MORE / SHOW LESS */}

          {whatWeDoData.length > 4 && (
            <motion.div
              initial={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 15 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.5,
                delay: shouldReduceMotion ? 0 : 0.15,
              }}
              className="mt-8 flex justify-center sm:mt-10"
            >
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                aria-expanded={showAll}
                className="
                  group inline-flex min-h-[50px] items-center justify-center
                  gap-3 rounded-xl bg-[#0B3D2E] px-6 text-sm font-bold
                  text-white shadow-[0_8px_22px_rgba(11,61,46,0.13)]
                  transition-all duration-300
                  hover:-translate-y-0.5 hover:bg-[#0A5A42]
                  hover:shadow-[0_12px_28px_rgba(11,61,46,0.18)]
                  focus:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#F97316]
                  focus-visible:ring-offset-2
                "
              >
                <span>{showAll ? "Show Less" : "See More Activities"}</span>

                {showAll ? (
                  <FaChevronUp
                    aria-hidden="true"
                    size={11}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5"
                  />
                ) : (
                  <FaChevronDown
                    aria-hidden="true"
                    size={11}
                    className="transition-transform duration-300 group-hover:translate-y-0.5"
                  />
                )}
              </button>
            </motion.div>
          )}
        </div>
      </section>
    </main>
  );
}
