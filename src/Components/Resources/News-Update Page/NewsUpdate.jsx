import React, { useEffect, useState } from "react";
import PageTitle from "../../PageTitle";

import NewsHero from "./NewsHero";
import LatestNews from "./LatestNews";

// =====================================================
// PAGE TITLE TRANSLATIONS
// =====================================================

const pageTitles = {
  en: "News & Updates",
  fa: "اخبار و تازه‌ترین رویدادها",
  ps: "خبرونه او تازه معلومات",
};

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
// NEWS & UPDATES PAGE
// =====================================================

export default function NewsUpdate() {
  const [language, setLanguage] = useState(getLanguage);

  useEffect(() => {
    const updateLanguage = () => {
      setLanguage(getLanguage());
    };

    // Listen for website language changes
    window.addEventListener("languageChanged", updateLanguage);
    window.addEventListener("storage", updateLanguage);

    // Detect HTML language attribute changes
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

  const isRTL = language !== "en";

  return (
    <div dir={isRTL ? "rtl" : "ltr"}>
      <PageTitle title={pageTitles[language]} />

      <NewsHero />

      <LatestNews />
    </div>
  );
}
