import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  FaBullseye,
  FaEye,
  FaHeart,
  FaBalanceScale,
  FaHandshake,
  FaCheck,
  FaArrowRight,
} from "react-icons/fa";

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
// MISSION • VISION • VALUES TRANSLATIONS
// =====================================================

const missionVisionData = {
  // ===================================================
  // ENGLISH
  // ===================================================

  en: {
    sectionLabel: "What Guides Us",
    heading: "Our Vision, Mission, Values &",
    headingHighlight: "Call to Action",

    description:
      "Our work is guided by humanitarian principles, a commitment to safety, and a responsibility to the communities we serve.",

    vision: {
      icon: FaEye,
      title: "Our Vision",
      label: "Our Future",

      statement:
        "Working towards a hazards-free Afghanistan, where every individual lives free from preventable landmine/ERW hazards to build resilient communities that prioritize safety.",

      description:
        "As a member signatory of the National Mine Action Strategy of Afghanistan (NMAS), DAFA is committed in achieving this vision. The path to a landmine- and explosive remnants-free Afghanistan hinges on addressing the highest-priority areas. With our deep ties to local communities, effective liaison and strong presence in high-risk regions, DAFA is dedicated to confronting these challenges head-on. By adapting our approach to each regional specific needs, we ensure the safety and security of affected communities while empowering them to reclaim their future.",
    },

    mission: {
      icon: FaBullseye,
      title: "Our Mission",
      label: "Our Purpose",

      statement: "Removing hazards, saving lives, investing in safer futures.",

      description:
        "At DAFA, our mission is to identify and eliminate life-threatening landmine and explosive hazards, creating safer environments for communities countrywide. Through quick response, innovative approach and priority-based planning, we are dedicated to saving lives and limbs, reducing risks and empowering every member of Afghan communities to thrive in safety and dignity.",
    },

    values: {
      icon: FaHeart,
      title: "Our Values",

      statement: "Humanity, Neutrality, Impartiality and Independence.",

      description:
        "Our values are grounded in the humanitarian principles of the United Nations, including humanity, neutrality, impartiality and independence. We serve to save and protect lives of all communities impacted by Landmine/and ERW throughout Afghanistan. Delivering demining services solely on need without discrimination in an unbiased manner. Acting autonomously, we address the human suffering posed by hazardous devices in an ethical and equitable manner, guided by compassion and respect for all.",

      principles: [
        { icon: FaHeart, title: "Humanity" },
        { icon: FaBalanceScale, title: "Neutrality" },
        { icon: FaBalanceScale, title: "Impartiality" },
        { icon: FaHandshake, title: "Independence" },
      ],
    },

    callToAction: {
      eyebrow: "Join Our Humanitarian Mission",
      title: "Together, We Can Build a Safer Afghanistan",

      description:
        "Join our humanitarian mission to save lives and restore hope in the people of Afghanistan. You may support us through advocacy, collaborative partnership and funding high priority call for mine action in reducing human sufferings. Together, we can transform unsafe lands into safe, shaping a future that ensures safety, dignity and well-being of millions of Afghans, and generations to come.",
    },

    organizationShort: "DAFA",
    humanitarianAction: "Humanitarian Action",

    footer:
      "Guided by internationally recognized humanitarian principles, DAFA remains committed to serving communities with dignity, responsibility, and respect.",
  },

  // ===================================================
  // DARI
  // ===================================================

  fa: {
    sectionLabel: "اصول راهنمای ما",
    heading: "چشم‌انداز، مأموریت، ارزش‌ها و",
    headingHighlight: "دعوت به همکاری",

    description:
      "فعالیت‌های ما بر اساس اصول بشردوستانه، تعهد به امنیت و مسئولیت‌پذیری در برابر جوامعی که به آن‌ها خدمت می‌کنیم، هدایت می‌شود.",

    vision: {
      icon: FaEye,
      title: "چشم‌انداز ما",
      label: "آینده ما",

      statement:
        "تلاش برای افغانستان عاری از خطرات ماین و مواد انفجاری باقی‌مانده از جنگ، جایی که هر فرد بدون تهدید این خطرات قابل پیشگیری زندگی کند و جوامعی مقاوم و متعهد به امنیت شکل بگیرند.",

      description:
        "دافا به‌عنوان یکی از امضاکنندگان استراتیژی ملی ماین‌پاکی افغانستان (NMAS)، برای تحقق این چشم‌انداز متعهد است. رسیدن به افغانستان عاری از ماین و بقایای مواد انفجاری جنگ، مستلزم رسیدگی به مناطق دارای اولویت بلند است. دافا با داشتن روابط نزدیک با جوامع محلی، هماهنگی مؤثر و حضور گسترده در مناطق پرخطر، برای مقابله با این چالش‌ها تلاش می‌کند. با در نظر گرفتن نیازهای خاص هر منطقه، ما امنیت جوامع آسیب‌دیده را تأمین کرده و آن‌ها را برای ساختن آینده‌ای بهتر توانمند می‌سازیم.",
    },

    mission: {
      icon: FaBullseye,
      title: "مأموریت ما",
      label: "هدف ما",

      statement:
        "رفع خطرات، نجات جان انسان‌ها و سرمایه‌گذاری برای آینده‌ای امن‌تر.",

      description:
        "مأموریت دافا شناسایی و از بین بردن ماین‌ها و مواد انفجاری خطرناک برای زندگی انسان‌ها و ایجاد محیطی امن‌تر برای جوامع در سراسر کشور است. از طریق پاسخ‌دهی سریع، روش‌های نوآورانه و برنامه‌ریزی بر اساس اولویت‌ها، ما متعهد به نجات جان و اعضای بدن انسان‌ها، کاهش خطرات و توانمندسازی مردم افغانستان برای زندگی در محیطی امن و باعزت هستیم.",
    },

    values: {
      icon: FaHeart,
      title: "ارزش‌های ما",

      statement: "انسانیت، بی‌طرفی، عدم تبعیض و استقلال.",

      description:
        "ارزش‌های ما بر اصول بشردوستانه سازمان ملل متحد، شامل انسانیت، بی‌طرفی، عدم تبعیض و استقلال استوار است. ما برای نجات و حفاظت از جان تمام جوامعی که در سراسر افغانستان از ماین‌ها و بقایای مواد انفجاری جنگ متأثر شده‌اند، فعالیت می‌کنیم. خدمات ماین‌پاکی را تنها بر اساس نیاز و بدون هیچ‌گونه تبعیض ارائه می‌نماییم. با حفظ استقلال در فعالیت‌ها، برای کاهش رنج انسانی ناشی از مواد انفجاری خطرناک، با مسئولیت‌پذیری، عدالت، دلسوزی و احترام به همه تلاش می‌کنیم.",

      principles: [
        { icon: FaHeart, title: "انسانیت" },
        { icon: FaBalanceScale, title: "بی‌طرفی" },
        { icon: FaBalanceScale, title: "عدم تبعیض" },
        { icon: FaHandshake, title: "استقلال" },
      ],
    },

    callToAction: {
      eyebrow: "به مأموریت بشردوستانه ما بپیوندید",
      title: "با هم می‌توانیم افغانستانی امن‌تر بسازیم",

      description:
        "به مأموریت بشردوستانه ما برای نجات جان انسان‌ها و بازگرداندن امید به مردم افغانستان بپیوندید. شما می‌توانید از طریق آگاهی‌دهی، همکاری مشترک و تأمین مالی فعالیت‌های دارای اولویت ماین‌پاکی، در کاهش رنج انسان‌ها سهم بگیرید. با همکاری یکدیگر می‌توانیم زمین‌های ناامن را به مناطق امن تبدیل کنیم و آینده‌ای را بسازیم که امنیت، عزت و رفاه میلیون‌ها افغان و نسل‌های آینده را تضمین نماید.",
    },

    organizationShort: "دافا",
    humanitarianAction: "فعالیت‌های بشردوستانه",

    footer:
      "دافا با پیروی از اصول شناخته‌شده بین‌المللی بشردوستانه، متعهد به خدمت‌رسانی به جوامع با عزت، مسئولیت‌پذیری و احترام است.",
  },

  // ===================================================
  // PASHTO
  // ===================================================

  ps: {
    sectionLabel: "زموږ لارښوونکي اصول",
    heading: "زموږ لیدلوری، رسالت، ارزښتونه او",
    headingHighlight: "د همکارۍ بلنه",

    description:
      "زموږ فعالیتونه د بشري اصولو، خوندیتوب ته د ژمنتیا او هغو ټولنو پر وړاندې د مسؤلیت له مخې لارښوونه کېږي چې موږ ورته خدمت کوو.",

    vision: {
      icon: FaEye,
      title: "زموږ لیدلوری",
      label: "زموږ راتلونکی",

      statement:
        "د داسې افغانستان لپاره هڅې چې د ماینونو او د جګړې د چاودېدونکو توکو له پاتې شونو څخه پاک وي؛ چې هر وګړی پکې د مخنیوي وړ دغو خطرونو پرته ژوند وکړي او خوندي او پیاوړې ټولنې رامنځته شي.",

      description:
        "ډافا د افغانستان د ماین پاکۍ د ملي ستراتیژۍ (NMAS) د لاسلیک کوونکې غړې په توګه د دې لیدلوري د ترلاسه کولو لپاره ژمنه ده. د ماینونو او د جګړې د چاودېدونکو توکو له پاتې شونو څخه د افغانستان پاکول د لوړ لومړیتوب لرونکو سیمو ته پاملرنې ته اړتیا لري. له سیمه‌ییزو ټولنو سره د خپلو نږدې اړیکو، اغېزمنې همغږۍ او په لوړ خطر لرونکو سیمو کې د پیاوړي حضور له لارې، ډافا د دې ننګونو د حل لپاره هڅې کوي. د هرې سیمې د ځانګړو اړتیاوو په پام کې نیولو سره، موږ د اغېزمنو ټولنو خوندیتوب تضمینوو او هغوی د خپل راتلونکي د جوړولو لپاره پیاوړي کوو.",
    },

    mission: {
      icon: FaBullseye,
      title: "زموږ رسالت",
      label: "زموږ موخه",

      statement:
        "د خطرونو له منځه وړل، د انسانانو د ژوند ژغورل او د خوندي راتلونکي لپاره پانګونه.",

      description:
        "په ډافا کې زموږ رسالت د ماینونو او هغو چاودېدونکو توکو پېژندل او له منځه وړل دي چې د انسانانو ژوند ګواښي، څو د هېواد په کچه د ټولنو لپاره خوندي چاپېریال رامنځته کړو. د چټک غبرګون، نوښتګرو لارو چارو او د لومړیتوبونو پر بنسټ د پلان جوړونې له لارې، موږ د انسانانو د ژوند او غړو ژغورلو، د خطرونو کمولو او د افغان ټولنو د خلکو د خوندي او باعزته ژوند لپاره ژمن یو.",
    },

    values: {
      icon: FaHeart,
      title: "زموږ ارزښتونه",

      statement: "انسانیت، بې‌طرفي، ناپېیلتوب او خپلواکي.",

      description:
        "زموږ ارزښتونه د ملګرو ملتونو پر بشري اصولو، لکه انسانیت، بې‌طرفۍ، ناپېیلتوب او خپلواکۍ ولاړ دي. موږ په ټول افغانستان کې د هغو ټولنو د خلکو د ژوند ژغورلو او ساتنې لپاره کار کوو چې د ماینونو او د جګړې د چاودېدونکو توکو له پاتې شونو څخه اغېزمن شوي دي. د ماین پاکۍ خدمتونه یوازې د اړتیا پر بنسټ او له هر ډول تبعیض پرته وړاندې کوو. د خپلې خپلواکۍ په ساتلو سره، د خطرناکو چاودېدونکو توکو له امله د انسانانو د کړاوونو د کمولو لپاره په اخلاقي، عادلانه او د ټولو په درناوي کار کوو.",

      principles: [
        { icon: FaHeart, title: "انسانیت" },
        { icon: FaBalanceScale, title: "بې‌طرفي" },
        { icon: FaBalanceScale, title: "ناپېیلتوب" },
        { icon: FaHandshake, title: "خپلواکي" },
      ],
    },

    callToAction: {
      eyebrow: "زموږ له بشري ماموریت سره یوځای شئ",
      title: "په ګډه کولای شو یو خوندي افغانستان جوړ کړو",

      description:
        "زموږ له بشري ماموریت سره یوځای شئ، څو د انسانانو ژوند وژغورو او د افغانستان خلکو ته هیله بېرته ور وګرځوو. تاسو کولای شئ د عامه پوهاوي، ګډو همکاریو او د ماین پاکۍ د لوړ لومړیتوب لرونکو فعالیتونو د تمویل له لارې د خلکو د کړاوونو په کمولو کې ونډه واخلئ. په ګډه کولای شو ناامنې ځمکې په خوندي سیمو بدلې کړو او داسې راتلونکی جوړ کړو چې د میلیونونو افغانانو او راتلونکو نسلونو خوندیتوب، عزت او هوساینه تضمین کړي.",
    },

    organizationShort: "ډافا",
    humanitarianAction: "بشري فعالیتونه",

    footer:
      "ډافا د نړیوالو منل شویو بشري اصولو له مخې ژمن دی چې ټولنو ته په عزت، مسؤلیت او درناوي خدمت وکړي.",
  },
};

