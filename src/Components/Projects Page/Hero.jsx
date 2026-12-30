import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// =====================================================
// HERO TRANSLATIONS
// =====================================================

const heroTranslations = {
  en: {
    eyebrow: "Our Projects",
    title: "Creating Safer",
    highlightedTitle: "Communities",
    subtitle: "Humanitarian Mine Action Across Afghanistan",
    description:
      "From mine clearance and explosive hazard response to risk education and community support, DAFA delivers humanitarian mine action that helps people live, move, and build safer futures across Afghanistan.",

    previous: "Previous project image",
    next: "Next project image",
    slides: "Project hero slides",
    showImage: "Show project image",
  },

  fa: {
    eyebrow: "پروژه‌های ما",
    title: "برای ساختن",
    highlightedTitle: "جوامع امن‌تر",
    subtitle: "فعالیت‌های بشردوستانه ماین‌پاکی در سراسر افغانستان",
    description:
      "دافا از پاک‌سازی ماین‌ها و رسیدگی به خطرات مواد انفجاری گرفته تا آموزش آگاهی از خطرات و حمایت از جوامع، خدمات بشردوستانه ماین‌پاکی را ارائه می‌کند تا مردم بتوانند در سراسر افغانستان با امنیت زندگی کنند، رفت‌وآمد نمایند و آینده‌ای امن‌تر بسازند.",

    previous: "تصویر قبلی پروژه",
    next: "تصویر بعدی پروژه",
    slides: "اسلایدهای معرفی پروژه‌ها",
    showImage: "نمایش تصویر پروژه",
  },

  ps: {
    eyebrow: "زموږ پروژې",
    title: "د لا خوندي",
    highlightedTitle: "ټولنو جوړول",
    subtitle: "په ټول افغانستان کې د ماین پاکۍ بشري فعالیتونه",
    description:
      "د ماینونو له پاکولو او چاودېدونکو توکو د خطرونو له منځه وړلو څخه نیولې، د خطرونو په اړه پوهاوي او د ټولنو ملاتړ پورې، دافا د ماین پاکۍ بشري فعالیتونه ترسره کوي، څو خلک په ټول افغانستان کې په خوندي توګه ژوند وکړي، تګ راتګ وکړي او روښانه او خوندي راتلونکی جوړ کړي.",

    previous: "د پروژې مخکینی انځور",
    next: "د پروژې راتلونکی انځور",
    slides: "د پروژو د معرفۍ سلایډونه",
    showImage: "د پروژې انځور ښکاره کړئ",
  },
};

// =====================================================
// HERO IMAGES
// =====================================================

const heroImages = [
  "https://afghanistan.asia-news.com/cnmi_st/images/2019/12/24/21426-000_1mt7vu-739_416.jpg",

  "https://static.independent.co.uk/s3fs-public/thumbnails/image/2019/11/28/15/demine-2.jpg?width=1200",

  "https://media.licdn.com/dms/image/v2/D4D22AQEKgToPyZEMag/feedshare-shrink_1280/B4DZWOrstpHAAo-/0/1741855575764?e=2147483647&t=7BqDSEgrGjBsiYZshFdyRyGLQLvGjrLjZ5eE9GkAvkI&v=beta",

  "https://8am.media/eng/wp-content/uploads/2025/04/afghanistan-landmine-clearance-OCHA.jpg",
];

// =====================================================
// LANGUAGE DETECTION
// =====================================================

function getWebsiteLanguage() {
  const savedLanguage = localStorage.getItem("language");

  const htmlLanguage = document.documentElement.lang;

  const language = String(savedLanguage || htmlLanguage || "en")
    .trim()
    .toLowerCase()
    .replace("_", "-");

  if (["fa", "fa-af", "dari", "dr"].includes(language)) {
    return "fa";
  }

  if (["ps", "ps-af", "pas", "pashto"].includes(language)) {
    return "ps";
  }

  return "en";
}

