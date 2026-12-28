import React from "react";
import PageTitle from "../../Components/PageTitle";
import Hero from "./Hero";
import Impact from "./Impact";

export default function Achievements({ language = "en" }) {
  const currentLanguage = language;

  const pageTitles = {
    en: "Our Achievements",
    fa: "دستاوردهای ما",
    ps: "زموږ لاسته راوړنې",
  };

  return (
    <main dir={currentLanguage === "en" ? "ltr" : "rtl"}>
      <PageTitle title={pageTitles[currentLanguage] || pageTitles.en} />

      <Hero language={currentLanguage} />

      <Impact language={currentLanguage} />
    </main>
  );
}
