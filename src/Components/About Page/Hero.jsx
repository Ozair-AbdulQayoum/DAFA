import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

// =====================================================
// TRANSLATIONS
// =====================================================

const translations = {
  en: {
    eyebrow: "About DAFA",

    title: {
      normal: "About the",
      highlight: "Demining Agency",
      ending: "for Afghanistan",
    },

    description:
      "The Demining Agency for Afghanistan works to protect communities from explosive hazards and contribute to a safer, more secure future across Afghanistan.",

    supportText: "Humanitarian Mine Action • Afghanistan",

    breadcrumb: [
      { label: "Home", path: "/" },
      { label: "About DAFA", path: "/about" },
    ],

    images: [
      {
        src: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1400&q=85",
        alt: "Humanitarian community support and field activity",
      },
      {
        src: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1400&q=85",
        alt: "Humanitarian field activity and community support",
      },
      {
        src: "https://images.unsplash.com/photo-1489493585363-d69421e0edd3?auto=format&fit=crop&w=1400&q=85",
        alt: "Community development and humanitarian support",
      },
    ],

    visualLabel: "Humanitarian Mine Action",
    visualTitle: "Protecting communities through safer environments.",
    organizationLabel: "Organization",
    organizationName: "Demining Agency for Afghanistan",
    visualLink: "Learn more about DAFA",
    slideLabel: "Show slide",
  },

  fa: {
    eyebrow: "درباره دافا",

    title: {
      normal: "درباره",
      highlight: "مؤسسه ماین‌پاکی",
      ending: "برای افغانستان",
    },

    description:
      "مؤسسه ماین‌پاکی برای افغانستان برای حفاظت از جوامع در برابر خطرات مواد منفجره و ایجاد آینده‌ای امن‌تر و مطمئن‌تر در سراسر افغانستان فعالیت می‌کند.",

    supportText: "فعالیت‌های بشردوستانه ماین‌پاکی • افغانستان",

    breadcrumb: [
      { label: "صفحه اصلی", path: "/" },
      { label: "درباره دافا", path: "/about" },
    ],

    images: [
      {
        src: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1400&q=85",
        alt: "حمایت بشردوستانه از جوامع و فعالیت‌های ساحوی",
      },
      {
        src: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1400&q=85",
        alt: "فعالیت‌های بشردوستانه و حمایت از جوامع",
      },
      {
        src: "https://images.unsplash.com/photo-1489493585363-d69421e0edd3?auto=format&fit=crop&w=1400&q=85",
        alt: "توسعه جامعه و حمایت بشردوستانه",
      },
    ],

    visualLabel: "فعالیت‌های بشردوستانه ماین‌پاکی",
    visualTitle: "حفاظت از جوامع از طریق ایجاد محیط‌های امن‌تر.",
    organizationLabel: "نام مؤسسه",
    organizationName: "مؤسسه ماین‌پاکی برای افغانستان",
    visualLink: "آشنایی بیشتر با دافا",
    slideLabel: "نمایش اسلاید",
  },

  ps: {
    eyebrow: "د دافا په اړه",

    title: {
      normal: "د",
      highlight: "ماین پاکۍ مؤسسې",
      ending: "په اړه",
    },

    description:
      "د افغانستان د ماین پاکۍ مؤسسه د چاودېدونکو توکو له خطرونو څخه د ټولنو د ساتنې او په ټول افغانستان کې د خوندي او ډاډمن راتلونکي د رامنځته کولو لپاره کار کوي.",

    supportText: "بشري ماین پاکي • افغانستان",

    breadcrumb: [
      { label: "کورپاڼه", path: "/" },
      { label: "د دافا په اړه", path: "/about" },
    ],

    images: [
      {
        src: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1400&q=85",
        alt: "د ټولنو بشري ملاتړ او ساحوي فعالیتونه",
      },
      {
        src: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1400&q=85",
        alt: "بشري فعالیتونه او د سیمه‌ییزو ټولنو ملاتړ",
      },
      {
        src: "https://images.unsplash.com/photo-1489493585363-d69421e0edd3?auto=format&fit=crop&w=1400&q=85",
        alt: "د ټولنې پرمختګ او بشري ملاتړ",
      },
    ],

    visualLabel: "بشري ماین پاکي",
    visualTitle: "د خوندي چاپېریالونو له لارې د ټولنو ساتنه.",
    organizationLabel: "د مؤسسې نوم",
    organizationName: "د افغانستان د ماین پاکۍ مؤسسه",
    visualLink: "د دافا په اړه نور معلومات",
    slideLabel: "سلایډ ښکاره کړئ",
  },
};

