import { useEffect } from "react";
import logo from "../assets/DAFA-New-Logo.jpg";

// =====================================================
// PAGE TITLE TRANSLATIONS
// =====================================================

const pageTitles = {
  en: {
    brand: "DAFA",
    agency: "Demining Agency for Afghanistan",
  },

  fa: {
    brand: "دافا",
    agency: "مؤسسه ماین‌پاکی برای افغانستان",
  },

  ps: {
    brand: "دافا",
    agency: "د افغانستان د ماین پاکۍ مؤسسه",
  },
};

// =====================================================
// LANGUAGE NORMALIZATION
// =====================================================

function normalizeLanguage(language) {
  const value = String(language || "en")
    .trim()
    .toLowerCase()
    .replace("_", "-");

  if (["fa", "fa-af", "dari", "dr"].includes(value)) {
    return "fa";
  }

  if (["ps", "ps-af", "pas", "pashto"].includes(value)) {
    return "ps";
  }

  return "en";
}

// =====================================================
// GET CURRENT WEBSITE LANGUAGE
// =====================================================

function getWebsiteLanguage() {
  const savedLanguage = localStorage.getItem("language");

  return normalizeLanguage(
    savedLanguage || document.documentElement.lang || "en",
  );
}

// =====================================================
// FAVICON MANAGEMENT
// =====================================================

function updateFavicon() {
  let favicon = document.querySelector('link[rel="icon"]');

  if (!favicon) {
    favicon = document.createElement("link");
    favicon.rel = "icon";
    document.head.appendChild(favicon);
  }

  favicon.type = "image/jpeg";
  favicon.href = logo;
}

// =====================================================
// RESOLVE TRANSLATED PAGE TITLE
// =====================================================

function resolvePageTitle(title, language) {
  const translation = pageTitles[language];

  if (typeof title === "string") {
    const cleanTitle = title.trim();

    return cleanTitle === "DAFA" ? translation.brand : cleanTitle;
  }

  if (title && typeof title === "object" && !Array.isArray(title)) {
    return title[language] || title.en || translation.brand;
  }

  return translation.brand;
}

// =====================================================
// PAGE TITLE COMPONENT
// =====================================================

export default function PageTitle({ title = "DAFA", language }) {
  const currentLanguage = normalizeLanguage(language || getWebsiteLanguage());

  useEffect(() => {
    const updatePageTitle = () => {
      const activeLanguage = normalizeLanguage(
        language || getWebsiteLanguage(),
      );

      const translation = pageTitles[activeLanguage];

      const translatedTitle = resolvePageTitle(title, activeLanguage);

      // UPDATE BROWSER TAB TITLE
      document.title = `${translatedTitle} | ${translation.agency}`;

      // UPDATE FAVICON
      updateFavicon();

      // UPDATE HTML LANGUAGE AND DIRECTION
      document.documentElement.lang = activeLanguage;
      document.documentElement.dir = activeLanguage === "en" ? "ltr" : "rtl";
    };

    updatePageTitle();

    // Listen for website language changes
    window.addEventListener("languageChanged", updatePageTitle);

    window.addEventListener("storage", updatePageTitle);

    return () => {
      window.removeEventListener("languageChanged", updatePageTitle);

      window.removeEventListener("storage", updatePageTitle);
    };
  }, [title, language, currentLanguage]);

  return null;
}
