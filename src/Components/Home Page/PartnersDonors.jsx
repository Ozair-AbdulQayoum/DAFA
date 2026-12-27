import React, { useEffect, useState } from "react";

// =====================================================
// DONOR LOGOS
// =====================================================

import donor1 from "../../assets/USA.jpg";
import donor2 from "../../assets/WRA.jpg";
import donor3 from "../../assets/USAID.svg";
import donor4 from "../../assets/UK.jpg";
import donor5 from "../../assets/Japan.webp";
import donor6 from "../../assets/Europe.png";
import donor7 from "../../assets/Germany.svg";
import donor8 from "../../assets/Canada.png";
import donor9 from "../../assets/Norway.webp";
import donor10 from "../../assets/Afghanistan.svg";
import donor11 from "../../assets/Denmark.webp";

// =====================================================
// UN AGENCY LOGOS
// =====================================================

import un1 from "../../assets/UNMAS.jpg";
import un2 from "../../assets/UNOPS.png";
import un3 from "../../assets/OCHA.png";
import un4 from "../../assets/AHF.png";
import un5 from "../../assets/UNESCO.png";
import un6 from "../../assets/UNDP.png";

// =====================================================
// PARTNER LOGOS
// =====================================================

import partner1 from "../../assets/Halo.png";
import partner2 from "../../assets/NPA.png";
import partner3 from "../../assets/DRC.png";
import partner4 from "../../assets/GICHD.png";
import partner5 from "../../assets/DMAC.png";

// =====================================================
// LANGUAGE HOOK
// =====================================================

