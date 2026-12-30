import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowRight, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

/* =========================================================
   LANGUAGE
========================================================= */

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

/* =========================================================
   STORIES DATA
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
    category: {
      en: "Community Impact",
      fa: "تأثیر بر جامعه",
      ps: "پر ټولنه اغېز",
    },
    title: {
      en: "A Safer Future for a Rural Community",
      fa: "آینده‌ای امن‌تر برای یک جامعه روستایی",
      ps: "د یوې کلیوالي ټولنې لپاره خوندي راتلونکی",
    },
    description: {
      en: "After years of living with the threat of landmines, a community can finally use its land safely again.",
      fa: "پس از سال‌ها زندگی در سایه تهدید ماین‌ها، مردم این جامعه سرانجام می‌توانند دوباره از زمین‌های خود با اطمینان استفاده کنند.",
      ps: "د کلونو لپاره د ماینونو له ګواښ سره تر ژوند کولو وروسته، د دې سیمې خلک اوس کولای شي خپلې ځمکې په خوندي ډول وکاروي.",
    },
    location: {
      en: "Kabul, Afghanistan",
      fa: "کابل، افغانستان",
      ps: "کابل، افغانستان",
    },
    date: {
      en: "June 2026",
      fa: "جون ۲۰۲۶",
      ps: "جون ۲۰۲۶",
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
    category: {
      en: "Mine Clearance",
      fa: "ماین‌پاکی",
      ps: "د ماینونو پاکول",
    },
    title: {
      en: "Clearing the Path to a Better Life",
      fa: "هموار ساختن راه برای زندگی بهتر",
      ps: "د غوره ژوند لپاره د لارې پاکول",
    },
    description: {
      en: "DAFA teams worked carefully to clear dangerous areas and make everyday life safer for local families.",
      fa: "تیم‌های DAFA با دقت مناطق خطرناک را پاک‌سازی کردند تا زندگی روزمره برای خانواده‌های محل امن‌تر شود.",
      ps: "د DAFA ټیمونو په پاملرنې سره خطرناکې سیمې پاکې کړې، ترڅو د سیمه‌ییزو کورنیو ورځنی ژوند خوندي شي.",
    },
    location: {
      en: "Nangarhar, Afghanistan",
      fa: "ننګرهار، افغانستان",
      ps: "ننګرهار، افغانستان",
    },
    date: {
      en: "May 2026",
      fa: "می ۲۰۲۶",
      ps: "می ۲۰۲۶",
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
    category: {
      en: "Community",
      fa: "جامعه",
      ps: "ټولنه",
    },
    title: {
      en: "Returning Safe Land to Families",
      fa: "بازگرداندن زمین‌های امن به خانواده‌ها",
      ps: "کورنيو ته د خوندي ځمکو بېرته سپارل",
    },
    description: {
      en: "Safe land means more opportunities for families, farmers, and communities to rebuild their future.",
      fa: "زمین‌های امن فرصت‌های بیشتری برای خانواده‌ها، کشاورزان و جوامع فراهم می‌کنند تا آینده خود را دوباره بسازند.",
      ps: "خوندي ځمکې کورنیو، بزګرانو او ټولنو ته ډېر فرصتونه برابروي، ترڅو خپل راتلونکی بېرته جوړ کړي.",
    },
    location: {
      en: "Kandahar, Afghanistan",
      fa: "قندهار، افغانستان",
      ps: "کندهار، افغانستان",
    },
    date: {
      en: "April 2026",
      fa: "اپریل ۲۰۲۶",
      ps: "اپرېل ۲۰۲۶",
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
    category: {
      en: "Human Impact",
      fa: "تأثیر انسانی",
      ps: "پر انسانانو اغېز",
    },
    title: {
      en: "Living Without the Fear of Mines",
      fa: "زندگی بدون ترس از ماین‌ها",
      ps: "د ماینونو له وېرې پرته ژوند",
    },
    description: {
      en: "For families living near contaminated areas, mine action creates hope and a safer environment for everyone.",
      fa: "برای خانواده‌هایی که در نزدیکی مناطق آلوده زندگی می‌کنند، فعالیت‌های ماین‌پاکی امید و محیطی امن‌تر برای همه ایجاد می‌کند.",
      ps: "د هغو کورنیو لپاره چې ککړو سیمو ته نږدې ژوند کوي، د ماین پاکۍ چارې هیلې او د ټولو لپاره خوندي چاپېریال رامنځته کوي.",
    },
    location: {
      en: "Herat, Afghanistan",
      fa: "هرات، افغانستان",
      ps: "هرات، افغانستان",
    },
    date: {
      en: "March 2026",
      fa: "مارچ ۲۰۲۶",
      ps: "مارچ ۲۰۲۶",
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
    category: {
      en: "Education",
      fa: "آموزش",
      ps: "ښوونه او روزنه",
    },
    title: {
      en: "Teaching Communities to Stay Safe",
      fa: "آموزش جوامع برای حفظ مصونیت",
      ps: "د ټولنو د خوندیتوب لپاره زده کړې",
    },
    description: {
      en: "Mine risk education helps children and communities recognize dangerous objects and make safer decisions.",
      fa: "آموزش خطرات ماین‌ها به کودکان و جوامع کمک می‌کند تا اشیای خطرناک را شناسایی کرده و تصمیم‌های ایمن‌تری بگیرند.",
      ps: "د ماینونو د خطرونو په اړه زده کړه له ماشومانو او ټولنو سره مرسته کوي، ترڅو خطرناک توکي وپېژني او خوندي پرېکړې وکړي.",
    },
    location: {
      en: "Bamyan, Afghanistan",
      fa: "بامیان، افغانستان",
      ps: "بامیان، افغانستان",
    },
    date: {
      en: "February 2026",
      fa: "فبروری ۲۰۲۶",
      ps: "فبروري ۲۰۲۶",
    },
  },
];

/* =========================================================
   SECTION TRANSLATIONS
========================================================= */

