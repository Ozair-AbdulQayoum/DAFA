import React from "react";
import PageTitle from "../../Components/PageTitle";
import Hero from "./Hero";
import About from "./About";
import MissionVisionValues from "./MissionVisionValues";
import DirectorMessage from "./DirectorMessage";

export default function AboutPage() {
  console.log({
    PageTitle,
    Hero,
    About,
    MissionVisionValues,
    DirectorMessage,
  });

  return (
    <div>
      <PageTitle title="About" />
      <Hero />
      <About />
      <MissionVisionValues />
      <DirectorMessage />
    </div>
  );
}
