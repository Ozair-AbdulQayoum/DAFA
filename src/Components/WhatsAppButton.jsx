import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

// =====================================================
// TRANSLATIONS
// =====================================================

const translations = {
  en: {
    message: "Hello DAFA, I would like to get more information.",
    tooltip: "Chat with DAFA",
    ariaLabel: "Contact DAFA on WhatsApp",
  },

  fa: {
    message:
      "سلام دافا، می‌خواهم معلومات بیشتری در مورد فعالیت‌های شما دریافت کنم.",
    tooltip: "با دافا گفتگو کنید",
    ariaLabel: "تماس با دافا از طریق واتساپ",
  },

  ps: {
    message:
      "سلام دافا، زه غواړم ستاسو د فعالیتونو په اړه نور معلومات ترلاسه کړم.",
    tooltip: "له دافا سره خبرې وکړئ",
    ariaLabel: "له دافا سره د واټساپ له لارې اړیکه ونیسئ",
  },
};

// =====================================================
// LANGUAGE DETECTION
// =====================================================

const getWebsiteLanguage = () => {
  const savedLanguage = localStorage.getItem("language");

  const htmlLanguage = document.documentElement.lang;

  const detectedLanguage = savedLanguage || htmlLanguage || "en";

  if (detectedLanguage.startsWith("fa")) return "fa";
  if (detectedLanguage.startsWith("ps")) return "ps";

  return "en";
};

// =====================================================
// WHATSAPP BUTTON
// =====================================================

export default function WhatsAppButton() {
  const phoneNumber = "93744841313";

  const [language, setLanguage] = useState(getWebsiteLanguage);

  useEffect(() => {
    const updateLanguage = () => {
      setLanguage(getWebsiteLanguage());
    };

    // Listen for language changes
    window.addEventListener("languageChanged", updateLanguage);
    window.addEventListener("storage", updateLanguage);

    // Observe HTML language changes
    const observer = new MutationObserver(updateLanguage);

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });

    return () => {
      window.removeEventListener("languageChanged", updateLanguage);
      window.removeEventListener("storage", updateLanguage);
      observer.disconnect();
    };
  }, []);

  const isRTL = language === "fa" || language === "ps";

  const content = translations[language] || translations.en;

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    content.message,
  )}`;

  return (
    <motion.a
      href={whatsappURL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={content.ariaLabel}
      title={content.tooltip}
      initial={{ opacity: 0, scale: 0.7, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      whileHover={{
        scale: 1.08,
        y: -4,
      }}
      whileTap={{
        scale: 0.94,
      }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 18,
      }}
      className="
        group
        fixed bottom-5 right-5 sm:bottom-6 sm:right-6
        z-[9000]
        flex h-14 w-14 sm:h-16 sm:w-16
        items-center justify-center
        rounded-full
        border border-white/20
        bg-gradient-to-br from-[#2BE477] to-[#16A34A]
        text-white
        shadow-[0_8px_30px_rgba(22,163,74,0.35)]
        transition-shadow duration-300
        hover:shadow-[0_12px_40px_rgba(22,163,74,0.5)]
      "
    >
      {/* WHATSAPP ICON */}
      <FaWhatsapp
        size={34}
        className="
          relative z-10
          transition-transform duration-300
          group-hover:rotate-[-8deg]
        "
      />

      {/* PULSE EFFECT */}
      <span
        className="
          pointer-events-none
          absolute inset-0
          animate-ping
          rounded-full
          border border-[#25D366]/60
          opacity-20
        "
      />

      {/* TOOLTIP */}
      <span
        dir={isRTL ? "rtl" : "ltr"}
        className={`
          pointer-events-none
          absolute top-1/2
          -translate-y-1/2
          whitespace-nowrap
          rounded-lg
          bg-[#0B3028]
          px-4 py-2
          text-xs font-semibold
          text-white
          shadow-xl
          opacity-0
          transition-all duration-300
          group-hover:opacity-100
          ${
            isRTL
              ? "left-[68px] sm:left-[76px] translate-x-2 group-hover:translate-x-0"
              : "right-[68px] sm:right-[76px] -translate-x-2 group-hover:translate-x-0"
          }
        `}
      >
        {content.tooltip}
      </span>
    </motion.a>
  );
}
