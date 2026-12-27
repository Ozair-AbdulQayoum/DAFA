import { useEffect } from "react";
import logo from "../assets/DAFA-New-Logo.jpg";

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

export default function PageTitle({ title = "DAFA" }) {
  useEffect(() => {
    const updatePageTitle = () => {
      let language = "en";

      try {
        language =
          document.documentElement.lang ||
          localStorage.getItem("dafa:language") ||
          "en";
      } catch {
        language = document.documentElement.lang || "en";
      }

      if (!["en", "fa", "ps"].includes(language)) {
        language = "en";
      }

      const translation = pageTitles[language];

      const translatedTitle = title === "DAFA" ? translation.brand : title;

      document.title = `${translatedTitle} | ${translation.agency}`;
    };

    updatePageTitle();

    // DAFA favicon
    let favicon = document.querySelector("link[rel~='icon']");

    if (!favicon) {
      favicon = document.createElement("link");
      favicon.rel = "icon";
      document.head.appendChild(favicon);
    }

    favicon.type = "image/jpeg";
    favicon.href = logo;

    // Detect language changes
    const observer = new MutationObserver(updatePageTitle);

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });

    window.addEventListener("storage", updatePageTitle);

    return () => {
      observer.disconnect();
      window.removeEventListener("storage", updatePageTitle);
    };
  }, [title]);

  return null;
}
