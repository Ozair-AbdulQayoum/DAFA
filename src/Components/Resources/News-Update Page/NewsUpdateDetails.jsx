import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import {
  FaArrowLeft,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaArrowRight,
  FaHandshake,
  FaUsers,
} from "react-icons/fa";

// =========================================================
// NEWS DETAILS DATA - ENGLISH
// =========================================================

const newsDetailsData = {
  "dafa-mou-signing": {
    category: "Partnerships",

    title: "DAFA Strengthens Humanitarian Partnerships Through New MOU",

    date: "December 20, 2025",

    location: "Kabul, Afghanistan",

    image: "/images/news-mou.jpg",

    gallery: [
      "/images/news-mou.jpg",
      "/images/news-mou-2.jpg",
      "/images/news-mou-3.jpg",
      "/images/news-mou-4.jpg",
    ],

    intro:
      "DAFA has strengthened its commitment to humanitarian mine action through the signing of a new Memorandum of Understanding with a strategic partner.",

    articleTitle: "Strengthening Cooperation for Safer Communities",

    paragraphs: [
      "The agreement represents an important step toward strengthening cooperation and supporting humanitarian efforts aimed at reducing the impact of explosive hazards on communities across Afghanistan.",

      "During the signing ceremony, representatives from both organizations discussed opportunities for collaboration, technical cooperation, knowledge sharing, and improved support for communities affected by explosive hazards.",

      "The partnership will help create stronger coordination between humanitarian organizations and contribute to more effective mine-action activities in affected areas.",
    ],

    highlights: [
      {
        icon: FaHandshake,
        title: "Partnership",
        text: "Strengthening cooperation between humanitarian organizations.",
      },
      {
        icon: FaUsers,
        title: "Community Focus",
        text: "Supporting safer communities affected by explosive hazards.",
      },
      {
        icon: FaCalendarAlt,
        title: "New Commitment",
        text: "Creating opportunities for continued humanitarian cooperation.",
      },
    ],

    closing:
      "DAFA remains committed to building meaningful partnerships that support humanitarian mine action and contribute to safer and more resilient communities across Afghanistan.",
  },

  "dafa-community-meeting": {
    category: "Meetings",

    title: "DAFA Holds Community Meeting to Strengthen Local Engagement",

    date: "December 18, 2025",

    location: "Kabul, Afghanistan",

    image: "/images/news-meeting.jpg",

    gallery: [
      "/images/news-meeting.jpg",
      "/images/news-meeting-2.jpg",
      "/images/news-meeting-3.jpg",
    ],

    intro:
      "DAFA representatives met with community members to discuss humanitarian mine action activities, safety concerns, and local priorities.",

    articleTitle: "Working Together With Local Communities",

    paragraphs: [
      "Community engagement is an important part of humanitarian mine action. DAFA works closely with local communities to understand their concerns and priorities.",

      "During the meeting, community representatives shared information about areas affected by explosive hazards and discussed safety concerns facing families.",

      "The discussion helped strengthen communication between DAFA teams and local communities while supporting safer and more effective humanitarian activities.",
    ],

    highlights: [
      {
        icon: FaUsers,
        title: "Community Engagement",
        text: "Working directly with communities to understand local priorities.",
      },
      {
        icon: FaHandshake,
        title: "Local Cooperation",
        text: "Building stronger relationships with community representatives.",
      },
      {
        icon: FaCalendarAlt,
        title: "Field Activity",
        text: "Supporting ongoing humanitarian mine-action activities.",
      },
    ],

    closing:
      "DAFA continues to place communities at the center of its humanitarian mine-action work and remains committed to listening to local needs.",
  },
};

// =========================================================
// DARI NEWS TRANSLATIONS
// =========================================================

