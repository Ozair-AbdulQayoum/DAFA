import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/* =========================================================
   LANGUAGE HELPER
========================================================= */

const getLanguage = () => {
  const language = (
    localStorage.getItem("language") ||
    document.documentElement.lang ||
    "en"
  ).toLowerCase();

  if (language.startsWith("fa") || language === "dari") {
    return "fa";
  }

  if (language.startsWith("ps") || language === "pashto") {
    return "ps";
  }

  return "en";
};

/* =========================================================
   HERO TRANSLATIONS
========================================================= */

const heroTranslations = {
  en: {
    eyebrow: "REAL PEOPLE. REAL IMPACT.",
    title: "Stories of Hope, Resilience & Impact",
    description:
      "Discover the voices and experiences of people whose lives have been touched by DAFA's humanitarian mine action efforts across Afghanistan.",
    previous: "Previous story image",
    next: "Next story image",
    showImage: "Show story image",
    images: [
      "Humanitarian mine action operations in Afghanistan",
      "Female deminer working in Afghanistan",
      "Landmine clearance operation in Afghanistan",
    ],
  },

  fa: {
    eyebrow: "انسان‌های واقعی، تأثیر واقعی",
    title: "داستان‌های امید، پایداری و تأثیرگذاری",
    description:
      "با روایت‌ها و تجربه‌های افرادی آشنا شوید که زندگی‌شان از تلاش‌های بشردوستانه مؤسسه ماین‌پاکی برای افغانستان (DAFA) در سراسر افغانستان تأثیر پذیرفته است.",
    previous: "تصویر قبلی داستان",
    next: "تصویر بعدی داستان",
    showImage: "نمایش تصویر داستان",
    images: [
      "عملیات بشردوستانه ماین‌پاکی در افغانستان",
      "کارمند زن ماین‌پاکی در افغانستان",
      "عملیات پاک‌سازی ماین در افغانستان",
    ],
  },

  ps: {
    eyebrow: "رښتیني خلک، رښتینی اغېز",
    title: "د هیلې، زغم او اغېز کیسې",
    description:
      "د هغو خلکو له کیسو او تجربو سره بلد شئ چې ژوند یې په ټول افغانستان کې د افغانستان د ماین پاکۍ مؤسسې (DAFA) د بشري ماین‌پاکۍ له هڅو څخه اغېزمن شوی دی.",
    previous: "د کیسې مخکینی انځور",
    next: "د کیسې راتلونکی انځور",
    showImage: "د کیسې انځور ښکاره کول",
    images: [
      "په افغانستان کې د بشري ماین‌پاکۍ عملیات",
      "په افغانستان کې ښځینه ماین‌پاکوونکې",
      "په افغانستان کې د ماین پاکولو عملیات",
    ],
  },
};

/* =========================================================
   HERO IMAGES
========================================================= */

const heroImages = [
  {
    src: "https://www.unmas.org/sites/default/files/afghanistan_carousel20.jpg",
  },
  {
    src: "https://afghanistan.un.org/sites/default/files/styles/hero_header_2xl_1x/public/2020-07/55666837_2682546025105648_6885284835544268800_o.jpg?itok=wJr14ScS",
  },
  {
    src: "https://8am.media/eng/wp-content/uploads/2025/04/afghanistan-landmine-clearance-OCHA.jpg",
  },
];

