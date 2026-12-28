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

// ============================================
// HERO IMAGES
// ============================================

import heroImage1 from "../../../src/assets/hero1.png";
import heroImage2 from "../../../src/assets/hero2.png";
import heroImage3 from "../../../src/assets/hero3.png";

// ============================================
// CONFIGURATION
// ============================================

const SLIDE_MS = 6500;
const SWIPE_PX = 50;
const SLIDE_SHIFT = 60;
const EASE = [0.22, 1, 0.36, 1];

const HERO_IMAGES = [heroImage1, heroImage2, heroImage3];

// ============================================
// TRANSLATIONS
// ============================================

const translations = {
  en: {
    buttons: {
      primary: {
        label: "Explore Our Work",
        path: "/projects",
      },
      secondary: {
        label: "About DAFA",
        path: "/about",
      },
    },

    slides: [
      {
        id: 1,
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
        eyebrow: "Working Across Afghanistan",
        number: "",
        title: "Together We Can",
        highlight: "Make Afghanistan Safer.",
        description:
          "Together with communities and partners, we work toward a safer Afghanistan.",
        alt: "DAFA humanitarian work in Afghanistan",
      },
    ],

    accessibility: {
      carousel: "Hero slideshow",
      controls: "Slideshow controls",
      pause: "Pause slideshow",
      play: "Play slideshow",
      previous: "Previous slide",
      next: "Next slide",
      goTo: "Go to slide",
      slide: "Slide",
      of: "of",
    },
  },

  fa: {
    buttons: {
      primary: {
        label: "فعالیت‌های ما",
        path: "/projects",
      },
      secondary: {
        label: "درباره دافا",
        path: "/about",
      },
    },

    slides: [
      {
        id: 1,
        eyebrow: "مؤسسه ماین‌پاکی برای افغانستان",
        number: "+۳۶",
        title: "سال فعالیت در زمینه ماین‌پاکی بشردوستانه",
        highlight: "",
        description:
          "ما برای حفاظت از جوامع و ایجاد آینده‌ای امن‌تر در سراسر افغانستان تلاش می‌کنیم.",
        alt: "تیم ماین‌پاکی بشردوستانه دافا در افغانستان",
      },
      {
        id: 2,
        eyebrow: "ماین‌پاکی بشردوستانه",
        number: "",
        title: "حفاظت از جوامع.",
        highlight: "ایجاد آینده‌ای امن‌تر.",
        description:
          "ارائه خدمات ماین‌پاکی بشردوستانه به جوامعی که از خطرات مواد انفجاری آسیب دیده‌اند.",
        alt: "عملیات ماین‌پاکی بشردوستانه دافا در افغانستان",
      },
      {
        id: 3,
        eyebrow: "فعالیت در سراسر افغانستان",
        number: "",
        title: "با همکاری یکدیگر",
        highlight: "افغانستان را امن‌تر می‌سازیم.",
        description:
          "با همکاری جوامع و شرکای خود برای ساختن افغانستانی امن‌تر تلاش می‌کنیم.",
        alt: "فعالیت‌های بشردوستانه دافا در افغانستان",
      },
    ],

    accessibility: {
      carousel: "اسلایدهای صفحه اصلی",
      controls: "کنترول اسلایدها",
      pause: "توقف نمایش اسلایدها",
      play: "ادامه نمایش اسلایدها",
      previous: "اسلاید قبلی",
      next: "اسلاید بعدی",
      goTo: "رفتن به اسلاید",
      slide: "اسلاید",
      of: "از",
    },
  },

  ps: {
    buttons: {
      primary: {
        label: "زموږ فعالیتونه وګورئ",
        path: "/projects",
      },
      secondary: {
        label: "د دافا په اړه",
        path: "/about",
      },
    },

    slides: [
      {
        id: 1,
        eyebrow: "د افغانستان د ماین پاکۍ مؤسسه",
        number: "+۳۶",
        title: "د بشري ماین پاکۍ کلونه تجربه",
        highlight: "",
        description:
          "موږ په ټول افغانستان کې د ټولنو د ساتنې او د خوندي راتلونکي د جوړولو لپاره کار کوو.",
        alt: "په افغانستان کې د دافا د بشري ماین پاکۍ کاري ډله",
      },
      {
        id: 2,
        eyebrow: "بشري ماین پاکي",
        number: "",
        title: "د ټولنو ساتنه.",
        highlight: "د خوندي راتلونکي جوړول.",
        description:
          "هغو ټولنو ته د بشري ماین پاکۍ خدمتونه وړاندې کوو چې د چاودېدونکو توکو له خطرونو سره مخ دي.",
        alt: "په افغانستان کې د دافا د بشري ماین پاکۍ عملیات",
      },
      {
        id: 3,
        eyebrow: "په ټول افغانستان کې فعالیت",
        number: "",
        title: "په ګډه کولای شو",
        highlight: "افغانستان لا خوندي کړو.",
        description:
          "د ټولنو او همکارانو په ملتیا د یوه خوندي افغانستان لپاره کار کوو.",
        alt: "په افغانستان کې د دافا بشري فعالیتونه",
      },
    ],

    accessibility: {
      carousel: "د اصلي پاڼې سلایډونه",
      controls: "د سلایډونو کنټرول",
      pause: "د سلایډونو درول",
      play: "د سلایډونو بیا پیلول",
      previous: "مخکینی سلایډ",
      next: "راتلونکی سلایډ",
      goTo: "دې سلایډ ته لاړ شئ",
      slide: "سلایډ",
      of: "له",
    },
  },
};