const newsTranslations = {
  fa: {
    "dafa-mou-signing": {
      category: "همکاری‌ها",

      title:
        "DAFA با امضای تفاهم‌نامه جدید، همکاری‌های بشردوستانه را تقویت می‌کند",

      date: "۲۰ دسامبر ۲۰۲۵",

      location: "کابل، افغانستان",

      intro:
        "مؤسسه ماین‌پاکی برای افغانستان (DAFA) با امضای یک تفاهم‌نامه جدید با یکی از شرکای راهبردی خود، تعهدش را به فعالیت‌های بشردوستانه ماین‌پاکی تقویت کرده است.",

      articleTitle: "تقویت همکاری‌ها برای ایجاد جوامع مصون‌تر",

      paragraphs: [
        "این توافق‌نامه گام مهمی در راستای تقویت همکاری‌ها و حمایت از تلاش‌های بشردوستانه به شمار می‌رود که هدف آن کاهش تأثیر مواد انفجاری بر جوامع در سراسر افغانستان است.",

        "در جریان مراسم امضای تفاهم‌نامه، نمایندگان هر دو سازمان درباره فرصت‌های همکاری، همکاری‌های تخنیکی، تبادل دانش و حمایت بهتر از جوامع آسیب‌دیده از مواد انفجاری گفتگو کردند.",

        "این همکاری به هماهنگی بهتر میان سازمان‌های بشردوستانه کمک کرده و زمینه اجرای مؤثرتر فعالیت‌های ماین‌پاکی را در مناطق آسیب‌دیده فراهم می‌سازد.",
      ],

      highlights: [
        {
          title: "همکاری و مشارکت",
          text: "تقویت همکاری میان سازمان‌های بشردوستانه.",
        },
        {
          title: "تمرکز بر جوامع",
          text: "حمایت از جوامعی که در معرض خطر مواد انفجاری قرار دارند.",
        },
        {
          title: "تعهد جدید",
          text: "فراهم‌سازی فرصت‌های بیشتر برای تداوم همکاری‌های بشردوستانه.",
        },
      ],

      closing:
        "DAFA همچنان متعهد به ایجاد همکاری‌های مؤثر است که از فعالیت‌های بشردوستانه ماین‌پاکی حمایت کرده و به ایجاد جوامع مصون‌تر و مقاوم‌تر در سراسر افغانستان کمک می‌کند.",
    },

    "dafa-community-meeting": {
      category: "نشست‌ها",

      title:
        "DAFA برای تقویت مشارکت محلی، نشست مشورتی با اعضای جامعه برگزار کرد",

      date: "۱۸ دسامبر ۲۰۲۵",

      location: "کابل، افغانستان",

      intro:
        "نمایندگان DAFA با اعضای جامعه دیدار کردند تا درباره فعالیت‌های بشردوستانه ماین‌پاکی، نگرانی‌های امنیتی و اولویت‌های محلی گفتگو کنند.",

      articleTitle: "همکاری مشترک با جوامع محلی",

      paragraphs: [
        "مشارکت جوامع محلی بخش مهمی از فعالیت‌های بشردوستانه ماین‌پاکی است. DAFA برای شناخت نگرانی‌ها و اولویت‌های مردم، از نزدیک با جوامع محلی همکاری می‌کند.",

        "در جریان این نشست، نمایندگان جامعه درباره مناطق آسیب‌دیده از مواد انفجاری معلومات ارائه کرده و نگرانی‌های امنیتی خانواده‌ها را مطرح کردند.",

        "این گفتگو به تقویت ارتباط میان تیم‌های DAFA و جوامع محلی کمک کرد و زمینه حمایت از فعالیت‌های بشردوستانه مصون‌تر و مؤثرتر را فراهم ساخت.",
      ],

      highlights: [
        {
          title: "مشارکت جامعه",
          text: "همکاری مستقیم با جوامع برای شناخت اولویت‌های محلی.",
        },
        {
          title: "همکاری محلی",
          text: "ایجاد روابط قوی‌تر با نمایندگان جوامع محلی.",
        },
        {
          title: "فعالیت ساحوی",
          text: "حمایت از فعالیت‌های جاری بشردوستانه ماین‌پاکی.",
        },
      ],

      closing:
        "DAFA همچنان جوامع محلی را در محور فعالیت‌های بشردوستانه ماین‌پاکی خود قرار داده و به شنیدن نیازها و خواسته‌های مردم متعهد است.",
    },
  },

  // =======================================================
  // PASHTO NEWS TRANSLATIONS
  // =======================================================

  ps: {
    "dafa-mou-signing": {
      category: "همکارۍ",

      title: "DAFA د نوي هوکړه‌لیک په لاسلیک سره بشري همکارۍ پیاوړې کوي",

      date: "۲۰ ډسمبر ۲۰۲۵",

      location: "کابل، افغانستان",

      intro:
        "د افغانستان د ماین پاکۍ مؤسسې (DAFA) له یوه ستراتیژیک شریک سره د نوي تفاهم‌لیک په لاسلیک کولو سره د بشري ماین‌پاکۍ فعالیتونو ته خپله ژمنتیا پیاوړې کړې ده.",

      articleTitle: "د خوندي ټولنو لپاره د همکاریو پیاوړتیا",

      paragraphs: [
        "دا هوکړه د همکاریو د پیاوړتیا او د هغو بشري هڅو د ملاتړ لپاره یو مهم ګام دی چې موخه یې په ټول افغانستان کې پر ټولنو د چاودېدونکو توکو د اغېزو کمول دي.",

        "د هوکړه‌لیک د لاسلیک په مراسمو کې د دواړو سازمانونو استازو د ګډو همکاریو، تخنیکي همکارۍ، د پوهې د تبادلې او د چاودېدونکو توکو له ګواښ سره مخ ټولنو ته د لا ښه ملاتړ په اړه خبرې وکړې.",

        "دا همکاري به د بشري سازمانونو ترمنځ همغږي پیاوړې کړي او په اغېزمنو سیمو کې به د ماین‌پاکۍ فعالیتونو د لا اغېزمن پلي کېدو لپاره زمینه برابره کړي.",
      ],

      highlights: [
        {
          title: "همکاري",
          text: "د بشري سازمانونو ترمنځ د همکاریو پیاوړتیا.",
        },
        {
          title: "د ټولنې ملاتړ",
          text: "د هغو ټولنو ملاتړ چې د چاودېدونکو توکو له ګواښ سره مخ دي.",
        },
        {
          title: "نوې ژمنتیا",
          text: "د دوامدارو بشري همکاریو لپاره د نویو فرصتونو برابرول.",
        },
      ],

      closing:
        "DAFA د داسې اغېزمنو همکاریو جوړولو ته ژمنه ده چې د بشري ماین‌پاکۍ فعالیتونو ملاتړ وکړي او په ټول افغانستان کې د خوندي او پیاوړو ټولنو په رامنځته کولو کې مرسته وکړي.",
    },

    "dafa-community-meeting": {
      category: "غونډې",

      title:
        "DAFA د سیمه‌ییزې ونډې د پیاوړتیا لپاره د ټولنې له غړو سره غونډه ترسره کړه",

      date: "۱۸ ډسمبر ۲۰۲۵",

      location: "کابل، افغانستان",

      intro:
        "د DAFA استازو د ټولنې له غړو سره وکتل او د بشري ماین‌پاکۍ فعالیتونو، امنیتي اندېښنو او سیمه‌ییزو لومړیتوبونو په اړه یې خبرې وکړې.",

      articleTitle: "له سیمه‌ییزو ټولنو سره ګډ کار",

      paragraphs: [
        "د ټولنو ګډون د بشري ماین‌پاکۍ د فعالیتونو یوه مهمه برخه ده. DAFA له سیمه‌ییزو ټولنو سره نږدې همکاري کوي، څو د هغوی اندېښنې او لومړیتوبونه وپېژني.",

        "د غونډې په ترڅ کې د ټولنې استازو د چاودېدونکو توکو له ګواښ سره مخ سیمو په اړه معلومات شریک کړل او د کورنیو د خوندیتوب اندېښنې یې مطرح کړې.",

        "دې خبرو د DAFA د ټیمونو او سیمه‌ییزو ټولنو ترمنځ اړیکې پیاوړې کړې او د خوندي او اغېزمنو بشري فعالیتونو ملاتړ یې وکړ.",
      ],

      highlights: [
        {
          title: "د ټولنې ګډون",
          text: "د سیمه‌ییزو لومړیتوبونو د پېژندلو لپاره له ټولنو سره مستقیم کار.",
        },
        {
          title: "سیمه‌ییزه همکاري",
          text: "د ټولنې له استازو سره د پیاوړو اړیکو جوړول.",
        },
        {
          title: "ساحوي فعالیتونه",
          text: "د بشري ماین‌پاکۍ د روانو فعالیتونو ملاتړ.",
        },
      ],

      closing:
        "DAFA د بشري ماین‌پاکۍ په خپلو فعالیتونو کې ټولنې د کار په مرکز کې ساتي او د خلکو اړتیاوو او غوښتنو ته د غوږ نیولو ژمنه کوي.",
    },
  },
};

