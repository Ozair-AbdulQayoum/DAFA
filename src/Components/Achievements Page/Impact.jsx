import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

import {
  FaCalendarAlt,
  FaProjectDiagram,
  FaMapMarkedAlt,
  FaRulerCombined,
  FaBomb,
  FaShieldAlt,
  FaUsers,
  FaExclamationTriangle,
} from "react-icons/fa";

// =====================================================
// TRANSLATIONS
// =====================================================

const translations = {
  // ===================================================
  // ENGLISH
  // ===================================================

  en: {
    eyebrow: "Our Achievements",
    heading: "Measuring Progress Through",
    headingAccent: "Meaningful Action",
    intro:
      "A record of humanitarian mine action delivered across Afghanistan and the communities we serve.",

    differenceEyebrow: "Our Difference",
    differenceTitle: "Making a Difference",
    differenceText1:
      "Every cleared area represents safer land, restored livelihoods, and greater opportunities for communities affected by explosive hazards.",
    differenceText2:
      "Through sustained humanitarian action, DAFA continues working toward safer communities and a future where people can live and work without the threat of mines and explosive remnants of war.",

    dataNote:
      "Impact figures represent cumulative achievements reported through DAFA humanitarian mine action operations.",

    achievements: [
      {
        label: "Years of Humanitarian Service",
        description:
          "More than three decades of humanitarian mine action experience.",
      },
      {
        label: "Projects Implemented",
        description:
          "Humanitarian mine action and community support projects implemented.",
      },
      {
        label: "Provinces Covered",
        description:
          "Operational coverage across provinces throughout Afghanistan.",
      },
      {
        label: "Land Cleared",
        description: "Millions of square metres of contaminated land cleared.",
      },
      {
        label: "Anti-Tank Mines",
        description:
          "Anti-tank mines identified and removed through humanitarian operations.",
      },
      {
        label: "Anti-Personnel Mines",
        description:
          "Anti-personnel mines identified and removed through clearance operations.",
      },
      {
        label: "ERW Removed",
        description:
          "Explosive remnants of war identified and safely addressed.",
      },
      {
        label: "UXO Removed",
        description:
          "Unexploded ordnance identified and removed through field operations.",
      },
      {
        label: "IEDs Addressed",
        description:
          "Improvised explosive devices addressed through appropriate humanitarian operations.",
      },
      {
        label: "People Benefited",
        description:
          "People benefiting from DAFA's humanitarian mine action and support activities.",
      },
    ],

    suffixes: ["+", "+", "+", "M m²", "", "", "", "", "", "M+"],
    locale: "en-US",
  },

  // ===================================================
  // DARI
  // ===================================================

  fa: {
    eyebrow: "دستاوردهای ما",
    heading: "سنجش پیشرفت از طریق",
    headingAccent: "اقدامات مؤثر",
    intro:
      "گزارشی از فعالیت‌های بشردوستانه ماین‌پاکی در سراسر افغانستان و جوامعی که به آن‌ها خدمت می‌کنیم.",

    differenceEyebrow: "تفاوت ما",
    differenceTitle: "ایجاد تغییر مثبت",
    differenceText1:
      "هر منطقه پاک‌سازی‌شده به معنای زمین امن‌تر، احیای معیشت مردم و فراهم‌شدن فرصت‌های بیشتر برای جوامعی است که از خطرات مواد انفجاری آسیب دیده‌اند.",
    differenceText2:
      "دافا از طریق فعالیت‌های مستمر بشردوستانه برای ایجاد جوامع امن‌تر و آینده‌ای تلاش می‌کند که مردم بتوانند بدون تهدید ماین‌ها و بقایای مواد انفجاری جنگ زندگی و کار کنند.",

    dataNote:
      "آمار تأثیرگذاری نشان‌دهنده مجموع دستاوردهای ثبت‌شده در جریان فعالیت‌های بشردوستانه ماین‌پاکی دافا می‌باشد.",

    achievements: [
      {
        label: "سال‌های خدمت بشردوستانه",
        description:
          "بیش از سه دهه تجربه در زمینه فعالیت‌های بشردوستانه ماین‌پاکی.",
      },
      {
        label: "پروژه‌های تطبیق‌شده",
        description:
          "پروژه‌های ماین‌پاکی بشردوستانه و حمایت از جوامع محلی تطبیق‌شده‌اند.",
      },
      {
        label: "ولایات تحت پوشش",
        description:
          "فعالیت‌های عملیاتی در ولایات مختلف افغانستان گسترش یافته‌اند.",
      },
      {
        label: "زمین‌های پاک‌سازی‌شده",
        description:
          "میلیون‌ها متر مربع زمین آلوده از مواد انفجاری پاک‌سازی شده است.",
      },
      {
        label: "ماین‌های ضد تانک",
        description:
          "ماین‌های ضد تانک در جریان عملیات بشردوستانه شناسایی و جمع‌آوری شده‌اند.",
      },
      {
        label: "ماین‌های ضد پرسونل",
        description:
          "ماین‌های ضد پرسونل در جریان عملیات پاک‌سازی شناسایی و جمع‌آوری شده‌اند.",
      },
      {
        label: "بقایای مواد انفجاری جنگ",
        description:
          "بقایای مواد انفجاری جنگ شناسایی و به‌صورت مصون رسیدگی شده‌اند.",
      },
      {
        label: "مهمات منفجرنشده",
        description:
          "مهمات منفجرنشده در جریان عملیات ساحوی شناسایی و جمع‌آوری شده‌اند.",
      },
      {
        label: "مواد انفجاری تعبیه‌شده",
        description:
          "مواد انفجاری تعبیه‌شده در چارچوب عملیات مناسب بشردوستانه مورد رسیدگی قرار گرفته‌اند.",
      },
      {
        label: "افراد بهره‌مندشده",
        description:
          "افرادی که از فعالیت‌های بشردوستانه ماین‌پاکی و برنامه‌های حمایتی دافا بهره‌مند شده‌اند.",
      },
    ],

    suffixes: ["+", "+", "+", "میلیون متر مربع", "", "", "", "", "", "میلیون+"],
    locale: "fa-AF",
  },

  // ===================================================
  // PASHTO
  // ===================================================

  ps: {
    eyebrow: "زموږ لاسته راوړنې",
    heading: "د پرمختګ ارزونه د",
    headingAccent: "اغېزمنو کړنو له لارې",
    intro:
      "په ټول افغانستان کې د بشري ماین‌پاکۍ په برخه کې زموږ د فعالیتونو او هغو ټولنو ته د خدمتونو وړاندې کولو راپور چې موږ ورسره کار کوو.",

    differenceEyebrow: "زموږ مثبت اغېز",
    differenceTitle: "د ژوند د ښه والي لپاره هڅې",
    differenceText1:
      "هره پاکه شوې سیمه د خلکو لپاره د خوندي ځمکې، د ژوند د شرایطو د ښه کېدو او د هغو ټولنو لپاره د نویو فرصتونو په معنا ده چې د چاودېدونکو توکو له ګواښ سره مخ دي.",
    differenceText2:
      "دافا د خپلو دوامداره بشري فعالیتونو له لارې د خوندي ټولنو او داسې راتلونکي لپاره هڅې کوي چې خلک وکولای شي د ماینونو او د جګړې د چاودېدونکو توکو د پاتې شونو له ګواښ پرته ژوند او کار وکړي.",

    dataNote:
      "دا شمېرې د دافا د بشري ماین‌پاکۍ د فعالیتونو ټولې ثبت شوې لاسته راوړنې څرګندوي.",

    achievements: [
      {
        label: "د بشري خدمتونو کلونه",
        description:
          "د بشري ماین‌پاکۍ په برخه کې له درېیو لسیزو څخه زیاته تجربه.",
      },
      {
        label: "پلې شوې پروژې",
        description:
          "د بشري ماین‌پاکۍ او د سیمه‌ییزو ټولنو د ملاتړ پروژې پلې شوې دي.",
      },
      {
        label: "تر پوښښ لاندې ولایتونه",
        description:
          "د افغانستان په بېلابېلو ولایتونو کې د دافا د فعالیتونو پراخ پوښښ.",
      },
      {
        label: "پاکه شوې ځمکه",
        description:
          "له چاودېدونکو توکو څخه میلیونونه متر مربع ککړه ځمکه پاکه شوې ده.",
      },
      {
        label: "د ټانک ضد ماینونه",
        description:
          "د ټانک ضد ماینونه د بشري ماین‌پاکۍ د عملیاتو په ترڅ کې پېژندل شوي او له منځه وړل شوي دي.",
      },
      {
        label: "د پرسونل ضد ماینونه",
        description:
          "د پرسونل ضد ماینونه د پاک‌کارۍ د عملیاتو په ترڅ کې پېژندل شوي او له منځه وړل شوي دي.",
      },
      {
        label: "د جګړې چاودېدونکي پاتې شوني",
        description:
          "د جګړې چاودېدونکي پاتې شوني پېژندل شوي او په خوندي ډول لرې شوي دي.",
      },
      {
        label: "ناچاوده مهمات",
        description:
          "ناچاوده مهمات د ساحوي عملیاتو په ترڅ کې پېژندل شوي او په خوندي ډول لرې شوي دي.",
      },
      {
        label: "ځای پر ځای شوي چاودېدونکي توکي",
        description:
          "ځای پر ځای شوي چاودېدونکي توکي د اړوندو بشري عملیاتو له لارې پېژندل شوي او په خوندي ډول لرې شوي دي.",
      },
      {
        label: "ګټه‌من شوي کسان",
        description:
          "هغه کسان چې د دافا د بشري ماین‌پاکۍ او د ملاتړ له پروګرامونو څخه ګټه اخلي.",
      },
    ],

    suffixes: ["+", "+", "+", "میلیون متر مربع", "", "", "", "", "", "میلیون+"],
    locale: "ps-AF",
  },
};

