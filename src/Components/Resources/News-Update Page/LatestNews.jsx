import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaSearch,
} from "react-icons/fa";

// =========================================================
// NEWS DATA
// =========================================================

const newsUpdates = [
  {
    id: 1,
    slug: "dafa-community-meeting",
    category: "Meetings",
    title: "DAFA Holds Community Meeting to Strengthen Local Engagement",
    description:
      "DAFA representatives meet with community members to discuss humanitarian mine action activities, safety concerns, and local priorities.",
    date: "December 18, 2025",
    location: "Kabul, Afghanistan",
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1600&q=85",
    ],
  },
  {
    id: 2,
    slug: "dafa-field-team-training",
    category: "Training",
    title: "DAFA Conducts Training for Humanitarian Mine Action Teams",
    description:
      "A capacity-building training program helps field teams strengthen their technical knowledge, safety practices, and operational skills.",
    date: "December 08, 2025",
    location: "Afghanistan",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=85",
    ],
  },
  {
    id: 3,
    slug: "dafa-mou-partnership",
    category: "MOU & Partnerships",
    title:
      "DAFA Signs New Partnership Agreement to Support Humanitarian Action",
    description:
      "DAFA strengthens cooperation with partners through a new memorandum of understanding focused on humanitarian mine-action activities.",
    date: "November 24, 2025",
    location: "Kabul, Afghanistan",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1600&q=85",
    ],
  },
  {
    id: 4,
    slug: "dafa-stakeholder-meeting",
    category: "Meetings",
    title: "DAFA Meets With Humanitarian Partners",
    description:
      "DAFA meets with humanitarian stakeholders to discuss ongoing programs, operational priorities, and opportunities for collaboration.",
    date: "November 12, 2025",
    location: "Kabul, Afghanistan",
    image:
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1600&q=85",
    ],
  },
  {
    id: 5,
    slug: "mine-action-awareness-training",
    category: "Training",
    title: "Community Safety Awareness Training Conducted",
    description:
      "DAFA teams conduct awareness activities to help communities better understand explosive hazards and safer behavior.",
    date: "October 30, 2025",
    location: "Afghanistan",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1600&q=85",
    ],
  },
  {
    id: 6,
    slug: "dafa-humanitarian-event",
    category: "Events",
    title: "DAFA Participates in Humanitarian Mine Action Event",
    description:
      "DAFA joins humanitarian organizations and partners to highlight the importance of mine action and community safety.",
    date: "October 16, 2025",
    location: "Kabul, Afghanistan",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1600&q=85",
    ],
  },
];

// =========================================================
// NEWS TRANSLATIONS
// =========================================================

