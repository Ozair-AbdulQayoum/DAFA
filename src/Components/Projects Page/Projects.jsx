import React from "react";
import PageTitle from "../../Components/PageTitle";
import Hero from "./Hero";
import FeaturedProjects from "./FeaturedProjects";

// =====================================================
// TRANSLATIONS
// =====================================================

const translations = {
  en: {
    title: "Projects",
  },

  fa: {
    title: "پروژه‌ها",
  },

  ps: {
    title: "پروژې",
  },
};

export default function Projects() {
  const language =
    localStorage.getItem("language") || document.documentElement.lang || "en";

  const lang = language.startsWith("fa")
    ? "fa"
    : language.startsWith("ps")
      ? "ps"
      : "en";

  const content = translations[lang];

  return (
    <div dir={lang === "en" ? "ltr" : "rtl"}>
      {/* PAGE TITLE */}
      <PageTitle title={content.title} />

      {/* PROJECTS HERO SECTION */}
      <Hero />

      {/* FEATURED PROJECTS SECTION */}
      <FeaturedProjects />
    </div>
  );
}
