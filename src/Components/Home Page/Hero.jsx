import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight, FaChevronLeft, FaChevronRight } from "react-icons/fa";

// Adjust these paths if Hero.jsx lives somewhere other than src/Components/<folder>/
import heroImage1 from "../../../src/assets/hero1.png";
import heroImage2 from "../../../src/assets/hero2.png";
import heroImage3 from "../../../src/assets/hero3.png";

export const heroButtons = {
  primary: "Explore Our Work",
  secondary: "About DAFA",
};

export const heroImages = [
  {
    id: 1,
    image: heroImage1,
    eyebrow: "Demining Agency for Afghanistan",
    number: "36+",
    title: "Years of Humanitarian Mine Action",
    highlight: "",
    description:
      "Working to protect communities and create safer futures across Afghanistan.",
    alt: "DAFA humanitarian mine action team working in Afghanistan",
  },
  {
    id: 2,
    image: heroImage2,
    eyebrow: "Humanitarian Mine Action",
    number: "",
    title: "Protecting Communities.",
    highlight: "Creating Safer Futures.",
    description:
      "Delivering humanitarian mine action to communities affected by explosive hazards.",
    alt: "DAFA humanitarian mine action operations in Afghanistan",
  },
  {
    id: 3,
    image: heroImage3,
    eyebrow: "Working Across Afghanistan",
    number: "",
    title: "Together We Can",
    highlight: "Make Afghanistan Safer.",
    description:
      "Together with communities and partners, we work toward a safer Afghanistan.",
    alt: "DAFA humanitarian work in Afghanistan",
  },
];

const DEFAULT_HERO = {
  buttons: {
    primary: { label: heroButtons.primary, path: "/projects" },
    secondary: { label: heroButtons.secondary, path: "/about" },
  },
  slides: heroImages,
};
// Vite env var. Change to process.env.REACT_APP_API_URL if you use CRA.
const API_URL = import.meta.env?.VITE_API_URL || "";

const SLIDE_MS = 6500; // time each slide stays on screen
const SWIPE_PX = 50; // horizontal swipe distance that changes slide

const cx = (...classes) => classes.filter(Boolean).join(" ");

/* =====================================================
   KEYFRAMES (kept here so the file stands alone)
===================================================== */

const KEYFRAMES = `
  @keyframes dafa-hero-progress {
    from { transform: scaleX(0); }
    to   { transform: scaleX(1); }
  }
`;

/* =====================================================
   TEXT ANIMATION VARIANTS
===================================================== */

const EASE = [0.22, 1, 0.36, 1];

const makeVariants = (reduce) => ({
  container: {
    hidden: {},
    show: {
      transition: { staggerChildren: reduce ? 0 : 0.09, delayChildren: 0.05 },
    },
    exit: { transition: { staggerChildren: 0 } },
  },
  item: {
    hidden: { opacity: 0, y: reduce ? 0 : 22 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.7, ease: EASE },
    },
    exit: {
      opacity: 0,
      y: reduce ? 0 : -10,
      transition: { duration: reduce ? 0 : 0.25 },
    },
  },
});

/* =====================================================
   DATA HOOK
===================================================== */