// =====================================================
// REUSABLE PHILOSOPHY CARD
// =====================================================

function PremiumPhilosophyCard({
  data,
  number,
  accent,
  organizationShort,
  humanitarianAction,
  isRTL,
  shouldReduceMotion,
}) {
  const Icon = data.icon;

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.75,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={shouldReduceMotion ? undefined : { y: -5 }}
      className="
        group relative overflow-hidden
        border border-[#0B3D2E]/10 bg-white
        transition-all duration-500
        hover:border-[#0B3D2E]/20
        hover:shadow-[0_24px_60px_rgba(11,61,46,0.09)]
      "
    >
      {/* TOP ACCENT */}

      <div
        aria-hidden="true"
        className="absolute left-0 right-0 top-0 h-1"
        style={{ backgroundColor: accent }}
      />

      <div className="relative p-7 sm:p-9 lg:p-10">
        {/* BACKGROUND NUMBER */}

        <div
          aria-hidden="true"
          className={`
            pointer-events-none absolute -top-7
            select-none text-[150px] font-black
            leading-none tracking-[-0.08em]
            text-[#0B3D2E]/[0.035] sm:text-[175px]
            ${isRTL ? "-left-2" : "-right-2"}
          `}
        >
          {number}
        </div>

        {/* HEADER */}

        <div
          className={`
            relative flex items-start justify-between gap-5
            ${isRTL ? "flex-row-reverse" : ""}
          `}
        >
          <div
            className={`
              flex items-start gap-4
              ${isRTL ? "flex-row-reverse text-right" : ""}
            `}
          >
            <div
              className="
                flex h-12 w-12 shrink-0 items-center
                justify-center rounded-xl
                border border-[#0B3D2E]/10
                bg-[#F8FBF9] text-[#0B3D2E]
                transition-all duration-300
                group-hover:border-[#F97316]/30
                group-hover:bg-[#F97316]
                group-hover:text-white
              "
            >
              <Icon aria-hidden="true" className="text-lg" />
            </div>

            <div>
              <span
                className="
                  block text-[10px] font-bold
                  tracking-[0.12em] text-[#F97316]
                  sm:text-xs
                "
              >
                {data.label}
              </span>

              <h3
                className="
                  mt-1 text-2xl font-black leading-tight
                  tracking-[-0.03em] text-[#0B3D2E]
                  sm:text-3xl
                "
              >
                {data.title}
              </h3>
            </div>
          </div>

          <span
            className="
              hidden text-[11px] font-black
              tracking-[0.15em] text-[#0B3D2E]/25
              sm:block
            "
          >
            {number}
          </span>
        </div>

        {/* EDITORIAL DIVIDER */}

        <div
          className={`
            relative my-8 flex items-center gap-3
            ${isRTL ? "flex-row-reverse" : ""}
          `}
        >
          <span
            className="
              h-[3px] w-9 rounded-full bg-[#F97316]
              transition-all duration-500
              group-hover:w-14
            "
          />

          <span className="h-px flex-1 bg-[#0B3D2E]/10" />
        </div>

        {/* STATEMENT */}

        <p
          className="
            relative max-w-xl text-xl font-bold
            leading-[1.8] tracking-[-0.02em]
            text-[#0B3D2E]
            sm:text-[22px] sm:leading-[1.9]
          "
        >
          {data.statement}
        </p>

        {/* DESCRIPTION */}

        <p
          className="
            mt-5 max-w-xl text-[15px]
            leading-[1.9] text-slate-600
            sm:text-base sm:leading-[2]
          "
        >
          {data.description}
        </p>

        {/* BOTTOM META */}

        <div
          className={`
            mt-8 flex flex-wrap items-center gap-x-4 gap-y-2
            border-t border-[#0B3D2E]/10 pt-5
            ${isRTL ? "flex-row-reverse" : ""}
          `}
        >
          <span
            className="
              text-[10px] font-bold
              tracking-[0.12em] text-[#0B3D2E]/50
            "
          >
            {organizationShort}
          </span>

          <span className="h-1 w-1 rounded-full bg-[#F97316]" />

          <span
            className="
              text-[10px] font-bold
              tracking-[0.12em] text-[#0B3D2E]/50
            "
          >
            {humanitarianAction}
          </span>
        </div>
      </div>
    </motion.article>
  );
}

// =====================================================
// MAIN COMPONENT
// =====================================================

const MissionVisionValues = () => {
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

  const content = missionVisionData[language] || missionVisionData.en;

  const {
    sectionLabel,
    heading,
    headingHighlight,
    description,
    vision,
    mission,
    values,
    callToAction,
    organizationShort,
    humanitarianAction,
    footer,
  } = content;

  // ===================================================
  // SHARED ANIMATION
  // ===================================================

  const revealUp = {
    initial: shouldReduceMotion ? false : { opacity: 0, y: 25 },
    whileInView: shouldReduceMotion ? undefined : { opacity: 1, y: 0 },
    viewport: {
      once: true,
      amount: 0.2,
    },
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  };

  // ===================================================
  // RENDER
  // ===================================================

  return (
    <section
      id="mission-vision-values"
      dir={direction}
      lang={language}
      className="
        relative overflow-hidden bg-[#F8FBF9]
        pb-16 pt-2 sm:pb-20 sm:pt-4
        lg:pb-24 lg:pt-6
      "
    >
      {/* BACKGROUND DECORATION */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -left-40 top-0
          h-96 w-96 rounded-full
          bg-[#0B3D2E]/[0.025] blur-[100px]
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -right-40 bottom-0
          h-96 w-96 rounded-full
          bg-[#F97316]/[0.025] blur-[100px]
        "
      />

      <div
        className="
          relative mx-auto max-w-7xl px-5
          sm:px-8 lg:px-10 xl:px-12
        "
      >
        {/* =================================================
            SECTION INTRO
        ================================================= */}

        <motion.div
          {...revealUp}
          className="
            mx-auto mb-10 max-w-3xl
            text-center sm:mb-12
          "
        >
          {/* LABEL */}

          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-9 bg-[#F97316] sm:w-14" />

            <span
              className="
                text-[11px] font-bold
                tracking-[0.12em] text-[#0A5A42]
                sm:text-xs
              "
            >
              {sectionLabel}
            </span>

            <span className="h-px w-9 bg-[#F97316] sm:w-14" />
          </div>

          {/* HEADING */}

          <h2
            className="
              text-3xl font-black
              leading-[1.35] tracking-[-0.035em]
              text-[#0B3D2E]
              sm:text-4xl lg:text-[3.25rem]
            "
          >
            {heading} <span className="text-[#F97316]">{headingHighlight}</span>
          </h2>

          {/* DESCRIPTION */}

          <p
            className="
              mx-auto mt-5 max-w-2xl
              text-[15px] leading-[1.9]
              text-slate-600
              sm:text-lg sm:leading-8
            "
          >
            {description}
          </p>
        </motion.div>

        {/* =================================================
            MISSION + VISION
        ================================================= */}

        <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
          <PremiumPhilosophyCard
            data={mission}
            number="01"
            accent="#0B3D2E"
            organizationShort={organizationShort}
            humanitarianAction={humanitarianAction}
            isRTL={isRTL}
            shouldReduceMotion={shouldReduceMotion}
          />

          <PremiumPhilosophyCard
            data={vision}
            number="02"
            accent="#0A5A42"
            organizationShort={organizationShort}
            humanitarianAction={humanitarianAction}
            isRTL={isRTL}
            shouldReduceMotion={shouldReduceMotion}
          />
        </div>

        {/* =================================================
            VALUES
        ================================================= */}

        <motion.div
          {...revealUp}
          className="
            mt-6 overflow-hidden border
            border-[#0B3D2E]/10 bg-white
            shadow-[0_18px_50px_rgba(11,61,46,0.06)]
          "
        >
          <div className="grid lg:grid-cols-[0.82fr_1.18fr]">
            {/* VALUES INTRO */}

            <div
              className="
                relative overflow-hidden
                bg-[#0B3D2E] p-8 text-white
                sm:p-10 lg:p-12
              "
            >
              {/* DECORATIVE RINGS */}

              <div
                className={`
                  pointer-events-none absolute -top-24
                  h-56 w-56 rounded-full border border-white/10
                  ${isRTL ? "-left-24" : "-right-24"}
                `}
              />

              <div
                className={`
                  pointer-events-none absolute -bottom-28
                  h-64 w-64 rounded-full border border-white/10
                  ${isRTL ? "-right-24" : "-left-24"}
                `}
              />

              <div
                className={`
                  relative
                  ${isRTL ? "text-right" : "text-left"}
                `}
              >
                {/* ICON */}

                <div
                  className={`
                    mb-9 flex h-12 w-12 items-center
                    justify-center rounded-xl border
                    border-white/10 bg-white/[0.07]
                    ${isRTL ? "mr-auto ml-0" : ""}
                  `}
                >
                  <FaHeart className="text-lg text-[#F97316]" />
                </div>

                {/* NUMBER */}

                <span
                  className="
                    mb-3 block text-[10px] font-bold
                    tracking-[0.22em] text-white/40
                  "
                >
                  03
                </span>

                {/* TITLE */}

                <h3
                  className="
                    text-3xl font-black
                    leading-[1.4] tracking-[-0.035em]
                    sm:text-4xl
                  "
                >
                  {values.title}
                </h3>

                <div
                  className={`
                    mt-6 h-[3px] w-12
                    rounded-full bg-[#F97316]
                    ${isRTL ? "mr-auto ml-0" : ""}
                  `}
                />

                {/* STATEMENT */}

                <p
                  className="
                    mt-6 max-w-lg text-lg font-medium
                    leading-[1.9] text-white/85
                  "
                >
                  {values.statement}
                </p>
              </div>
            </div>

            {/* VALUES CONTENT */}

            <div
              className={`
                p-8 sm:p-10 lg:p-12
                ${isRTL ? "text-right" : "text-left"}
              `}
            >
              <p
                className="
                  max-w-2xl text-[15px]
                  leading-[1.9] text-slate-600
                  sm:text-base sm:leading-[2]
                "
              >
                {values.description}
              </p>

              {/* HUMANITARIAN PRINCIPLES */}

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {values.principles.map((principle, index) => {
                  const PrincipleIcon = principle.icon;

                  return (
                    <motion.div
                      key={`${language}-${principle.title}`}
                      initial={
                        shouldReduceMotion
                          ? false
                          : { opacity: 0, x: isRTL ? -15 : 15 }
                      }
                      whileInView={
                        shouldReduceMotion ? undefined : { opacity: 1, x: 0 }
                      }
                      viewport={{
                        once: true,
                        amount: 0.5,
                      }}
                      transition={{
                        duration: 0.5,
                        delay: shouldReduceMotion ? 0 : index * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`
                        group flex items-center gap-4
                        border border-[#0B3D2E]/10
                        bg-[#F8FBF9] p-4
                        transition-all duration-300
                        hover:border-[#F97316]/30
                        hover:bg-white
                        hover:shadow-[0_8px_24px_rgba(11,61,46,0.06)]
                        ${isRTL ? "flex-row-reverse text-right" : ""}
                      `}
                    >
                      {/* ICON */}

                      <div
                        className="
                          flex h-10 w-10 shrink-0
                          items-center justify-center
                          rounded-lg bg-[#0B3D2E]/[0.07]
                          text-[#0B3D2E]
                          transition-all duration-300
                          group-hover:bg-[#F97316]
                          group-hover:text-white
                        "
                      >
                        <PrincipleIcon aria-hidden="true" className="text-sm" />
                      </div>

                      {/* TITLE */}

                      <span
                        className="
                          text-sm font-bold text-[#0B3D2E]
                        "
                      >
                        {principle.title}
                      </span>

                      {/* CHECK */}

                      <FaCheck
                        aria-hidden="true"
                        className={`
                          text-xs text-[#F97316]
                          ${isRTL ? "mr-auto" : "ml-auto"}
                        `}
                      />
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>

        {/* =================================================
            CALL TO ACTION
        ================================================= */}

        <motion.div
          {...revealUp}
          className="
            relative mt-6 overflow-hidden
            bg-[#0B3D2E] px-7 py-9
            sm:px-10 sm:py-11
            lg:px-14 lg:py-12
          "
        >
          {/* DECORATIVE RINGS */}

          <div
            className="
              pointer-events-none absolute -right-24 -top-24
              h-64 w-64 rounded-full
              border border-white/10
            "
          />

          <div
            className="
              pointer-events-none absolute -bottom-32 -left-20
              h-72 w-72 rounded-full
              border border-white/10
            "
          />

          <div
            className={`
              relative flex flex-col gap-8
              lg:flex-row lg:items-center
              lg:justify-between
              ${isRTL ? "lg:flex-row-reverse" : ""}
            `}
          >
            {/* CTA CONTENT */}

            <div
              className={`
                max-w-4xl
                ${isRTL ? "text-right" : "text-left"}
              `}
            >
              <span
                className="
                  mb-3 block text-[10px] font-bold
                  tracking-[0.15em] text-[#F97316]
                  sm:text-xs
                "
              >
                {callToAction.eyebrow}
              </span>

              <h3
                className="
                  text-3xl font-black
                  leading-[1.35] tracking-[-0.035em]
                  text-white
                  sm:text-4xl lg:text-[2.75rem]
                "
              >
                {callToAction.title}
              </h3>

              <p
                className="
                  mt-5 max-w-3xl text-[15px]
                  leading-[1.9] text-white/70
                  sm:text-lg sm:leading-[2]
                "
              >
                {callToAction.description}
              </p>
            </div>

            {/* ARROW */}

            <motion.div
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : {
                      scale: 1.07,
                      x: isRTL ? -5 : 5,
                    }
              }
              transition={{ duration: 0.25 }}
              aria-hidden="true"
              className="
                flex h-14 w-14 shrink-0
                items-center justify-center
                rounded-full bg-[#F97316]
                text-white shadow-lg
                sm:h-16 sm:w-16
              "
            >
              <FaArrowRight
                className={`text-sm ${isRTL ? "rotate-180" : ""}`}
              />
            </motion.div>
          </div>
        </motion.div>

        {/* =================================================
            HUMANITARIAN PRINCIPLES FOOTER
        ================================================= */}

        <p
          className="
            mx-auto mt-8 max-w-3xl
            text-center text-xs leading-7
            text-slate-400
          "
        >
          {footer}
        </p>
      </div>
    </section>
  );
};

export default MissionVisionValues;
