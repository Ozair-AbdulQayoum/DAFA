import PageTitle from "../../Components/PageTitle";

import Hero from "./Hero";
import About from "./About";
import Programs from "./Programs.jsx";
import WhereWeWork from "./WhereWeWork";
import Projects from "./Projects";
import StoriesCards from "./StoriesCards";
import News from "./News";
import PartnersDonors from "./PartnersDonors";

// ============================================
// LANGUAGE HELPER
// ============================================

const normalizeLanguage = (language) => {
  const lang = String(language || "en").toLowerCase();

  if (["fa", "fa-af", "dr", "dari"].includes(lang)) return "fa";
  if (["ps", "ps-af", "pas", "pashto"].includes(lang)) return "ps";

  return "en";
};

// ============================================
// HOME PAGE
// ============================================

export default function Mainpage({ language = "en" }) {
  const currentLanguage = normalizeLanguage(language);
  const isRTL = currentLanguage !== "en";

  return (
    <main
      id="main-content"
      lang={
        currentLanguage === "fa"
          ? "fa-AF"
          : currentLanguage === "ps"
            ? "ps-AF"
            : "en"
      }
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* PAGE TITLE */}
      <PageTitle title="DAFA" language={currentLanguage} />

      {/* HOMEPAGE SECTIONS */}
      <Hero language={currentLanguage} />

      <About language={currentLanguage} />

      <Programs language={currentLanguage} />

      <WhereWeWork language={currentLanguage} />

      <Projects language={currentLanguage} />

      <StoriesCards language={currentLanguage} />

      <News language={currentLanguage} />

      <PartnersDonors language={currentLanguage} />
    </main>
  );
}