// =====================================================
// ACHIEVEMENT VALUES & ICONS
// =====================================================

const achievementsData = [
  { icon: FaCalendarAlt, value: 36 },
  { icon: FaProjectDiagram, value: 118 },
  { icon: FaMapMarkedAlt, value: 32 },
  { icon: FaRulerCombined, value: 323 },
  { icon: FaBomb, value: 47313 },
  { icon: FaShieldAlt, value: 40387 },
  { icon: FaExclamationTriangle, value: 1975904 },
  { icon: FaBomb, value: 755 },
  { icon: FaBomb, value: 1491 },
  { icon: FaUsers, value: 12 },
];

// =====================================================
// LANGUAGE NORMALIZER
// =====================================================

function normalizeLanguage(language) {
  const value = String(language || "en")
    .toLowerCase()
    .trim()
    .replace(/_/g, "-");

  if (["fa", "fa-af", "dr", "dari"].includes(value)) {
    return "fa";
  }

  if (["ps", "ps-af", "ps-afghanistan", "pas", "pashto"].includes(value)) {
    return "ps";
  }

  return "en";
}

// =====================================================
// ANIMATED COUNTER
// =====================================================

function Counter({ value, locale = "en-US", reduceMotion = false }) {
  const ref = useRef(null);

  const isInView = useInView(ref, {
    once: true,
    margin: "0px 0px -80px 0px",
  });

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduceMotion) {
      setCount(value);
      return;
    }

    if (!isInView) return;

    const duration = 1800;
    const startTime = performance.now();
    let animationFrame;

    const animate = (currentTime) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);

      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(easedProgress * value));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(value);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [isInView, value, reduceMotion]);

  const formattedNumber = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 0,
  }).format(count);

  return (
    <span ref={ref} className="inline-block whitespace-nowrap tabular-nums">
      {formattedNumber}
    </span>
  );
}