// =========================================================
// INTERFACE TRANSLATIONS
// =========================================================

const uiTranslations = {
  en: {
    back: "Back to News & Updates",
    category: "News Update",
    articleLabel: "News Update",
    highlightsLabel: "Event Highlights",
    highlightsTitle: "Key Highlights",
    closingLabel: "Looking Ahead",
    allNews: "All News & Updates",
    notFound: "News Update Not Found",
    notFoundDescription: "The news update you are looking for does not exist.",
    media: "DAFA News & Media",
    previousImage: "Previous image",
    nextImage: "Next image",
    showImage: "Show image",
    imageDescription: "Image",
  },

  fa: {
    back: "بازگشت به اخبار و تازه‌ترین رویدادها",
    category: "خبر و تازه‌رویداد",
    articleLabel: "گزارش خبری",
    highlightsLabel: "نکات برجسته رویداد",
    highlightsTitle: "مهم‌ترین نکات",
    closingLabel: "نگاهی به آینده",
    allNews: "همه اخبار و تازه‌ترین رویدادها",
    notFound: "خبر مورد نظر یافت نشد",
    notFoundDescription: "خبر مورد نظر شما وجود ندارد یا در دسترس نیست.",
    media: "اخبار و رسانه DAFA",
    previousImage: "تصویر قبلی",
    nextImage: "تصویر بعدی",
    showImage: "نمایش تصویر",
    imageDescription: "تصویر",
  },

  ps: {
    back: "خبرونو او تازه معلوماتو ته بېرته ستنېدل",
    category: "تازه خبر",
    articleLabel: "خبري راپور",
    highlightsLabel: "د غونډې مهم ټکي",
    highlightsTitle: "مهم ټکي",
    closingLabel: "راتلونکې ته کتنه",
    allNews: "ټول خبرونه او تازه معلومات",
    notFound: "تازه خبر ونه موندل شو",
    notFoundDescription: "هغه خبر چې تاسو یې په لټه کې یاست، شتون نه لري.",
    media: "د DAFA خبرونه او رسنۍ",
    previousImage: "مخکینی انځور",
    nextImage: "راتلونکی انځور",
    showImage: "انځور ښکاره کړئ",
    imageDescription: "انځور",
  },
};

