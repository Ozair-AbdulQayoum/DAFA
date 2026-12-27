import { useEffect, useState } from "react";

import { MotionConfig, motion } from "framer-motion";
import { Link } from "react-router-dom";

import {
  FaArrowRight,
  FaGlobeAsia,
  FaHandsHelping,
  FaMapMarkedAlt,
  FaShieldAlt,
  FaUsers,
} from "react-icons/fa";

// ============================================
// ABOUT IMAGE
// ============================================

import aboutImg from "../../../src/assets/About-img.png";

// ============================================
// CONFIGURATION
// ============================================

const EASE = [0.22, 1, 0.36, 1];

// ============================================
// ICONS
// ============================================

const ICONS = {
  mission: FaHandsHelping,
  team: FaUsers,
  operations: FaMapMarkedAlt,
  safety: FaShieldAlt,
  global: FaGlobeAsia,
};

// ============================================
// TRANSLATIONS
// ============================================

const translations = {
  en: {
    label: "ABOUT DAFA",

    title: "Protecting Communities.",
    highlight: "Building Safer Futures.",

    description:
      "DAFA is a humanitarian mine action organization with decades of experience reducing explosive hazards across Afghanistan. Through professional field teams and community-focused operations, DAFA works to make communities safer and help people build a more secure future.",

    image: {
      alt: "DAFA humanitarian mine action team working in Afghanistan",
      label: "Humanitarian Mine Action",
      badgeValue: "36+",
      badgeText: "Years of Humanitarian Mine Action",
    },

    highlights: [
      {
        id: "mission",
        title: "Humanitarian Mission",
        description:
          "Protecting people from explosive hazards and helping communities live safely.",
        icon: "mission",
      },
      {
        id: "team",
        title: "Experienced Teams",
        description:
          "Skilled professionals working with dedication in challenging environments.",
        icon: "team",
      },
      {
        id: "operations",
        title: "Nationwide Operations",
        description:
          "Supporting safer communities and a better future across Afghanistan.",
        icon: "operations",
      },
    ],

    button: {
      text: "Learn More About DAFA",
      path: "/about",
    },
  },

  fa: {
    label: "درباره دافا",

    title: "حفاظت از جوامع.",
    highlight: "ساختن آینده‌ای امن‌تر.",

    description:
      "دافا یک مؤسسه بشردوستانه ماین‌پاکی است که با چندین دهه تجربه در زمینه کاهش خطرات مواد انفجاری در سراسر افغانستان فعالیت می‌کند. دافا از طریق تیم‌های حرفه‌ای و فعالیت‌های متمرکز بر جوامع، برای ایجاد محیطی امن‌تر و آینده‌ای بهتر برای مردم تلاش می‌کند.",

    image: {
      alt: "تیم ماین‌پاکی بشردوستانه دافا در افغانستان",
      label: "ماین‌پاکی بشردوستانه",
      badgeValue: "+۳۶",
      badgeText: "سال تجربه در ماین‌پاکی بشردوستانه",
    },

    highlights: [
      {
        id: "mission",
        title: "ماموریت بشردوستانه",
        description:
          "حفاظت از مردم در برابر خطرات مواد انفجاری و کمک به زندگی امن‌تر جوامع.",
        icon: "mission",
      },
      {
        id: "team",
        title: "تیم‌های باتجربه",
        description:
          "متخصصان ماهر که با تعهد و مسئولیت‌پذیری در شرایط دشوار فعالیت می‌کنند.",
        icon: "team",
      },
      {
        id: "operations",
        title: "فعالیت در سراسر کشور",
        description:
          "حمایت از جوامع امن‌تر و آینده‌ای بهتر در سراسر افغانستان.",
        icon: "operations",
      },
    ],

    button: {
      text: "بیشتر درباره دافا بدانید",
      path: "/about",
    },
  },

  ps: {
    label: "د دافا په اړه",

    title: "د ټولنو ساتنه.",
    highlight: "د خوندي راتلونکي جوړول.",

    description:
      "د افغانستان د ماین پاکۍ مؤسسه (دافا) یوه بشري مؤسسه ده چې په افغانستان کې د چاودېدونکو توکو د خطرونو د کمولو په برخه کې د څو لسیزو تجربه لري. د مسلکي کاري ډلو او د ټولنو پر اړتیاوو د متمرکزو فعالیتونو له لارې، دافا د خلکو د خوندیتوب او د یوه خوندي راتلونکي د جوړولو لپاره کار کوي.",

    image: {
      alt: "په افغانستان کې د دافا د بشري ماین پاکۍ کاري ډله",
      label: "بشري ماین پاکي",
      badgeValue: "+۳۶",
      badgeText: "د بشري ماین پاکۍ کلونه تجربه",
    },

    highlights: [
      {
        id: "mission",
        title: "بشري ماموریت",
        description:
          "د چاودېدونکو توکو له خطرونو څخه د خلکو ساتنه او د ټولنو د خوندي ژوند ملاتړ.",
        icon: "mission",
      },
      {
        id: "team",
        title: "تجربه لرونکې کاري ډلې",
        description:
          "مسلکي کسان چې په سختو شرایطو کې په ژمنتیا او مسؤلیت کار کوي.",
        icon: "team",
      },
      {
        id: "operations",
        title: "په ټول هېواد کې فعالیتونه",
        description: "په ټول افغانستان کې د خوندي ټولنو او ښه راتلونکي ملاتړ.",
        icon: "operations",
      },
    ],

    button: {
      text: "د دافا په اړه نور معلومات",
      path: "/about",
    },
  },
};