// =====================================================
// HERO COMPONENT
// =====================================================

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  // ===================================================
  // LANGUAGE STATE
  // ===================================================

  const [language, setLanguage] = useState(getWebsiteLanguage);

  useEffect(() => {
    const updateLanguage = () => {
      setLanguage(getWebsiteLanguage());
    };

    window.addEventListener("languageChanged", updateLanguage);

    window.addEventListener("storage", updateLanguage);

    const observer = new MutationObserver(updateLanguage);

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });

    return () => {
      window.removeEventListener("languageChanged", updateLanguage);

      window.removeEventListener("storage", updateLanguage);

      observer.disconnect();
    };
  }, []);

  const isRTL = language === "fa" || language === "ps";

  const content = heroTranslations[language];

  // ===================================================
  // SLIDER STATE
  // ===================================================

  const [currentImage, setCurrentImage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const images = heroImages;

  // ===================================================
  // AUTO SLIDER — EVERY 6 SECONDS
  // ===================================================

  useEffect(() => {
    if (shouldReduceMotion || isPaused || images.length <= 1) {
      return;
    }

    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [shouldReduceMotion, isPaused, images.length]);

  // ===================================================
  // SLIDER CONTROLS
  // ===================================================

  const goToPrevious = () => {
    setCurrentImage((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const goToSlide = (index) => {
    setCurrentImage(index);
  };

  // ===================================================
  // ANIMATION SETTINGS
  // ===================================================

  const fadeUp = {
    hidden: {
      opacity: shouldReduceMotion ? 1 : 0,
      y: shouldReduceMotion ? 0 : 20,
    },

    visible: {
      opacity: 1,
      y: 0,
    },
  };

  const animationTransition = {
    duration: shouldReduceMotion ? 0 : 0.6,
    ease: [0.22, 1, 0.36, 1],
  };

  // ===================================================
  // RENDER
  // ===================================================

  return (
    <section
      dir={isRTL ? "rtl" : "ltr"}
      lang={language}
      aria-labelledby="projects-hero-title"
      className="
        relative
        min-h-[620px]
        overflow-hidden
        bg-[#06281E]
        sm:min-h-[660px]
        lg:min-h-[700px]
      "
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPaused(false);
        }
      }}
    >
      {/* =================================================
          BACKGROUND IMAGE SLIDER
      ================================================= */}

      <div className="absolute inset-0">
        <AnimatePresence initial={false} mode="sync">
          {images.length > 0 && (
            <motion.img
              key={currentImage}
              src={images[currentImage]}
              alt=""
              aria-hidden="true"
              initial={{
                opacity: shouldReduceMotion ? 1 : 0,
                scale: shouldReduceMotion ? 1 : 1.06,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                scale: shouldReduceMotion ? 1 : 1.02,
              }}
              transition={{
                opacity: {
                  duration: shouldReduceMotion ? 0 : 1.1,
                  ease: "easeInOut",
                },
                scale: {
                  duration: shouldReduceMotion ? 0 : 6,
                  ease: "easeOut",
                },
              }}
              className="
                absolute inset-0
                h-full w-full
                object-cover
              "
            />
          )}
        </AnimatePresence>
      </div>

      {/* =================================================
          DARK GREEN OVERLAY
      ================================================= */}

      <div aria-hidden="true" className="absolute inset-0 bg-[#06281E]/30" />

      {/* =================================================
          TEXT READABILITY OVERLAY
      ================================================= */}

      <div
        aria-hidden="true"
        className={`
          absolute inset-0
          bg-gradient-to-r
          ${
            isRTL
              ? "from-transparent via-[#06281E]/35 to-[#031F18]/70"
              : "from-[#031F18]/65 via-[#06281E]/35 to-transparent"
          }
        `}
      />

      {/* =================================================
          BOTTOM DEPTH
      ================================================= */}

      <div
        aria-hidden="true"
        className="
          absolute inset-x-0 bottom-0
          h-1/2
          bg-gradient-to-t
          from-[#031F18]/65
          via-[#031F18]/20
          to-transparent
        "
      />

      {/* =================================================
          MOBILE READABILITY
      ================================================= */}

      <div
        aria-hidden="true"
        className="
          absolute inset-0
          bg-gradient-to-b
          from-transparent
          via-transparent
          to-[#031F18]/55
          lg:hidden
        "
      />

      {/* =================================================
          HERO CONTENT
      ================================================= */}

      <div
        className="
          relative z-10
          mx-auto flex
          min-h-[620px]
          max-w-7xl
          items-center
          px-5 py-24
          sm:min-h-[660px]
          sm:px-8 sm:py-28
          lg:min-h-[700px]
          lg:px-10 lg:py-32
          xl:px-12
        "
      >
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{
            duration: shouldReduceMotion ? 0 : 0.75,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={`
            max-w-4xl pt-8
            sm:pt-10
            ${isRTL ? "text-right" : "text-left"}
          `}
        >
          {/* =================================================
              EYEBROW
          ================================================= */}

          <motion.div
            initial={{
              opacity: shouldReduceMotion ? 1 : 0,
              x: shouldReduceMotion ? 0 : isRTL ? 15 : -15,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.55,
              delay: shouldReduceMotion ? 0 : 0.1,
            }}
            className="
              mb-5 flex items-center
              gap-3 sm:mb-6
            "
          >
            <span
              aria-hidden="true"
              className="
                h-[2px] w-8
                rounded-full
                bg-[#F97316]
                sm:w-10
              "
            />

            <span
              className="
                text-[10px]
                font-extrabold
                tracking-[0.15em]
                text-white/90
                sm:text-xs
              "
            >
              {content.eyebrow}
            </span>
          </motion.div>

          {/* =================================================
              MAIN HEADING
          ================================================= */}

          <motion.h1
            id="projects-hero-title"
            initial={{
              opacity: shouldReduceMotion ? 1 : 0,
              y: shouldReduceMotion ? 0 : 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.7,
              delay: shouldReduceMotion ? 0 : 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              max-w-4xl
              text-4xl
              font-extrabold
              leading-[1.2]
              tracking-[-0.035em]
              text-white
              sm:text-5xl
              md:text-6xl
              lg:text-[4.5rem]
            "
          >
            {content.title}

            <span className="block text-[#A7F3D0]">
              {content.highlightedTitle}
            </span>
          </motion.h1>

          {/* =================================================
              SUBTITLE
          ================================================= */}

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{
              ...animationTransition,
              delay: shouldReduceMotion ? 0 : 0.25,
            }}
            className="
              mt-5 max-w-2xl
              text-base font-semibold
              leading-7 text-white
              sm:mt-6 sm:text-lg
              sm:leading-8
            "
          >
            {content.subtitle}
          </motion.p>

          {/* =================================================
              DESCRIPTION
          ================================================= */}

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{
              ...animationTransition,
              delay: shouldReduceMotion ? 0 : 0.35,
            }}
            className="
              mt-4 max-w-2xl
              text-sm leading-7
              text-white/80
              sm:text-base
              sm:leading-8
            "
          >
            {content.description}
          </motion.p>
        </motion.div>
      </div>

      {/* =================================================
          SLIDER NAVIGATION
      ================================================= */}

      {images.length > 1 && (
        <div
          className="
            absolute z-20
            bottom-7
            left-5 right-5
            flex items-center
            justify-between
            sm:bottom-9
            sm:left-8 sm:right-8
            lg:left-10 lg:right-10
            xl:left-12 xl:right-12
          "
        >
          {/* IMAGE COUNTER */}

          <div className="flex items-center gap-3">
            <span
              className="
              text-xs font-bold
              tracking-[0.12em] text-white
            "
            >
              {String(currentImage + 1).padStart(2, "0")}
            </span>

            <span aria-hidden="true" className="h-px w-8 bg-white/40" />

            <span
              className="
              text-[10px] font-semibold
              tracking-[0.12em] text-white/60
            "
            >
              {String(images.length).padStart(2, "0")}
            </span>
          </div>

          {/* PREVIOUS / NEXT BUTTONS */}

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goToPrevious}
              aria-label={content.previous}
              className="
                flex h-10 w-10
                items-center justify-center
                rounded-full
                border border-white/25
                bg-[#06281E]/30
                text-white backdrop-blur-sm
                transition-all duration-300
                hover:border-[#F97316]
                hover:bg-[#F97316]
                focus:outline-none
                focus-visible:ring-2
                focus-visible:ring-[#F97316]
                focus-visible:ring-offset-2
                focus-visible:ring-offset-[#06281E]
              "
            >
              <FaChevronLeft
                aria-hidden="true"
                className={`
                  text-[10px]
                  ${isRTL ? "scale-x-[-1]" : ""}
                `}
              />
            </button>

            <button
              type="button"
              onClick={goToNext}
              aria-label={content.next}
              className="
                flex h-10 w-10
                items-center justify-center
                rounded-full
                border border-white/25
                bg-[#06281E]/30
                text-white backdrop-blur-sm
                transition-all duration-300
                hover:border-[#F97316]
                hover:bg-[#F97316]
                focus:outline-none
                focus-visible:ring-2
                focus-visible:ring-[#F97316]
                focus-visible:ring-offset-2
                focus-visible:ring-offset-[#06281E]
              "
            >
              <FaChevronRight
                aria-hidden="true"
                className={`
                  text-[10px]
                  ${isRTL ? "scale-x-[-1]" : ""}
                `}
              />
            </button>
          </div>
        </div>
      )}

      {/* =================================================
          SLIDE INDICATORS
      ================================================= */}

      {images.length > 1 && (
        <div
          className="
            absolute z-20
            bottom-10 left-1/2
            hidden -translate-x-1/2
            items-center gap-2
            md:flex
          "
          role="group"
          aria-label={content.slides}
        >
          {images.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => goToSlide(index)}
              aria-label={`${content.showImage} ${index + 1}`}
              aria-pressed={currentImage === index}
              className="
                group flex h-6
                items-center justify-center
                focus:outline-none
                focus-visible:ring-2
                focus-visible:ring-[#F97316]
              "
            >
              <span
                className={`
                  h-[2px] rounded-full
                  transition-all duration-300
                  ${
                    currentImage === index
                      ? "w-8 bg-[#F97316]"
                      : "w-4 bg-white/40 group-hover:bg-white/80"
                  }
                `}
              />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