// =====================================================
// LANGUAGE HELPER
// =====================================================

const getLanguage = () => {
  try {
    const savedLanguage = localStorage.getItem("dafa:language");
    const htmlLanguage = document.documentElement.lang;

    const currentLanguage = (
      savedLanguage ||
      htmlLanguage ||
      "en"
    ).toLowerCase();

    if (currentLanguage.startsWith("fa")) return "fa";
    if (currentLanguage.startsWith("ps")) return "ps";

    return "en";
  } catch {
    return "en";
  }
};

// =====================================================
// MAIN HERO COMPONENT
// =====================================================

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const [language, setLanguage] = useState(getLanguage);
  const [currentImage, setCurrentImage] = useState(0);

  const content = translations[language] || translations.en;
  const images = content.images;

  const isRTL = language === "fa" || language === "ps";

  // ===================================================
  // LIVE LANGUAGE DETECTION
  // ===================================================

  useEffect(() => {
    const updateLanguage = () => {
      const newLanguage = getLanguage();

      setLanguage((previous) =>
        previous === newLanguage ? previous : newLanguage,
      );
    };

    const observer = new MutationObserver(updateLanguage);

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });

    window.addEventListener("languageChanged", updateLanguage);
    window.addEventListener("storage", updateLanguage);

    // Fallback for same-tab language changes.
    const interval = window.setInterval(updateLanguage, 300);

    updateLanguage();

    return () => {
      observer.disconnect();

      window.removeEventListener("languageChanged", updateLanguage);
      window.removeEventListener("storage", updateLanguage);

      window.clearInterval(interval);
    };
  }, []);

  // ===================================================
  // RESET SLIDER WHEN LANGUAGE CHANGES
  // ===================================================

  useEffect(() => {
    setCurrentImage(0);
  }, [language]);

  // ===================================================
  // AUTO IMAGE SLIDER
  // ===================================================

  useEffect(() => {
    if (shouldReduceMotion || images.length <= 1) return;

    const interval = window.setInterval(() => {
      setCurrentImage((previous) => (previous + 1) % images.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [images.length, shouldReduceMotion, language]);

  // ===================================================
  // HERO SECTION
  // ===================================================

  return (
    <section
      dir={isRTL ? "rtl" : "ltr"}
      lang={language}
      aria-labelledby="about-hero-heading"
      className="
        relative
        min-h-[680px]
        w-full
        overflow-hidden
        bg-[#0B3D2E]
        sm:min-h-[710px]
        lg:min-h-[740px]
      "
    >
      {/* BACKGROUND IMAGE SLIDER */}

      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          {images.length > 0 && (
            <motion.img
              key={currentImage}
              src={images[currentImage].src}
              alt=""
              aria-hidden="true"
              initial={{
                opacity: 0,
                scale: shouldReduceMotion ? 1 : 1.04,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                scale: shouldReduceMotion ? 1 : 1.015,
              }}
              transition={{
                duration: shouldReduceMotion ? 0 : 1.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
                absolute
                inset-0
                h-full
                w-full
                object-cover
              "
            />
          )}
        </AnimatePresence>
      </div>

      {/* INSTITUTIONAL GREEN OVERLAY */}

      <div
        aria-hidden="true"
        className="
          absolute
          inset-0
          bg-gradient-to-b
          from-[#082F24]/65
          via-[#0B3D2E]/72
          to-[#082F24]/90
        "
      />

      {/* SUBTLE IMAGE DEPTH */}

      <div
        aria-hidden="true"
        className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_center,transparent_0%,rgba(8,47,36,0.22)_55%,rgba(8,47,36,0.5)_100%)]
        "
      />

      {/* HERO CONTENT */}

      <div
        className="
          relative
          z-10
          flex
          min-h-[680px]
          w-full
          items-start
          justify-center
          px-5
          pb-24
          pt-32
          text-center
          sm:min-h-[710px]
          sm:px-8
          sm:pb-28
          sm:pt-36
          lg:min-h-[740px]
          lg:px-10
          lg:pb-32
          lg:pt-40
        "
      >
        <div className="mx-auto w-full max-w-5xl">
          {/* EYEBROW */}

          <motion.div
            initial={{
              opacity: 0,
              y: shouldReduceMotion ? 0 : 16,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              mb-6
              flex
              items-center
              justify-center
              gap-3
              sm:gap-4
            "
          >
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[#F97316] sm:w-14 lg:w-16"
            />

            <span
              className="
                text-[11px]
                font-bold
                tracking-[0.2em]
                text-[#C5E8DB]
                sm:text-xs
                sm:tracking-[0.22em]
                lg:text-sm
              "
            >
              {content.eyebrow}
            </span>

            <span
              aria-hidden="true"
              className="h-px w-8 bg-[#F97316] sm:w-14 lg:w-16"
            />
          </motion.div>

          {/* MAIN HEADING */}

          <motion.h1
            id="about-hero-heading"
            initial={{
              opacity: 0,
              y: shouldReduceMotion ? 0 : 26,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.8,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              mx-auto
              max-w-4xl
              text-[2.65rem]
              font-black
              leading-[1.15]
              tracking-tight
              text-white
              sm:text-5xl
              md:text-[3.5rem]
              lg:text-[4rem]
            "
          >
            {content.title.normal}{" "}
            <span className="text-[#F97316]">{content.title.highlight}</span>{" "}
            {content.title.ending}
          </motion.h1>

          {/* DESCRIPTION */}

          <motion.p
            initial={{
              opacity: 0,
              y: shouldReduceMotion ? 0 : 18,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.7,
              delay: 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              mx-auto
              mt-6
              max-w-2xl
              text-[15px]
              leading-8
              text-white/85
              sm:mt-7
              sm:text-lg
            "
          >
            {content.description}
          </motion.p>

          {/* SUPPORT TEXT */}

          <motion.p
            initial={{
              opacity: 0,
              y: shouldReduceMotion ? 0 : 12,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.6,
              delay: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              mt-5
              text-xs
              font-semibold
              tracking-wide
              text-[#C5E8DB]
              sm:text-sm
            "
          >
            {content.supportText}
          </motion.p>

          {/* ORANGE ACCENT */}

          <motion.div
            initial={{
              opacity: 0,
              scaleX: shouldReduceMotion ? 1 : 0,
            }}
            animate={{
              opacity: 1,
              scaleX: 1,
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.7,
              delay: 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            aria-hidden="true"
            className="
              mx-auto
              mt-7
              h-1
              w-14
              origin-center
              rounded-full
              bg-[#F97316]
              sm:w-16
            "
          />
        </div>
      </div>

      {/* SLIDER INDICATORS */}

      {images.length > 1 && (
        <div
          className="
            absolute
            bottom-7
            left-1/2
            z-20
            flex
            -translate-x-1/2
            items-center
            gap-2
            rounded-full
            border
            border-white/10
            bg-black/15
            px-3
            py-2
            backdrop-blur-sm
            sm:bottom-8
          "
        >
          {images.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrentImage(index)}
              aria-label={`${content.slideLabel} ${index + 1}`}
              aria-current={currentImage === index ? "true" : undefined}
              className={`
                h-1.5
                rounded-full
                transition-all
                duration-300
                focus:outline-none
                focus-visible:ring-2
                focus-visible:ring-[#F97316]
                focus-visible:ring-offset-2
                focus-visible:ring-offset-[#0B3D2E]
                ${
                  currentImage === index
                    ? "w-8 bg-[#F97316]"
                    : "w-1.5 bg-white/45 hover:bg-white/80"
                }
              `}
            />
          ))}
        </div>
      )}
    </section>
  );
}
