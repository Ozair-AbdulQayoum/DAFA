import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaQuoteLeft, FaArrowRight } from "react-icons/fa";

// =====================================================
// LANGUAGE DETECTION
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
// DIRECTOR MESSAGE TRANSLATIONS
// =====================================================

const directorMessageData = {
  en: {
    director: {
      name: "Abdul Wahid Noori",
      position: "Director",
      organization: "Demining Agency for Afghanistan (DAFA)",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1000&q=85",
    },

    eyebrow: "Message from the Director",
    title: "Leading With Purpose, Serving With Commitment",

    introduction:
      "At DAFA, our work is driven by a simple but powerful commitment: protecting lives, reducing risk, and helping communities build safer futures.",

    paragraphs: [
      "For communities affected by landmines and explosive remnants of war, safety is more than a goal—it is the foundation for recovery, development, and hope. Every area we make safer gives families greater freedom to live, work, travel, and rebuild their communities with confidence.",

      "Our commitment extends beyond removing explosive hazards. Through humanitarian mine action, risk education, community engagement, and close cooperation with our partners, we work to ensure that the needs of affected communities remain at the heart of our efforts.",

      "DAFA remains committed to delivering humanitarian mine-action services responsibly, professionally, and according to the principles of humanity, neutrality, impartiality, and independence.",

      "I sincerely appreciate the dedication of our staff, field teams, partners, donors, and the communities who continue to support our mission. Together, we can contribute to a safer Afghanistan where people can live with dignity and without the fear of preventable explosive hazards.",
    ],

    closing:
      "Thank you for your continued support of DAFA and our humanitarian mission.",

    principle: {
      label: "Our Commitment",
      text: "Removing hazards. Saving lives. Investing in safer futures.",
    },

    leadership: "Leadership",
    organizationShort: "DAFA",
  },

  // ===================================================
  // DARI
  // ===================================================

  fa: {
    director: {
      name: "عبدالوحید نوری",
      position: "رئیس مؤسسه",
      organization: "مؤسسه ماین‌پاکی برای افغانستان (دافا)",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1000&q=85",
    },

    eyebrow: "پیام رئیس مؤسسه",
    title: "رهبری با هدف، خدمت با تعهد",

    introduction:
      "در دافا، فعالیت‌های ما بر یک تعهد ساده اما نیرومند استوار است: حفاظت از جان انسان‌ها، کاهش خطرات و کمک به جوامع برای ساختن آینده‌ای امن‌تر.",

    paragraphs: [
      "برای جوامعی که از ماین‌ها و بقایای مواد انفجاری جنگ متأثر شده‌اند، امنیت تنها یک هدف نیست؛ بلکه اساس بازسازی، توسعه و امیدواری است. هر منطقه‌ای که آن را امن‌تر می‌سازیم، به خانواده‌ها آزادی بیشتری برای زندگی، کار، رفت‌وآمد و بازسازی جوامع‌شان با اطمینان می‌بخشد.",

      "تعهد ما فراتر از پاک‌سازی مواد انفجاری است. از طریق فعالیت‌های بشردوستانه ماین‌پاکی، آموزش خطرات، مشارکت جوامع و همکاری نزدیک با شرکای خود، تلاش می‌کنیم تا نیازهای جوامع آسیب‌دیده همواره در مرکز فعالیت‌های ما قرار داشته باشد.",

      "دافا متعهد است خدمات بشردوستانه ماین‌پاکی را با مسئولیت‌پذیری، تخصص و بر اساس اصول انسانیت، بی‌طرفی، عدم تبعیض و استقلال ارائه نماید.",

      "از تلاش‌ها و تعهد کارکنان، تیم‌های ساحوی، شرکا، تمویل‌کنندگان و جوامعی که همواره از مأموریت ما حمایت می‌کنند، صمیمانه قدردانی می‌نمایم. با همکاری یکدیگر می‌توانیم در ساختن افغانستانی امن‌تر سهم بگیریم؛ جایی که مردم با عزت و بدون ترس از خطرات قابل پیشگیری مواد انفجاری زندگی کنند.",
    ],

    closing: "از حمایت دوامدار شما از دافا و مأموریت بشردوستانه ما سپاسگزاریم.",

    principle: {
      label: "تعهد ما",
      text: "رفع خطرات، نجات جان انسان‌ها و سرمایه‌گذاری برای آینده‌ای امن‌تر.",
    },

    leadership: "رهبری",
    organizationShort: "دافا",
  },

  // ===================================================
  // PASHTO
  // ===================================================

  ps: {
    director: {
      name: "عبدالوحید نوري",
      position: "رئیس",
      organization: "د افغانستان د ماین پاکۍ اداره (ډافا)",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1000&q=85",
    },

    eyebrow: "د رئیس پیغام",
    title: "په موخه رهبري، په ژمنتیا خدمت",

    introduction:
      "په ډافا کې زموږ فعالیتونه پر یوې ساده خو پیاوړې ژمنې ولاړ دي: د انسانانو د ژوند ژغورل، د خطرونو کمول او له ټولنو سره د خوندي راتلونکي په جوړولو کې مرسته کول.",

    paragraphs: [
      "د هغو ټولنو لپاره چې د ماینونو او د جګړې د چاودېدونکو توکو له پاتې شونو څخه اغېزمنې شوې دي، خوندیتوب یوازې یو هدف نه دی؛ بلکې د بیارغونې، پرمختګ او هیلو بنسټ دی. هره سیمه چې موږ یې خوندي کوو، کورنیو ته دا فرصت برابروي چې په ډاډه زړه ژوند، کار، تګ راتګ او د خپلو ټولنو بیا رغونه وکړي.",

      "زموږ ژمنتیا یوازې د چاودېدونکو توکو تر پاکولو محدوده نه ده. د بشري ماین پاکۍ، د خطرونو د پوهاوي، د ټولنو د ګډون او له خپلو همکارانو سره د نږدې همکارۍ له لارې هڅه کوو چې د اغېزمنو ټولنو اړتیاوې زموږ د فعالیتونو په مرکز کې پاتې شي.",

      "ډافا ژمنه ده چې د بشري ماین پاکۍ خدمتونه په مسؤلانه او مسلکي ډول، د انسانیت، بې‌طرفۍ، ناپېیلتوب او خپلواکۍ د اصولو پر بنسټ وړاندې کړي.",

      "زه د خپلو کارکوونکو، ساحوي ټیمونو، همکارانو، تمویل کوونکو او هغو ټولنو له هڅو او ژمنتیا څخه د زړه له کومې مننه کوم چې زموږ د ماموریت ملاتړ کوي. موږ په ګډه کولای شو د یوه خوندي افغانستان په جوړولو کې ونډه واخلو؛ داسې افغانستان چې خلک پکې په عزت او د چاودېدونکو توکو له مخنیوي وړ خطرونو پرته ژوند وکړي.",
    ],

    closing:
      "د ډافا او زموږ د بشري ماموریت څخه ستاسو د دوامدار ملاتړ له امله مننه.",

    principle: {
      label: "زموږ ژمنتیا",
      text: "د خطرونو له منځه وړل، د انسانانو د ژوند ژغورل او د خوندي راتلونکي لپاره پانګونه.",
    },

    leadership: "رهبري",
    organizationShort: "ډافا",
  },
};

