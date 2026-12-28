import React from "react";
import { motion, useReducedMotion } from "framer-motion";

// ============================================
// HERO CONTENT — ENGLISH, DARI & PASHTO
// ============================================

const heroContent = {
  en: {
    eyebrow: "Our Impact",
    title: "Creating Safer Communities",
  },

  fa: {
    eyebrow: "دستاوردهای ما",
    title: "ایجاد جوامع امن‌تر",
  },

  ps: {
    eyebrow: "زموږ اغېز",
    title: "د خوندي ټولنو جوړول",
  },
};

// ============================================
// LANGUAGE NORMALIZER
// ============================================

function normalizeLanguage(language) {
  const value = String(language || "en")
    .toLowerCase()
    .trim()
    .replace("_", "-");

  if (["fa", "fa-af", "dr", "dari"].includes(value)) {
    return "fa";
  }

  if (["ps", "ps-af", "pashto"].includes(value)) {
    return "ps";
  }

  return "en";
}

// ============================================
// BACKGROUND IMAGE
// ============================================

const HERO_IMAGE =
  "https://www.unmas.org/sites/default/files/afghanistan_carousel20.jpg";

// ============================================
// HERO COMPONENT
// ============================================

export default function Hero({ language = "en" }) {
  const shouldReduceMotion = useReducedMotion();

  const currentLanguage = normalizeLanguage(language);
  const isRTL = currentLanguage !== "en";

  const content = heroContent[currentLanguage];

  const documentLanguage = {
    en: "en",
    fa: "fa-AF",
    ps: "ps-AF",
  }[currentLanguage];

  // ==========================================
  // ANIMATION
  // ==========================================

  const contentAnimation = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        transition: {
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        },
      };

  return (
    <section
      aria-labelledby="impact-hero-heading"
      dir={isRTL ? "rtl" : "ltr"}
      lang={documentLanguage}
      className="
        relative isolate flex w-full
        min-h-[420px] items-center justify-center
        overflow-hidden bg-[#06281E]
        sm:min-h-[500px]
        lg:min-h-[560px]
      "
    >
      {/* BACKGROUND IMAGE */}

      <motion.img
        src={HERO_IMAGE}
        alt=""
        aria-hidden="true"
        loading="eager"
        fetchPriority="high"
        decoding="async"
        initial={shouldReduceMotion ? { scale: 1 } : { scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 1.4,
          ease: [0.22, 1, 0.36, 1],
        }}
        onError={(event) => {
          event.currentTarget.style.display = "none";
        }}
        className="
          absolute inset-0 -z-10
          h-full w-full object-cover object-center
        "
      />

      {/* DARK OVERLAY */}

      <div
        aria-hidden="true"
        className="
          absolute inset-0 -z-10
          bg-[#06281E]/50
        "
      />

      {/* GRADIENT OVERLAY */}

      <div
        aria-hidden="true"
        className="
          absolute inset-0 -z-10
          bg-gradient-to-r
          from-[#031F18]/75
          via-[#06281E]/40
          to-[#06281E]/15
        "
      />

      <div
        aria-hidden="true"
        className="
          absolute inset-x-0 bottom-0 -z-10
          h-2/3
          bg-gradient-to-t
          from-[#031F18]/70
          via-[#06281E]/20
          to-transparent
        "
      />

      {/* HERO CONTENT */}

      <div
        className="
          relative z-10 flex w-full
          items-center justify-center
          px-5 py-24 text-center
          sm:px-8 sm:py-28
          lg:px-12
        "
      >
        <motion.div {...contentAnimation} className="w-full max-w-5xl">
          {/* EYEBROW */}

          <div className="mb-6 flex items-center justify-center gap-3 sm:mb-7">
            <span
              aria-hidden="true"
              className="
                h-[2px] w-8 shrink-0
                rounded-full bg-[#F97316]
                sm:w-10
              "
            />

            <span
              className={`
                text-xs font-extrabold text-[#A7F3D0]
                sm:text-sm
                ${isRTL ? "tracking-normal" : "uppercase tracking-[0.2em]"}
              `}
            >
              {content.eyebrow}
            </span>

            <span
              aria-hidden="true"
              className="
                h-[2px] w-8 shrink-0
                rounded-full bg-[#F97316]
                sm:w-10
              "
            />
          </div>

          {/* MAIN HEADING */}

          <h1
            id="impact-hero-heading"
            className={`
              mx-auto max-w-5xl
              font-extrabold text-white
              ${
                isRTL
                  ? "text-3xl leading-[1.8] sm:text-4xl md:text-5xl lg:text-6xl"
                  : "text-4xl leading-[1.12] tracking-[-0.045em] sm:text-5xl md:text-6xl lg:text-7xl"
              }
            `}
          >
            {content.title}
          </h1>

          {/* ORANGE ACCENT */}

          <motion.div
            initial={
              shouldReduceMotion
                ? { scaleX: 1, opacity: 1 }
                : { scaleX: 0, opacity: 0 }
            }
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.7,
              delay: shouldReduceMotion ? 0 : 0.3,
            }}
            className="
              mx-auto mt-7 h-[3px] w-16
              origin-center rounded-full
              bg-[#F97316]
              sm:mt-8
            "
          />
        </motion.div>
      </div>
    </section>
  );
}
