import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaArrowRight, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

/* =========================================================
   LANGUAGE HELPERS
========================================================= */

const normalizeLanguage = (language) => {
  const lang = String(language || "en").toLowerCase();

  if (["fa", "fa-af", "dr", "dari"].includes(lang)) return "fa";
  if (["ps", "ps-af", "pas", "pashto"].includes(lang)) return "ps";

  return "en";
};

/* =========================================================
   STORIES DATA — INLINE, NO API
========================================================= */

const storiesCardsData = [
  {
    id: 1,
    slug: "a-safer-future-for-a-rural-community",
    image:
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1600&q=85",
    ],
    dateValue: "2026-06-01",
    date: "June 2026",
    translations: {
      en: {
        category: "Community Impact",
        title: "A Safer Future for a Rural Community",
        description:
          "After years of living with the threat of landmines, a community can finally use its land safely again.",
        location: "Kabul, Afghanistan",
        date: "June 2026",
      },
      fa: {
        category: "تأثیر بر جامعه",
        title: "آینده‌ای مصون‌تر برای یک جامعه روستایی",
        description:
          "پس از سال‌ها زندگی با تهدید ماین‌ها، یک جامعه اکنون می‌تواند دوباره از زمین‌های خود به‌گونه مصون استفاده کند.",
        location: "کابل، افغانستان",
        date: "جون ۲۰۲۶",
      },
      ps: {
        category: "پر ټولنه اغېز",
        title: "د یوې کلیوالي ټولنې لپاره خوندي راتلونکی",
        description:
          "د ماینونو د ګواښ تر سیوري لاندې له کلونو ژوند وروسته، یوه ټولنه اوس کولای شي له خپلو ځمکو څخه په خوندي ډول ګټه واخلي.",
        location: "کابل، افغانستان",
        date: "جون ۲۰۲۶",
      },
    },
  },

  {
    id: 2,
    slug: "clearing-the-path-to-a-better-life",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1494386346843-e12284507169?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1600&q=85",
    ],
    dateValue: "2026-05-01",
    date: "May 2026",
    translations: {
      en: {
        category: "Mine Clearance",
        title: "Clearing the Path to a Better Life",
        description:
          "DAFA teams worked carefully to clear dangerous areas and make everyday life safer for local families.",
        location: "Nangarhar, Afghanistan",
        date: "May 2026",
      },
      fa: {
        category: "ماین‌پاکی",
        title: "هموارسازی راه برای زندگی بهتر",
        description:
          "تیم‌های دافا با دقت مناطق خطرناک را پاک‌سازی کردند تا زندگی روزمره برای خانواده‌های محلی مصون‌تر شود.",
        location: "ننگرهار، افغانستان",
        date: "می ۲۰۲۶",
      },
      ps: {
        category: "ماین پاکي",
        title: "د ښه ژوند لپاره د لارې پاکول",
        description:
          "د دافا ټیمونو په ډېر احتیاط خطرناکې سیمې پاکې کړې، ترڅو د سیمه‌ییزو کورنیو ورځنی ژوند خوندي شي.",
        location: "ننګرهار، افغانستان",
        date: "مې ۲۰۲۶",
      },
    },
  },

  {
    id: 3,
    slug: "returning-safe-land-to-families",
    image:
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1600&q=85",
    ],
    dateValue: "2026-04-01",
    date: "April 2026",
    translations: {
      en: {
        category: "Community",
        title: "Returning Safe Land to Families",
        description:
          "Safe land means more opportunities for families, farmers, and communities to rebuild their future.",
        location: "Kandahar, Afghanistan",
        date: "April 2026",
      },
      fa: {
        category: "جامعه",
        title: "بازگرداندن زمین‌های مصون به خانواده‌ها",
        description:
          "زمین مصون فرصت‌های بیشتری را برای خانواده‌ها، کشاورزان و جوامع فراهم می‌کند تا آینده خود را دوباره بسازند.",
        location: "کندهار، افغانستان",
        date: "اپریل ۲۰۲۶",
      },
      ps: {
        category: "ټولنه",
        title: "کورنيو ته د خوندي ځمکو بېرته سپارل",
        description:
          "خوندي ځمکې کورنیو، بزګرانو او ټولنو ته ډېر فرصتونه برابروي، ترڅو خپل راتلونکی بېرته جوړ کړي.",
        location: "کندهار، افغانستان",
        date: "اپرېل ۲۰۲۶",
      },
    },
  },

  {
    id: 4,
    slug: "living-without-the-fear-of-mines",
    image:
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1494386346843-e12284507169?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1600&q=85",
    ],
    dateValue: "2026-03-01",
    date: "March 2026",
    translations: {
      en: {
        category: "Human Impact",
        title: "Living Without the Fear of Mines",
        description:
          "For families living near contaminated areas, mine action creates hope and a safer environment for everyone.",
        location: "Herat, Afghanistan",
        date: "March 2026",
      },
      fa: {
        category: "تأثیر انسانی",
        title: "زندگی بدون ترس از ماین‌ها",
        description:
          "برای خانواده‌هایی که در نزدیکی مناطق آلوده زندگی می‌کنند، فعالیت‌های ماین‌پاکی امید و محیطی مصون‌تر ایجاد می‌کند.",
        location: "هرات، افغانستان",
        date: "مارچ ۲۰۲۶",
      },
      ps: {
        category: "بشري اغېز",
        title: "د ماینونو له وېرې پرته ژوند",
        description:
          "د هغو کورنیو لپاره چې ککړو سیمو ته نږدې ژوند کوي، د ماین پاکۍ فعالیتونه هیله او خوندي چاپېریال رامنځته کوي.",
        location: "هرات، افغانستان",
        date: "مارچ ۲۰۲۶",
      },
    },
  },

  {
    id: 5,
    slug: "teaching-communities-to-stay-safe",
    image:
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1600&q=85",
    ],
    dateValue: "2026-02-01",
    date: "February 2026",
    translations: {
      en: {
        category: "Education",
        title: "Teaching Communities to Stay Safe",
        description:
          "Mine risk education helps children and communities recognize dangerous objects and make safer decisions.",
        location: "Bamyan, Afghanistan",
        date: "February 2026",
      },
      fa: {
        category: "آموزش",
        title: "آموزش جوامع برای حفظ مصونیت",
        description:
          "آموزش خطرات ماین به کودکان و جوامع کمک می‌کند تا اشیای خطرناک را شناسایی کرده و تصمیم‌های مصون‌تری بگیرند.",
        location: "بامیان، افغانستان",
        date: "فبروری ۲۰۲۶",
      },
      ps: {
        category: "ښوونه او روزنه",
        title: "د ټولنو د خوندیتوب لپاره پوهاوی",
        description:
          "د ماینونو د خطرونو په اړه پوهاوی له ماشومانو او ټولنو سره مرسته کوي، ترڅو خطرناک توکي وپېژني او خوندي پرېکړې وکړي.",
        location: "بامیان، افغانستان",
        date: "فبروري ۲۰۲۶",
      },
    },
  },
];

