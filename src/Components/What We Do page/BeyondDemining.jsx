import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

// ================= BEYOND DEMINING DATA =================

const beyondDeminingData = [
  {
    slug: "vocational-training",
    title: "Vocational Training",
    shortTitle: "Vocational Training",
    abbreviation: "VT",

    description:
      "DAFA supports vulnerable and affected communities through vocational training opportunities designed to strengthen practical skills, livelihoods, and economic resilience.",

    images: [
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=85",
    ],

    overview:
      "Vocational training is an important part of DAFA's humanitarian support beyond mine action. The program helps individuals develop practical skills that can improve their ability to access employment, generate income, and build more sustainable livelihoods.",

    activities: [
      "Identification of training needs",
      "Vocational skills development",
      "Practical and technical training",
      "Livelihood support",
      "Community-based training",
      "Support for employment and income generation",
    ],
  },

  {
    slug: "cash-for-work-intervention",
    title: "Cash for Work Intervention",
    shortTitle: "Cash for Work",
    abbreviation: "CFW",

    description:
      "DAFA's Cash for Work interventions provide temporary employment opportunities while supporting communities and contributing to local humanitarian activities.",

    images: [
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85",
    ],

    overview:
      "Cash for Work provides short-term employment opportunities to vulnerable community members while supporting useful community activities. The approach helps households meet immediate needs and strengthens local participation in humanitarian interventions.",

    activities: [
      "Community needs assessment",
      "Selection of eligible participants",
      "Short-term employment opportunities",
      "Community-based work activities",
      "Cash assistance through employment",
      "Monitoring and reporting",
    ],
  },

  {
    slug: "emergency-relief",
    title: "Emergency Relief",
    shortTitle: "Emergency Relief",
    abbreviation: "ER",

    description:
      "DAFA provides humanitarian emergency support to communities affected by crises, helping address immediate needs and strengthen community resilience.",

    images: [
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1200&q=85",
    ],

    overview:
      "DAFA's humanitarian support extends beyond demining to include emergency relief activities when communities face urgent humanitarian needs. Support is designed to assist affected people and contribute to coordinated emergency response efforts.",

    activities: [
      "Emergency needs assessment",
      "Humanitarian assistance",
      "Distribution of essential supplies",
      "Support to affected households",
      "Emergency response coordination",
      "Community support and follow-up",
    ],
  },

  {
    slug: "other-humanitarian-support",
    title: "Other Humanitarian Support",
    shortTitle: "Humanitarian Support",
    abbreviation: "OHS",

    description:
      "DAFA's humanitarian support extends beyond demining through community-focused initiatives that respond to emerging needs and help vulnerable populations.",

    images: [
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=1200&q=85",
    ],

    overview:
      "Beyond its core mine action activities, DAFA contributes to broader humanitarian efforts that support vulnerable communities. These initiatives are adapted to local needs and may be implemented in coordination with communities, partners, and other humanitarian stakeholders.",

    activities: [
      "Community support initiatives",
      "Humanitarian assistance",
      "Support for vulnerable communities",
      "Emergency and recovery support",
      "Community engagement",
      "Coordination with humanitarian partners",
    ],
  },
];

// ================= BEYOND DEMINING COMPONENT =================

export default function BeyondDemining() {
  const shouldReduceMotion = useReducedMotion();

  // Hide the third activity card
  const activities = beyondDeminingData.filter((_, index) => index !== 2);

  return (
    <main className="bg-[#F7FBF8]">
      <section className="py-10 sm:py-12 lg:py-14">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-12">
          {/* ================= HEADER ================= */}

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
            {/* Section Label */}

            <div className="mb-3 flex items-center justify-center gap-3">
              <span
                aria-hidden="true"
                className="h-[2px] w-8 rounded-full bg-[#F97316] sm:w-10"
              />

              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0B3D2E] sm:text-xs">
                Humanitarian Support
              </span>

              <span
                aria-hidden="true"
                className="h-[2px] w-8 rounded-full bg-[#F97316] sm:w-10"
              />
            </div>

            {/* Heading */}

            <h1 className="text-2xl font-extrabold leading-[1.08] tracking-[-0.04em] text-[#0F172A] sm:text-3xl lg:text-[2.7rem]">
              Supporting Communities Beyond Demining
            </h1>

            {/* Description */}

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base sm:leading-7">
              Through additional humanitarian initiatives, DAFA works to support
              vulnerable communities, strengthen livelihoods, and respond to
              urgent needs.
            </p>
          </motion.div>

          {/* ================= ACTIVITIES ================= */}

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {activities.map((activity, index) => {
              const image = activity?.images?.[0] || "";
              const title = activity?.title || "Humanitarian Support";
              const slug = activity?.slug || "";

              return (
                <motion.article
                  key={slug || `support-${index}`}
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
                    to={`/beyond-demining/${slug}`}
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
                          DAFA Humanitarian Support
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
                        Humanitarian
                      </span>
                    </div>

                    {/* CONTENT */}

                    <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 lg:p-7">
                      <div
                        aria-hidden="true"
                        className="mb-4 h-[3px] w-8 rounded-full bg-[#F97316] transition-all duration-500 group-hover:w-14"
                      />

                      <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white/60">
                        <span>Community Support</span>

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

                      {/* EXPLORE */}

                      <span className="mt-5 inline-flex min-h-10 items-center gap-3 border-b border-white/30 pb-1 text-xs font-bold text-white transition-all duration-300 group-hover:gap-4 group-hover:border-[#F97316] group-hover:text-[#F97316]">
                        <span>Explore More</span>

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
        </div>
      </section>
    </main>
  );
}