// =========================================================
// LANGUAGE DETECTION
// =========================================================

const getLanguage = () => {
  const language = (
    localStorage.getItem("language") ||
    document.documentElement.lang ||
    "en"
  ).toLowerCase();

  if (language.startsWith("fa") || language === "dari") {
    return "fa";
  }

  if (language.startsWith("ps") || language === "pashto") {
    return "ps";
  }

  return "en";
};

// =========================================================
// NEWS UPDATE DETAILS COMPONENT
// =========================================================

export default function NewsUpdateDetails() {
  const { slug } = useParams();

  // =======================================================
  // LANGUAGE STATE
  // =======================================================

  const [language, setLanguage] = useState(getLanguage);

  const isRTL = language !== "en";

  const ui = uiTranslations[language];

  // =======================================================
  // SLIDER STATE
  // =======================================================

  const [currentImage, setCurrentImage] = useState(0);

  // =======================================================
  // LANGUAGE CHANGE LISTENERS
  // =======================================================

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

    return () => {
      window.removeEventListener("languageChanged", updateLanguage);
      window.removeEventListener("storage", updateLanguage);
      observer.disconnect();
    };
  }, []);

  // =======================================================
  // ORIGINAL NEWS
  // =======================================================

  const originalNews = newsDetailsData[slug];

  // =======================================================
  // LOCALIZED NEWS
  // =======================================================

  const translation = newsTranslations[language]?.[slug];

  const news = originalNews
    ? {
        ...originalNews,
        ...(translation || {}),

        highlights: originalNews.highlights.map((item, index) => ({
          ...item,
          ...(translation?.highlights?.[index] || {}),
        })),
      }
    : null;

  // =======================================================
  // GALLERY
  // =======================================================

  const gallery = news
    ? (news.gallery?.length ? news.gallery : [news.image]).filter(Boolean)
    : [];

  // =======================================================
  // RESET SLIDER WHEN NEWS CHANGES
  // =======================================================

  useEffect(() => {
    setCurrentImage(0);
  }, [slug]);

  // =======================================================
  // AUTO SLIDER
  // =======================================================

  useEffect(() => {
    if (gallery.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImage((previous) => (previous + 1) % gallery.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [slug, gallery.length]);

  // =======================================================
  // NEWS NOT FOUND
  // =======================================================

  if (!news) {
    return (
      <main
        dir={isRTL ? "rtl" : "ltr"}
        className="flex min-h-[60vh] items-center justify-center bg-[#F8FAFC] px-5"
      >
        <div className="text-center">
          <h1 className="text-3xl font-extrabold text-[#0F172A]">
            {ui.notFound}
          </h1>

          <p className="mt-3 text-slate-500">{ui.notFoundDescription}</p>

          <Link
            to="/resources/news-updates"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#087B5A] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#0B3D2E]"
          >
            <FaArrowLeft size={11} className={isRTL ? "rotate-180" : ""} />

            {ui.back}
          </Link>
        </div>
      </main>
    );
  }

  // =========================================================
  // RENDER
  // =========================================================

  return (
    <main dir={isRTL ? "rtl" : "ltr"} className="bg-[#F8FAFC]">
      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative overflow-hidden bg-[#0B3D2E]">
        {/* BACKGROUND DECORATION */}

        <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#087B5A]/20 blur-3xl" />

        <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#F97316]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
          {/* BACK BUTTON */}

          <motion.div
            initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              to="/resources/news-updates"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-green-100/80 transition-colors duration-300 hover:text-white"
            >
              <FaArrowLeft
                size={11}
                className={`transition-transform duration-300 group-hover:-translate-x-1 ${
                  isRTL ? "rotate-180" : ""
                }`}
              />

              {ui.back}
            </Link>
          </motion.div>

          {/* HERO GRID */}

          <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
            {/* LEFT CONTENT */}

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className={isRTL ? "text-right" : "text-left"}
            >
              {/* CATEGORY */}

              {news.category && (
                <span className="inline-flex rounded-full border border-[#A7F3D0]/20 bg-white/10 px-4 py-2 text-[11px] font-bold text-[#A7F3D0]">
                  {news.category}
                </span>
              )}

              {/* TITLE */}

              <h1
                className={`
                  mt-6 max-w-3xl
                  text-4xl font-extrabold
                  leading-[1.5]
                  tracking-[-0.025em]
                  text-white
                  sm:text-5xl
                  lg:text-[3.5rem]
                  ${isRTL ? "text-right" : "text-left"}
                `}
              >
                {news.title}
              </h1>

              {/* INTRO */}

              {news.intro && (
                <p
                  className={`
                    mt-6 max-w-2xl
                    text-[15px] leading-8
                    text-green-50/75 sm:text-base
                    ${isRTL ? "text-right" : "text-left"}
                  `}
                >
                  {news.intro}
                </p>
              )}

              {/* METADATA */}

              <div
                className={`
                  mt-8 flex flex-wrap gap-x-6 gap-y-3
                  text-xs font-medium text-green-100/65 sm:text-sm
                  ${isRTL ? "flex-row-reverse justify-end" : ""}
                `}
              >
                {news.date && (
                  <span className="flex items-center gap-2">
                    <FaCalendarAlt className="text-[#F97316]" size={12} />

                    {news.date}
                  </span>
                )}

                {news.location && (
                  <span className="flex items-center gap-2">
                    <FaMapMarkerAlt className="text-[#F97316]" size={12} />

                    {news.location}
                  </span>
                )}
              </div>
            </motion.div>

            {/* RIGHT IMAGE SLIDER */}

            <motion.div
              initial={{ opacity: 0, x: isRTL ? -40 : 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9 }}
            >
              <div className="relative h-[350px] overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl sm:h-[430px]">
                {gallery.length > 0 ? (
                  <>
                    {/* IMAGES */}

                    <AnimatePresence mode="wait">
                      <motion.img
                        key={gallery[currentImage]}
                        src={gallery[currentImage]}
                        alt={`${news.title} - ${ui.imageDescription} ${currentImage + 1}`}
                        initial={{ opacity: 0, scale: 1.06 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8 }}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    </AnimatePresence>

                    {/* OVERLAY */}

                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B3D2E]/80 via-transparent to-transparent" />

                    {/* LOCATION */}

                    {news.location && (
                      <div
                        className={`
                          absolute bottom-6 flex items-center gap-2
                          text-sm font-semibold text-white
                          ${isRTL ? "right-6" : "left-6"}
                        `}
                      >
                        <FaMapMarkerAlt size={12} className="text-[#F97316]" />

                        {news.location}
                      </div>
                    )}

                    {/* SLIDER INDICATORS */}

                    {gallery.length > 1 && (
                      <div
                        className={`
                          absolute bottom-6 flex gap-2
                          ${isRTL ? "left-6" : "right-6"}
                        `}
                      >
                        {gallery.map((image, index) => (
                          <button
                            key={image}
                            type="button"
                            aria-label={`${ui.showImage} ${index + 1}`}
                            aria-pressed={currentImage === index}
                            onClick={() => setCurrentImage(index)}
                            className={`
                              h-2 rounded-full
                              transition-all duration-300
                              ${
                                currentImage === index
                                  ? "w-8 bg-white"
                                  : "w-2 bg-white/50"
                              }
                            `}
                          />
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <div className="flex h-full items-center justify-center text-sm font-semibold text-white/60">
                    {ui.media}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================
          ARTICLE
      ===================================================== */}

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
          {/* ARTICLE CONTENT */}

          <motion.article
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className={isRTL ? "text-right" : "text-left"}
          >
            <p className="text-[11px] font-bold text-[#087B5A]">
              {ui.articleLabel}
            </p>

            {news.articleTitle && (
              <h2 className="mt-3 text-3xl font-extrabold leading-[1.5] tracking-[-0.02em] text-[#0F172A] sm:text-4xl">
                {news.articleTitle}
              </h2>
            )}

            <div className="mt-8 space-y-6">
              {(news.paragraphs || []).map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[15px] leading-9 text-slate-600 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.article>

          {/* =================================================
              EVENT HIGHLIGHTS
          ================================================= */}

          {news.highlights?.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mt-16"
            >
              <div className={isRTL ? "text-right" : "text-left"}>
                <p className="text-[11px] font-bold text-[#087B5A]">
                  {ui.highlightsLabel}
                </p>

                <h2 className="mt-3 text-3xl font-extrabold leading-[1.5] tracking-[-0.02em] text-[#0F172A]">
                  {ui.highlightsTitle}
                </h2>
              </div>

              <div className="mt-8 grid gap-5 sm:grid-cols-3">
                {news.highlights.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={index}
                      whileHover={{ y: -5 }}
                      transition={{ duration: 0.25 }}
                      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                    >
                      <div
                        className={`
                          flex h-11 w-11 items-center justify-center
                          rounded-xl bg-[#087B5A]/10 text-[#087B5A]
                          ${isRTL ? "mr-auto ml-0" : ""}
                        `}
                      >
                        {Icon && <Icon size={18} />}
                      </div>

                      <div className={isRTL ? "text-right" : "text-left"}>
                        <h3 className="mt-5 text-base font-bold leading-relaxed text-[#0F172A]">
                          {item.title}
                        </h3>

                        <p className="mt-2 text-[13px] leading-7 text-slate-500">
                          {item.text}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* =================================================
              CLOSING
          ================================================= */}

          {news.closing && (
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mt-16 rounded-2xl border border-[#087B5A]/10 bg-[#0B3D2E] p-8 sm:p-10"
            >
              <p className="text-[11px] font-bold text-[#A7F3D0]">
                {ui.closingLabel}
              </p>

              <p
                className={`
                  mt-4 max-w-3xl
                  text-lg font-medium leading-9
                  tracking-[-0.01em] text-white/90
                  sm:text-xl
                  ${isRTL ? "text-right" : "text-left"}
                `}
              >
                {news.closing}
              </p>
            </motion.div>
          )}

          {/* =================================================
              BACK BUTTON
          ================================================= */}

          <div className={`mt-10 ${isRTL ? "text-right" : "text-left"}`}>
            <Link
              to="/resources/news-updates"
              className={`
                group inline-flex items-center gap-3
                rounded-xl bg-[#087B5A]
                px-6 py-3.5 text-sm font-bold
                text-white transition-all duration-300
                hover:bg-[#0B3D2E]
                ${isRTL ? "flex-row-reverse" : ""}
              `}
            >
              <FaArrowLeft
                size={11}
                className={`
                  transition-transform duration-300
                  group-hover:-translate-x-1
                  ${isRTL ? "rotate-180" : ""}
                `}
              />

              {ui.allNews}

              <FaArrowRight size={10} className={isRTL ? "rotate-180" : ""} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
