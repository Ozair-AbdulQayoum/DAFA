import { useEffect } from "react";
import logo from "../assets/DAFA-New-Logo.jpg";

// ============================================
// PAGE TITLE TRANSLATIONS
// ============================================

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

// ============================================
// LANGUAGE NORMALIZATION
// ============================================

function normalizeLanguage(language) {
  const value = String(language || "en")
    .trim()
    .toLowerCase();

  if (["fa", "fa-af", "dari", "dr"].includes(value)) {
    return "fa";
  }

  if (["ps", "ps-af", "pas", "pashto"].includes(value)) {
    return "ps";
  }

  return "en";
}

// ============================================
// FAVICON MANAGEMENT
// ============================================

function updateFavicon() {
  let favicon = document.querySelector("link[rel~='icon']");

  if (!favicon) {
    favicon = document.createElement("link");
    favicon.rel = "icon";
    document.head.appendChild(favicon);
  }

  favicon.type = "image/jpeg";
  favicon.href = logo;
}

// ============================================
// PAGE TITLE COMPONENT
// ============================================

export default function PageTitle({ title = "DAFA", language = "en" }) {
  const currentLanguage = normalizeLanguage(language);

  useEffect(() => {
    const translation = pageTitles[currentLanguage];

    // ========================================
    // RESOLVE PAGE TITLE
    // ========================================

    let translatedTitle = translation.brand;

    if (typeof title === "string") {
      translatedTitle = title.trim() === "DAFA" ? translation.brand : title;
    } else if (title && typeof title === "object" && !Array.isArray(title)) {
      translatedTitle = title[currentLanguage] || title.en || translation.brand;
    }

    // ========================================
    // UPDATE BROWSER TAB TITLE
    // ========================================

    document.title = `${translatedTitle} | ${translation.agency}`;

    // ========================================
    // UPDATE DAFA FAVICON
    // ========================================

    updateFavicon();
  }, [title, currentLanguage]);

  return null;
}