// =====================================================
// IMPACT PAGE
// =====================================================

export default function Impact({ language = "en" }) {
  const shouldReduceMotion = useReducedMotion();

  const currentLanguage = normalizeLanguage(language);
  const content = translations[currentLanguage];

  const isRTL = currentLanguage === "fa" || currentLanguage === "ps";
  const direction = isRTL ? "rtl" : "ltr";

  const documentLanguage = {
    en: "en",
    fa: "fa-AF",
    ps: "ps-AF",
  }[currentLanguage];

  return (
    <main
      dir={direction}
      lang={documentLanguage}
      className="overflow-x-hidden bg-[#F7FBF8]"
    >
      {/* ACHIEVEMENTS SECTION */}

      <section
        aria-labelledby="impact-heading"
        className="py-14 sm:py-18 lg:py-24"
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-10 xl:px-12">
          {/* SECTION HEADER */}

          <motion.div
            initial={
              shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mx-auto mb-10 max-w-3xl text-center sm:mb-14"
          >
            <div className="mb-4 flex items-center justify-center gap-3">
              <span
                aria-hidden="true"
                className="h-[2px] w-8 rounded-full bg-[#F97316] sm:w-10"
              />

              <span
                className={`
                  text-[10px] font-extrabold text-[#0F8A63]
                  sm:text-xs
                  ${isRTL ? "" : "uppercase tracking-[0.2em]"}
                `}
              >
                {content.eyebrow}
              </span>

              <span
                aria-hidden="true"
                className="h-[2px] w-8 rounded-full bg-[#F97316] sm:w-10"
              />
            </div>

            <h1
              id="impact-heading"
              className={`
                font-extrabold text-[#06281E]
                ${
                  isRTL
                    ? "text-2xl leading-[1.8] sm:text-3xl md:text-4xl lg:text-5xl"
                    : "text-3xl leading-[1.08] tracking-[-0.045em] sm:text-4xl md:text-5xl"
                }
              `}
            >
              {content.heading}

              <span className="mt-1 block text-[#0F8A63]">
                {content.headingAccent}
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#64748B] sm:text-base sm:leading-8">
              {content.intro}
            </p>
          </motion.div>

          {/* ACHIEVEMENT CARDS */}

          <div
            className="
              grid grid-cols-1 gap-4
              sm:grid-cols-2 sm:gap-5
              lg:grid-cols-3
              xl:grid-cols-4
            "
          >
            {achievementsData.map((achievement, index) => {
              const Icon = achievement.icon;
              const translated = content.achievements[index];

              const suffix = content.suffixes[index];
              const isLongSuffix = isRTL && (index === 3 || index === 9);

              return (
                <motion.article
                  key={index}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 24 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.55,
                    delay: shouldReduceMotion ? 0 : Math.min(index * 0.05, 0.3),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="
                    group relative flex min-w-0 flex-col
                    overflow-hidden rounded-2xl
                    border border-[#0B3D2E]/10
                    bg-white p-5
                    shadow-[0_10px_30px_rgba(15,23,42,0.06)]
                    transition-all duration-500
                    hover:-translate-y-1
                    hover:border-[#0F8A63]/25
                    hover:shadow-[0_20px_45px_rgba(15,23,42,0.11)]
                    sm:rounded-3xl sm:p-6
                    lg:p-7
                  "
                >
                  {/* ICON */}

                  <div
                    className="
                      mb-6 flex h-11 w-11 shrink-0
                      items-center justify-center
                      rounded-xl bg-[#EAF6F0]
                      text-[#0F8A63]
                      transition-all duration-500
                      group-hover:bg-[#0F8A63]
                      group-hover:text-white
                      sm:h-12 sm:w-12
                    "
                  >
                    <Icon className="text-base sm:text-lg" aria-hidden="true" />
                  </div>

                  {/* NUMBER */}

                  <div
                    className={`
                      flex w-full min-w-0
                      ${
                        isLongSuffix
                          ? "min-h-[76px] flex-col items-start justify-center gap-1"
                          : "min-h-[44px] items-center sm:min-h-[50px]"
                      }
                      overflow-hidden
                      text-[2rem] font-extrabold
                      leading-tight tracking-[-0.045em]
                      text-[#06281E]
                      sm:text-4xl
                    `}
                  >
                    <div className="flex w-full min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1">
                      <Counter
                        value={achievement.value}
                        locale={content.locale}
                        reduceMotion={shouldReduceMotion}
                      />

                      {suffix && !isLongSuffix && (
                        <span className="text-[0.65em] font-bold tracking-normal">
                          {suffix}
                        </span>
                      )}
                    </div>

                    {isLongSuffix && suffix && (
                      <span
                        className="
                          max-w-full whitespace-normal break-words
                          text-sm font-bold leading-6 tracking-normal
                          text-[#0F8A63]
                          sm:text-base
                        "
                      >
                        {suffix}
                      </span>
                    )}
                  </div>

                  {/* LABEL */}

                  <h2
                    className="
                      mt-4 text-[15px]
                      font-extrabold leading-6
                      text-[#0F172A]
                      sm:text-base sm:leading-7
                    "
                  >
                    {translated.label}
                  </h2>

                  {/* DESCRIPTION */}

                  <p
                    className="
                      mt-2.5 text-[13px]
                      leading-6 text-[#64748B]
                      sm:mt-3 sm:text-sm sm:leading-7
                    "
                  >
                    {translated.description}
                  </p>

                  {/* ORANGE ACCENT */}

                  <span
                    aria-hidden="true"
                    className={`
                      absolute bottom-0 h-[3px] w-8
                      rounded-full bg-[#F97316]
                      transition-all duration-500
                      group-hover:w-14
                      ${isRTL ? "right-5 sm:right-6" : "left-5 sm:left-6"}
                    `}
                  />
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* MAKING A DIFFERENCE */}

      <section
        aria-labelledby="difference-heading"
        className="
          relative overflow-hidden
          bg-[#06281E]
          py-14 sm:py-18 lg:py-24
        "
      >
        {/* BACKGROUND EFFECTS */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -right-32 -top-32
            h-[320px] w-[320px]
            rounded-full bg-[#0F8A63]/20
            blur-3xl
            sm:-right-40 sm:-top-40
            sm:h-[420px] sm:w-[420px]
          "
        />

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -bottom-40 -left-32
            h-[320px] w-[320px]
            rounded-full bg-[#0284C7]/10
            blur-3xl
            sm:-bottom-48 sm:-left-40
            sm:h-[420px] sm:w-[420px]
          "
        />

        <div
          className="
            relative z-10 mx-auto
            w-full max-w-7xl
            px-4 sm:px-8 lg:px-10 xl:px-12
          "
        >
          <div
            className="
              grid gap-8
              lg:grid-cols-[0.8fr_1.2fr]
              lg:items-center lg:gap-16
            "
          >
            {/* HEADING */}

            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: isRTL ? 25 : -25 }
              }
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="mb-4 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-[2px] w-8 rounded-full bg-[#F97316]"
                />

                <span
                  className={`
                    text-[10px] font-extrabold text-[#A7F3D0]
                    ${isRTL ? "" : "uppercase tracking-[0.2em]"}
                  `}
                >
                  {content.differenceEyebrow}
                </span>
              </div>

              <h2
                id="difference-heading"
                className={`
                  font-extrabold text-white
                  ${
                    isRTL
                      ? "text-3xl leading-[1.7] sm:text-4xl lg:text-5xl"
                      : "text-3xl leading-[1.08] tracking-[-0.04em] sm:text-4xl lg:text-5xl"
                  }
                `}
              >
                {content.differenceTitle}
              </h2>
            </motion.div>

            {/* CONTENT */}

            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 25 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`
                border-[#F97316]
                ${isRTL ? "border-r-2 pr-5 sm:pr-8" : "border-l-2 pl-5 sm:pl-8"}
              `}
            >
              <p className="text-sm leading-7 text-white/75 sm:text-base sm:leading-8 lg:text-lg">
                {content.differenceText1}
              </p>

              <p className="mt-4 text-sm leading-7 text-white/75 sm:mt-5 sm:text-base sm:leading-8 lg:text-lg">
                {content.differenceText2}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* DATA NOTE */}

      <footer className="bg-[#F7FBF8] px-4 py-7 text-center sm:px-8">
        <p className="mx-auto max-w-3xl text-[11px] leading-6 text-[#64748B] sm:text-xs">
          {content.dataNote}
        </p>
      </footer>
    </main>
  );
}