const sectionTranslations = {
  en: {
    eyebrow: "Voices of Impact",
    title: "Stories That Make a Difference",
    description:
      "Discover the real stories of people and communities whose lives have been touched by DAFA's humanitarian mine action work.",
    latest: "Latest Story",
    more: "More Stories",
    communityTitle: "Voices From Our Communities",
    readFull: "Read Full Story",
    read: "Read Story",
    previousImage: "Previous story image",
    nextImage: "Next story image",
    showImage: "Show image",
  },

  fa: {
    eyebrow: "صدای تأثیرگذاری",
    title: "داستان‌هایی که تغییر ایجاد می‌کنند",
    description:
      "با داستان‌های واقعی افراد و جوامعی آشنا شوید که زندگی‌شان از فعالیت‌های بشردوستانه ماین‌پاکی مؤسسه DAFA تأثیر پذیرفته است.",
    latest: "تازه‌ترین داستان",
    more: "داستان‌های بیشتر",
    communityTitle: "صدای جوامع ما",
    readFull: "خواندن داستان کامل",
    read: "خواندن داستان",
    previousImage: "تصویر قبلی داستان",
    nextImage: "تصویر بعدی داستان",
    showImage: "نمایش تصویر",
  },

  ps: {
    eyebrow: "د اغېز غږونه",
    title: "هغه کیسې چې بدلون راولي",
    description:
      "د هغو خلکو او ټولنو له رښتینو کیسو سره بلد شئ چې ژوند یې د DAFA د بشري ماین پاکۍ له فعالیتونو څخه اغېزمن شوی دی.",
    latest: "وروستۍ کیسه",
    more: "نورې کیسې",
    communityTitle: "زموږ د ټولنو غږونه",
    readFull: "بشپړه کیسه ولولئ",
    read: "کیسه ولولئ",
    previousImage: "د کیسې مخکینی انځور",
    nextImage: "د کیسې راتلونکی انځور",
    showImage: "انځور ښکاره کړئ",
  },
};

/* =========================================================
   STORIES CARDS COMPONENT
========================================================= */

