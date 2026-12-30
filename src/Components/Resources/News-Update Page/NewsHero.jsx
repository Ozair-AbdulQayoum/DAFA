import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaNewspaper } from "react-icons/fa";

// =====================================================
// NEWS HERO TRANSLATIONS
// =====================================================

const newsHeroTranslations = {
  en: {
    badge: "News & Updates",
    title: "Latest News &",
    highlight: "Updates",
    description:
      "Stay informed about DAFA's latest activities, meetings, trainings, partnerships, agreements, and humanitarian mine-action initiatives across Afghanistan.",
  },

  fa: {
    badge: "اخبار و تازه‌ترین رویدادها",
    title: "آخرین اخبار و",
    highlight: "تازه‌ترین رویدادها",
    description:
      "از تازه‌ترین فعالیت‌ها، نشست‌ها، برنامه‌های آموزشی، همکاری‌ها، توافق‌نامه‌ها و ابتکارات بشردوستانه ماین‌پاکی مؤسسه DAFA در سراسر افغانستان آگاه شوید.",
  },

  ps: {
    badge: "خبرونه او تازه معلومات",
    title: "وروستي خبرونه او",
    highlight: "تازه معلومات",
    description:
      "د افغانستان په بېلابېلو سیمو کې د DAFA د وروستیو فعالیتونو، غونډو، روزنیزو پروګرامونو، همکاریو، هوکړه‌لیکونو او بشري ماین‌پاکۍ نوښتونو په اړه ځان خبر وساتئ.",
  },
};

// =====================================================
// BACKGROUND IMAGE
// =====================================================

const NEWS_HERO_IMAGE =
  "https://8am.media/eng/wp-content/uploads/2025/04/afghanistan-landmine-clearance-OCHA.jpg";

// =====================================================
// LANGUAGE DETECTION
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
// NEWS HERO COMPONENT
// =====================================================

export default function NewsHero() {
  const shouldReduceMotion = useReducedMotion();

  const [language, setLanguage] = useState(getLanguage);

  const isRTL = language !== "en";

  const content = newsHeroTranslations[language];

  // ===================================================
  // LANGUAGE CHANGE LISTENERS
  // ===================================================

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

  // ===================================================
  // RENDER
  // ===================================================

  return (
    <section
      dir={isRTL ? "rtl" : "ltr"}
      aria-labelledby="news-hero-heading"
      className="
        relative isolate w-full
        overflow-hidden
        bg-[#06281E]
        text-white
        min-h-[500px]
        sm:min-h-[560px]
        lg:min-h-[620px]
      "
    >
      {/* =================================================
          BACKGROUND IMAGE
      ================================================== */}

      <div className="absolute inset-0">
        <img
          src={NEWS_HERO_IMAGE}
          alt=""
          aria-hidden="true"
          className="
            h-full w-full
            object-cover
            object-center
            transition-transform
            duration-[1200ms]
          "
        />
      </div>

      {/* =================================================
          IMAGE OVERLAY
      ================================================== */}

      <div aria-hidden="true" className="absolute inset-0 bg-[#06281E]/45" />

      {/* Direction-aware readability gradient */}

      <div
        aria-hidden="true"
        className={`
          absolute inset-0
          ${isRTL ? "bg-gradient-to-l" : "bg-gradient-to-r"}
          from-[#031F18]/80
          via-[#06281E]/45
          to-transparent
        `}
      />

      {/* Bottom editorial gradient */}

      <div
        aria-hidden="true"
        className="
          absolute inset-x-0 bottom-0
          h-2/3
          bg-gradient-to-t
          from-[#031F18]/80
          via-[#031F18]/25
          to-transparent
        "
      />

      {/* Mobile readability */}

      <div
        aria-hidden="true"
        className="
          absolute inset-0
          bg-gradient-to-b
          from-transparent
          via-transparent
          to-[#031F18]/40
          lg:hidden
        "
      />

      {/* =================================================
          CONTENT
      ================================================== */}

      <div
        className="
          relative z-10
          mx-auto flex
          min-h-[500px]
          max-w-7xl
          items-center
          px-5 py-24
          sm:min-h-[560px]
          sm:px-8
          lg:min-h-[620px]
          lg:px-10
          lg:py-28
          xl:px-12
        "
      >
        <motion.div
          initial={
            shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }
          }
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="w-full max-w-3xl"
        >
          {/* =================================================
              EYEBROW
          ================================================== */}

          <div
            className={`
              mb-5 flex items-center gap-3
              sm:mb-6
              ${isRTL ? "flex-row-reverse" : ""}
            `}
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

            <div
              className="
                inline-flex
                items-center
                gap-2
                text-[10px]
                font-extrabold
                text-[#A7F3D0]
                sm:text-xs
              "
            >
              <FaNewspaper
                aria-hidden="true"
                className="shrink-0 text-[#F97316]"
              />

              <span>{content.badge}</span>
            </div>
          </div>

          {/* =================================================
              HEADING
          ================================================== */}

          <h1
            id="news-hero-heading"
            className={`
              max-w-3xl
              text-4xl
              font-extrabold
              leading-[1.15]
              tracking-[-0.035em]
              text-white
              sm:text-5xl
              md:text-6xl
              lg:text-7xl
              ${isRTL ? "text-right leading-[1.5]" : "text-left"}
            `}
          >
            {content.title}

            <span className="block text-[#A7F3D0]">{content.highlight}</span>
          </h1>

          {/* =================================================
              ORANGE ACCENT
          ================================================== */}

          <div
            aria-hidden="true"
            className={`
              mt-6
              h-[3px]
              w-14
              rounded-full
              bg-[#F97316]
              sm:mt-7
              ${isRTL ? "mr-0 ml-auto" : ""}
            `}
          />

          {/* =================================================
              DESCRIPTION
          ================================================== */}

          <p
            className={`
              mt-6
              max-w-2xl
              text-sm
              leading-7
              text-white/80
              sm:text-base
              sm:leading-8
              lg:text-lg
              ${isRTL ? "text-right leading-9" : "text-left"}
            `}
          >
            {content.description}
          </p>
        </motion.div>
      </div>

      {/* =================================================
          BOTTOM EDGE
      ================================================== */}

      <div
        aria-hidden="true"
        className="
          absolute
          bottom-0
          left-0
          right-0
          h-8
          bg-gradient-to-t
          from-[#06281E]/30
          to-transparent
        "
      />
    </section>
  );
}
