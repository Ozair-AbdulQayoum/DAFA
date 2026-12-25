import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaChevronLeft,
  FaChevronRight,
  FaPause,
  FaPlay,
} from "react-icons/fa";

// Adjust these paths if Hero.jsx lives somewhere other than src/Components/<folder>/
import heroImage1 from "../../../src/assets/hero1.png";
import heroImage2 from "../../../src/assets/hero2.png";
import heroImage3 from "../../../src/assets/hero3.png";

/* =====================================================
   CONFIG
===================================================== */

// Vite env var. Change to process.env.REACT_APP_API_URL if you use CRA.
const API_URL = (import.meta.env?.VITE_API_URL || "").replace(/\/$/, "");
const CACHE_KEY = "dafa:hero";

const SLIDE_MS = 6500; // time each slide stays on screen
const SWIPE_PX = 50; // horizontal swipe distance that changes slide
const SLIDE_SHIFT = 60; // px the background travels while changing slide
const EASE = [0.22, 1, 0.36, 1];

/**
 * API contract for GET /api/hero (directly or inside `{ data }`):
 * {
 *   buttons: { primary: { label, path }, secondary: { label, path } },
 *   slides:  [{ _id?, image, alt, eyebrow, number, title, highlight, description }]
 * }
 * `image` may be a full URL or a path served by the backend (e.g. "/uploads/hero1.webp").
 * Slides without `image` or `title` are ignored.
 */
const DEFAULT_HERO = {
  buttons: {
    primary: { label: "Explore Our Work", path: "/projects" },
    secondary: { label: "About DAFA", path: "/about" },
  },
  slides: [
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
  ],
};

/* =====================================================
   HELPERS
===================================================== */

const cx = (...classes) => classes.filter(Boolean).join(" ");

const isExternal = (to = "") => /^(https?:|mailto:|tel:)/i.test(to);

const resolveAssetUrl = (src) => {
  if (!src) return "";
  if (/^(https?:|data:|blob:)/i.test(src)) return src;
  // Only backend data goes through here (the bundled default images do not)
  return `${API_URL}${src.startsWith("/") ? "" : "/"}${src}`;
};

const slideKey = (slide, i) => slide._id ?? slide.id ?? i;

function normalizeHero(payload) {
  const slides = Array.isArray(payload?.slides)
    ? payload.slides
        .filter((s) => s?.image && s?.title)
        .map((s) => ({ ...s, image: resolveAssetUrl(s.image) }))
    : [];

  return {
    buttons: {
      primary: {
        ...DEFAULT_HERO.buttons.primary,
        ...payload?.buttons?.primary,
      },
      secondary: {
        ...DEFAULT_HERO.buttons.secondary,
        ...payload?.buttons?.secondary,
      },
    },
    slides: slides.length ? slides : DEFAULT_HERO.slides,
  };
}