/* =========================================================
   SECTION TRANSLATIONS
========================================================= */

const translations = {
  en: {
    eyebrow: "Human Stories",
    title: "Real People. Safer Communities.",
    description:
      "Behind every cleared area is a person, a family, and a community with the opportunity to move forward safely.",
    latest: "Latest Story",
    previous: "Previous story image",
    next: "Next story image",
    showImage: "Show story image",
    readStory: "Read Full Story",
    viewAll: "View All Stories",
  },

  fa: {
    eyebrow: "داستان‌های انسانی",
    title: "مردم واقعی؛ جوامع مصون‌تر",
    description:
      "در پشت هر منطقه پاک‌سازی‌شده، یک انسان، یک خانواده و یک جامعه قرار دارد که فرصت حرکت به سوی آینده‌ای مصون‌تر را به دست می‌آورد.",
    latest: "تازه‌ترین داستان",
    previous: "تصویر قبلی داستان",
    next: "تصویر بعدی داستان",
    showImage: "نمایش تصویر داستان",
    readStory: "خواندن داستان کامل",
    viewAll: "مشاهده همه داستان‌ها",
  },

  ps: {
    eyebrow: "بشري کیسې",
    title: "ریښتیني خلک؛ خوندي ټولنې",
    description:
      "د هرې پاکې شوې سیمې تر شا یو انسان، یوه کورنۍ او یوه ټولنه ده چې د خوندي راتلونکي پر لور د پرمختګ فرصت ترلاسه کوي.",
    latest: "تازه کیسه",
    previous: "د کیسې پخوانی انځور",
    next: "د کیسې راتلونکی انځور",
    showImage: "د کیسې انځور ښکاره کړئ",
    readStory: "بشپړه کیسه ولولئ",
    viewAll: "ټولې کیسې وګورئ",
  },
};

/* =========================================================
   STORIES SECTION — CENTRALIZED LANGUAGE
========================================================= */

