import React, { useEffect, useState } from "react";
import PageTitle from "../../PageTitle";

import Hero from "./Hero";
import StoriesCards from "./StoriesCards";
import StoriesDetails from "./StoriesDetails";

const pageTitles = {
  en: "Latest Stories from the Field",
  fa: "تازه‌ترین داستان‌ها از ساحه",
  ps: "له ساحې څخه وروستۍ کیسې",
};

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

export default function Stories() {
  const [language, setLanguage] = useState(getLanguage);

  useEffect(() => {
    const updateLanguage = () => {
      setLanguage(getLanguage());
    };

    // Listen for language changes from your language switcher
    window.addEventListener("languageChanged", updateLanguage);
    window.addEventListener("storage", updateLanguage);

    // Detect changes to the HTML language attribute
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

  return (
    <div dir={language === "en" ? "ltr" : "rtl"}>
      <PageTitle title={pageTitles[language]} />

      <Hero />
      <StoriesCards />
      <StoriesDetails />
    </div>
  );
}