const newsTranslations = {
  fa: {
    1: {
      category: "نشست‌ها",
      title: "برگزاری نشست مردمی DAFA برای تقویت مشارکت جوامع محلی",
      description:
        "نمایندگان DAFA با اعضای جامعه دیدار کردند تا درباره فعالیت‌های بشردوستانه ماین‌پاکی، نگرانی‌های امنیتی و اولویت‌های محلی گفتگو کنند.",
      date: "۱۸ دسامبر ۲۰۲۵",
      location: "کابل، افغانستان",
    },
    2: {
      category: "آموزش",
      title: "برگزاری برنامه آموزشی برای تیم‌های بشردوستانه ماین‌پاکی DAFA",
      description:
        "یک برنامه آموزشی برای تقویت ظرفیت، دانش تخنیکی، روش‌های ایمنی و مهارت‌های عملیاتی تیم‌های ساحوی برگزار شد.",
      date: "۸ دسامبر ۲۰۲۵",
      location: "افغانستان",
    },
    3: {
      category: "تفاهم‌نامه و همکاری‌ها",
      title:
        "امضای توافق‌نامه همکاری جدید DAFA برای حمایت از فعالیت‌های بشردوستانه",
      description:
        "DAFA از طریق امضای تفاهم‌نامه جدید، همکاری خود را با شرکای کاری در زمینه فعالیت‌های بشردوستانه ماین‌پاکی تقویت می‌کند.",
      date: "۲۴ نوامبر ۲۰۲۵",
      location: "کابل، افغانستان",
    },
    4: {
      category: "نشست‌ها",
      title: "دیدار DAFA با شرکای بشردوستانه",
      description:
        "DAFA با شرکای بشردوستانه درباره برنامه‌های جاری، اولویت‌های عملیاتی و فرصت‌های همکاری گفتگو کرد.",
      date: "۱۲ نوامبر ۲۰۲۵",
      location: "کابل، افغانستان",
    },
    5: {
      category: "آموزش",
      title: "برگزاری برنامه آگاهی‌دهی ایمنی برای جوامع محلی",
      description:
        "تیم‌های DAFA برنامه‌های آگاهی‌دهی را برای کمک به جوامع در شناخت بهتر مواد انفجاری و رعایت رفتارهای ایمن برگزار کردند.",
      date: "۳۰ اکتوبر ۲۰۲۵",
      location: "افغانستان",
    },
    6: {
      category: "رویدادها",
      title: "اشتراک DAFA در رویداد بشردوستانه ماین‌پاکی",
      description:
        "DAFA در کنار سازمان‌ها و شرکای بشردوستانه در رویدادی شرکت کرد که بر اهمیت ماین‌پاکی و مصونیت جوامع تأکید داشت.",
      date: "۱۶ اکتوبر ۲۰۲۵",
      location: "کابل، افغانستان",
    },
  },

  ps: {
    1: {
      category: "غونډې",
      title: "DAFA د سیمه‌ییزې همکارۍ د پیاوړتیا لپاره د ټولنې غونډه ترسره کړه",
      description:
        "د DAFA استازو د ټولنې له غړو سره وکتل او د بشري ماین‌پاکۍ فعالیتونو، امنیتي اندېښنو او سیمه‌ییزو لومړیتوبونو په اړه یې خبرې وکړې.",
      date: "۱۸ ډسمبر ۲۰۲۵",
      location: "کابل، افغانستان",
    },
    2: {
      category: "روزنه",
      title: "DAFA د بشري ماین‌پاکۍ ټیمونو لپاره روزنیز پروګرام ترسره کړ",
      description:
        "د ظرفیت لوړونې روزنیز پروګرام د ساحوي ټیمونو تخنیکي پوهه، د خوندیتوب کړنلارې او کاري مهارتونه پیاوړي کوي.",
      date: "۸ ډسمبر ۲۰۲۵",
      location: "افغانستان",
    },
    3: {
      category: "د همکارۍ هوکړه‌لیکونه",
      title:
        "DAFA د بشري فعالیتونو د ملاتړ لپاره د همکارۍ نوې هوکړه‌لیک لاسلیک کړ",
      description:
        "DAFA د بشري ماین‌پاکۍ فعالیتونو په برخه کې د همکارۍ د تفاهم‌لیک له لارې له خپلو شریکانو سره همکاري پیاوړې کوي.",
      date: "۲۴ نومبر ۲۰۲۵",
      location: "کابل، افغانستان",
    },
    4: {
      category: "غونډې",
      title: "DAFA له بشري مرستو شریکانو سره وکتل",
      description:
        "DAFA له بشري مرستو شریکانو سره د روانو پروګرامونو، کاري لومړیتوبونو او د ګډې همکارۍ د فرصتونو په اړه خبرې وکړې.",
      date: "۱۲ نومبر ۲۰۲۵",
      location: "کابل، افغانستان",
    },
    5: {
      category: "روزنه",
      title: "د ټولنې د خوندیتوب په اړه د پوهاوي روزنیز پروګرام ترسره شو",
      description:
        "د DAFA ټیمونو د پوهاوي پروګرامونه ترسره کړل، څو ټولنې چاودېدونکي توکي ښه وپېژني او خوندي چلند غوره کړي.",
      date: "۳۰ اکتوبر ۲۰۲۵",
      location: "افغانستان",
    },
    6: {
      category: "پېښې",
      title: "DAFA د بشري ماین‌پاکۍ په یوه غونډه کې ګډون وکړ",
      description:
        "DAFA له بشري سازمانونو او شریکانو سره په یوه غونډه کې ګډون وکړ او د ماین‌پاکۍ او د ټولنو د خوندیتوب پر اهمیت یې ټینګار وکړ.",
      date: "۱۶ اکتوبر ۲۰۲۵",
      location: "کابل، افغانستان",
    },
  },
};

// =========================================================
// CATEGORY TRANSLATIONS
// =========================================================