export default function StoriesCards() {
  const [language, setLanguage] = useState(getLanguage);
  const [currentImage, setCurrentImage] = useState(0);

  const isRTL = language !== "en";
  const content = sectionTranslations[language];

  /* =====================================================
     LANGUAGE CHANGE LISTENERS
  ====================================================== */

  useEffect(() => {
    const updateLanguage = () => {
      setLanguage(getLanguage());
    };

    window.addEventListener("languageChanged", updateLanguage);
    window.addEventListener("storage", updateLanguage);

    const observer = new MutationObserver(updateLanguage);

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang", "dir"],
    });

    return () => {
      window.removeEventListener("languageChanged", updateLanguage);
      window.removeEventListener("storage", updateLanguage);
      observer.disconnect();
    };
  }, []);

  /* =====================================================
     STORIES
  ====================================================== */

  const latestStory = storiesCardsData[storiesCardsData.length - 1];

  const otherStories = storiesCardsData
    .filter((story) => story.id !== latestStory?.id)
    .slice(0, 4);

  const gallery = useMemo(() => {
    if (latestStory?.gallery?.length > 0) {
      return latestStory.gallery;
    }

    return latestStory?.image ? [latestStory.image] : [];
  }, [latestStory]);

  /* =====================================================
     AUTO IMAGE SLIDER
  ====================================================== */

  useEffect(() => {
    if (gallery.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImage((previous) => (previous + 1) % gallery.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [gallery.length]);

  // Reset slider when featured story changes.
  useEffect(() => {
    setCurrentImage(0);
  }, [latestStory?.id]);

  /* =====================================================
     TRANSLATION HELPER
  ====================================================== */

  const translateStory = (value) => {
    if (typeof value === "string") return value;
    return value?.[language] || value?.en || "";
  };

  const getArrowDirection = (reverse = false) => {
    if (isRTL) return reverse ? "left" : "right";
    return reverse ? "right" : "left";
  };

  /* =====================================================
     SAFETY
  ====================================================== */

  if (!latestStory) return null;

  return (
    <section
      id="success-stories"
      dir={isRTL ? "rtl" : "ltr"}
      lang={language}
      className="
        bg-[#F7FBF8]
        px-5 py-20
        sm:px-8
        lg:px-10 lg:py-28
        xl:px-12
      "
    >
      <div className="mx-auto max-w-7xl">
        {/* =====================================================
            SECTION HEADER
        ====================================================== */}

        <div className="mb-12 max-w-3xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[2px] w-8 rounded-full bg-[#F97316]" />

            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0F8A63] sm:text-xs">
              {content.eyebrow}
            </span>

            <span className="h-[2px] w-8 rounded-full bg-[#F97316]" />
          </div>

          <h2 className="text-3xl font-extrabold tracking-[-0.035em] text-[#0F172A] sm:text-4xl lg:text-5xl">
            {content.title}
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
            {content.description}
          </p>
        </div>

        {/* =====================================================
            FEATURED / LATEST STORY
        ====================================================== */}

        <article
          className="
            group relative h-[500px] overflow-hidden
            rounded-2xl border border-[#0B3D2E]/10
            bg-[#0B3D2E]
            shadow-[0_14px_35px_rgba(15,23,42,0.09)]
            transition-all duration-500
            hover:-translate-y-1
            hover:shadow-[0_22px_50px_rgba(15,23,42,0.15)]
            sm:h-[560px]
            sm:rounded-3xl
          "
        >
          {/* Image Slider */}

          <div className="absolute inset-0 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={gallery[currentImage]}
                src={gallery[currentImage]}
                alt={translateStory(latestStory.title)}
                initial={{
                  opacity: 0,
                  scale: 1.06,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                }}
                transition={{
                  opacity: {
                    duration: 0.8,
                    ease: "easeInOut",
                  },
                  scale: {
                    duration: 1,
                    ease: "easeOut",
                  },
                }}
                className="
                  absolute inset-0
                  h-full w-full
                  object-cover
                  transition-transform duration-700
                  group-hover:scale-[1.055]
                "
              />
            </AnimatePresence>
          </div>

          {/* Image Overlays */}

          <div
            aria-hidden="true"
            className="
              absolute inset-0
              bg-gradient-to-t
              from-[#031F18]
              via-[#0B3D2E]/45
              to-black/5
              opacity-95
            "
          />

          <div
            aria-hidden="true"
            className="
              absolute inset-x-0 bottom-0
              h-2/3
              bg-gradient-to-t
              from-[#031F18]
              via-[#031F18]/80
              to-transparent
            "
          />

          {/* Top Meta */}

          <div className="absolute inset-x-6 top-6 flex items-start justify-between gap-4 sm:inset-x-8 sm:top-8">
            <span
              className="
                rounded-full
                border border-white/20
                bg-[#031F18]/45
                px-3 py-1.5
                text-[9px]
                font-extrabold
                uppercase
                tracking-[0.16em]
                text-white
                backdrop-blur-md
              "
            >
              {content.latest}
            </span>

            <span
              className="
                rounded-full
                border border-white/20
                bg-white/10
                px-3 py-1.5
                text-[9px]
                font-extrabold
                uppercase
                tracking-[0.14em]
                text-white
                backdrop-blur-md
              "
            >
              {translateStory(latestStory.category)}
            </span>
          </div>

          {/* Slider Controls */}

          {gallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setCurrentImage(
                    (currentImage - 1 + gallery.length) % gallery.length,
                  )
                }
                aria-label={content.previousImage}
                className={`
                  absolute ${isRTL ? "right-5" : "left-5"} top-1/2 z-20
                  flex h-10 w-10
                  -translate-y-1/2
                  items-center justify-center
                  rounded-full
                  border border-white/20
                  bg-[#031F18]/40
                  text-lg text-white
                  backdrop-blur-md
                  transition-all duration-300
                  hover:border-[#F97316]
                  hover:bg-[#031F18]/70
                  hover:text-[#F97316]
                  focus:outline-none
                  focus:ring-2
                  focus:ring-[#F97316]
                `}
              >
                {isRTL ? "›" : "‹"}
              </button>

              <button
                type="button"
                onClick={() =>
                  setCurrentImage((currentImage + 1) % gallery.length)
                }
                aria-label={content.nextImage}
                className={`
                  absolute ${isRTL ? "left-5" : "right-5"} top-1/2 z-20
                  flex h-10 w-10
                  -translate-y-1/2
                  items-center justify-center
                  rounded-full
                  border border-white/20
                  bg-[#031F18]/40
                  text-lg text-white
                  backdrop-blur-md
                  transition-all duration-300
                  hover:border-[#F97316]
                  hover:bg-[#031F18]/70
                  hover:text-[#F97316]
                  focus:outline-none
                  focus:ring-2
                  focus:ring-[#F97316]
                `}
              >
                {isRTL ? "‹" : "›"}
              </button>
            </>
          )}

          {/* Slider Indicators */}

          {gallery.length > 1 && (
            <div
              className={`
                absolute bottom-7 z-20 flex items-center gap-2
                ${isRTL ? "left-7" : "right-7"}
              `}
            >
              {gallery.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setCurrentImage(index)}
                  aria-label={`${content.showImage} ${index + 1}`}
                  aria-current={currentImage === index ? "true" : undefined}
                  className="
                    flex h-6 items-center
                    focus:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-[#F97316]
                  "
                >
                  <span
                    className={`
                      h-[3px] rounded-full
                      transition-all duration-500
                      ${
                        currentImage === index
                          ? "w-8 bg-[#F97316]"
                          : "w-4 bg-white/45"
                      }
                    `}
                  />
                </button>
              ))}
            </div>
          )}

          {/* Featured Content */}

          <div
            className="
              absolute inset-x-0 bottom-0
              z-10 p-6
              sm:p-8
              lg:p-10
            "
          >
            <div
              className="
                mb-4 h-[3px] w-8
                rounded-full
                bg-[#F97316]
                transition-all duration-500
                group-hover:w-14
              "
            />

            {/* Metadata */}

            <div className="mb-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] font-bold uppercase tracking-[0.13em] text-white/65">
              <span className="inline-flex items-center gap-2">
                <FaMapMarkerAlt className="shrink-0 text-[#F97316]" />
                {translateStory(latestStory.location)}
              </span>

              <span className="inline-flex items-center gap-2">
                <FaCalendarAlt className="shrink-0 text-[#F97316]" />
                {translateStory(latestStory.date)}
              </span>
            </div>

            {/* Title */}

            <h3
              className="
                max-w-3xl
                text-2xl font-extrabold
                leading-tight
                tracking-[-0.025em]
                text-white
                sm:text-3xl
                lg:text-4xl
              "
            >
              {translateStory(latestStory.title)}
            </h3>

            {/* Description */}

            <p
              className="
                mt-3 max-w-2xl
                line-clamp-2
                text-sm leading-6
                text-white/75
                sm:text-base
                sm:leading-7
              "
            >
              {translateStory(latestStory.description)}
            </p>

            {/* CTA */}

            <Link
              to={`/resources/stories/${latestStory.slug}`}
              className="
                group/link
                mt-5 inline-flex
                min-h-10 items-center gap-3
                border-b border-white/30
                pb-1
                text-xs font-bold
                text-white
                transition-all duration-300
                hover:gap-4
                hover:border-[#F97316]
                hover:text-[#F97316]
              "
            >
              {content.readFull}

              <FaArrowRight
                className={`
                  text-[10px]
                  transition-transform duration-300
                  group-hover/link:translate-x-1
                  ${isRTL ? "rotate-180" : ""}
                `}
              />
            </Link>
          </div>
        </article>

        {/* =====================================================
            OTHER STORIES
        ====================================================== */}

        <div className="mt-16">
          {/* Heading */}

          <div className="mb-8">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-7 rounded-full bg-[#F97316]" />

              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0F8A63] sm:text-xs">
                {content.more}
              </span>
            </div>

            <h3 className="text-2xl font-extrabold tracking-[-0.025em] text-[#0F172A] sm:text-3xl">
              {content.communityTitle}
            </h3>
          </div>

          {/* Story Cards */}

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {otherStories.map((story, index) => (
              <motion.article
                key={story.id}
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
                  amount: 0.15,
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06,
                }}
                className="
                  group relative
                  h-[430px]
                  overflow-hidden
                  rounded-2xl
                  border border-[#0B3D2E]/10
                  bg-[#0B3D2E]
                  shadow-[0_14px_35px_rgba(15,23,42,0.09)]
                  transition-all duration-500
                  hover:-translate-y-1
                  hover:shadow-[0_22px_50px_rgba(15,23,42,0.15)]
                  sm:rounded-3xl
                "
              >
                {/* Image */}

                <div className="absolute inset-0 overflow-hidden">
                  <img
                    src={story.image}
                    alt={translateStory(story.title)}
                    loading="lazy"
                    className="
                      h-full w-full
                      object-cover
                      transition-transform
                      duration-700
                      group-hover:scale-[1.055]
                    "
                  />
                </div>

                {/* Dark Overlay */}

                <div
                  aria-hidden="true"
                  className="
                    absolute inset-0
                    bg-gradient-to-t
                    from-[#031F18]
                    via-[#0B3D2E]/40
                    to-black/5
                    opacity-95
                  "
                />

                <div
                  aria-hidden="true"
                  className="
                    absolute inset-x-0 bottom-0
                    h-2/3
                    bg-gradient-to-t
                    from-[#031F18]
                    via-[#031F18]/75
                    to-transparent
                  "
                />

                {/* Number */}

                <div
                  className={`
                    absolute top-5
                    text-3xl font-light
                    leading-none
                    tracking-[-0.05em]
                    text-white/90
                    ${isRTL ? "right-5" : "left-5"}
                  `}
                >
                  {String(index + 1).padStart(2, "0")}
                </div>

                {/* Category */}

                <span
                  className={`
                    absolute top-5
                    rounded-full
                    border border-white/20
                    bg-[#031F18]/45
                    px-3 py-1.5
                    text-[9px]
                    font-extrabold
                    uppercase
                    tracking-[0.14em]
                    text-white
                    backdrop-blur-md
                    ${isRTL ? "left-5" : "right-5"}
                  `}
                >
                  {translateStory(story.category)}
                </span>

                {/* Content */}

                <div
                  className="
                    absolute inset-x-0 bottom-0
                    z-10 p-5
                    sm:p-6
                  "
                >
                  {/* Accent */}

                  <div
                    className="
                      mb-4 h-[3px] w-8
                      rounded-full
                      bg-[#F97316]
                      transition-all duration-500
                      group-hover:w-14
                    "
                  />

                  {/* Metadata */}

                  <div
                    className="
                      mb-3
                      flex flex-col gap-1.5
                      text-[9px]
                      font-bold
                      uppercase
                      tracking-[0.1em]
                      text-white/60
                    "
                  >
                    <span className="inline-flex items-center gap-2">
                      <FaMapMarkerAlt className="shrink-0 text-[#F97316]" />
                      {translateStory(story.location)}
                    </span>

                    <span className="inline-flex items-center gap-2">
                      <FaCalendarAlt className="shrink-0 text-[#F97316]" />
                      {translateStory(story.date)}
                    </span>
                  </div>

                  {/* Title */}

                  <h4
                    className="
                      line-clamp-2
                      text-lg
                      font-extrabold
                      leading-snug
                      text-white
                    "
                  >
                    {translateStory(story.title)}
                  </h4>

                  {/* Description */}

                  <p
                    className="
                      mt-3
                      line-clamp-2
                      text-sm
                      leading-6
                      text-white/70
                    "
                  >
                    {translateStory(story.description)}
                  </p>

                  {/* CTA */}

                  <Link
                    to={`/resources/stories/${story.slug}`}
                    className="
                      group/link
                      mt-5 inline-flex
                      min-h-9 items-center
                      gap-3
                      border-b
                      border-white/30
                      pb-1
                      text-xs
                      font-bold
                      text-white
                      transition-all duration-300
                      hover:gap-4
                      hover:border-[#F97316]
                      hover:text-[#F97316]
                    "
                  >
                    {content.read}

                    <FaArrowRight
                      className={`
                        text-[10px]
                        transition-transform
                        duration-300
                        group-hover/link:translate-x-1
                        ${isRTL ? "rotate-180" : ""}
                      `}
                    />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
