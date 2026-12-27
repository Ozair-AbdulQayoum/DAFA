import PageTitle from "../../Components/PageTitle";

import Hero from "./Hero";
import About from "./About";
import Programs from "./Programs.jsx";
import WhereWeWork from "./WhereWeWork";
import Projects from "./Projects";
import StoriesCards from "./StoriesCards";
import News from "./News";
import PartnersDonors from "./PartnersDonors";

export default function Mainpage() {
  return (
    <>
      {/* Dynamic multilingual browser title */}
      <PageTitle title="DAFA" />

      {/* Home Page Sections */}
      <Hero />
      <About />
      <Programs />
      <WhereWeWork />
      <Projects />
      <StoriesCards />
      <News />
      <PartnersDonors />
    </>
  );
}
