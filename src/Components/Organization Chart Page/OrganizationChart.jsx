import React, { useEffect, useState } from "react";
import PageTitle from "../../Components/PageTitle";
import Hero from "./Hero";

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

const pageTitles = {
  en: "Organization Chart",
  fa: "چارت تشکیلاتی",
  ps: "تشکیلاتي جوړښت",
};

export default function OrganizationChart() {
  const [language, setLanguage] = useState(getLanguage);

  useEffect(() => {
    const updateLanguage = () => {
      setLanguage(getLanguage());
    };

    window.addEventListener("languageChanged", updateLanguage);
    window.addEventListener("storage", updateLanguage);

    const interval = window.setInterval(updateLanguage, 300);

    return () => {
      window.removeEventListener("languageChanged", updateLanguage);
      window.removeEventListener("storage", updateLanguage);
      window.clearInterval(interval);
    };
  }, []);

  return (
    <div lang={language} dir={language === "en" ? "ltr" : "rtl"}>
      <PageTitle title={pageTitles[language]} />
      <Hero />
    </div>
  );
}