function usePartnersLanguage() {
  const [language, setLanguage] = useState(() => {
    try {
      const saved = localStorage.getItem("dafa:language");
      return ["en", "fa", "ps"].includes(saved) ? saved : "en";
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

      setLanguage(
        ["en", "fa", "ps"].includes(currentLanguage) ? currentLanguage : "en",
      );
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

// =====================================================
// TRANSLATIONS
// =====================================================

const translations = {
  en: {
    sectionLabel: "Partners & Donors",
    heading: "Working together",
    highlight: "for safer communities.",
    description:
      "DAFA works with donors, international partners, and humanitarian organizations to support mine action and strengthen safer communities across Afghanistan.",
    groups: {
      donors: "Donors",
      un: "UN Agencies",
      partners: "Our Partners & Supporters",
    },
  },

  fa: {
    sectionLabel: "شرکا و تمویل‌کنندگان",
    heading: "همکاری مشترک",
    highlight: "برای جوامع امن‌تر.",
    description:
      "دافا با تمویل‌کنندگان، شرکای بین‌المللی و سازمان‌های بشردوستانه همکاری می‌کند تا از فعالیت‌های ماین‌پاکی حمایت کرده و جوامع امن‌تری را در سراسر افغانستان تقویت نماید.",
    groups: {
      donors: "تمویل‌کنندگان",
      un: "نهادهای سازمان ملل متحد",
      partners: "شرکا و حامیان ما",
    },
  },

  ps: {
    sectionLabel: "ملګري او تمویل کوونکي",
    heading: "ګډه همکاري",
    highlight: "د خوندي ټولنو لپاره.",
    description:
      "دافا له تمویل کوونکو، نړیوالو شریکانو او بشري سازمانونو سره همکاري کوي، څو د ماین‌پاکۍ فعالیتونو ملاتړ وکړي او په ټول افغانستان کې خوندي ټولنې پیاوړې کړي.",
    groups: {
      donors: "تمویل کوونکي",
      un: "د ملګرو ملتونو ادارې",
      partners: "زموږ ملګري او ملاتړي",
    },
  },
};

// =====================================================
// ORGANIZATION TRANSLATIONS
// =====================================================

const organizationNames = {
  "United States of America": {
    fa: "ایالات متحده امریکا",
    ps: "د امریکا متحده ایالات",
  },
  "Millennium Challenge Corporation": {
    fa: "شرکت چالش هزاره",
    ps: "د زریزې ننګونې اداره",
  },
  "United States Agency for International Development": {
    fa: "اداره توسعه بین‌المللی ایالات متحده",
    ps: "د متحده ایالاتو د نړیوالې پراختیا اداره",
  },
  "United Kingdom": {
    fa: "بریتانیا",
    ps: "بریتانیا",
  },
  "Government of Japan": {
    fa: "دولت جاپان",
    ps: "د جاپان حکومت",
  },
  "European Union": {
    fa: "اتحادیه اروپا",
    ps: "اروپايي ټولنه",
  },
  "Federal Republic of Germany": {
    fa: "جمهوری فدرال آلمان",
    ps: "د جرمني فدرالي جمهوریت",
  },
  "Government of Canada": {
    fa: "دولت کانادا",
    ps: "د کاناډا حکومت",
  },
  "Government of Norway": {
    fa: "دولت ناروی",
    ps: "د ناروې حکومت",
  },
  Afghanistan: {
    fa: "افغانستان",
    ps: "افغانستان",
  },
  Denmark: {
    fa: "دنمارک",
    ps: "ډنمارک",
  },
  "United Nations Mine Action Service": {
    fa: "خدمات ماین‌پاکی سازمان ملل متحد",
    ps: "د ملګرو ملتونو د ماین پاکۍ اداره",
  },
  "United Nations Office for Project Services": {
    fa: "دفتر خدمات پروژه‌ای سازمان ملل متحد",
    ps: "د ملګرو ملتونو د پروژو خدماتو دفتر",
  },
  "United Nations Office for the Coordination of Humanitarian Affairs": {
    fa: "دفتر هماهنگی امور بشردوستانه سازمان ملل متحد",
    ps: "د ملګرو ملتونو د بشري چارو د همغږۍ دفتر",
  },
  "Afghanistan Humanitarian Fund": {
    fa: "صندوق بشردوستانه افغانستان",
    ps: "د افغانستان بشري صندوق",
  },
  "United Nations Educational, Scientific and Cultural Organization": {
    fa: "سازمان آموزشی، علمی و فرهنگی ملل متحد",
    ps: "د ملګرو ملتونو ښوونیز، علمي او کلتوري سازمان",
  },
  "United Nations Development Programme": {
    fa: "برنامه انکشافی سازمان ملل متحد",
    ps: "د ملګرو ملتونو پراختیایي پروګرام",
  },
  "The HALO Trust": {
    fa: "مؤسسه هالو تراست",
    ps: "د هیلو ټرسټ اداره",
  },
  "Norwegian People's Aid": {
    fa: "مساعدت مردمی ناروی",
    ps: "د ناروې ولسي مرستې",
  },
  "Danish Refugee Council": {
    fa: "شورای پناهندگان دنمارک",
    ps: "د ډنمارک د کډوالو شورا",
  },
  "Geneva International Centre for Humanitarian Demining": {
    fa: "مرکز بین‌المللی ژنیو برای ماین‌پاکی بشردوستانه",
    ps: "د بشري ماین پاکۍ لپاره د جنیوا نړیوال مرکز",
  },
  "Directorate of Mine Action Coordination": {
    fa: "ریاست هماهنگی امور ماین‌پاکی",
    ps: "د ماین پاکۍ د همغږۍ ریاست",
  },
};

// =====================================================
// PARTNER DATA
// =====================================================

const partnerGroups = [
  {
    id: "donors",
    titleKey: "donors",
    accent: "#087B5A",
    direction: "left",
    duration: 55,
    logos: [
      { name: "United States of America", image: donor1 },
      { name: "Millennium Challenge Corporation", image: donor2 },
      {
        name: "United States Agency for International Development",
        image: donor3,
      },
      { name: "United Kingdom", image: donor4 },
      { name: "Government of Japan", image: donor5 },
      { name: "European Union", image: donor6 },
      { name: "Federal Republic of Germany", image: donor7 },
      { name: "Government of Canada", image: donor8 },
      { name: "Government of Norway", image: donor9 },
      { name: "Afghanistan", image: donor10 },
      { name: "Denmark", image: donor11 },
    ],
  },

  {
    id: "un-agencies",
    titleKey: "un",
    accent: "#2563EB",
    direction: "right",
    duration: 45,
    logos: [
      { name: "United Nations Mine Action Service", image: un1 },
      { name: "United Nations Office for Project Services", image: un2 },
      {
        name: "United Nations Office for the Coordination of Humanitarian Affairs",
        image: un3,
      },
      { name: "Afghanistan Humanitarian Fund", image: un4 },
      {
        name: "United Nations Educational, Scientific and Cultural Organization",
        image: un5,
      },
      { name: "United Nations Development Programme", image: un6 },
    ],
  },

  {
    id: "partners",
    titleKey: "partners",
    accent: "#F97316",
    direction: "left",
    duration: 38,
    logos: [
      { name: "The HALO Trust", image: partner1 },
      { name: "Norwegian People's Aid", image: partner2 },
      { name: "Danish Refugee Council", image: partner3 },
      {
        name: "Geneva International Centre for Humanitarian Demining",
        image: partner4,
      },
      {
        name: "Directorate of Mine Action Coordination",
        image: partner5,
      },
    ],
  },
];

// =====================================================
// MAIN COMPONENT
// =====================================================

export default function PartnersDonors() {
  const language = usePartnersLanguage();

  const isRTL = language === "fa" || language === "ps";
  const t = translations[language] || translations.en;

  return (
    <section
      id="partners-donors"
      aria-labelledby="partners-donors-heading"
      dir={isRTL ? "rtl" : "ltr"}
      lang={language}
      style={{
        fontFamily: isRTL
          ? "'Noto Naskh Arabic', serif"
          : "Poppins, sans-serif",
      }}
      className="relative overflow-hidden bg-[#F8FBF9] py-16 sm:py-20 lg:py-24"
    >
      {/* MARQUEE ANIMATION STYLES */}

      <style>{`
        @keyframes dafa-marquee-left {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @keyframes dafa-marquee-right {
          from {
            transform: translateX(-50%);
          }
          to {
            transform: translateX(0);
          }
        }

        .dafa-marquee-track {
          display: flex;
          width: max-content;
          will-change: transform;
        }

        .dafa-marquee-left {
          animation: dafa-marquee-left var(--marquee-duration) linear infinite;
        }

        .dafa-marquee-right {
          animation: dafa-marquee-right var(--marquee-duration) linear infinite;
        }

        .dafa-marquee:hover .dafa-marquee-track,
        .dafa-marquee:focus-within .dafa-marquee-track {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .dafa-marquee-track {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>

      {/* SECTION HEADER */}

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-[2px] w-9 rounded-full bg-[#F97316]" />

            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0A5A42] sm:text-xs">
              {t.sectionLabel}
            </span>

            <span className="h-[2px] w-9 rounded-full bg-[#F97316]" />
          </div>

          <h2
            id="partners-donors-heading"
            className="text-3xl font-extrabold leading-[1.4] tracking-[-0.04em] text-[#0F172A] sm:text-4xl lg:text-[2.7rem]"
          >
            {t.heading}

            <span className="block text-[#0B3D2E]">{t.highlight}</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-slate-500 sm:text-base">
            {t.description}
          </p>
        </div>
      </div>

      {/* PARTNER GROUPS */}

      <div className="mt-14 space-y-14 sm:mt-16 sm:space-y-16 lg:mt-20 lg:space-y-20">
        {partnerGroups.map((group) => (
          <PartnerMarquee
            key={group.id}
            group={group}
            language={language}
            isRTL={isRTL}
          />
        ))}
      </div>
    </section>
  );
}

// =====================================================
// PARTNER MARQUEE
// =====================================================

function PartnerMarquee({ group, language, isRTL }) {
  const t = translations[language] || translations.en;

  return (
    <div className="w-full">
      {/* GROUP TITLE */}

      <div className="mx-auto mb-7 flex max-w-7xl items-center gap-4 px-5 sm:px-8 lg:px-10">
        <span
          className="h-[2px] w-9 shrink-0 rounded-full"
          style={{ backgroundColor: group.accent }}
        />

        <h3 className="shrink-0 text-base font-bold tracking-tight text-[#0F172A] sm:text-lg lg:text-xl">
          {t.groups[group.titleKey]}
        </h3>

        <span className="h-px flex-1 bg-slate-200" />
      </div>

      {/* MARQUEE VIEWPORT */}

      <div
        className="dafa-marquee group relative overflow-hidden"
        dir="ltr"
        style={{
          "--marquee-duration": `${group.duration}s`,
        }}
      >
        {/* LEFT FADE */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#F8FBF9] to-transparent sm:w-24 lg:w-36"
        />

        {/* RIGHT FADE */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#F8FBF9] to-transparent sm:w-24 lg:w-36"
        />

        {/* ANIMATED TRACK */}

        <div
          className={`dafa-marquee-track ${
            group.direction === "left"
              ? "dafa-marquee-left"
              : "dafa-marquee-right"
          }`}
        >
          {/* FIRST SET */}

          <div className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14 lg:gap-16 lg:pr-16">
            {group.logos.map((partner, index) => (
              <PartnerLogo
                key={`${group.id}-first-${index}`}
                partner={partner}
                language={language}
                isRTL={isRTL}
              />
            ))}
          </div>

          {/* SECOND SET FOR INFINITE LOOP */}

          <div
            className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14 lg:gap-16 lg:pr-16"
            aria-hidden="true"
          >
            {group.logos.map((partner, index) => (
              <PartnerLogo
                key={`${group.id}-second-${index}`}
                partner={partner}
                language={language}
                isRTL={isRTL}
                ariaHidden
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// =====================================================
// PARTNER LOGO
// =====================================================

function PartnerLogo({ partner, language, isRTL, ariaHidden = false }) {
  const [imageError, setImageError] = useState(false);

  const translatedName =
    organizationNames[partner.name]?.[language] || partner.name;

  // Generate initials for fallback logos.

  const initials = partner.name
    .split(" ")
    .filter((word) => word.length > 2)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <div
      className="flex w-36 shrink-0 flex-col items-center justify-center sm:w-44 lg:w-48"
      aria-hidden={ariaHidden || undefined}
    >
      {/* LOGO CONTAINER */}

      <div className="flex h-24 w-full items-center justify-center rounded-xl px-3 transition-all duration-300 hover:bg-white hover:shadow-[0_8px_25px_rgba(15,23,42,0.06)] sm:h-28">
        {!imageError ? (
          <img
            src={partner.image}
            alt={ariaHidden ? "" : `${translatedName} logo`}
            loading="eager"
            decoding="async"
            draggable="false"
            onError={() => setImageError(true)}
            className="block max-h-[70px] w-auto max-w-[145px] object-contain sm:max-h-[82px] sm:max-w-[165px]"
          />
        ) : (
          <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-[#0B3D2E]/10 bg-white text-lg font-extrabold tracking-wide text-[#0B3D2E] shadow-sm">
            {initials || "DAFA"}
          </div>
        )}
      </div>

      {/* ORGANIZATION NAME */}

      <span
        dir={isRTL ? "rtl" : "ltr"}
        className="mt-3 min-h-[40px] max-w-[190px] text-center text-xs font-medium leading-6 text-slate-500 sm:text-sm"
      >
        {translatedName}
      </span>
    </div>
  );
}