const categoryTranslations = {
  en: {
    all: "All Updates",
    Meetings: "Meetings",
    Training: "Training",
    "MOU & Partnerships": "MOU & Partnerships",
    Events: "Events",
    "Field Activities": "Field Activities",
    Announcements: "Announcements",
  },

  fa: {
    all: "همه تازه‌رویدادها",
    Meetings: "نشست‌ها",
    Training: "آموزش",
    "MOU & Partnerships": "تفاهم‌نامه و همکاری‌ها",
    Events: "رویدادها",
    "Field Activities": "فعالیت‌های ساحوی",
    Announcements: "اعلامیه‌ها",
  },

  ps: {
    all: "ټول تازه معلومات",
    Meetings: "غونډې",
    Training: "روزنه",
    "MOU & Partnerships": "د همکارۍ هوکړه‌لیکونه",
    Events: "پېښې",
    "Field Activities": "ساحوي فعالیتونه",
    Announcements: "خبرتیاوې",
  },
};

// =========================================================
// GENERAL UI TRANSLATIONS
// =========================================================

const translations = {
  en: {
    eyebrow: "News & Updates",
    headingStart: "Latest From",
    headingHighlight: "DAFA",
    description:
      "Follow DAFA's latest humanitarian activities, partnerships, training, community engagement, and field operations across Afghanistan.",
    latest: "Latest News",
    search: "Search news...",
    searchLabel: "Search news updates",
    categoryLabel: "Filter news by category",
    previousImage: "Previous image",
    nextImage: "Next image",
    showImage: "Show image",
    readFull: "Read Full Story",
    readMore: "Read More",
    archive: "DAFA News Archive",
    searchResults: "Search Results",
    moreUpdates: "More Updates",
    showing: "Showing",
    update: "update",
    updates: "updates",
    noNews: "No news updates available",
    noNewsDescription: "Please check back later for the latest DAFA updates.",
    noResults: "No updates found",
    noResultsDescription: "Try changing your search or category filter.",
    clearFilters: "Clear Filters",
  },

  fa: {
    eyebrow: "اخبار و تازه‌ترین رویدادها",
    headingStart: "آخرین اخبار از",
    headingHighlight: "DAFA",
    description:
      "از تازه‌ترین فعالیت‌های بشردوستانه، همکاری‌ها، برنامه‌های آموزشی، مشارکت‌های مردمی و عملیات ساحوی DAFA در سراسر افغانستان آگاه شوید.",
    latest: "تازه‌ترین خبر",
    search: "جستجوی اخبار...",
    searchLabel: "جستجوی اخبار و تازه‌رویدادها",
    categoryLabel: "دسته‌بندی اخبار",
    previousImage: "تصویر قبلی",
    nextImage: "تصویر بعدی",
    showImage: "نمایش تصویر",
    readFull: "خواندن خبر کامل",
    readMore: "ادامه مطلب",
    archive: "آرشیف اخبار DAFA",
    searchResults: "نتایج جستجو",
    moreUpdates: "تازه‌رویدادهای بیشتر",
    showing: "نمایش",
    update: "خبر",
    updates: "خبر",
    noNews: "در حال حاضر خبری موجود نیست",
    noNewsDescription:
      "برای دریافت تازه‌ترین اخبار DAFA لطفاً بعداً دوباره مراجعه کنید.",
    noResults: "خبری یافت نشد",
    noResultsDescription: "لطفاً عبارت جستجو یا دسته‌بندی را تغییر دهید.",
    clearFilters: "پاک کردن فیلترها",
  },

  ps: {
    eyebrow: "خبرونه او تازه معلومات",
    headingStart: "د",
    headingHighlight: "DAFA",
    description:
      "په ټول افغانستان کې د DAFA د وروستیو بشري فعالیتونو، همکاریو، روزنیزو پروګرامونو، د ټولنو د ګډون او ساحوي عملیاتو په اړه ځان خبر وساتئ.",
    latest: "وروستي خبرونه",
    search: "خبرونه ولټوئ...",
    searchLabel: "د خبرونو لټون",
    categoryLabel: "د خبرونو ډلبندي",
    previousImage: "مخکینی انځور",
    nextImage: "راتلونکی انځور",
    showImage: "انځور ښکاره کړئ",
    readFull: "بشپړ خبر ولولئ",
    readMore: "نور ولولئ",
    archive: "د DAFA د خبرونو زېرمتون",
    searchResults: "د لټون پایلې",
    moreUpdates: "نور تازه معلومات",
    showing: "ښودل کېږي",
    update: "خبر",
    updates: "خبرونه",
    noNews: "اوس مهال تازه خبرونه نشته",
    noNewsDescription:
      "د DAFA د تازه معلوماتو لپاره مهرباني وکړئ وروسته بیا مراجعه وکړئ.",
    noResults: "هېڅ خبر ونه موندل شو",
    noResultsDescription: "د لټون عبارت یا د خبرونو ډلبندي بدله کړئ.",
    clearFilters: "فلټرونه پاک کړئ",
  },
};