// ============================================
// HELPERS
// ============================================

const cx = (...classes) => classes.filter(Boolean).join(" ");

const isExternal = (to = "") => /^(https?:|mailto:|tel:)/i.test(to);

const slideKey = (slide, index) => slide.id ?? index;

function normalizeLanguage(language) {
  const value = String(language || "en")
    .toLowerCase()
    .trim()
    .replace(/_/g, "-");

  if (["fa", "fa-af", "dr", "dari"].includes(value)) {
    return "fa";
  }

  if (["ps", "ps-af", "pas", "pashto"].includes(value)) {
    return "ps";
  }

  return "en";
}

// ============================================
// AUTOPLAY HOOK
// ============================================

function useAutoplay({ enabled, paused, duration, resetKey, onNext, barRef }) {
  const elapsed = useRef(0);
  const onNextRef = useRef(onNext);

  useEffect(() => {
    onNextRef.current = onNext;
  }, [onNext]);

  // Reset progress when slide changes

  useEffect(() => {
    elapsed.current = 0;

    if (barRef.current) {
      barRef.current.style.transform = "scaleX(0)";
    }
  }, [resetKey, barRef]);

  // Animation timer

  useEffect(() => {
    if (!enabled) return;

    let frame;
    let last = performance.now();

    const tick = (now) => {
      const delta = Math.min(now - last, 100);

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

// ============================================
// CTA LINK
// ============================================

function CtaLink({ to, className, children }) {
  if (isExternal(to)) {
    const opensTab = /^https?:/i.test(to);

    return (
      <a
        href={to}
        className={className}
        {...(opensTab && {
          target: "_blank",
          rel: "noopener noreferrer",
        })}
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

// ============================================
// STYLE TOKENS
// ============================================

const ctaFocus =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B3D2E]";

const controlButton =
  "flex h-10 w-10 items-center justify-center rounded-xl text-white/75 transition-colors duration-200 hover:bg-white/[0.10] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white motion-reduce:transition-none";

// ============================================
// HERO COMPONENT
// ============================================

export default function Hero({ language = "en" }) {
  // ==========================================
  // LANGUAGE FROM APP
  // ==========================================

  const currentLanguage = normalizeLanguage(language);

  const content = translations[currentLanguage];

  const isRTL = currentLanguage !== "en";

  const langAttribute =
    currentLanguage === "fa"
      ? "fa-AF"
      : currentLanguage === "ps"
        ? "ps-AF"
        : "en";

  const fontFamily = isRTL
    ? "'Noto Naskh Arabic', serif"
    : "Poppins, sans-serif";

  // ==========================================
  // SLIDES
  // ==========================================

  const slides = useMemo(
    () =>
      content.slides.map((slide, index) => ({
        ...slide,
        image: HERO_IMAGES[index],
      })),
    [content],
  );

  const buttons = content.buttons;
  const accessibility = content.accessibility;

  const reduceMotion = useReducedMotion();

  // ==========================================
  // SLIDER STATE
  // ==========================================

  const [[current, direction], setSlide] = useState([0, 1]);

  const [userPaused, setUserPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isControlFocused, setIsControlFocused] = useState(false);

  // ==========================================
  // REFS
  // ==========================================

  const sectionRef = useRef(null);
  const barRef = useRef(null);
  const touchStart = useRef(null);

  // ==========================================
  // VISIBILITY
  // ==========================================

  const inView = useInView(sectionRef, {
    amount: 0.3,
  });

  // ==========================================
  // SLIDE INFORMATION
  // ==========================================

  const total = slides.length;
  const index = Math.min(current, total - 1);
  const slide = slides[index];

  // ==========================================
  // AUTOPLAY SETTINGS
  // ==========================================

  const autoPlay = total > 1 && !userPaused;

  const timerPaused = isHovered || isControlFocused || !inView;

  // ==========================================
  // SLIDE NAVIGATION
  // ==========================================

  const goTo = useCallback(
    (nextIndex, dir) => {
      setSlide([(nextIndex + total) % total, dir]);
    },
    [total],
  );

  const next = useCallback(() => {
    goTo(index + 1, 1);
  }, [goTo, index]);

  const prev = useCallback(() => {
    goTo(index - 1, -1);
  }, [goTo, index]);

  // ==========================================
  // AUTOPLAY
  // ==========================================

  useAutoplay({
    enabled: autoPlay,
    paused: timerPaused,
    duration: SLIDE_MS,
    resetKey: index,
    onNext: next,
    barRef,
  });

  // ==========================================
  // BACKGROUND ANIMATION
  // ==========================================

  const bgVariants = useMemo(
    () => ({
      enter: (dir) => ({
        opacity: 0,
        x: reduceMotion ? 0 : dir * SLIDE_SHIFT,
        scale: reduceMotion ? 1 : 1.08,
      }),

      center: {
        opacity: 1,
        x: 0,
        scale: 1,
      },

      exit: (dir) => ({
        opacity: 0,
        x: reduceMotion ? 0 : dir * -SLIDE_SHIFT,
      }),
    }),
    [reduceMotion],
  );

  // ==========================================
  // TEXT ANIMATION
  // ==========================================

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

        exit: {
          transition: {
            staggerChildren: 0,
          },
        },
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
          transition: {
            duration: reduceMotion ? 0 : 0.7,
            ease: EASE,
          },
        },

        exit: {
          opacity: 0,
          y: reduceMotion ? 0 : -10,
          transition: {
            duration: reduceMotion ? 0 : 0.25,
          },
        },
      },
    }),
    [reduceMotion],
  );

  // ==========================================
  // PRELOAD NEIGHBOURING SLIDES
  // ==========================================

  useEffect(() => {
    if (total < 2) return;

    const nextIndex = (index + 1) % total;
    const previousIndex = (index - 1 + total) % total;

    [nextIndex, previousIndex].forEach((i) => {
      const img = new Image();
      img.src = slides[i].image;
    });
  }, [index, total, slides]);

  // ==========================================
  // KEYBOARD NAVIGATION
  // ==========================================

  const handleKeyDown = (event) => {
    if (event.target.closest("a, button")) return;

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      isRTL ? next() : prev();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      isRTL ? prev() : next();
    }
  };

  // ==========================================
  // TOUCH SWIPE
  // ==========================================

  const handleTouchStart = (event) => {
    const touch = event.touches[0];

    touchStart.current = {
      x: touch.clientX,
      y: touch.clientY,
    };
  };

  const handleTouchEnd = (event) => {
    if (!touchStart.current) return;

    const touch = event.changedTouches[0];

    const dx = touch.clientX - touchStart.current.x;
    const dy = touch.clientY - touchStart.current.y;

    touchStart.current = null;

    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) {
        isRTL ? prev() : next();
      } else {
        isRTL ? next() : prev();
      }
    }
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <section
      ref={sectionRef}
      dir={isRTL ? "rtl" : "ltr"}
      lang={langAttribute}
      role="region"
      aria-roledescription="carousel"
      aria-label={accessibility.carousel}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") {
          setIsHovered(true);
        }
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") {
          setIsHovered(false);
        }
      }}
      tabIndex={0}
      style={{ fontFamily }}
      className="
        relative isolate flex min-h-[680px]
        overflow-hidden bg-[#06271E]
        focus:outline-none
        sm:min-h-[700px]
        lg:min-h-[min(100svh,820px)]
      "
    >
      {/* ======================================
          BACKGROUND
      ====================================== */}

      <div className="absolute inset-0 -z-10">
        <AnimatePresence initial={false} mode="sync" custom={direction}>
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

              x: {
                duration: reduceMotion ? 0 : 1.1,
                ease: EASE,
              },

              scale: {
                duration: reduceMotion ? 0 : SLIDE_MS / 1000 + 1.5,
                ease: "linear",
              },
            }}
            className="
              absolute inset-y-0 left-[-4%]
              h-full w-[108%] max-w-none
              object-cover object-center
            "
          />
        </AnimatePresence>

        {/* CONTENT GRADIENT */}

        <div
          className={cx(
            "absolute inset-0",
            isRTL
              ? "bg-gradient-to-l from-[#031F18]/[0.96] via-[#0B3D2E]/[0.70] to-[#0B3D2E]/[0.12] lg:from-[#031F18]/[0.94] lg:via-[#0B3D2E]/[0.60] lg:to-transparent"
              : "bg-gradient-to-r from-[#031F18]/[0.96] via-[#0B3D2E]/[0.70] to-[#0B3D2E]/[0.12] lg:from-[#031F18]/[0.94] lg:via-[#0B3D2E]/[0.60] lg:to-transparent",
          )}
        />

        {/* BOTTOM GRADIENT */}

        <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#031F18]/[0.94] via-[#031F18]/[0.32] to-transparent" />

        {/* TOP GRADIENT */}

        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#031F18]/[0.62] via-[#031F18]/[0.22] to-transparent" />
      </div>

      {/* ======================================
          HERO CONTENT
      ====================================== */}

      <div className="mx-auto flex w-full max-w-7xl items-center px-5 pb-36 pt-32 sm:px-8 sm:pb-40 lg:px-10 lg:pb-32 xl:px-12">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={slideKey(slide, index)}
            role="group"
            aria-roledescription="slide"
            aria-label={`${accessibility.slide} ${index + 1} ${accessibility.of} ${total}`}
            custom={direction}
            variants={textVariants.container}
            initial="hidden"
            animate="show"
            exit="exit"
            className={cx(
              "w-full max-w-xl sm:max-w-2xl lg:max-w-3xl xl:max-w-[780px]",
              isRTL ? "text-right" : "text-left",
            )}
          >
            {/* EYEBROW */}

            {slide.eyebrow && (
              <motion.div variants={textVariants.item} custom={direction}>
                <p className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold tracking-wide text-white/90 backdrop-blur-md sm:text-sm">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full bg-[#F97316]"
                  />

                  <span className="truncate">{slide.eyebrow}</span>
                </p>
              </motion.div>
            )}

            {/* HEADING */}

            <motion.h1
              id="hero-heading"
              variants={textVariants.item}
              custom={direction}
              className={cx(
                "mt-6 max-w-4xl text-[2.6rem] font-extrabold text-white sm:mt-7 sm:text-5xl md:text-6xl lg:text-[4.2rem] xl:text-[4.6rem]",
                isRTL
                  ? "leading-[1.45] tracking-normal"
                  : "leading-[1.04] tracking-[-0.045em]",
              )}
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

            {/* ACCENT RULE */}

            <motion.div
              variants={textVariants.item}
              custom={direction}
              aria-hidden="true"
              className={cx(
                "mt-6 h-1 w-14 rounded-full bg-[#F97316] sm:mt-7",
                isRTL ? "mr-0" : "ml-0",
              )}
            />

            {/* DESCRIPTION */}

            {slide.description && (
              <motion.p
                variants={textVariants.item}
                custom={direction}
                className="mt-6 max-w-xl text-[15px] leading-8 text-white/[0.88] sm:mt-7 sm:text-[17px] sm:leading-9 lg:max-w-2xl lg:text-[18px]"
              >
                {slide.description}
              </motion.p>
            )}

            {/* CTA BUTTONS */}

            <motion.div
              variants={textVariants.item}
              custom={direction}
              className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center"
            >
              {/* PRIMARY BUTTON */}

              <CtaLink
                to={buttons.primary.path}
                className={cx(
                  "group inline-flex min-h-[54px] w-full items-center justify-center gap-3 rounded-xl bg-[#F97316] px-7 text-sm font-bold text-white shadow-[0_10px_28px_rgba(0,0,0,0.20)] transition-[background-color,transform,box-shadow] duration-200",
                  "hover:-translate-y-0.5 hover:bg-[#EA580C] hover:shadow-[0_14px_32px_rgba(0,0,0,0.26)] active:translate-y-0",
                  "motion-reduce:transition-none motion-reduce:hover:transform-none sm:w-auto",
                  ctaFocus,
                )}
              >
                {buttons.primary.label}

                <FaArrowRight
                  size={11}
                  aria-hidden="true"
                  className={cx(
                    "transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none",
                    isRTL && "rotate-180 group-hover:-translate-x-1",
                  )}
                />
              </CtaLink>

              {/* SECONDARY BUTTON */}

              <CtaLink
                to={buttons.secondary.path}
                className={cx(
                  "inline-flex min-h-[54px] w-full items-center justify-center rounded-xl border border-white/35 bg-[#031F18]/[0.22] px-7 text-sm font-semibold text-white backdrop-blur-[3px] transition-[background-color,border-color,transform] duration-200",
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

      {/* ======================================
          SCREEN READER ANNOUNCEMENT
      ====================================== */}

      <div
        className="sr-only"
        aria-live={autoPlay && !timerPaused ? "off" : "polite"}
        aria-atomic="true"
      >
        {accessibility.slide} {index + 1} {accessibility.of} {total}:{" "}
        {slide.title} {slide.highlight}
      </div>

      {/* ======================================
          SLIDER CONTROLS
      ====================================== */}

      {total > 1 && (
        <div className="absolute inset-x-0 bottom-5 sm:bottom-7">
          <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10 xl:px-12">
            {/* SLIDE COUNTER */}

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

            {/* CONTROL BAR */}

            <div
              role="group"
              aria-label={accessibility.controls}
              onFocus={() => setIsControlFocused(true)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setIsControlFocused(false);
                }
              }}
              className="ml-auto flex items-center gap-1 rounded-2xl border border-white/15 bg-[#031F18]/[0.55] p-1.5 shadow-[0_8px_28px_rgba(0,0,0,0.18)] backdrop-blur-md"
            >
              {/* PLAY / PAUSE */}

              <button
                type="button"
                onClick={() => setUserPaused((p) => !p)}
                aria-label={
                  userPaused ? accessibility.play : accessibility.pause
                }
                className={controlButton}
              >
                {userPaused ? (
                  <FaPlay size={10} aria-hidden="true" />
                ) : (
                  <FaPause size={10} aria-hidden="true" />
                )}
              </button>

              {/* PREVIOUS */}

              <button
                type="button"
                onClick={prev}
                aria-label={accessibility.previous}
                className={controlButton}
              >
                {isRTL ? (
                  <FaChevronRight size={11} aria-hidden="true" />
                ) : (
                  <FaChevronLeft size={11} aria-hidden="true" />
                )}
              </button>

              {/* SLIDE INDICATORS */}

              <div className="flex items-center gap-1 px-1">
                {slides.map((item, i) => {
                  const active = i === index;

                  return (
                    <button
                      key={slideKey(item, i)}
                      type="button"
                      onClick={() => goTo(i, i > index ? 1 : -1)}
                      aria-label={`${accessibility.goTo} ${i + 1}`}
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

              {/* NEXT */}

              <button
                type="button"
                onClick={next}
                aria-label={accessibility.next}
                className={controlButton}
              >
                {isRTL ? (
                  <FaChevronLeft size={11} aria-hidden="true" />
                ) : (
                  <FaChevronRight size={11} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
