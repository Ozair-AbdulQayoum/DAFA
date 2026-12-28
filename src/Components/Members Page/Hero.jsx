import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

// =====================================================
// LANGUAGE HANDLING
// =====================================================

const getLanguage = () => {
  try {
    const saved = localStorage.getItem("dafa:language");
    const htmlLang = document.documentElement.lang;
    const lang = (saved || htmlLang || "en").toLowerCase();

    if (lang.startsWith("fa")) return "fa";
    if (lang.startsWith("ps")) return "ps";

    return "en";
  } catch {
    return "en";
  }
};

// =====================================================
// MEMBERS HERO TRANSLATIONS
// =====================================================

const membersHeroTranslations = {
  en: {
    eyebrow: "Our Team",
    title: "The People Behind",
    highlight: "DAFA",
    description:
      "Meet the dedicated professionals, specialists, and support personnel who bring their experience, skills, and commitment to DAFA's humanitarian mine-action work across Afghanistan.",
  },

  fa: {
    eyebrow: "تیم ما",
    title: "افرادی که در پشت",
    highlight: "دافا",
    description:
      "با متخصصان، افراد مسلکی و کارمندان حمایوی ما آشنا شوید؛ کسانی که با تجربه، مهارت و تعهد خود از فعالیت‌های بشردوستانه ماین‌پاکی دافا در سراسر افغانستان حمایت می‌کنند.",
  },

  ps: {
    eyebrow: "زموږ ټیم",
    title: "هغه کسان چې د",
    highlight: "دافا",
    description:
      "زموږ له ژمنو مسلکي کسانو، متخصصینو او ملاتړکوونکو کارکوونکو سره بلد شئ؛ هغه کسان چې د خپلې تجربې، مهارتونو او ژمنتیا له لارې په ټول افغانستان کې د دافا د بشري ماین‌پاکۍ فعالیتونو ته خدمت کوي.",
  },
};

// =====================================================
// HERO COMPONENT
// =====================================================

export default function Hero() {
  const [language, setLanguage] = useState(getLanguage);

  // Listen for language changes
  useEffect(() => {
    const updateLanguage = () => {
      setLanguage(getLanguage());
    };

    window.addEventListener("languageChanged", updateLanguage);
    window.addEventListener("storage", updateLanguage);

    // Fallback for language changes from other components
    const interval = window.setInterval(updateLanguage, 300);

    return () => {
      window.removeEventListener("languageChanged", updateLanguage);
      window.removeEventListener("storage", updateLanguage);
      window.clearInterval(interval);
    };
  }, []);

  const isRTL = language === "fa" || language === "ps";

  const content =
    membersHeroTranslations[language] || membersHeroTranslations.en;

  const { eyebrow, title, highlight, description } = content;

  return (
    <section
      dir={isRTL ? "rtl" : "ltr"}
      lang={language}
      className="relative overflow-hidden bg-[#06281E]"
    >
      {/* DECORATIVE BACKGROUND */}

      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#A7F3D0]/10 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-40 -left-32 h-[420px] w-[420px] rounded-full bg-[#0284C7]/10 blur-3xl" />

      <div className="pointer-events-none absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:60px_60px]" />

      {/* HERO CONTENT */}

      <div className="relative z-10 mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24 lg:px-10 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto max-w-4xl text-center"
        >
          {/* EYEBROW */}

          <p className="text-sm font-bold tracking-[0.2em] text-[#A7F3D0]">
            {eyebrow}
          </p>

          {/* HEADING */}

          <h1 className="mt-5 text-4xl font-bold leading-[1.25] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            {title}

            <span className="block text-[#A7F3D0]">{highlight}</span>
          </h1>

          {/* DESCRIPTION */}

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-green-50/75 sm:text-lg">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
