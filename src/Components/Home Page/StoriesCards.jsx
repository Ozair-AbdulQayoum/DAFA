import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaArrowRight, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

/* =========================================================
   STORIES DATA — INLINE
========================================================= */

const storiesCardsData = [
  {
    id: 1,
    slug: "a-safer-future-for-a-rural-community",
    image:
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1600&q=85",
    ],
    category: "Community Impact",
    title: "A Safer Future for a Rural Community",
    description:
      "After years of living with the threat of landmines, a community can finally use its land safely again.",
    location: "Kabul, Afghanistan",
    date: "June 2026",
  },
  {
    id: 2,
    slug: "clearing-the-path-to-a-better-life",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1494386346843-e12284507169?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1600&q=85",
    ],
    category: "Mine Clearance",
    title: "Clearing the Path to a Better Life",
    description:
      "DAFA teams worked carefully to clear dangerous areas and make everyday life safer for local families.",
    location: "Nangarhar, Afghanistan",
    date: "May 2026",
  },
  {
    id: 3,
    slug: "returning-safe-land-to-families",
    image:
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1600&q=85",
    ],
    category: "Community",
    title: "Returning Safe Land to Families",
    description:
      "Safe land means more opportunities for families, farmers, and communities to rebuild their future.",
    location: "Kandahar, Afghanistan",
    date: "April 2026",
  },
  {
    id: 4,
    slug: "living-without-the-fear-of-mines",
    image:
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1494386346843-e12284507169?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1600&q=85",
    ],
    category: "Human Impact",
    title: "Living Without the Fear of Mines",
    description:
      "For families living near contaminated areas, mine action creates hope and a safer environment for everyone.",
    location: "Herat, Afghanistan",
    date: "March 2026",
  },
  {
    id: 5,
    slug: "teaching-communities-to-stay-safe",
    image:
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1600&q=85",
    ],
    category: "Education",
    title: "Teaching Communities to Stay Safe",
    description:
      "Mine risk education helps children and communities recognize dangerous objects and make safer decisions.",
    location: "Bamyan, Afghanistan",
    date: "February 2026",
  },
];

/* =========================================================
   STORIES SECTION — HOMEPAGE
========================================================= */