const readCache = () => {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    return raw ? normalizeHero(JSON.parse(raw)) : null;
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

/** Cached data renders instantly; fresh data replaces it when it arrives. */
function useHeroData() {
  const [data, setData] = useState(() => readCache() ?? DEFAULT_HERO);

  useEffect(() => {
    if (!API_URL) return;

    const controller = new AbortController();

    (async () => {
      try {
        const res = await fetch(`${API_URL}/api/hero`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`Hero request failed: ${res.status}`);

        const json = await res.json();
        const raw = json?.data ?? json;
        setData(normalizeHero(raw));
        writeCache(raw);
      } catch (err) {
        if (err.name !== "AbortError") console.error(err);
      }
    })();

    return () => controller.abort();
  }, []);

  return data;
}

/**
 * Auto-advance timer.
 *  - Driven by requestAnimationFrame, so it never depends on CSS keyframes
 *    or on the visitor's "reduce motion" setting.
 *  - Pausing keeps the elapsed time; resuming continues where it stopped.
 *  - Time spent in a hidden browser tab is not counted.
 *  - The progress bar is updated through a ref (no React re-render per frame).
 */
function useAutoplay({ enabled, paused, duration, resetKey, onNext, barRef }) {
  const elapsed = useRef(0);
  const onNextRef = useRef(onNext);

  useEffect(() => {
    onNextRef.current = onNext;
  }, [onNext]);

  // New slide -> restart the timer and the bar
  useEffect(() => {
    elapsed.current = 0;
    if (barRef.current) barRef.current.style.transform = "scaleX(0)";
  }, [resetKey, barRef]);

  useEffect(() => {
    if (!enabled) return;

    let frame;
    let last = performance.now();

    const tick = (now) => {
      const delta = Math.min(now - last, 100); // ignore long gaps (tab switches)
      last = now;

      if (!paused && !document.hidden) {
        elapsed.current += delta;
        const progress = Math.min(elapsed.current / duration, 1);

        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${progress})`;
        }

        if (progress >= 1) {
          elapsed.current = 0;
          onNextRef.current();
        }
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [enabled, paused, duration, barRef]);
}

/** Router link for internal paths, plain <a> for external ones. */
function CtaLink({ to, className, children }) {
  if (isExternal(to)) {
    const opensTab = /^https?:/i.test(to);
    return (
      <a
        href={to}
        className={className}
        {...(opensTab && { target: "_blank", rel: "noopener noreferrer" })}
      >
        {children}
      </a>
    );
  }
  return (
    <Link to={to} className={className}>
      {children}
    </Link>
  );
}

/* =====================================================
   STYLE TOKENS
===================================================== */

const ctaFocus =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B3D2E]";

const controlButton =
  "flex h-10 w-10 items-center justify-center rounded-xl text-white/75 transition-colors duration-200 hover:bg-white/[0.10] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white motion-reduce:transition-none";

/* =====================================================
   HERO
===================================================== */

export default function Hero() {
  const { buttons, slides } = useHeroData();
  const reduceMotion = useReducedMotion();

  // direction: 1 = moving forward, -1 = moving back (drives the slide animation)
  const [[current, direction], setSlide] = useState([0, 1]);
  const [hoverFocusPaused, setHoverFocusPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  const sectionRef = useRef(null);
  const barRef = useRef(null);
  const touchStart = useRef(null);

  // Pause while the hero is scrolled out of view
  const inView = useInView(sectionRef, { amount: 0.3 });

  const total = slides.length;
  const index = Math.min(current, total - 1); // safe if slides shrink after loading
  const slide = slides[index];

  // Auto-advance is ON by default. Visitors can stop it with the pause button,
  // and it also pauses on hover, keyboard focus, and when scrolled out of view.
  // "Reduce motion" only simplifies the animation (plain fade), it does not stop the slider.
  const autoPlay = total > 1 && !userPaused;
  const timerPaused = hoverFocusPaused || userPaused || !inView;

  const goTo = useCallback(
    (i, dir) => setSlide([(i + total) % total, dir]),
    [total],
  );
  const next = useCallback(() => goTo(index + 1, 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1, -1), [goTo, index]);

  useAutoplay({
    enabled: autoPlay,
    paused: timerPaused,
    duration: SLIDE_MS,
    resetKey: index,
    onNext: next,
    barRef,
  });

  const bgVariants = useMemo(
    () => ({
      enter: (dir) => ({
        opacity: 0,
        x: reduceMotion ? 0 : dir * SLIDE_SHIFT,
        scale: reduceMotion ? 1 : 1.08,
      }),
      center: { opacity: 1, x: 0, scale: 1 },
      exit: (dir) => ({
        opacity: 0,
        x: reduceMotion ? 0 : dir * -SLIDE_SHIFT,
      }),
    }),
    [reduceMotion],
  );

  const textVariants = useMemo(
    () => ({
      container: {
        hidden: {},
        show: {
          transition: {
            staggerChildren: reduceMotion ? 0 : 0.09,
            delayChildren: 0.05,
          },
        },
        exit: { transition: { staggerChildren: 0 } },
      },
      item: {
        hidden: (dir) => ({
          opacity: 0,
          y: reduceMotion ? 0 : 22,
          x: reduceMotion ? 0 : dir * 24,
        }),
        show: {
          opacity: 1,
          y: 0,
          x: 0,
          transition: { duration: reduceMotion ? 0 : 0.7, ease: EASE },
        },
        exit: {
          opacity: 0,
          y: reduceMotion ? 0 : -10,
          transition: { duration: reduceMotion ? 0 : 0.25 },
        },
      },
    }),
    [reduceMotion],
  );

  /* Preload neighbouring slides so the transition never flashes */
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
      if (dx < 0) next();
      else prev();
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-labelledby="hero-heading"
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onPointerEnter={(e) =>
        e.pointerType === "mouse" && setHoverFocusPaused(true)
      }
      onPointerLeave={(e) =>
        e.pointerType === "mouse" && setHoverFocusPaused(false)
      }
      tabIndex={-1}
      className="relative isolate flex min-h-[680px] overflow-hidden bg-[#06271E] font-[Poppins] focus:outline-none sm:min-h-[700px] lg:min-h-[min(100svh,820px)]"
    >
      {/* ================= BACKGROUND ================= */}
      <div className="absolute inset-0 -z-10">
        <AnimatePresence initial={false} mode="sync" custom={direction}>
          {/* Image is 8% wider than the section so the sideways movement never shows an edge */}
          <motion.img
            key={slideKey(slide, index)}
            src={slide.image}
            alt={slide.alt || ""}
            decoding="async"
            custom={direction}
            variants={bgVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              opacity: {
                duration: reduceMotion ? 0.3 : 0.9,
                ease: "easeInOut",
              },
              x: { duration: reduceMotion ? 0 : 1.1, ease: EASE },
              scale: {
                duration: reduceMotion ? 0 : SLIDE_MS / 1000 + 1.5,
                ease: "linear",
              },
            }}
            className="absolute inset-y-0 left-[-4%] h-full w-[108%] max-w-none object-cover object-center"
          />
        </AnimatePresence>

        {/* Left content gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#031F18]/[0.96] via-[#0B3D2E]/[0.70] to-[#0B3D2E]/[0.12] lg:from-[#031F18]/[0.94] lg:via-[#0B3D2E]/[0.60] lg:to-transparent" />

        {/* Bottom gradient (controls readability) */}
        <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#031F18]/[0.94] via-[#031F18]/[0.32] to-transparent" />

        {/* Top gradient (navbar readability) */}
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#031F18]/[0.62] via-[#031F18]/[0.22] to-transparent" />
      </div>

      {/* ================= CONTENT ================= */}
      <div className="mx-auto flex w-full max-w-7xl items-center px-5 pb-36 pt-32 sm:px-8 sm:pb-40 lg:px-10 lg:pb-32 xl:px-12">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={slideKey(slide, index)}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${total}`}
            custom={direction}
            variants={textVariants.container}
            initial="hidden"
            animate="show"
            exit="exit"
            className="w-full max-w-xl sm:max-w-2xl lg:max-w-3xl xl:max-w-[780px]"
          >
            {/* Eyebrow chip */}
            {slide.eyebrow && (
              <motion.div variants={textVariants.item} custom={direction}>
                <p className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] py-1.5 pl-3 pr-4 text-xs font-semibold tracking-wide text-white/90 backdrop-blur-md sm:text-sm">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full bg-[#F97316]"
                  />
                  <span className="truncate">{slide.eyebrow}</span>
                </p>
              </motion.div>
            )}

            {/* Heading */}
            <motion.h1
              id="hero-heading"
              variants={textVariants.item}
              custom={direction}
              className="mt-6 max-w-4xl text-[2.6rem] font-extrabold leading-[1.04] tracking-[-0.045em] text-white sm:mt-7 sm:text-5xl md:text-6xl lg:text-[4.2rem] xl:text-[4.6rem]"
            >
              {slide.number && (
                <span className="text-[#FDBA74]">{slide.number} </span>
              )}

              {slide.title}

              {slide.highlight && (
                <span className="mt-2 block text-[#A7F3D0]">
                  {slide.highlight}
                </span>
              )}
            </motion.h1>

            {/* Accent rule */}
            <motion.div
              variants={textVariants.item}
              custom={direction}
              aria-hidden="true"
              className="mt-6 h-1 w-14 rounded-full bg-[#F97316] sm:mt-7"
            />

            {/* Description */}
            {slide.description && (
              <motion.p
                variants={textVariants.item}
                custom={direction}
                className="mt-6 max-w-xl text-[15px] leading-7 text-white/[0.88] sm:mt-7 sm:text-[17px] sm:leading-8 lg:max-w-2xl lg:text-[18px]"
              >
                {slide.description}
              </motion.p>
            )}

            {/* CTAs */}
            <motion.div
              variants={textVariants.item}
              custom={direction}
              className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center"
            >
              <CtaLink
                to={buttons.primary.path}
                className={cx(
                  "group inline-flex min-h-[54px] w-full items-center justify-center gap-3 rounded-xl bg-[#F97316] px-7 text-sm font-bold tracking-[0.01em] text-white shadow-[0_10px_28px_rgba(0,0,0,0.20)] transition-[background-color,transform,box-shadow] duration-200",
                  "hover:-translate-y-0.5 hover:bg-[#EA580C] hover:shadow-[0_14px_32px_rgba(0,0,0,0.26)] active:translate-y-0",
                  "motion-reduce:transition-none motion-reduce:hover:transform-none sm:w-auto",
                  ctaFocus,
                )}
              >
                {buttons.primary.label}
                <FaArrowRight
                  size={11}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </CtaLink>

              <CtaLink
                to={buttons.secondary.path}
                className={cx(
                  "inline-flex min-h-[54px] w-full items-center justify-center rounded-xl border border-white/35 bg-[#031F18]/[0.22] px-7 text-sm font-semibold tracking-[0.01em] text-white backdrop-blur-[3px] transition-[background-color,border-color,transform] duration-200",
                  "hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/[0.10] active:translate-y-0",
                  "motion-reduce:transition-none motion-reduce:hover:transform-none sm:w-auto",
                  ctaFocus,
                )}
              >
                {buttons.secondary.label}
              </CtaLink>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Screen reader announcement (silent while auto-rotating, as recommended) */}
      <div
        className="sr-only"
        aria-live={autoPlay && !hoverFocusPaused ? "off" : "polite"}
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
              <span className="text-xs tracking-[0.18em] text-white/60">
                / {String(total).padStart(2, "0")}
              </span>
            </div>

            {/* Control bar */}
            <div
              role="group"
              aria-label="Slideshow controls"
              onFocus={() => setHoverFocusPaused(true)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget))
                  setHoverFocusPaused(false);
              }}
              className="ml-auto flex items-center gap-1 rounded-2xl border border-white/15 bg-[#031F18]/[0.55] p-1.5 shadow-[0_8px_28px_rgba(0,0,0,0.18)] backdrop-blur-md"
            >
              {/* Pause / play: auto-rotating content must be stoppable (WCAG 2.2.2) */}
              <button
                type="button"
                onClick={() => setUserPaused((p) => !p)}
                aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}
                className={controlButton}
              >
                {userPaused ? (
                  <FaPlay size={10} aria-hidden="true" />
                ) : (
                  <FaPause size={10} aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={prev}
                aria-label="Previous slide"
                className={controlButton}
              >
                <FaChevronLeft size={11} aria-hidden="true" />
              </button>

              {/* Indicators: the active one is the autoplay timer */}
              <div className="flex items-center gap-1 px-1">
                {slides.map((s, i) => {
                  const active = i === index;

                  return (
                    <button
                      key={slideKey(s, i)}
                      type="button"
                      onClick={() => goTo(i, i > index ? 1 : -1)}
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
                            ref={barRef}
                            key={index}
                            style={{ transform: "scaleX(0)" }}
                            className="absolute inset-0 origin-left rounded-full bg-[#F97316]"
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
                className={controlButton}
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
