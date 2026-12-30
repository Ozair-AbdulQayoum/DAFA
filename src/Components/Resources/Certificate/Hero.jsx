import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

// =====================================================
// LANGUAGE
// =====================================================

const getLanguage = () => {
  const language = (
    localStorage.getItem("language") ||
    document.documentElement.lang ||
    "en"
  ).toLowerCase();

  if (language.startsWith("fa") || language === "dari") return "fa";
  if (language.startsWith("ps") || language === "pashto") return "ps";

  return "en";
};

// =====================================================
// CERTIFICATE HERO TRANSLATIONS
// =====================================================

const certificateHeroData = {
  en: {
    label: "Official Certificates",
    title: "DAFA",
    highlight: "Official Certificates",
    description:
      "Explore official certificates, accreditations, and recognitions that reflect DAFA's commitment to quality, professionalism, and humanitarian mine action.",
  },

  fa: {
    label: "تصدیق‌نامه‌های رسمی",
    title: "دافا",
    highlight: "تصدیق‌نامه‌های رسمی",
    description:
      "با تصدیق‌نامه‌ها، اعتبارنامه‌ها و تقدیرنامه‌های رسمی دافا آشنا شوید که نشان‌دهنده تعهد این نهاد به کیفیت، مسلکی‌بودن و فعالیت‌های بشردوستانه ماین‌پاکی است.",
  },

  ps: {
    label: "رسمي سندونه",
    title: "دافا",
    highlight: "رسمي سندونه",
    description:
      "د دافا له رسمي سندونو، اعتبارلیکونو او ستاینلیکونو سره بلد شئ، چې د کیفیت، مسلکیتوب او بشري ماین پاکۍ په برخه کې د دې ادارې ژمنتیا څرګندوي.",
  },
};

// =====================================================
// ANIMATION
// =====================================================

const EASE = [0.22, 1, 0.36, 1];

// =====================================================
// HERO COMPONENT
// =====================================================

export default function Hero() {
  const [language, setLanguage] = useState(getLanguage);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const updateLanguage = () => {
      setLanguage(getLanguage());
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

  const content = certificateHeroData[language] || certificateHeroData.en;
  const isRTL = language !== "en";

  return (
    <section
      dir={isRTL ? "rtl" : "ltr"}
      className="relative isolate overflow-hidden bg-[#0B3D2E]"
    >
      {/* =================================================
          BACKGROUND DECORATIONS
      ================================================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-[#087B5A]/20 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#F97316]/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* =================================================
          HERO CONTENT
      ================================================= */}

      <div className="relative mx-auto flex min-h-[420px] max-w-5xl items-center justify-center px-5 py-24 text-center sm:px-8 lg:min-h-[480px] lg:px-10">
        <motion.div
          key={language}
          initial={
            shouldReduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 30,
                }
          }
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
            ease: EASE,
          }}
          className="max-w-3xl"
        >
          {/* Label */}

          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 rounded-full bg-[#F97316]" />

            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#A7F3D0] sm:text-sm">
              {content.label}
            </span>

            <span className="h-[2px] w-10 rounded-full bg-[#F97316]" />
          </div>

          {/* Heading */}

          <h1
            className={`text-4xl font-extrabold leading-[1.2] tracking-[-0.025em] text-white sm:text-5xl lg:text-6xl ${
              isRTL ? "tracking-normal" : ""
            }`}
          >
            {content.title}

            <span className="mt-2 block text-[#A7F3D0]">
              {content.highlight}
            </span>
          </h1>

          {/* Description */}

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-green-50/80 sm:text-lg">
            {content.description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