// ============================================
// LANGUAGE HOOK
// FOLLOWS NAVBAR LANGUAGE
// ============================================

function useAboutLanguage() {
  const [language, setLanguage] = useState(() => {
    try {
      const saved = localStorage.getItem("dafa:language");
      return translations[saved] ? saved : "en";
    } catch {
      return "en";
    }
  });

  useEffect(() => {
    const updateLanguage = () => {
      let currentLanguage = "en";

      try {
        currentLanguage =
          document.documentElement.lang ||
          localStorage.getItem("dafa:language") ||
          "en";
      } catch {
        currentLanguage = document.documentElement.lang || "en";
      }

      setLanguage(translations[currentLanguage] ? currentLanguage : "en");
    };

    updateLanguage();

    const observer = new MutationObserver(updateLanguage);

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang", "dir"],
    });

    window.addEventListener("storage", updateLanguage);

    return () => {
      observer.disconnect();
      window.removeEventListener("storage", updateLanguage);
    };
  }, []);

  return language;
}

// ============================================
// ANIMATION HELPER
// ============================================

const reveal = (direction = {}, delay = 0) => ({
  initial: {
    opacity: 0,
    ...direction,
  },

  whileInView: {
    opacity: 1,
    x: 0,
    y: 0,
  },

  viewport: {
    once: true,
    amount: 0.2,
  },

  transition: {
    duration: 0.7,
    delay,
    ease: EASE,
  },
});

// ============================================
// CTA LINK
// ============================================

function CtaLink({ to, className, children }) {
  const isExternal = /^(https?:|mailto:|tel:)/i.test(to || "");

  if (isExternal) {
    const opensTab = /^https?:/i.test(to);

    return (
      <a
        href={to}
        className={className}
        {...(opensTab && {
          target: "_blank",
          rel: "noopener noreferrer",
        })}
      >
        {children}
      </a>
    );
  }

  return (
    <Link to={to} className={className}>
      {children}
    </Link>
  );
}

// ============================================
// ABOUT SECTION
// ============================================

