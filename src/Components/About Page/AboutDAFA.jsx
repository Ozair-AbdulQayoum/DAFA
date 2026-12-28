import React from "react";
import PageTitle from "../../Components/PageTitle";

import Hero from "./Hero";
import About from "./About";
import MissionVisionValues from "./MissionVisionValues";
import DirectorMessage from "./DirectorMessage";

export default function AboutPage() {
  return (
    <div>
      <PageTitle
        title={{
          en: "About Us",
          fa: "درباره ما",
          ps: "زموږ په اړه",
        }}
      />

      <Hero />
      <About />
      <MissionVisionValues />
      <DirectorMessage />
    </div>
  );
}