function useHeroData() {
  const [data, setData] = useState(DEFAULT_HERO);

  useEffect(() => {
    if (!API_URL) return;

    const controller = new AbortController();

    fetch(`${API_URL}/api/hero`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Hero request failed: ${res.status}`);
        return res.json();
      })
      .then((json) => {
        const p = json?.data ?? json;
        const slides = Array.isArray(p?.slides)
          ? p.slides.filter((s) => s?.image && s?.title)
          : [];

        setData({
          buttons: {
            primary: {
              ...DEFAULT_HERO.buttons.primary,
              ...p?.buttons?.primary,
            },
            secondary: {
              ...DEFAULT_HERO.buttons.secondary,
              ...p?.buttons?.secondary,
            },
          },
          slides: slides.length ? slides : DEFAULT_HERO.slides,
        });
      })
      .catch((err) => {
        if (err.name !== "AbortError") console.error(err);
      });

    return () => controller.abort();
  }, []);

  return data;
}

/* =====================================================
   HERO
===================================================== */

export default function Hero() {
  const { buttons, slides } = useHeroData();
  const reduceMotion = useReducedMotion();

  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const touchStart = useRef(null);

  const total = slides.length;
  const index = Math.min(current, total - 1); // safe if slides shrink after loading
  const slide = slides[index];
  const autoPlay = !reduceMotion && total > 1;
  const variants = makeVariants(reduceMotion);

  const goTo = useCallback((i) => setCurrent((i + total) % total), [total]);
  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  /* Preload neighbouring slides so the cross-fade never flashes */
  useEffect(() => {
    if (total < 2) return;

    [(index + 1) % total, (index - 1 + total) % total].forEach((i) => {
      const img = new Image();
      img.src = slides[i].image;
    });
  }, [index, total, slides]);

  /* Keyboard arrows (when focus is inside the hero) */
  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      prev();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    }
  };

  /* Touch swipe */
  const handleTouchStart = (event) => {
    const t = event.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (event) => {
    if (!touchStart.current) return;

    const t = event.changedTouches[0];
    const dx = t.clientX - touchStart.current.x;
    const dy = t.clientY - touchStart.current.y;
    touchStart.current = null;

    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy)) {
      dx < 0 ? next() : prev();
    }
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-labelledby="hero-heading"
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onPointerEnter={(e) => e.pointerType === "mouse" && setIsPaused(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setIsPaused(false)}
      tabIndex={-1}
      className="relative isolate min-h-[680px] overflow-hidden bg-[#06271E] font-[Poppins] focus:outline-none sm:min-h-[700px] lg:min-h-[min(100svh,820px)]"
    >
      <style>{KEYFRAMES}</style>

      {/* ================= BACKGROUND ================= */}
      <div className="absolute inset-0 -z-10">
        <AnimatePresence initial={false} mode="sync">
          <motion.img
            key={slide.id ?? index}
            src={slide.image}
            alt={slide.alt || ""}
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: reduceMotion ? 0 : 0.9, ease: "easeInOut" },
              scale: {
                duration: reduceMotion ? 0 : SLIDE_MS / 1000 + 1.5,
                ease: "linear",
              },
            }}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </AnimatePresence>

        {/* Left content gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#031F18]/[0.96] via-[#0B3D2E]/[0.70] to-[#0B3D2E]/[0.12] lg:from-[#031F18]/[0.94] lg:via-[#0B3D2E]/[0.60] lg:to-transparent" />

        {/* Bottom gradient (controls readability) */}
        <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#031F18]/[0.94] via-[#031F18]/[0.32] to-transparent" />

        {/* Top gradient (navbar readability) */}
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#031F18]/[0.62] via-[#031F18]/[0.22] to-transparent" />

        {/* Fine grid texture + warm glow for depth */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.9)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.9)_1px,transparent_1px)] bg-[size:64px_64px] opacity-[0.025]"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#F97316]/10 blur-3xl"
        />
      </div>

      {/* ================= CONTENT ================= */}
      <div className="mx-auto flex min-h-[680px] w-full max-w-7xl items-center px-5 pb-36 pt-32 sm:min-h-[700px] sm:px-8 sm:pb-40 lg:min-h-[min(100svh,820px)] lg:px-10 lg:pb-32 xl:px-12">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={slide.id ?? index}
            variants={variants.container}
            initial="hidden"
            animate="show"
            exit="exit"
            className="w-full max-w-xl sm:max-w-2xl lg:max-w-3xl xl:max-w-[780px]"
          >
            {/* Eyebrow chip */}
            {slide.eyebrow && (
              <motion.div variants={variants.item}>
                <p className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] py-1.5 pl-3 pr-4 text-[10px] font-bold uppercase tracking-[0.16em] text-white/90 backdrop-blur-md sm:text-xs">
                  <span
                    aria-hidden="true"
                    className="relative flex h-2 w-2 shrink-0"
                  >
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F97316] opacity-70 motion-reduce:animate-none" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F97316]" />
                  </span>
                  <span className="truncate">{slide.eyebrow}</span>
                </p>
              </motion.div>
            )}

            {/* Heading */}
            <motion.h1
              id="hero-heading"
              variants={variants.item}
              className="mt-6 max-w-4xl text-[2.6rem] font-extrabold leading-[1.04] tracking-[-0.045em] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.22)] sm:mt-7 sm:text-5xl md:text-6xl lg:text-[4.2rem] xl:text-[4.6rem]"
            >
              {slide.number && (
                <span className="bg-gradient-to-b from-[#FDBA74] to-[#F97316] bg-clip-text text-transparent">
                  {slide.number}{" "}
                </span>
              )}

              {slide.title}

              {slide.highlight && (
                <span className="mt-2 block bg-gradient-to-r from-[#A7F3D0] to-[#6EE7B7] bg-clip-text text-transparent">
                  {slide.highlight}
                </span>
              )}
            </motion.h1>

            {/* Accent rule */}
            <motion.div
              variants={variants.item}
              aria-hidden="true"
              className="mt-6 h-1 w-14 rounded-full bg-[#F97316] sm:mt-7"
            />

            {/* Description */}
            {slide.description && (
              <motion.p
                variants={variants.item}
                className="mt-6 max-w-xl text-[15px] leading-7 text-white/[0.86] drop-shadow-[0_2px_7px_rgba(0,0,0,0.35)] sm:mt-7 sm:text-[17px] sm:leading-8 lg:max-w-2xl lg:text-[18px]"
              >
                {slide.description}
              </motion.p>
            )}

            {/* CTAs */}
            <motion.div
              variants={variants.item}
              className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center"
            >
              <Link
                to={buttons.primary.path}
                className="group inline-flex min-h-[54px] w-full items-center justify-center gap-3 rounded-xl bg-[#F97316] px-7 text-sm font-bold tracking-[0.01em] text-white shadow-[0_10px_28px_rgba(0,0,0,0.20)] transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-[#EA580C] hover:shadow-[0_14px_32px_rgba(0,0,0,0.26)] active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B3D2E] motion-reduce:transition-none motion-reduce:hover:transform-none sm:w-auto"
              >
                {buttons.primary.label}
                <FaArrowRight
                  size={11}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </Link>

              <Link
                to={buttons.secondary.path}
                className="inline-flex min-h-[54px] w-full items-center justify-center rounded-xl border border-white/35 bg-[#031F18]/[0.22] px-7 text-sm font-semibold tracking-[0.01em] text-white backdrop-blur-[3px] transition-[background-color,border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/[0.10] active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B3D2E] motion-reduce:transition-none motion-reduce:hover:transform-none sm:w-auto"
              >
                {buttons.secondary.label}
              </Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Screen reader announcement (silent while auto-rotating, as recommended) */}
      <div
        className="sr-only"
        aria-live={autoPlay && !isPaused ? "off" : "polite"}
        aria-atomic="true"
      >
        Slide {index + 1} of {total}: {slide.title} {slide.highlight}
      </div>

      {/* ================= CONTROLS ================= */}
      {total > 1 && (
        <div className="absolute inset-x-0 bottom-5 sm:bottom-7">
          <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10 xl:px-12">
            {/* Counter */}
            <div
              aria-hidden="true"
              className="hidden items-baseline gap-2 font-semibold tabular-nums sm:flex"
            >
              <span className="text-2xl font-bold text-white">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-xs tracking-[0.18em] text-white/45">
                / {String(total).padStart(2, "0")}
              </span>
            </div>

            {/* Control bar */}
            <div
              role="group"
              aria-label="Hero slider controls"
              onFocus={() => setIsPaused(true)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget))
                  setIsPaused(false);
              }}
              className="ml-auto flex items-center gap-1 rounded-2xl border border-white/15 bg-[#031F18]/[0.55] p-1.5 shadow-[0_8px_28px_rgba(0,0,0,0.18)] backdrop-blur-md"
            >
              <button
                type="button"
                onClick={prev}
                aria-label="Previous slide"
                className="flex h-10 w-10 items-center justify-center rounded-xl text-white/70 transition-colors duration-200 hover:bg-white/[0.10] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white motion-reduce:transition-none"
              >
                <FaChevronLeft size={11} aria-hidden="true" />
              </button>

              {/* Indicators: the active one is the autoplay timer */}
              <div className="flex items-center gap-1 px-1">
                {slides.map((s, i) => {
                  const active = i === index;

                  return (
                    <button
                      key={s.id ?? i}
                      type="button"
                      onClick={() => goTo(i)}
                      aria-label={`Go to slide ${i + 1}`}
                      aria-current={active ? "true" : undefined}
                      className="flex h-10 items-center justify-center px-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <span
                        className={cx(
                          "relative block h-1 overflow-hidden rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none",
                          active
                            ? "w-10 bg-white/25"
                            : "w-2.5 bg-white/30 hover:bg-white/60",
                        )}
                      >
                        {active && (
                          <span
                            key={index}
                            onAnimationEnd={autoPlay ? next : undefined}
                            style={{
                              animationDuration: `${SLIDE_MS}ms`,
                              animationPlayState: isPaused
                                ? "paused"
                                : "running",
                            }}
                            className={cx(
                              "absolute inset-0 origin-left rounded-full bg-[#F97316]",
                              autoPlay
                                ? "animate-[dafa-hero-progress_linear_forwards]"
                                : "scale-x-100",
                            )}
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={next}
                aria-label="Next slide"
                className="flex h-10 w-10 items-center justify-center rounded-xl text-white/70 transition-colors duration-200 hover:bg-white/[0.10] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white motion-reduce:transition-none"
              >
                <FaChevronRight size={11} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
