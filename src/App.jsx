import { useEffect } from "react";

import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

// ============================================
// GLOBAL COMPONENTS
// ============================================

import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import PreloaderGate from "./Components/Preloader";
import WhatsAppButton from "./Components/WhatsAppButton";

// ============================================
// HOME
// ============================================

import Mainpage from "./Components/Home Page/Mainpage";

// ============================================
// ABOUT
// ============================================

import AboutPage from "./Components/About Page/AboutDAFA";
import OrganizationChart from "./Components/Organization Chart Page/OrganizationChart";

// ============================================
// WHAT WE DO
// ============================================

import WhatWeDo from "./Components/What We Do page/WhatWeDo";
import ActivityDetails from "./Components/What We Do page/ActivityDetails";

// ============================================
// HUMANITARIAN SUPPORT
// ============================================

import BeyondDemining from "./Components/What We Do page/BeyondDemining";
import BeyondDeminingDetails from "./Components/What We Do page/BeyondDeminingDetails";

// ============================================
// MEMBERS
// ============================================

import Members from "./Components/Members Page/Members";
import MemberProfile from "./Components/Members Page/MemberProfile";

// ============================================
// PROJECTS
// ============================================

import Projects from "./Components/Projects Page/Projects";
import ProjectDetails from "./Components/Projects Page/ProjectDetails";

// ============================================
// ACHIEVEMENTS
// ============================================

import Achievements from "./Components/Achievements Page/Achievements";

// ============================================
// RESOURCES
// ============================================

import Stories from "./Components/Resources/Stories/Stories";
import StoriesDetails from "./Components/Resources/Stories/StoriesDetails";

import NewsUpdate from "./Components/Resources/News-Update Page/NewsUpdate";
import NewsUpdateDetails from "./Components/Resources/News-Update Page/NewsUpdateDetails";

import Certificates from "./Components/Resources/Certificate/Certificates";

// ============================================
// CONTACT
// ============================================

import Contact from "./Components/Contact";

// ============================================
// SCROLL TO TOP ON ROUTE CHANGE
// ============================================

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return null;
}

// ============================================
// 404 PAGE
// ============================================

function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white px-6 pt-28 text-center font-[Poppins]">
      <p className="text-6xl font-extrabold text-[#087B5A] sm:text-7xl">404</p>

      <h1 className="mt-4 text-xl font-bold text-gray-900 sm:text-2xl">
        Page not found
      </h1>

      <p className="mt-2 max-w-md text-sm text-gray-600">
        The page you are looking for does not exist or has been moved.
      </p>

      <Link
        to="/"
        className="mt-6 rounded-md bg-[#F97316] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#EA580C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDBA74] focus-visible:ring-offset-2"
      >
        Back to Home
      </Link>
    </main>
  );
}

// ============================================
// MAIN APP CONTENT
// ============================================

function AppContent() {
  return (
    <PreloaderGate>
      {/* SCROLL MANAGEMENT */}
      <ScrollToTop />

      {/* GLOBAL NAVBAR */}
      <Navbar />

      {/* WEBSITE ROUTES */}
      <Routes>
        {/* HOME */}
        <Route path="/" element={<Mainpage />} />

        {/* ABOUT */}
        <Route path="/about" element={<AboutPage />} />
        <Route path="/organization-chart" element={<OrganizationChart />} />

        {/* WHAT WE DO */}
        <Route path="/what-we-do" element={<WhatWeDo />} />
        <Route path="/what-we-do/:slug" element={<ActivityDetails />} />

        {/* HUMANITARIAN SUPPORT */}
        <Route path="/beyond-demining" element={<BeyondDemining />} />
        <Route
          path="/beyond-demining/:slug"
          element={<BeyondDeminingDetails />}
        />

        {/* MEMBERS */}
        <Route path="/members" element={<Members />} />
        <Route path="/members/:slug" element={<MemberProfile />} />

        {/* PROJECTS */}
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:slug" element={<ProjectDetails />} />

        {/* ACHIEVEMENTS */}
        <Route path="/achievements" element={<Achievements />} />

        {/* RESOURCES */}
        <Route path="/resources/stories" element={<Stories />} />
        <Route path="/resources/stories/:slug" element={<StoriesDetails />} />

        <Route path="/resources/news-updates" element={<NewsUpdate />} />
        <Route
          path="/resources/news-updates/:slug"
          element={<NewsUpdateDetails />}
        />

        <Route path="/resources/certificates" element={<Certificates />} />

        {/* CONTACT */}
        <Route path="/contact" element={<Contact />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      {/* GLOBAL FOOTER */}
      <Footer />

      {/* GLOBAL WHATSAPP BUTTON */}
      <WhatsAppButton />
    </PreloaderGate>
  );
}

// ============================================
// ROOT APP
// ============================================

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
