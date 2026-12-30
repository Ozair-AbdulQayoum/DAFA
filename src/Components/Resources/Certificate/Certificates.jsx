import React from "react";
import PageTitle from "../../PageTitle";
import Hero from "./Hero";
import CertificateCards from "./CertificateCards";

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

const pageTitles = {
  en: "Certificates & Recognition",
  fa: "تصدیق‌نامه‌ها و تقدیرنامه‌ها",
  ps: "سندونه او ستاینلیکونه",
};

export default function Certificates() {
  const [language, setLanguage] = React.useState(getLanguage);

  React.useEffect(() => {
    const updateLanguage = () => setLanguage(getLanguage());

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

  return (
    <div dir={language === "en" ? "ltr" : "rtl"}>
      <PageTitle title={pageTitles[language]} />
      <Hero />
      <CertificateCards />
    </div>
  );
}