// =====================================================
// DIRECTOR MESSAGE COMPONENT
// =====================================================

export default function DirectorMessage() {
  const shouldReduceMotion = useReducedMotion();
  const [language, setLanguage] = useState(getLanguage);

  // ===================================================
  // LISTEN FOR LANGUAGE CHANGES
  // ===================================================

  useEffect(() => {
    const updateLanguage = () => {
      setLanguage(getLanguage());
    };

    window.addEventListener("languageChanged", updateLanguage);
    window.addEventListener("storage", updateLanguage);

    const observer = new MutationObserver(updateLanguage);

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });

    // Fallback for same-tab localStorage changes
    const interval = window.setInterval(updateLanguage, 300);

    updateLanguage();

    return () => {
      window.removeEventListener("languageChanged", updateLanguage);
      window.removeEventListener("storage", updateLanguage);
      observer.disconnect();
      window.clearInterval(interval);
    };
  }, []);

  // ===================================================
  // LANGUAGE SETTINGS
  // ===================================================

  const isRTL = language === "fa" || language === "ps";
  const direction = isRTL ? "rtl" : "ltr";

  const content = directorMessageData[language] || directorMessageData.en;

  const {
    director,
    eyebrow,
    title,
    introduction,
    paragraphs,
    closing,
    principle,
    leadership,
    organizationShort,
  } = content;

  // ===================================================
  // ANIMATION VARIANTS
  // ===================================================

  const revealUp = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 22,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  const revealLeft = {
    hidden: {
      opacity: 0,
      x: shouldReduceMotion ? 0 : isRTL ? 24 : -24,
    },
    visible: {
      opacity: 1,
      x: 0,
    },
  };

  const revealRight = {
    hidden: {
      opacity: 0,
      x: shouldReduceMotion ? 0 : isRTL ? -24 : 24,
    },
    visible: {
      opacity: 1,
      x: 0,
    },
  };

  const animationTransition = {
    duration: shouldReduceMotion ? 0 : 0.7,
    ease: [0.22, 1, 0.36, 1],
  };

  // ===================================================
  // RENDER
  // ===================================================

  return (
    <section
      dir={direction}
      lang={language}
      aria-labelledby="director-message-heading"
      className="
        relative overflow-hidden bg-white
        pb-16 pt-2
        sm:pb-20 sm:pt-4
        lg:pb-24 lg:pt-6
      "
    >
      {/* BACKGROUND */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -right-40 top-20
          h-96 w-96 rounded-full
          bg-[#0B3D2E]/[0.025] blur-[100px]
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -left-32 bottom-0
          h-80 w-80 rounded-full
          bg-[#F97316]/[0.02] blur-[100px]
        "
      />

      <div
        className="
          relative mx-auto max-w-7xl
          px-5 sm:px-8 lg:px-10 xl:px-12
        "
      >
        {/* SECTION HEADER */}

        <motion.header
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={revealUp}
          transition={animationTransition}
          className={`
            mb-10 max-w-3xl sm:mb-12 lg:mb-14
            ${isRTL ? "text-right" : "text-left"}
          `}
        >
          <div
            className={`
              mb-4 flex items-center gap-3
              ${isRTL ? "flex-row-reverse" : ""}
            `}
          >
            <span className="h-px w-9 bg-[#F97316] sm:w-14" />

            <span
              className="
                text-[11px] font-bold
                tracking-[0.12em] text-[#0A5A42]
                sm:text-xs
              "
            >
              {eyebrow}
            </span>
          </div>

          <h2
            id="director-message-heading"
            className="
              max-w-3xl text-3xl font-black
              leading-[1.35] tracking-[-0.025em]
              text-[#0B3D2E]
              sm:text-4xl md:text-5xl
              lg:text-[3.35rem]
            "
          >
            {title}
          </h2>
        </motion.header>

        {/* MAIN CONTENT */}

        <div
          className="
            grid items-stretch gap-10
            lg:grid-cols-[0.72fr_1.28fr]
            lg:gap-14 xl:gap-16
          "
        >
          {/* DIRECTOR IMAGE */}

          <motion.aside
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={revealLeft}
            transition={animationTransition}
            className="flex h-full"
          >
            <div
              className="
                relative flex h-full w-full
                max-w-sm flex-col lg:max-w-none
              "
            >
              {/* ORANGE FRAME */}

              <div
                aria-hidden="true"
                className={`
                  absolute top-[-12px] z-10
                  h-20 w-20
                  border-t-2 border-[#F97316]
                  ${
                    isRTL
                      ? "right-[-12px] border-r-2"
                      : "left-[-12px] border-l-2"
                  }
                `}
              />

              {/* PORTRAIT */}

              <div
                className="
                  relative min-h-[520px] flex-1
                  overflow-hidden border
                  border-[#0B3D2E]/10 bg-[#F8FBF9]
                  shadow-[0_20px_55px_rgba(11,61,46,0.08)]
                  sm:min-h-[580px] lg:min-h-0
                "
              >
                <img
                  src={director.image}
                  alt={`${director.name}, ${director.position}`}
                  className="
                    absolute inset-0 h-full w-full
                    object-cover object-center
                    transition-transform duration-700
                    hover:scale-[1.015]
                  "
                  loading="lazy"
                />

                <div
                  aria-hidden="true"
                  className="
                    absolute inset-0
                    bg-gradient-to-t
                    from-[#082F24]/85
                    via-[#0B3D2E]/10
                    to-transparent
                  "
                />

                {/* LEADERSHIP LABEL */}

                <div
                  className={`
                    absolute bottom-5
                    border-[#F97316] px-4
                    ${
                      isRTL
                        ? "right-5 border-r-2 text-right"
                        : "left-5 border-l-2 text-left"
                    }
                  `}
                >
                  <span
                    className="
                      block text-[10px] font-bold
                      tracking-[0.15em] text-white/65
                    "
                  >
                    {leadership}
                  </span>

                  <span
                    className="
                      mt-1 block text-sm
                      font-semibold text-white
                    "
                  >
                    {organizationShort}
                  </span>
                </div>
              </div>

              {/* GREEN FRAME */}

              <div
                aria-hidden="true"
                className={`
                  absolute bottom-[-12px]
                  h-16 w-16 border-b-2 border-[#0A5A42]
                  ${
                    isRTL
                      ? "left-[-12px] border-l-2"
                      : "right-[-12px] border-r-2"
                  }
                `}
              />

              {/* DIRECTOR INFORMATION */}

              <div className="mt-6 border-t border-[#0B3D2E]/10 pt-5">
                <p
                  className="
                    text-[10px] font-bold
                    tracking-[0.15em] text-[#F97316]
                    sm:text-xs
                  "
                >
                  {director.position}
                </p>

                <h3
                  className="
                    mt-2 text-2xl font-black
                    tracking-[-0.025em] text-[#0B3D2E]
                    sm:text-3xl
                  "
                >
                  {director.name}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {director.organization}
                </p>
              </div>
            </div>
          </motion.aside>

          {/* DIRECTOR MESSAGE */}

          <motion.article
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={revealRight}
            transition={{
              ...animationTransition,
              delay: shouldReduceMotion ? 0 : 0.08,
            }}
            className={`
              flex h-full flex-col lg:pt-2
              ${isRTL ? "text-right" : "text-left"}
            `}
          >
            {/* QUOTE ICON */}

            <div
              aria-hidden="true"
              className={`
                relative mb-7 flex h-14 w-14
                items-center justify-center
                border border-[#0B3D2E]/10
                bg-[#F8FBF9] text-[#0B3D2E]
                ${isRTL ? "mr-0 ml-auto" : ""}
              `}
            >
              <FaQuoteLeft size={19} />

              <span
                className={`
                  absolute -bottom-1
                  h-4 w-4 bg-[#F97316]
                  ${isRTL ? "-left-1" : "-right-1"}
                `}
              />
            </div>

            {/* INTRODUCTION */}

            <p
              className="
                max-w-3xl text-xl font-bold
                leading-[1.8] tracking-[-0.02em]
                text-[#0B3D2E]
                sm:text-[25px] sm:leading-[1.9]
              "
            >
              {introduction}
            </p>

            {/* DIVIDER */}

            <div
              className={`
                my-7 flex items-center gap-3
                ${isRTL ? "flex-row-reverse" : ""}
              `}
            >
              <span className="h-[3px] w-10 rounded-full bg-[#F97316]" />
              <span className="h-px flex-1 bg-[#0B3D2E]/10" />
            </div>

            {/* MESSAGE PARAGRAPHS */}

            <div className="max-w-3xl space-y-5">
              {paragraphs.map((paragraph, index) => (
                <motion.p
                  key={`${language}-${index}`}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.25 }}
                  variants={revealUp}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.55,
                    delay: shouldReduceMotion ? 0 : index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="
                    text-[15px] leading-[1.9]
                    text-slate-600
                    sm:text-base sm:leading-[2]
                  "
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* CLOSING MESSAGE */}

            <div
              className={`
                mt-8 border-[#F97316]
                bg-[#F8FBF9] px-5 py-4
                sm:px-6 sm:py-5
                ${isRTL ? "border-r-[3px]" : "border-l-[3px]"}
              `}
            >
              <p
                className="
                  text-sm font-semibold
                  leading-[1.9] text-[#0B3D2E]
                  sm:text-base sm:leading-[2]
                "
              >
                {closing}
              </p>
            </div>

            <div className="flex-1" />
          </motion.article>
        </div>

        {/* OUR COMMITMENT */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={revealUp}
          transition={{
            ...animationTransition,
            delay: shouldReduceMotion ? 0 : 0.08,
          }}
          className="
            mt-12 border-t border-[#0B3D2E]/10
            pt-7 sm:mt-14 sm:pt-8
          "
        >
          <div
            className={`
              flex flex-col gap-5
              sm:flex-row sm:items-center
              sm:justify-between
              ${isRTL ? "sm:flex-row-reverse" : ""}
            `}
          >
            <div
              className={`
                max-w-3xl
                ${isRTL ? "text-right" : "text-left"}
              `}
            >
              <p
                className="
                  text-[10px] font-bold
                  tracking-[0.15em] text-[#F97316]
                  sm:text-xs
                "
              >
                {principle.label}
              </p>

              <p
                className="
                  mt-2 text-lg font-bold
                  leading-[1.8] tracking-[-0.01em]
                  text-[#0B3D2E]
                  sm:text-xl sm:leading-[1.9]
                "
              >
                {principle.text}
              </p>
            </div>

            {/* DIRECTION INDICATOR */}

            <motion.div
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : {
                      x: isRTL ? -4 : 4,
                      scale: 1.05,
                    }
              }
              transition={{ duration: 0.25 }}
              aria-hidden="true"
              className="
                flex h-12 w-12 shrink-0
                items-center justify-center
                rounded-full bg-[#0B3D2E] text-white
              "
            >
              <FaArrowRight size={13} className={isRTL ? "rotate-180" : ""} />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
