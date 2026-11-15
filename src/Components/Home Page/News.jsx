import React, { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

/* =========================================================
   NEWS DATA
========================================================= */

const newsUpdates = [
  {
    id: 1,
    slug: "dafa-community-meeting",
    category: "Meetings",
    title: "DAFA Holds Community Meeting to Strengthen Local Engagement",
    description:
      "DAFA representatives meet with community members to discuss humanitarian mine action activities, safety concerns, and local priorities.",
    date: "December 18, 2025",
    location: "Kabul, Afghanistan",
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1600&q=85",
  },
  {
    id: 2,
    slug: "dafa-field-team-training",
    category: "Training",
    title: "DAFA Conducts Training for Humanitarian Mine Action Teams",
    description:
      "A capacity-building training program helps field teams strengthen their technical knowledge, safety practices, and operational skills.",
    date: "December 08, 2025",
    location: "Afghanistan",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1600&q=85",
  },
  {
    id: 3,
    slug: "dafa-mou-partnership",
    category: "MOU & Partnerships",
    title:
      "DAFA Signs New Partnership Agreement to Support Humanitarian Action",
    description:
      "DAFA strengthens cooperation with partners through a new memorandum of understanding focused on humanitarian mine-action activities.",
    date: "November 24, 2025",
    location: "Kabul, Afghanistan",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1600&q=85",
  },
  {
    id: 4,
    slug: "dafa-stakeholder-meeting",
    category: "Meetings",
    title: "DAFA Meets With Humanitarian Partners",
    description:
      "DAFA meets with humanitarian stakeholders to discuss ongoing programs, operational priorities, and opportunities for collaboration.",
    date: "November 12, 2025",
    location: "Kabul, Afghanistan",
    image:
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1600&q=85",
  },
  {
    id: 5,
    slug: "mine-action-awareness-training",
    category: "Training",
    title: "Community Safety Awareness Training Conducted",
    description:
      "DAFA teams conduct awareness activities to help communities better understand explosive hazards and safer behavior.",
    date: "October 30, 2025",
    location: "Afghanistan",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1600&q=85",
  },
  {
    id: 6,
    slug: "dafa-humanitarian-event",
    category: "Events",
    title: "DAFA Participates in Humanitarian Mine Action Event",
    description:
      "DAFA joins humanitarian organizations and partners to highlight the importance of mine action and community safety.",
    date: "October 16, 2025",
    location: "Kabul, Afghanistan",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1600&q=85",
  },
];

/* =========================================================
   HOMEPAGE NEWS COMPONENT
========================================================= */

export default function News() {
  const shouldReduceMotion = useReducedMotion();

  /* =========================================================
     GET THREE MOST RECENT NEWS ARTICLES
  ========================================================== */

  const newsItems = useMemo(() => {
    return [...newsUpdates]
      .filter((article) => article.slug)
      .sort((a, b) => {
        const dateA = new Date(a.date).getTime() || 0;
        const dateB = new Date(b.date).getTime() || 0;

        return dateB - dateA;
      })
      .slice(0, 3);
  }, []);

  /* =========================================================
     EMPTY STATE
  ========================================================== */

  if (!newsItems.length) return null;

  return (
    <section
      id="news-media"
      aria-labelledby="news-media-heading"
      className="relative overflow-hidden bg-[#F7FBF8] py-8 sm:py-10 lg:py-12"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* ===================================================
            SECTION HEADER
        ==================================================== */}

        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto mb-7 max-w-3xl text-center sm:mb-9 lg:mb-10"
        >
          <div className="mb-3 flex items-center justify-center gap-3">
            <span
              aria-hidden="true"
              className="h-[2px] w-7 rounded-full bg-[#F97316] sm:w-9"
            />

            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0B3D2E] sm:text-xs">
              News & Media
            </span>

            <span
              aria-hidden="true"
              className="h-[2px] w-7 rounded-full bg-[#F97316] sm:w-9"
            />
          </div>

          <h2
            id="news-media-heading"
            className="text-2xl font-extrabold leading-[1.12] tracking-[-0.03em] text-[#0F172A] sm:text-3xl lg:text-[2.7rem]"
          >
            Latest Updates From the Field
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base sm:leading-7">
            Follow DAFA&apos;s latest activities, field operations,
            partnerships, training, and humanitarian initiatives across
            Afghanistan.
          </p>
        </motion.div>

        {/* ===================================================
            NEWS GRID
        ==================================================== */}

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {newsItems.map((article, index) => {
            const title = article.title || "DAFA News Update";
            const image = article.image || "";

            return (
              <motion.article
                key={article.id || article.slug}
                initial={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 25 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.55,
                  delay: shouldReduceMotion ? 0 : index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative h-[470px] overflow-hidden rounded-2xl bg-[#0B3D2E] shadow-[0_14px_35px_rgba(15,23,42,0.10)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(15,23,42,0.16)] sm:h-[500px]"
              >
                {/* IMAGE */}

                {image ? (
                  <img
                    src={image}
                    alt={title}
                    loading={index === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-[#0B3D2E]">
                    <span className="px-6 text-center text-sm font-semibold text-white/70">
                      DAFA News & Media
                    </span>
                  </div>
                )}

                {/* OVERLAY */}

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#031F18] via-[#0B3D2E]/25 to-black/5 opacity-95"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#031F18] to-transparent"
                />

                {/* TOP META */}

                <div className="absolute left-5 right-5 top-5 flex items-start justify-between sm:left-6 sm:right-6 sm:top-6">
                  <div className="text-3xl font-light leading-none tracking-[-0.05em] text-white/90 sm:text-4xl">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  {article.category && (
                    <span className="rounded-full border border-white/25 bg-black/15 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-md">
                      {article.category}
                    </span>
                  )}
                </div>

                {/* CONTENT */}

                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 lg:p-7">
                  {/* ORANGE ACCENT */}

                  <div
                    aria-hidden="true"
                    className="mb-4 h-[3px] w-8 rounded-full bg-[#F97316] transition-all duration-500 group-hover:w-14"
                  />

                  {/* DATE / LOCATION */}

                  <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/60">
                    {article.date && <span>{article.date}</span>}

                    {article.location && (
                      <>
                        {article.date && (
                          <span aria-hidden="true" className="text-white/30">
                            /
                          </span>
                        )}

                        <span>{article.location}</span>
                      </>
                    )}
                  </div>

                  {/* TITLE */}

                  <h3 className="max-w-[92%] text-xl font-extrabold leading-[1.15] tracking-[-0.025em] text-white sm:text-2xl">
                    {title}
                  </h3>

                  {/* DESCRIPTION */}

                  {article.description && (
                    <p className="mt-3 line-clamp-3 max-w-[95%] text-xs leading-5 text-white/70 sm:text-sm sm:leading-6">
                      {article.description}
                    </p>
                  )}

                  {/* READ ARTICLE */}

                  <Link
                    to={`/resources/news-updates/${article.slug}`}
                    aria-label={`Read ${title}`}
                    className="mt-5 inline-flex min-h-10 items-center gap-3 border-b border-white/30 pb-1 text-xs font-bold text-white transition-all duration-300 hover:gap-4 hover:border-[#F97316] hover:text-[#F97316] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B3D2E]"
                  >
                    <span>Read Article</span>

                    <FaArrowRight
                      aria-hidden="true"
                      className="text-[10px] transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </div>

                {/* HOVER BORDER */}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl border border-white/0 transition-colors duration-500 group-hover:border-white/20"
                />
              </motion.article>
            );
          })}
        </div>

        {/* ===================================================
            VIEW ALL NEWS
        ==================================================== */}

        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.5,
            delay: shouldReduceMotion ? 0 : 0.15,
          }}
          className="mt-8 flex justify-center sm:mt-10"
        >
          <Link
            to="/resources/news-updates"
            className="group inline-flex min-h-[48px] items-center justify-center gap-3 rounded-xl bg-[#0B3D2E] px-6 text-sm font-bold text-white shadow-[0_8px_22px_rgba(11,61,46,0.13)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0A5A42] hover:shadow-[0_12px_28px_rgba(11,61,46,0.18)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
          >
            <span>View All News</span>

            <FaArrowRight
              aria-hidden="true"
              className="text-xs transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