// =========================================================
// CATEGORY KEYS
// =========================================================

const newsCategories = [
  "all",
  "Meetings",
  "Training",
  "MOU & Partnerships",
  "Events",
  "Field Activities",
  "Announcements",
];

// =========================================================
// LANGUAGE DETECTION
// =========================================================

const getLanguage = () => {
  const language = (
    localStorage.getItem("language") ||
    document.documentElement.lang ||
    "en"
  ).toLowerCase();

  if (language.startsWith("fa") || language === "dari") return "fa";
  if (language.startsWith("ps") || language === "pashto") return "ps";

  return "en";
};

// =========================================================
// LATEST NEWS COMPONENT
// =========================================================

export default function LatestNews() {
  // =====================================================
  // STATE
  // =====================================================

  const [language, setLanguage] = useState(getLanguage);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [currentImage, setCurrentImage] = useState(0);

  const isRTL = language !== "en";

  const content = translations[language];
  const categories = categoryTranslations[language];

  // =====================================================
  // LANGUAGE CHANGE LISTENERS
  // =====================================================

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

  // =====================================================
  // LOCALIZED NEWS DATA
  // =====================================================

  const localizedNews = useMemo(() => {
    return newsUpdates.map((item) => {
      const translated = newsTranslations[language]?.[item.id];

      return {
        ...item,
        ...(translated || {}),
      };
    });
  }, [language]);

  // =====================================================
  // LATEST NEWS
  // =====================================================

  const latestNews = localizedNews[0];

  const latestGallery =
    latestNews?.gallery?.length > 0
      ? latestNews.gallery
      : latestNews?.image
        ? [latestNews.image]
        : [];

  // =====================================================
  // RESET SLIDER
  // =====================================================

  useEffect(() => {
    setCurrentImage(0);
  }, [latestNews?.slug]);

  // =====================================================
  // AUTO IMAGE SLIDER
  // =====================================================

  useEffect(() => {
    if (latestGallery.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImage((previous) => (previous + 1) % latestGallery.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [latestGallery.length]);

  // =====================================================
  // FILTER NEWS
  // =====================================================

  const filteredNews = useMemo(() => {
    const searchText = search.toLowerCase().trim();

    return localizedNews.filter((item) => {
      const matchesSearch =
        item.title?.toLowerCase().includes(searchText) ||
        item.description?.toLowerCase().includes(searchText) ||
        item.category?.toLowerCase().includes(searchText) ||
        item.location?.toLowerCase().includes(searchText);

      const originalCategory = newsUpdates.find(
        (news) => news.id === item.id,
      )?.category;

      const matchesCategory =
        category === "all" || originalCategory === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category, localizedNews]);

  // =====================================================
  // ARCHIVE NEWS
  // =====================================================

  const isFiltering = Boolean(search.trim()) || category !== "all";

  const archiveNews = isFiltering
    ? filteredNews
    : filteredNews.filter((item) => item.slug !== latestNews?.slug);

  // =====================================================
  // EMPTY STATE
  // =====================================================

  if (!latestNews) {
    return (
      <section dir={isRTL ? "rtl" : "ltr"} className="bg-[#F7FBF8] px-5 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-extrabold text-[#0F172A]">
            {content.noNews}
          </h2>

          <p className="mt-3 text-sm text-slate-500">
            {content.noNewsDescription}
          </p>
        </div>
      </section>
    );
  }

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <section
      id="news"
      dir={isRTL ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-[#F7FBF8] py-24 sm:py-28 lg:py-32"
    >
      {/* =================================================
          BACKGROUND
      ================================================== */}

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-52 -top-52 h-[500px] w-[500px] rounded-full bg-[#087B5A]/5 blur-3xl" />

        <div className="absolute -bottom-52 -right-52 h-[500px] w-[500px] rounded-full bg-[#F97316]/5 blur-3xl" />

        <div className="absolute inset-0 opacity-[0.018]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "linear-gradient(#0B3D2E 1px, transparent 1px), linear-gradient(90deg, #0B3D2E 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* =================================================
            HEADER
        ================================================== */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 rounded-full bg-[#F97316]" />

            <span className="text-xs font-bold text-[#087B5A] sm:text-sm">
              {content.eyebrow}
            </span>

            <span className="h-[2px] w-10 rounded-full bg-[#F97316]" />
          </div>

          <h2 className="text-3xl font-extrabold leading-[1.25] tracking-tight text-[#0F172A] sm:text-4xl lg:text-5xl">
            {content.headingStart}{" "}
            <span className="text-[#087B5A]">{content.headingHighlight}</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            {content.description}
          </p>
        </motion.div>

        {/* =================================================
            FEATURED LATEST NEWS
        ================================================== */}

        {!isFiltering && (
          <motion.article
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{
              once: true,
              margin: "-80px",
            }}
            transition={{
              duration: 0.8,
              delay: 0.1,
            }}
            className="group relative mt-14 overflow-hidden rounded-[2rem] border border-[#0B3D2E]/10 bg-[#0B3D2E] shadow-[0_18px_45px_rgba(15,23,42,0.10)]"
          >
            <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
              {/* FEATURED IMAGE */}

              <div className="relative min-h-[360px] overflow-hidden bg-[#0B3D2E] sm:min-h-[430px] lg:min-h-[520px]">
                {latestGallery.length > 0 && (
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={latestGallery[currentImage]}
                      src={latestGallery[currentImage]}
                      alt={latestNews.title}
                      initial={{
                        opacity: 0,
                        scale: 1.05,
                      }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                      }}
                      exit={{
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.8,
                      }}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </AnimatePresence>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-[#031F18]/90 via-[#0B3D2E]/20 to-transparent" />

                {/* FEATURED LOCATION */}

                <div
                  className={`absolute bottom-6 flex items-center gap-2 text-sm font-semibold text-white ${
                    isRTL ? "right-6" : "left-6"
                  }`}
                >
                  <FaMapMarkerAlt size={12} className="text-[#F97316]" />

                  {latestNews.location}
                </div>

                {/* SLIDER CONTROLS */}

                {latestGallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label={content.previousImage}
                      onClick={() =>
                        setCurrentImage(
                          (previous) =>
                            (previous - 1 + latestGallery.length) %
                            latestGallery.length,
                        )
                      }
                      className={`absolute top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/30 text-2xl text-white backdrop-blur-md transition-all duration-300 hover:bg-[#0B3D2E]/80 ${
                        isRTL ? "right-5" : "left-5"
                      }`}
                    >
                      {isRTL ? "›" : "‹"}
                    </button>

                    <button
                      type="button"
                      aria-label={content.nextImage}
                      onClick={() =>
                        setCurrentImage(
                          (previous) => (previous + 1) % latestGallery.length,
                        )
                      }
                      className={`absolute top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/30 text-2xl text-white backdrop-blur-md transition-all duration-300 hover:bg-[#0B3D2E]/80 ${
                        isRTL ? "left-5" : "right-5"
                      }`}
                    >
                      {isRTL ? "‹" : "›"}
                    </button>

                    <div
                      className={`absolute bottom-6 flex gap-2 ${
                        isRTL ? "left-6" : "right-6"
                      }`}
                    >
                      {latestGallery.map((image, index) => (
                        <button
                          key={image}
                          type="button"
                          aria-label={`${content.showImage} ${index + 1}`}
                          aria-current={
                            currentImage === index ? "true" : undefined
                          }
                          onClick={() => setCurrentImage(index)}
                          className={`h-2 rounded-full transition-all duration-300 ${
                            currentImage === index
                              ? "w-8 bg-white"
                              : "w-2 bg-white/50"
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* FEATURED CONTENT */}

              <div className="flex flex-col justify-center bg-[#0B3D2E] p-7 sm:p-10 lg:p-12">
                <div
                  className={`mb-4 h-[3px] w-10 rounded-full bg-[#F97316] ${
                    isRTL ? "mr-0 ml-auto" : ""
                  }`}
                />

                <div
                  className={`flex items-center gap-2 text-xs font-semibold text-white/50 ${
                    isRTL ? "flex-row-reverse justify-end" : ""
                  }`}
                >
                  <FaCalendarAlt size={10} />
                  {latestNews.date}
                </div>

                <h3
                  className={`mt-6 text-2xl font-extrabold leading-[1.5] tracking-tight text-white sm:text-3xl lg:text-4xl ${
                    isRTL ? "text-right" : "text-left"
                  }`}
                >
                  {latestNews.title}
                </h3>

                <p
                  className={`mt-5 text-sm leading-8 text-white/65 sm:text-base ${
                    isRTL ? "text-right" : "text-left"
                  }`}
                >
                  {latestNews.description}
                </p>

                <Link
                  to={`/resources/news-updates/${latestNews.slug}`}
                  className={`group/cta mt-8 inline-flex w-fit items-center gap-3 border-b border-white/30 pb-1 text-xs font-bold text-white transition-all duration-300 hover:gap-4 hover:border-[#F97316] hover:text-[#F97316] ${
                    isRTL ? "flex-row-reverse" : ""
                  }`}
                >
                  {content.readFull}

                  <FaArrowRight
                    size={10}
                    className={`transition-transform duration-300 group-hover/cta:translate-x-1 ${
                      isRTL ? "rotate-180" : ""
                    }`}
                  />
                </Link>
              </div>
            </div>
          </motion.article>
        )}

        {/* =================================================
            SEARCH + FILTER
        ================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.6,
          }}
          className="mt-12"
        >
          <div className="flex flex-col gap-3 rounded-2xl border border-[#0B3D2E]/10 bg-white p-3 sm:flex-row">
            {/* SEARCH */}

            <div className="relative flex-1">
              <FaSearch
                size={12}
                className={`absolute top-1/2 -translate-y-1/2 text-slate-400 ${
                  isRTL ? "right-4" : "left-4"
                }`}
              />

              <input
                type="text"
                dir={isRTL ? "rtl" : "ltr"}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={content.search}
                aria-label={content.searchLabel}
                className={`h-11 w-full rounded-xl bg-[#F7FBF8] text-sm font-medium text-[#0F172A] outline-none transition-all duration-300 placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-[#087B5A]/10 ${
                  isRTL ? "pr-10 pl-4 text-right" : "pl-10 pr-4 text-left"
                }`}
              />
            </div>

            {/* CATEGORY */}

            <select
              dir={isRTL ? "rtl" : "ltr"}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label={content.categoryLabel}
              className="h-11 rounded-xl border border-slate-200 bg-[#F7FBF8] px-4 text-sm font-semibold text-[#0F172A] outline-none transition-all duration-300 focus:border-[#087B5A]"
            >
              {newsCategories.map((item) => (
                <option key={item} value={item === "all" ? "all" : item}>
                  {categories[item]}
                </option>
              ))}
            </select>
          </div>

          {isFiltering && (
            <p
              className={`mt-3 text-xs font-medium text-slate-400 ${
                isRTL ? "text-right" : "text-left"
              }`}
            >
              {content.showing}{" "}
              <span className="font-bold text-[#087B5A]">
                {filteredNews.length}
              </span>{" "}
              {filteredNews.length === 1 ? content.update : content.updates}
            </p>
          )}
        </motion.div>

        {/* =================================================
            NEWS ARCHIVE
        ================================================== */}

        <div className="mt-16">
          <div className="mb-8">
            <div
              className={`mb-4 flex items-center gap-3 ${
                isRTL ? "flex-row-reverse" : ""
              }`}
            >
              <span className="h-[2px] w-8 rounded-full bg-[#F97316]" />

              <p className="text-[11px] font-extrabold text-[#087B5A]">
                {content.archive}
              </p>
            </div>

            <h3
              className={`text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl ${
                isRTL ? "text-right" : "text-left"
              }`}
            >
              {isFiltering ? content.searchResults : content.moreUpdates}
            </h3>
          </div>

          {/* NEWS CARDS */}

          {archiveNews.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {archiveNews.map((item, index) => (
                <motion.article
                  key={item.slug}
                  initial={{
                    opacity: 0,
                    y: 25,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                    margin: "-60px",
                  }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.07,
                  }}
                  className="
                    group relative h-[450px] overflow-hidden
                    rounded-2xl border border-[#0B3D2E]/10
                    bg-[#0B3D2E]
                    shadow-[0_14px_35px_rgba(15,23,42,0.09)]
                    transition-all duration-500
                    hover:-translate-y-1
                    hover:shadow-[0_22px_50px_rgba(15,23,42,0.15)]
                    sm:h-[480px] sm:rounded-3xl
                  "
                >
                  {/* IMAGE */}

                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="
                      absolute inset-0 h-full w-full object-cover
                      transition-transform duration-700 ease-out
                      group-hover:scale-[1.055]
                    "
                  />

                  {/* OVERLAY */}

                  <div
                    className="
                      absolute inset-0
                      bg-gradient-to-t
                      from-[#031F18]
                      via-[#0B3D2E]/35
                      to-black/5
                      opacity-95
                    "
                  />

                  <div
                    className="
                      absolute inset-x-0 bottom-0 h-3/4
                      bg-gradient-to-t
                      from-[#031F18]
                      via-[#031F18]/80
                      to-transparent
                    "
                  />

                  {/* TOP META */}

                  <div
                    className={`absolute inset-x-0 top-0 flex items-start justify-between p-5 sm:p-6 ${
                      isRTL ? "flex-row-reverse" : ""
                    }`}
                  >
                    <span
                      className="
                        text-3xl font-light leading-none
                        tracking-[-0.05em]
                        text-white/90
                        sm:text-4xl
                      "
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span
                      className="
                        max-w-[65%]
                        rounded-full
                        border border-white/20
                        bg-[#031F18]/45
                        px-3 py-1.5
                        text-[9px] font-extrabold
                        text-white
                        backdrop-blur-md
                      "
                    >
                      {item.category}
                    </span>
                  </div>

                  {/* BOTTOM CONTENT */}

                  <div
                    className={`absolute inset-x-0 bottom-0 p-5 sm:p-6 ${
                      isRTL ? "text-right" : "text-left"
                    }`}
                  >
                    <div
                      className={`mb-4 h-[3px] w-8 rounded-full bg-[#F97316] transition-all duration-500 group-hover:w-14 ${
                        isRTL ? "mr-0 ml-auto" : ""
                      }`}
                    />

                    {/* LOCATION */}

                    <div
                      className={`mb-2 flex items-center gap-2 text-[11px] font-semibold text-white/80 ${
                        isRTL ? "flex-row-reverse" : ""
                      }`}
                    >
                      <FaMapMarkerAlt
                        size={10}
                        className="shrink-0 text-[#F97316]"
                      />

                      <span className="truncate">{item.location}</span>
                    </div>

                    {/* DATE */}

                    <div
                      className={`mb-3 flex items-center gap-2 text-[10px] font-bold text-white/50 ${
                        isRTL ? "flex-row-reverse" : ""
                      }`}
                    >
                      <FaCalendarAlt size={9} className="text-[#F97316]" />

                      {item.date}
                    </div>

                    {/* TITLE */}

                    <h3 className="text-xl font-extrabold leading-[1.5] tracking-tight text-white sm:text-[1.35rem]">
                      {item.title}
                    </h3>

                    {/* DESCRIPTION */}

                    <p className="mt-3 line-clamp-2 text-sm leading-7 text-white/70">
                      {item.description}
                    </p>

                    {/* READ MORE */}

                    <Link
                      to={`/resources/news-updates/${item.slug}`}
                      className={`mt-5 inline-flex min-h-10 items-center gap-3 border-b border-white/30 pb-1 text-xs font-bold text-white transition-all duration-300 hover:gap-4 hover:border-[#F97316] hover:text-[#F97316] ${
                        isRTL ? "flex-row-reverse" : ""
                      }`}
                    >
                      {content.readMore}

                      <FaArrowRight
                        size={9}
                        className={`transition-transform duration-300 group-hover:translate-x-1 ${
                          isRTL ? "rotate-180" : ""
                        }`}
                      />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            /* EMPTY SEARCH RESULTS */

            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                <FaSearch size={18} />
              </div>

              <h3 className="mt-5 text-lg font-extrabold text-[#0F172A]">
                {content.noResults}
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                {content.noResultsDescription}
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setCategory("all");
                }}
                className="
                  mt-5 text-xs font-bold
                  text-[#087B5A]
                  transition-colors
                  hover:text-[#0B3D2E]
                  hover:underline
                "
              >
                {content.clearFilters}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