export default function About() {
  const language = useAboutLanguage();

  const content = translations[language];

  const isRTL = language === "fa" || language === "ps";

  const fontFamily = isRTL
    ? "'Noto Naskh Arabic', serif"
    : "'Poppins', sans-serif";

  return (
    <MotionConfig reducedMotion="user">
      <section
        dir={isRTL ? "rtl" : "ltr"}
        lang={language}
        aria-labelledby="about-section-title"
        style={{ fontFamily }}
        className="relative overflow-hidden bg-[#F7FBF8] py-16 sm:py-20 lg:py-24"
      >
        {/* ======================================
            DECORATIVE BACKGROUND
        ====================================== */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#0B3D2E]/[0.035] blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-[#F97316]/[0.035] blur-3xl"
        />

        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-12">
          {/* ======================================
              SECTION LABEL
          ====================================== */}

          <motion.div
            {...reveal({ y: 15 })}
            className="mb-10 flex items-center justify-center gap-3 sm:mb-14"
          >
            <span
              aria-hidden="true"
              className="h-[2px] w-9 rounded-full bg-[#F97316] sm:w-12"
            />

            <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#0B3D2E]">
              {content.label}
            </p>

            <span
              aria-hidden="true"
              className="h-[2px] w-9 rounded-full bg-[#F97316] sm:w-12"
            />
          </motion.div>

          {/* ======================================
              MAIN GRID
          ====================================== */}

          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
            {/* ==================================
                IMAGE AREA
            ================================== */}

            <motion.div
              {...reveal({
                x: isRTL ? 24 : -24,
              })}
              className="relative order-1 w-full pb-7"
            >
              {/* Decorative frame */}

              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -top-3 h-full w-full rounded-3xl border-2 border-[#F97316]/25 sm:-top-4 ${
                  isRTL ? "-left-3 sm:-left-4" : "-right-3 sm:-right-4"
                }`}
              />

              {/* Main image */}

              <div className="group relative overflow-hidden rounded-2xl border border-[#0B3D2E]/10 bg-[#0B3D2E] shadow-[0_24px_60px_rgba(15,23,42,0.16)] sm:rounded-3xl">
                <img
                  src={aboutImg}
                  alt={content.image.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-[300px] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100 sm:h-[380px] md:h-[440px] lg:h-[500px] xl:h-[540px]"
                />

                {/* Image overlay */}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#031F18]/65 via-transparent to-[#031F18]/20"
                />

                {/* Orange accent */}

                <div
                  aria-hidden="true"
                  className={`absolute top-0 h-1 w-24 bg-[#F97316] sm:w-32 ${
                    isRTL ? "right-0" : "left-0"
                  }`}
                />

                {/* Image label */}

                {content.image.label && (
                  <p
                    className={`absolute top-5 rounded-lg border border-white/20 bg-[#031F18]/75 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md sm:top-6 ${
                      isRTL ? "right-4 sm:right-5" : "left-4 sm:left-5"
                    }`}
                  >
                    {content.image.label}
                  </p>
                )}

                {/* Bottom image detail */}

                <div
                  className={`absolute bottom-5 hidden items-center gap-2 text-xs font-semibold tracking-wide text-white/80 sm:flex ${
                    isRTL ? "right-6" : "left-6"
                  }`}
                >
                  <span className="h-2 w-2 rounded-full bg-[#F97316]" />
                  {content.image.badgeText}
                </div>
              </div>

              {/* ==================================
                  EXPERIENCE BADGE
              ================================== */}

              {content.image.badgeValue && (
                <motion.div
                  {...reveal({ y: 16 }, 0.3)}
                  className={`absolute bottom-0 flex max-w-[calc(100%-2rem)] items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-[0_14px_36px_rgba(15,23,42,0.16)] sm:px-5 sm:py-4 ${
                    isRTL ? "left-4 sm:left-6" : "right-4 sm:right-6"
                  }`}
                >
                  <span className="text-3xl font-extrabold leading-none tracking-tight text-[#EA580C] sm:text-4xl">
                    {content.image.badgeValue}
                  </span>

                  <span className="max-w-[10rem] text-xs font-bold leading-5 text-[#0B3D2E]">
                    {content.image.badgeText}
                  </span>
                </motion.div>
              )}
            </motion.div>

            {/* ==================================
                CONTENT AREA
            ================================== */}

            <motion.div
              {...reveal(
                {
                  x: isRTL ? -24 : 24,
                },
                0.08,
              )}
              className="order-2 w-full"
            >
              {/* Heading */}

              <h2
                id="about-section-title"
                className={`max-w-2xl text-[2rem] font-extrabold text-[#0F172A] sm:text-4xl md:text-[2.5rem] lg:text-[2.75rem] xl:text-[3.1rem] ${
                  isRTL
                    ? "leading-[1.65] tracking-normal"
                    : "leading-[1.12] tracking-[-0.04em]"
                }`}
              >
                {content.title}

                {content.highlight && (
                  <span className="mt-1 block text-[#087B5A]">
                    {content.highlight}
                  </span>
                )}
              </h2>

              {/* Accent line */}

              <div
                aria-hidden="true"
                className={`mt-6 h-1 w-14 rounded-full bg-[#F97316] ${
                  isRTL ? "mr-0" : "ml-0"
                }`}
              />

              {/* Description */}

              <p className="mt-6 max-w-xl text-[15px] leading-8 text-slate-600 sm:text-base sm:leading-8">
                {content.description}
              </p>

              {/* ==================================
                  FEATURE CARDS
              ================================== */}

              <ul className="mt-8 grid gap-3 sm:mt-9 md:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                {content.highlights.map((item) => {
                  const Icon = ICONS[item.icon] || FaShieldAlt;

                  return (
                    <li
                      key={item.id}
                      className="group flex gap-4 rounded-2xl border border-[#0B3D2E]/10 bg-white p-4 shadow-[0_3px_12px_rgba(15,23,42,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0B3D2E]/25 hover:shadow-[0_14px_30px_rgba(15,23,42,0.09)] motion-reduce:transition-none motion-reduce:hover:transform-none md:flex-col md:gap-0 lg:flex-row lg:gap-4 xl:flex-col xl:gap-0"
                    >
                      {/* Icon */}

                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0B3D2E]/[0.07] text-[#0B3D2E] transition-colors duration-300 group-hover:bg-[#0B3D2E] group-hover:text-white motion-reduce:transition-none md:mb-4 lg:mb-0 xl:mb-4">
                        <Icon size={17} aria-hidden="true" />
                      </div>

                      {/* Text */}

                      <div className="min-w-0">
                        <h3 className="text-sm font-bold leading-6 text-[#0F172A]">
                          {item.title}
                        </h3>

                        <p className="mt-1 text-xs leading-6 text-slate-600">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* ==================================
                  CTA BUTTON
              ================================== */}

              <div className="mt-8 sm:mt-9">
                <CtaLink
                  to={content.button.path}
                  className="group inline-flex min-h-[54px] w-full items-center justify-center gap-3 rounded-xl bg-[#0B3D2E] px-7 text-sm font-bold text-white shadow-[0_8px_22px_rgba(11,61,46,0.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#0A5A42] hover:shadow-[0_12px_28px_rgba(11,61,46,0.24)] active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:transform-none sm:w-auto"
                >
                  <span>{content.button.text}</span>

                  <FaArrowRight
                    size={11}
                    aria-hidden="true"
                    className={`transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none ${
                      isRTL ? "rotate-180 group-hover:-translate-x-1" : ""
                    }`}
                  />
                </CtaLink>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
