import { useCallback, useEffect, useLayoutEffect, useState } from "react";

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
// LANGUAGE CONFIGURATION
// ============================================

const LANGUAGE_KEY = "dafa:language";

const SUPPORTED_LANGUAGES = ["en", "fa", "ps"];

const DEFAULT_LANGUAGE = "en";

const DOCUMENT_LANGUAGES = {
  en: "en",
  fa: "fa-AF",
  ps: "ps-AF",
};

// ============================================
// NORMALIZE LANGUAGE
// ============================================

function normalizeLanguage(language) {
  const value = String(language || DEFAULT_LANGUAGE)
    .toLowerCase()
    .trim()
    .replace(/_/g, "-");

  if (["fa", "fa-af", "dr", "dari"].includes(value)) {
    return "fa";
  }

  if (["ps", "ps-af", "pas", "pashto"].includes(value)) {
    return "ps";
  }

  if (["en", "en-us", "en-gb"].includes(value)) {
    return "en";
  }

  return DEFAULT_LANGUAGE;
}

// ============================================
// GET SAVED LANGUAGE
// ============================================

function getSavedLanguage() {
  try {
    const savedLanguage = localStorage.getItem(LANGUAGE_KEY);

    return normalizeLanguage(savedLanguage);
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

// ============================================
// UPDATE DOCUMENT LANGUAGE
// ============================================

function updateDocumentLanguage(language) {
  const currentLanguage = normalizeLanguage(language);

  document.documentElement.lang = DOCUMENT_LANGUAGES[currentLanguage];

  document.documentElement.dir = currentLanguage === "en" ? "ltr" : "rtl";

  document.documentElement.dataset.language = currentLanguage;
}

// ============================================
// SCROLL TO TOP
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
// 404 TRANSLATIONS
// ============================================

const NOT_FOUND_TEXT = {
  en: {
    title: "Page not found",
    description:
      "The page you are looking for does not exist or has been moved.",
    button: "Back to Home",
  },

  fa: {
    title: "صفحه پیدا نشد",
    description: "صفحه‌ای که به دنبال آن هستید وجود ندارد یا منتقل شده است.",
    button: "بازگشت به صفحه اصلی",
  },

  ps: {
    title: "پاڼه ونه موندل شوه",
    description:
      "هغه پاڼه چې تاسو یې لټوئ شتون نه لري یا بل ځای ته لېږدول شوې ده.",
    button: "کور پاڼې ته بېرته ستنېدل",
  },
};

// ============================================
// 404 PAGE
// ============================================

function NotFound({ language = DEFAULT_LANGUAGE }) {
  const currentLanguage = normalizeLanguage(language);

  const t = NOT_FOUND_TEXT[currentLanguage];

  return (
    <main
      id="main-content"
      dir={currentLanguage === "en" ? "ltr" : "rtl"}
      className="
        flex min-h-screen flex-col
        items-center justify-center
        bg-white px-6 pt-28
        text-center font-[Poppins]
      "
    >
      <p className="text-6xl font-extrabold text-[#087B5A] sm:text-7xl">404</p>

      <h1 className="mt-4 text-xl font-bold text-gray-900 sm:text-2xl">
        {t.title}
      </h1>

      <p className="mt-2 max-w-md text-sm leading-7 text-gray-600">
        {t.description}
      </p>

      <Link
        to="/"
        className="
          mt-6 inline-flex min-h-[44px]
          items-center justify-center
          rounded-lg bg-[#F97316]
          px-5 py-3 text-sm font-bold text-white
          transition-colors hover:bg-[#EA580C]
          focus:outline-none
          focus-visible:ring-2
          focus-visible:ring-[#FDBA74]
          focus-visible:ring-offset-2
        "
      >
        {t.button}
      </Link>
    </main>
  );
}

// ============================================
// MAIN APP CONTENT
// ============================================

function AppContent() {
  // ==========================================
  // GLOBAL LANGUAGE STATE
  // ==========================================

  const [language, setLanguage] = useState(getSavedLanguage);

  const currentLanguage = normalizeLanguage(language);

  // ==========================================
  // LANGUAGE CHANGE HANDLER
  // ==========================================

  const handleLanguageChange = useCallback((nextLanguage) => {
    setLanguage(normalizeLanguage(nextLanguage));
  }, []);

  // ==========================================
  // SAVE LANGUAGE TO LOCAL STORAGE
  // ==========================================

  useEffect(() => {
    try {
      localStorage.setItem(LANGUAGE_KEY, currentLanguage);
    } catch {
      // Continue if localStorage is unavailable.
    }
  }, [currentLanguage]);

  // ==========================================
  // UPDATE HTML LANGUAGE & DIRECTION
  // ==========================================

  useLayoutEffect(() => {
    updateDocumentLanguage(currentLanguage);
  }, [currentLanguage]);

  // ==========================================
  // SYNC LANGUAGE BETWEEN BROWSER TABS
  // ==========================================

  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key !== LANGUAGE_KEY) return;

      const nextLanguage = normalizeLanguage(event.newValue);

      setLanguage(nextLanguage);
    };

    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  // ==========================================
  // SHARED PAGE PROPS
  // ==========================================

  const pageProps = {
    language: currentLanguage,
  };

  // ==========================================
  // RENDER APPLICATION
  // ==========================================

  return (
    <PreloaderGate language={currentLanguage}>
      {/* SCROLL MANAGEMENT */}

      <ScrollToTop />

      {/* GLOBAL NAVBAR */}

      <Navbar language={currentLanguage} setLanguage={handleLanguageChange} />

      {/* WEBSITE ROUTES */}

      <Routes>
        {/* HOME */}

        <Route path="/" element={<Mainpage {...pageProps} />} />

        {/* ABOUT */}

        <Route path="/about" element={<AboutPage {...pageProps} />} />

        <Route
          path="/organization-chart"
          element={<OrganizationChart {...pageProps} />}
        />

        {/* WHAT WE DO */}

        <Route path="/what-we-do" element={<WhatWeDo {...pageProps} />} />

        <Route
          path="/what-we-do/:slug"
          element={<ActivityDetails {...pageProps} />}
        />

        {/* HUMANITARIAN SUPPORT */}

        <Route
          path="/beyond-demining"
          element={<BeyondDemining {...pageProps} />}
        />

        <Route
          path="/beyond-demining/:slug"
          element={<BeyondDeminingDetails {...pageProps} />}
        />

        {/* MEMBERS */}

        <Route path="/members" element={<Members {...pageProps} />} />

        <Route
          path="/members/:slug"
          element={<MemberProfile {...pageProps} />}
        />

        {/* PROJECTS */}

        <Route path="/projects" element={<Projects {...pageProps} />} />

        <Route
          path="/projects/:slug"
          element={<ProjectDetails {...pageProps} />}
        />

        {/* ACHIEVEMENTS */}

        <Route path="/achievements" element={<Achievements {...pageProps} />} />

        {/* RESOURCES */}

        <Route path="/resources/stories" element={<Stories {...pageProps} />} />

        <Route
          path="/resources/stories/:slug"
          element={<StoriesDetails {...pageProps} />}
        />

        <Route
          path="/resources/news-updates"
          element={<NewsUpdate {...pageProps} />}
        />

        <Route
          path="/resources/news-updates/:slug"
          element={<NewsUpdateDetails {...pageProps} />}
        />

        <Route
          path="/resources/certificates"
          element={<Certificates {...pageProps} />}
        />

        {/* CONTACT */}

        <Route path="/contact" element={<Contact {...pageProps} />} />

        {/* 404 */}

        <Route path="*" element={<NotFound language={currentLanguage} />} />
      </Routes>

      {/* GLOBAL FOOTER */}

      <Footer language={currentLanguage} />

      {/* GLOBAL WHATSAPP BUTTON */}

      <WhatsAppButton language={currentLanguage} />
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