export default function StoriesCards({ language = "en" }) {
  const shouldReduceMotion = useReducedMotion();

  /* LANGUAGE */

  const currentLanguage = normalizeLanguage(language);
  const t = translations[currentLanguage];

  const isRTL = currentLanguage !== "en";

  const langAttribute =
    currentLanguage === "fa"
      ? "fa-AF"
      : currentLanguage === "ps"
        ? "ps-AF"
        : "en";

  /* LATEST STORY */

  const latestStory = useMemo(() => {
    return [...storiesCardsData].sort(
      (a, b) =>
        new Date(b.dateValue).getTime() - new Date(a.dateValue).getTime(),
    )[0];
  }, []);

  const storyContent =
    latestStory?.translations?.[currentLanguage] ||
    latestStory?.translations?.en;

  /* GALLERY */

  const gallery = useMemo(() => {
    if (latestStory?.gallery?.length) {
      return latestStory.gallery;
    }

    return latestStory?.image ? [latestStory.image] : [];
  }, [latestStory]);

  const [currentImage, setCurrentImage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  /* RESET IMAGE */

  useEffect(() => {
    setCurrentImage(0);
  }, [latestStory?.id]);

  /* AUTOMATIC SLIDER */

  useEffect(() => {
    if (shouldReduceMotion || isPaused || gallery.length <= 1) {
      return undefined;
    }

    const interval = window.setInterval(() => {
      setCurrentImage((previous) => (previous + 1) % gallery.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [gallery.length, shouldReduceMotion, isPaused]);

  /* SLIDER CONTROLS */

  const goToPrevious = () => {
    setCurrentImage(
      (previous) => (previous - 1 + gallery.length) % gallery.length,
    );
  };

  const goToNext = () => {
    setCurrentImage((previous) => (previous + 1) % gallery.length);
  };

  if (!latestStory || !storyContent || gallery.length === 0) {
    return null;
  }

  return (
    <section
      id="success-stories"
      aria-labelledby="success-stories-heading"
      dir={isRTL ? "rtl" : "ltr"}
      lang={langAttribute}
      className="bg-[#F7FBF8] px-5 py-12 sm:px-8 lg:px-10 lg:py-16 xl:px-12"
      style={{
        fontFamily: isRTL
          ? "'Noto Naskh Arabic', serif"
          : "Poppins, sans-serif",
      }}
    >
      <div className="mx-auto max-w-7xl">
        {/* SECTION HEADER */}

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.55,
          }}
          className="mx-auto mb-9 max-w-3xl text-center"
        >
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 rounded-full bg-[#F97316]" />

            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0B3D2E] sm:text-xs">
              {t.eyebrow}
            </span>

            <span className="h-[2px] w-8 rounded-full bg-[#F97316]" />
          </div>

          <h2
            id="success-stories-heading"
            className={`text-2xl font-extrabold text-[#0F172A] sm:text-3xl lg:text-[2.7rem] ${
              isRTL
                ? "leading-[1.65] tracking-normal"
                : "leading-[1.3] tracking-[-0.035em]"
            }`}
          >
            {t.title}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            {t.description}
          </p>
        </motion.div>

        {/* FEATURED LATEST STORY */}

        <motion.article
          initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.65,
          }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsPaused(false);
            }
          }}
          className="
            group relative h-[480px] overflow-hidden
            rounded-2xl border border-[#0B3D2E]/10
            bg-[#0B3D2E]
            shadow-[0_14px_35px_rgba(15,23,42,0.09)]
            transition-all duration-500
            hover:-translate-y-1
            hover:shadow-[0_22px_50px_rgba(15,23,42,0.15)]
            sm:h-[520px] sm:rounded-3xl
            lg:h-[560px]
          "
        >
          {/* IMAGE SLIDER */}

          <div className="absolute inset-0 overflow-hidden">
            <AnimatePresence mode="wait">
              {gallery[currentImage] && (
                <motion.img
                  key={gallery[currentImage]}
                  src={gallery[currentImage]}
                  alt={`${storyContent.title} — ${storyContent.location}`}
                  loading="lazy"
                  decoding="async"
                  initial={{
                    opacity: 0,
                    scale: shouldReduceMotion ? 1 : 1.04,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.8,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              )}
            </AnimatePresence>
          </div>

          {/* IMAGE OVERLAYS */}

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#031F18] via-[#0B3D2E]/40 to-black/5 opacity-95"
          />

          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#031F18] via-[#031F18]/75 to-transparent"
          />

          {/* TOP LABELS */}

          <div className="absolute left-5 right-5 top-5 z-10 flex items-start justify-between gap-4 sm:left-8 sm:right-8 sm:top-8">
            <span className="rounded-full border border-white/20 bg-[#031F18]/50 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.16em] text-white backdrop-blur-md">
              {t.latest}
            </span>

            <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.14em] text-white backdrop-blur-md">
              {storyContent.category}
            </span>
          </div>

          {/* PREVIOUS / NEXT */}

          {!shouldReduceMotion && gallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={goToPrevious}
                aria-label={t.previous}
                className={`absolute top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#031F18]/50 text-xl text-white backdrop-blur-md transition hover:border-[#F97316] hover:text-[#F97316] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
                  isRTL ? "right-4 sm:right-7" : "left-4 sm:left-7"
                }`}
              >
                {isRTL ? "›" : "‹"}
              </button>

              <button
                type="button"
                onClick={goToNext}
                aria-label={t.next}
                className={`absolute top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#031F18]/50 text-xl text-white backdrop-blur-md transition hover:border-[#F97316] hover:text-[#F97316] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
                  isRTL ? "left-4 sm:left-7" : "right-4 sm:right-7"
                }`}
              >
                {isRTL ? "‹" : "›"}
              </button>
            </>
          )}

          {/* SLIDER INDICATORS */}

          {gallery.length > 1 && (
            <div
              className={`absolute bottom-7 z-20 flex items-center gap-2 ${
                isRTL ? "left-6 sm:left-8" : "right-6 sm:right-8"
              }`}
            >
              {gallery.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setCurrentImage(index)}
                  aria-label={`${t.showImage} ${index + 1}`}
                  aria-current={currentImage === index ? "true" : undefined}
                  className="flex h-8 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
                >
                  <span
                    className={`h-[3px] rounded-full transition-all duration-500 ${
                      currentImage === index
                        ? "w-8 bg-[#F97316]"
                        : "w-4 bg-white/45"
                    }`}
                  />
                </button>
              ))}
            </div>
          )}

          {/* STORY CONTENT */}

          <div
            className={`absolute inset-x-0 bottom-0 z-10 p-6 sm:p-8 lg:p-10 ${
              isRTL ? "text-right" : "text-left"
            }`}
          >
            <div
              className={`mb-4 h-[3px] w-8 rounded-full bg-[#F97316] transition-all duration-500 group-hover:w-14 ${
                isRTL ? "mr-0 ml-auto" : ""
              }`}
            />

            {/* LOCATION AND DATE */}

            <div className="mb-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] font-bold uppercase tracking-[0.13em] text-white/65">
              <span className="inline-flex items-center gap-2">
                <FaMapMarkerAlt className="text-[#F97316]" />
                {storyContent.location}
              </span>

              <span className="inline-flex items-center gap-2">
                <FaCalendarAlt className="text-[#F97316]" />
                {storyContent.date}
              </span>
            </div>

            {/* TITLE */}

            <h3
              className={`max-w-3xl text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl ${
                isRTL
                  ? "leading-[1.65] tracking-normal"
                  : "leading-[1.3] tracking-[-0.025em]"
              }`}
            >
              {storyContent.title}
            </h3>

            {/* DESCRIPTION */}

            <p className="mt-3 max-w-2xl line-clamp-2 text-sm leading-7 text-white/75 sm:text-base">
              {storyContent.description}
            </p>

            {/* READ STORY */}

            {latestStory.slug && (
              <Link
                to={`/resources/stories/${latestStory.slug}`}
                className="group/link mt-5 inline-flex min-h-10 items-center gap-3 border-b border-white/30 pb-1 text-xs font-bold text-white transition-all duration-300 hover:gap-4 hover:border-[#F97316] hover:text-[#F97316] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
              >
                <span>{t.readStory}</span>

                <FaArrowRight
                  className={`text-[10px] transition-transform duration-300 group-hover/link:translate-x-1 ${
                    isRTL ? "rotate-180 group-hover/link:-translate-x-1" : ""
                  }`}
                />
              </Link>
            )}
          </div>
        </motion.article>

        {/* VIEW ALL STORIES */}

        <div className="mt-8 flex justify-center sm:mt-10">
          <Link
            to="/resources/stories"
            className="group inline-flex min-h-[50px] items-center justify-center gap-3 rounded-xl bg-[#0B3D2E] px-6 text-sm font-bold text-white shadow-[0_8px_22px_rgba(11,61,46,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0A5A42] hover:shadow-[0_12px_28px_rgba(11,61,46,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
          >
            <span>{t.viewAll}</span>

            <FaArrowRight
              className={`text-xs transition-transform duration-300 group-hover:translate-x-1 ${
                isRTL ? "rotate-180 group-hover:-translate-x-1" : ""
              }`}
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