export default function StoriesCards() {
  const shouldReduceMotion = useReducedMotion();

  // Automatically select the newest story by date.
  const latestStory = useMemo(() => {
    return [...storiesCardsData].sort(
      (a, b) => new Date(b.date) - new Date(a.date),
    )[0];
  }, []);

  const gallery =
    latestStory?.gallery?.length > 0
      ? latestStory.gallery
      : latestStory?.image
        ? [latestStory.image]
        : [];

  const [currentImage, setCurrentImage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Reset slider when the story changes.
  useEffect(() => {
    setCurrentImage(0);
  }, [latestStory?.id]);

  // Automatic image slider.
  useEffect(() => {
    if (shouldReduceMotion || isPaused || gallery.length <= 1) {
      return;
    }

    const interval = setInterval(() => {
      setCurrentImage((previous) => (previous + 1) % gallery.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [gallery.length, shouldReduceMotion, isPaused]);

  if (!latestStory) return null;

  const goToPrevious = () => {
    setCurrentImage(
      (previous) => (previous - 1 + gallery.length) % gallery.length,
    );
  };

  const goToNext = () => {
    setCurrentImage((previous) => (previous + 1) % gallery.length);
  };

  return (
    <section
      id="success-stories"
      aria-labelledby="success-stories-heading"
      className="bg-[#F7FBF8] px-5 py-12 sm:px-8 lg:px-10 lg:py-16 xl:px-12"
    >
      <div className="mx-auto max-w-7xl">
        {/* SECTION HEADER */}

        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.55 }}
          className="mx-auto mb-9 max-w-3xl text-center"
        >
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 rounded-full bg-[#F97316]" />

            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0B3D2E] sm:text-xs">
              Human Stories
            </span>

            <span className="h-[2px] w-8 rounded-full bg-[#F97316]" />
          </div>

          <h2
            id="success-stories-heading"
            className="text-2xl font-extrabold leading-tight tracking-[-0.04em] text-[#0F172A] sm:text-3xl lg:text-[2.7rem]"
          >
            Real People. Safer Communities.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            Behind every cleared area is a person, a family, and a community
            with the opportunity to move forward safely.
          </p>
        </motion.div>

        {/* LATEST STORY — ONE FEATURED CARD */}

        <motion.article
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.65 }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="
            group relative h-[480px] overflow-hidden
            rounded-2xl border border-[#0B3D2E]/10
            bg-[#0B3D2E]
            shadow-[0_14px_35px_rgba(15,23,42,0.09)]
            transition-all duration-500
            hover:-translate-y-1
            hover:shadow-[0_22px_50px_rgba(15,23,42,0.15)]
            sm:h-[520px] sm:rounded-3xl
            lg:h-[560px]
          "
        >
          {/* IMAGE SLIDER */}

          <div className="absolute inset-0 overflow-hidden">
            <AnimatePresence mode="wait">
              {gallery[currentImage] && (
                <motion.img
                  key={gallery[currentImage]}
                  src={gallery[currentImage]}
                  alt={`${latestStory.title} — ${latestStory.location}`}
                  loading="lazy"
                  initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.8,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              )}
            </AnimatePresence>
          </div>

          {/* IMAGE OVERLAYS */}

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#031F18] via-[#0B3D2E]/40 to-black/5 opacity-95"
          />

          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#031F18] via-[#031F18]/75 to-transparent"
          />

          {/* TOP LABELS */}

          <div className="absolute left-5 right-5 top-5 z-10 flex items-start justify-between gap-4 sm:left-8 sm:right-8 sm:top-8">
            <span className="rounded-full border border-white/20 bg-[#031F18]/50 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.16em] text-white backdrop-blur-md">
              Latest Story
            </span>

            <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.14em] text-white backdrop-blur-md">
              {latestStory.category}
            </span>
          </div>

          {/* PREVIOUS / NEXT */}

          {!shouldReduceMotion && gallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={goToPrevious}
                aria-label="Previous story image"
                className="absolute left-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#031F18]/50 text-xl text-white backdrop-blur-md transition hover:border-[#F97316] hover:text-[#F97316] sm:left-7"
              >
                ‹
              </button>

              <button
                type="button"
                onClick={goToNext}
                aria-label="Next story image"
                className="absolute right-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#031F18]/50 text-xl text-white backdrop-blur-md transition hover:border-[#F97316] hover:text-[#F97316] sm:right-7"
              >
                ›
              </button>
            </>
          )}

          {/* SLIDER INDICATORS */}

          {gallery.length > 1 && (
            <div className="absolute bottom-7 right-6 z-20 flex items-center gap-2 sm:right-8">
              {gallery.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setCurrentImage(index)}
                  aria-label={`Show story image ${index + 1}`}
                  aria-current={currentImage === index ? "true" : undefined}
                  className="flex h-8 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
                >
                  <span
                    className={`h-[3px] rounded-full transition-all duration-500 ${
                      currentImage === index
                        ? "w-8 bg-[#F97316]"
                        : "w-4 bg-white/45"
                    }`}
                  />
                </button>
              ))}
            </div>
          )}

          {/* STORY CONTENT */}

          <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-8 lg:p-10">
            <div className="mb-4 h-[3px] w-8 rounded-full bg-[#F97316] transition-all duration-500 group-hover:w-14" />

            <div className="mb-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] font-bold uppercase tracking-[0.13em] text-white/65">
              <span className="inline-flex items-center gap-2">
                <FaMapMarkerAlt className="text-[#F97316]" />
                {latestStory.location}
              </span>

              <span className="inline-flex items-center gap-2">
                <FaCalendarAlt className="text-[#F97316]" />
                {latestStory.date}
              </span>
            </div>

            <h3 className="max-w-3xl text-2xl font-extrabold leading-tight tracking-[-0.025em] text-white sm:text-3xl lg:text-4xl">
              {latestStory.title}
            </h3>

            <p className="mt-3 max-w-2xl line-clamp-2 text-sm leading-6 text-white/75 sm:text-base sm:leading-7">
              {latestStory.description}
            </p>

            {latestStory.slug && (
              <Link
                to={`/resources/stories/${latestStory.slug}`}
                className="group/link mt-5 inline-flex min-h-10 items-center gap-3 border-b border-white/30 pb-1 text-xs font-bold text-white transition-all duration-300 hover:gap-4 hover:border-[#F97316] hover:text-[#F97316]"
              >
                Read Full Story
                <FaArrowRight className="text-[10px] transition-transform duration-300 group-hover/link:translate-x-1" />
              </Link>
            )}
          </div>
        </motion.article>

        {/* VIEW ALL STORIES */}

        <div className="mt-8 flex justify-center sm:mt-10">
          <Link
            to="/resources/stories"
            className="group inline-flex min-h-[50px] items-center justify-center gap-3 rounded-xl bg-[#0B3D2E] px-6 text-sm font-bold text-white shadow-[0_8px_22px_rgba(11,61,46,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0A5A42] hover:shadow-[0_12px_28px_rgba(11,61,46,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
          >
            <span>View All Stories</span>
            <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