/* =========================================================
   HERO COMPONENT
========================================================= */

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const [language, setLanguage] = useState(getLanguage);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const t = heroTranslations[language];
  const isRTL = language !== "en";

  /* =======================================================
     LANGUAGE CHANGE LISTENERS
  ======================================================= */

  useEffect(() => {
    const updateLanguage = () => {
      setLanguage(getLanguage());
    };

    window.addEventListener("languageChanged", updateLanguage);
    window.addEventListener("storage", updateLanguage);

    const observer = new MutationObserver(updateLanguage);

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang", "dir"],
    });

    return () => {
      window.removeEventListener("languageChanged", updateLanguage);
      window.removeEventListener("storage", updateLanguage);
      observer.disconnect();
    };
  }, []);

  /* =======================================================
     AUTO SLIDER — EVERY 6 SECONDS
  ======================================================= */

  useEffect(() => {
    if (shouldReduceMotion || isPaused || heroImages.length <= 1) {
      return;
    }

    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroImages.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [shouldReduceMotion, isPaused]);

  /* =======================================================
     MANUAL SLIDER CONTROLS
  ======================================================= */

  const goToPrevious = () => {
    setActiveIndex(
      (current) => (current - 1 + heroImages.length) % heroImages.length,
    );
  };

  const goToNext = () => {
    setActiveIndex((current) => (current + 1) % heroImages.length);
  };

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <section
      dir={isRTL ? "rtl" : "ltr"}
      aria-labelledby="stories-hero-heading"
      className="
        relative isolate w-full overflow-hidden
        bg-[#06281E] text-white
        min-h-[520px]
        sm:min-h-[590px]
        lg:min-h-[650px]
      "
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPaused(false);
        }
      }}
    >
      {/* =====================================================
          BACKGROUND IMAGE SLIDER
      ====================================================== */}

      <div className="absolute inset-0">
        {heroImages.map((image, index) => {
          const isActive = activeIndex === index;

          return (
            <motion.img
              key={image.src}
              src={image.src}
              alt=""
              aria-hidden="true"
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: isActive && !shouldReduceMotion ? 1.08 : 1,
              }}
              transition={{
                opacity: {
                  duration: shouldReduceMotion ? 0 : 1.2,
                  ease: "easeInOut",
                },
                scale: {
                  duration: shouldReduceMotion ? 0 : 6,
                  ease: "linear",
                },
              }}
              className="
                absolute inset-0
                h-full w-full
                object-cover object-center
              "
            />
          );
        })}
      </div>

      {/* =====================================================
          DARK GREEN OVERLAY
      ====================================================== */}

      <div aria-hidden="true" className="absolute inset-0 bg-[#06281E]/35" />

      {/* LEFT / RIGHT READABILITY GRADIENT */}

      <div
        aria-hidden="true"
        className={`
          absolute inset-0
          bg-gradient-to-r
          ${
            isRTL
              ? "from-transparent via-[#06281E]/30 to-[#031F18]/70"
              : "from-[#031F18]/70 via-[#06281E]/30 to-transparent"
          }
        `}
      />

      {/* BOTTOM GRADIENT */}

      <div
        aria-hidden="true"
        className="
          absolute inset-x-0 bottom-0
          h-[55%]
          bg-gradient-to-t
          from-[#031F18]/80
          via-[#031F18]/25
          to-transparent
        "
      />

      {/* =====================================================
          HERO CONTENT
      ====================================================== */}

      <div
        className="
          relative z-10
          flex min-h-[520px]
          items-center justify-center
          px-5 py-24
          text-center
          sm:min-h-[590px]
          sm:px-8
          lg:min-h-[650px]
          lg:px-10
          xl:px-12
        "
      >
        <motion.div
          initial={
            shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }
          }
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="w-full max-w-4xl"
        >
          {/* EYEBROW */}

          <div className="mb-5 flex items-center justify-center gap-3 sm:mb-6">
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
                text-[9px]
                font-extrabold
                tracking-[0.18em]
                text-[#A7F3D0]
                sm:text-[10px]
                md:text-xs
              "
            >
              {t.eyebrow}
            </span>

            <span
              aria-hidden="true"
              className="
                h-[2px] w-8
                rounded-full
                bg-[#F97316]
                sm:w-10
              "
            />
          </div>

          {/* HEADING */}

          <h1
            id="stories-hero-heading"
            className={`
              font-extrabold
              leading-[1.15]
              tracking-[-0.035em]
              text-white
              ${
                isRTL
                  ? "text-3xl sm:text-4xl md:text-5xl lg:text-6xl"
                  : "text-4xl sm:text-5xl md:text-6xl lg:text-7xl"
              }
            `}
          >
            {t.title}
          </h1>

          {/* DESCRIPTION */}

          <p
            className="
              mx-auto
              mt-5
              max-w-2xl
              text-sm
              leading-7
              text-white/80
              sm:mt-6
              sm:text-base
              sm:leading-8
              lg:text-lg
            "
          >
            {t.description}
          </p>

          {/* ORANGE ACCENT */}

          <motion.div
            initial={
              shouldReduceMotion
                ? { width: 64, opacity: 1 }
                : { width: 0, opacity: 0 }
            }
            animate={{
              width: 64,
              opacity: 1,
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.6,
              delay: shouldReduceMotion ? 0 : 0.35,
            }}
            className="
              mx-auto
              mt-6
              h-[3px]
              rounded-full
              bg-[#F97316]
            "
          />
        </motion.div>
      </div>

      {/* =====================================================
          PREVIOUS BUTTON
      ====================================================== */}

      {!shouldReduceMotion && heroImages.length > 1 && (
        <button
          type="button"
          onClick={goToPrevious}
          aria-label={t.previous}
          className={`
            absolute
            top-1/2
            z-20
            hidden
            h-11
            w-11
            -translate-y-1/2
            items-center
            justify-center
            rounded-full
            border
            border-white/20
            bg-[#031F18]/35
            text-xl
            text-white
            backdrop-blur-md
            transition-all
            duration-300
            hover:border-[#F97316]/60
            hover:bg-[#031F18]/70
            hover:text-[#F97316]
            focus:outline-none
            focus:ring-2
            focus:ring-[#F97316]
            sm:flex
            ${isRTL ? "right-4 lg:right-7" : "left-4 lg:left-7"}
          `}
        >
          {isRTL ? "→" : "←"}
        </button>
      )}

      {/* =====================================================
          NEXT BUTTON
      ====================================================== */}

      {!shouldReduceMotion && heroImages.length > 1 && (
        <button
          type="button"
          onClick={goToNext}
          aria-label={t.next}
          className={`
            absolute
            top-1/2
            z-20
            hidden
            h-11
            w-11
            -translate-y-1/2
            items-center
            justify-center
            rounded-full
            border
            border-white/20
            bg-[#031F18]/35
            text-xl
            text-white
            backdrop-blur-md
            transition-all
            duration-300
            hover:border-[#F97316]/60
            hover:bg-[#031F18]/70
            hover:text-[#F97316]
            focus:outline-none
            focus:ring-2
            focus:ring-[#F97316]
            sm:flex
            ${isRTL ? "left-4 lg:left-7" : "right-4 lg:right-7"}
          `}
        >
          {isRTL ? "←" : "→"}
        </button>
      )}

      {/* =====================================================
          SLIDER INDICATORS
      ====================================================== */}

      {heroImages.length > 1 && (
        <div
          className="
            absolute
            bottom-7
            left-1/2
            z-20
            flex
            -translate-x-1/2
            items-center
            gap-2
          "
        >
          {heroImages.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`${t.showImage} ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className="
                group
                flex
                h-8
                items-center
                justify-center
                focus:outline-none
                focus-visible:ring-2
                focus-visible:ring-[#F97316]
              "
            >
              <span
                className={`
                  block
                  h-[3px]
                  rounded-full
                  transition-all
                  duration-500
                  ${
                    activeIndex === index
                      ? "w-9 bg-[#F97316]"
                      : "w-5 bg-white/45 group-hover:bg-white/80"
                  }
                `}
              />
            </button>
          ))}
        </div>
      )}

      {/* =====================================================
          BOTTOM EDGE
      ====================================================== */}

      <div
        aria-hidden="true"
        className="
          absolute
          bottom-0
          left-0
          right-0
          h-10
          bg-gradient-to-t
          from-[#06281E]/30
          to-transparent
        "
      />
    </section>
  );
}
