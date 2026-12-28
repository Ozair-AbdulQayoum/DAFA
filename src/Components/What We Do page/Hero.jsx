import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// ============================================================
// LANGUAGE
// ============================================================

const getLanguage = () => {
  try {
    const saved = localStorage.getItem("dafa:language");
    const htmlLang = document.documentElement.lang;
    const lang = (saved || htmlLang || "en").toLowerCase();

    if (lang.startsWith("fa")) return "fa";
    if (lang.startsWith("ps")) return "ps";

    return "en";
  } catch {
    return "en";
  }
};

// ============================================================
// TRANSLATIONS
// ============================================================

const translations = {
  en: {
    eyebrow: "What We Do",
    title: "Working Together",
    highlight: "For Safer Communities",
    description:
      "DAFA works to reduce the impact of landmines and explosive remnants of war by delivering humanitarian mine action services across Afghanistan.",
    supporting: [
      "Humanitarian mine action",
      "Safer communities",
      "Afghanistan",
    ],
    categories: [
      "Humanitarian Action",
      "Community Engagement",
      "Field Operations",
      "Safer Communities",
    ],
    imageTitles: [
      "Working together to create safer communities",
      "Supporting communities across Afghanistan",
      "Delivering humanitarian action in the field",
      "Building safer futures for affected communities",
    ],
    imageAlts: [
      "Humanitarian field work",
      "Community humanitarian work",
      "Field humanitarian operation",
      "Humanitarian community support",
    ],
    previous: "Previous image",
    next: "Next image",
    showSlide: "Show slide",
  },

  fa: {
    eyebrow: "فعالیت‌های ما",
    title: "همکاری برای",
    highlight: "جوامع امن‌تر",
    description:
      "مؤسسه ماین‌پاکی برای افغانستان (DAFA) با ارائه خدمات بشردوستانه ماین‌پاکی در سراسر افغانستان، برای کاهش خطرات ناشی از ماین‌ها و مواد منفجره باقی‌مانده از جنگ تلاش می‌کند.",
    supporting: [
      "فعالیت‌های بشردوستانه ماین‌پاکی",
      "جوامع امن‌تر",
      "افغانستان",
    ],
    categories: [
      "اقدامات بشردوستانه",
      "مشارکت اجتماعی",
      "فعالیت‌های ساحوی",
      "جوامع امن‌تر",
    ],
    imageTitles: [
      "همکاری برای ایجاد جوامع امن‌تر",
      "حمایت از جوامع در سراسر افغانستان",
      "اجرای فعالیت‌های بشردوستانه در ساحه",
      "ساختن آینده‌ای امن‌تر برای جوامع آسیب‌دیده",
    ],
    imageAlts: [
      "فعالیت‌های بشردوستانه در ساحه",
      "فعالیت‌های بشردوستانه اجتماعی",
      "عملیات بشردوستانه در ساحه",
      "حمایت بشردوستانه از جوامع",
    ],
    previous: "تصویر قبلی",
    next: "تصویر بعدی",
    showSlide: "نمایش اسلاید",
  },

  ps: {
    eyebrow: "زموږ فعالیتونه",
    title: "په ګډه کار کوو",
    highlight: "د خوندي ټولنو لپاره",
    description:
      "د افغانستان د ماین پاکۍ اداره (DAFA) په ټول افغانستان کې د بشري ماین پاکۍ خدمتونو په وړاندې کولو سره هڅه کوي چې د ماینونو او د جګړې د پاتې چاودېدونکو توکو خطرونه راکم کړي.",
    supporting: ["بشري ماین پاکي", "خوندي ټولنې", "افغانستان"],
    categories: [
      "بشري فعالیتونه",
      "د ټولنې ګډون",
      "ساحوي عملیات",
      "خوندي ټولنې",
    ],
    imageTitles: [
      "د خوندي ټولنو د جوړولو لپاره په ګډه کار کول",
      "په ټول افغانستان کې د ټولنو ملاتړ",
      "په ساحه کې د بشري فعالیتونو ترسره کول",
      "د زیانمنو ټولنو لپاره د خوندي راتلونکي جوړول",
    ],
    imageAlts: [
      "په ساحه کې بشري فعالیتونه",
      "د ټولنې بشري فعالیتونه",
      "ساحوي بشري عملیات",
      "د ټولنو بشري ملاتړ",
    ],
    previous: "مخکینی انځور",
    next: "راتلونکی انځور",
    showSlide: "سلایډ وښایئ",
  },
};

// ============================================================
// HERO IMAGE DATA
// ============================================================

const imageSources = [
  "https://images.unsplash.com/photo-1576765608622-067973a79f53?auto=format&fit=crop&w=1800&q=85",
  "https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=1800&q=85",
  "https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&w=1800&q=85",
  "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1800&q=85",
];

const whatWeDoHeroData = imageSources.map((src, index) => ({
  id: index + 1,
  src,
}));

// ============================================================
// HERO COMPONENT
// ============================================================

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const [language, setLanguage] = useState(getLanguage);
  const [currentImage, setCurrentImage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const t = translations[language] || translations.en;
  const isRTL = language !== "en";

  const totalImages = whatWeDoHeroData.length;
  const activeImage = whatWeDoHeroData[currentImage];

  // ==========================================================
  // LANGUAGE LISTENER
  // ==========================================================

  useEffect(() => {
    const updateLanguage = () => {
      setLanguage(getLanguage());
    };

    window.addEventListener("languageChanged", updateLanguage);
    window.addEventListener("storage", updateLanguage);

    const interval = window.setInterval(updateLanguage, 300);

    return () => {
      window.removeEventListener("languageChanged", updateLanguage);
      window.removeEventListener("storage", updateLanguage);
      window.clearInterval(interval);
    };
  }, []);

  // ==========================================================
  // AUTOMATIC SLIDER
  // ==========================================================

  useEffect(() => {
    if (shouldReduceMotion || isPaused || totalImages <= 1) {
      return;
    }

    const autoSlide = window.setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % totalImages);
    }, 6000);

    return () => window.clearInterval(autoSlide);
  }, [shouldReduceMotion, isPaused, totalImages]);

  // ==========================================================
  // NEXT / PREVIOUS
  // ==========================================================

  const goToNext = () => {
    setCurrentImage((prev) => (prev + 1) % totalImages);
  };

  const goToPrevious = () => {
    setCurrentImage((prev) => (prev - 1 < 0 ? totalImages - 1 : prev - 1));
  };

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <section
      aria-labelledby="what-we-do-hero-title"
      lang={language}
      dir={isRTL ? "rtl" : "ltr"}
      className="
        relative
        min-h-[650px]
        overflow-hidden
        bg-[#06281E]
        sm:min-h-[680px]
        lg:min-h-[720px]
      "
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      {/* BACKGROUND IMAGE */}

      <div className="absolute inset-0 overflow-hidden">
        <AnimatePresence initial={false} mode="sync">
          {activeImage?.src && (
            <motion.img
              key={activeImage.id}
              src={activeImage.src}
              alt=""
              aria-hidden="true"
              initial={{
                opacity: 0,
                scale: shouldReduceMotion ? 1 : 1.08,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                scale: shouldReduceMotion ? 1 : 1.03,
              }}
              transition={{
                opacity: {
                  duration: shouldReduceMotion ? 0 : 1.4,
                  ease: "easeInOut",
                },
                scale: {
                  duration: shouldReduceMotion ? 0 : 6,
                  ease: [0.22, 1, 0.36, 1],
                },
              }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
        </AnimatePresence>
      </div>

      {/* DARK OVERLAY */}

      <div className="pointer-events-none absolute inset-0 bg-[#06281E]/60" />

      {/* GREEN GRADIENT */}

      <div
        className={`
          pointer-events-none
          absolute inset-0
          bg-gradient-to-r
          ${
            isRTL
              ? "from-[#06281E]/25 via-[#06281E]/55 to-[#06281E]/90"
              : "from-[#06281E]/90 via-[#06281E]/55 to-[#06281E]/25"
          }
        `}
      />

      {/* BOTTOM DEPTH */}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#06281E]/90 via-[#06281E]/40 to-transparent" />

      {/* MOBILE READABILITY */}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#06281E]/45 via-transparent to-[#06281E]/80 lg:hidden" />

      {/* HERO CONTENT */}

      <div
        className="
          relative z-10 mx-auto
          flex min-h-[650px] max-w-7xl
          items-center px-5 py-20
          sm:min-h-[680px] sm:px-8 sm:py-24
          lg:min-h-[720px] lg:px-10 lg:py-28
          xl:px-12
        "
      >
        <motion.div
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 28,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="w-full max-w-3xl"
        >
          {/* EYEBROW */}

          <div
            className={`flex items-center gap-3 ${
              isRTL ? "flex-row-reverse" : ""
            }`}
          >
            <span className="h-px w-9 bg-[#F97316] sm:w-11" />

            <p
              className={`
                text-xs font-bold text-[#A7F3D0] sm:text-sm
                ${isRTL ? "tracking-normal" : "uppercase tracking-[0.2em]"}
              `}
            >
              {t.eyebrow}
            </p>
          </div>

          {/* HEADING */}

          <h1
            id="what-we-do-hero-title"
            className={`
              mt-5 max-w-3xl
              text-[2.65rem] font-bold
              leading-[1.25] text-white
              sm:text-5xl md:text-6xl
              lg:text-[4rem] xl:text-[4.4rem]
              ${isRTL ? "tracking-normal" : "tracking-[-0.045em]"}
            `}
          >
            {t.title}

            <span className="mt-1 block text-[#A7F3D0]">{t.highlight}</span>
          </h1>

          {/* ACCENT */}

          <div
            className={`mt-7 flex items-center gap-3 ${
              isRTL ? "flex-row-reverse" : ""
            }`}
          >
            <span className="h-1 w-14 rounded-full bg-[#F97316]" />
            <span className="h-px w-20 bg-white/30" />
          </div>

          {/* DESCRIPTION */}

          <p
            className={`
              mt-6 max-w-2xl
              text-base leading-8 text-white/85
              sm:text-lg sm:leading-8
              ${isRTL ? "text-right" : "text-left"}
            `}
          >
            {t.description}
          </p>

          {/* SUPPORTING STATEMENT */}

          <div
            className={`
              mt-8 max-w-xl
              border-[#F97316]
              ${isRTL ? "border-r-2 pr-4" : "border-l-2 pl-4"}
            `}
          >
            <p
              className={`
                text-sm font-medium leading-7 text-white/90 sm:text-base
                ${isRTL ? "text-right" : "text-left"}
              `}
            >
              {t.supporting.map((item, index) => (
                <React.Fragment key={item}>
                  {index > 0 && <span className="mx-2 text-[#F97316]">•</span>}
                  {item}
                </React.Fragment>
              ))}
            </p>
          </div>
        </motion.div>
      </div>

      {/* SLIDER INFORMATION */}

      {totalImages > 1 && (
        <div className="absolute bottom-0 left-0 right-0 z-20">
          <div
            className="
              mx-auto flex max-w-7xl
              items-end justify-between gap-5
              px-5 pb-5 sm:px-8 sm:pb-7
              lg:px-10 xl:px-12
            "
          >
            {/* CURRENT IMAGE */}

            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentImage}-${language}`}
                initial={{
                  opacity: 0,
                  y: shouldReduceMotion ? 0 : 8,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: -5,
                }}
                transition={{ duration: 0.4 }}
                className="min-w-0"
              >
                <p
                  className={`
                    text-[10px] font-bold text-[#A7F3D0]
                    ${isRTL ? "tracking-normal" : "uppercase tracking-[0.18em]"}
                  `}
                >
                  {t.categories[currentImage]}
                </p>

                <p
                  className={`
                    mt-1 max-w-xs truncate
                    text-sm font-semibold text-white sm:max-w-md
                    ${isRTL ? "text-right" : "text-left"}
                  `}
                >
                  {t.imageTitles[currentImage]}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* CONTROLS */}

            <div className="flex shrink-0 items-center gap-2">
              <span className="mr-2 hidden text-xs font-semibold tracking-[0.12em] text-white/75 sm:block">
                {String(currentImage + 1).padStart(2, "0")}
                <span className="mx-1 text-[#F97316]">/</span>
                {String(totalImages).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={goToPrevious}
                aria-label={t.previous}
                className="
                  flex h-10 w-10 items-center justify-center
                  border border-white/30 bg-[#06281E]/55
                  text-white backdrop-blur-sm
                  transition-all duration-300
                  hover:border-[#F97316] hover:bg-[#F97316]
                  focus:outline-none focus-visible:ring-2
                  focus-visible:ring-[#F97316]
                "
              >
                <FaChevronLeft
                  className={`text-xs ${isRTL ? "rotate-180" : ""}`}
                />
              </button>

              <button
                type="button"
                onClick={goToNext}
                aria-label={t.next}
                className="
                  flex h-10 w-10 items-center justify-center
                  border border-white/30 bg-[#06281E]/55
                  text-white backdrop-blur-sm
                  transition-all duration-300
                  hover:border-[#F97316] hover:bg-[#F97316]
                  focus:outline-none focus-visible:ring-2
                  focus-visible:ring-[#F97316]
                "
              >
                <FaChevronRight
                  className={`text-xs ${isRTL ? "rotate-180" : ""}`}
                />
              </button>
            </div>
          </div>

          {/* PROGRESS */}

          <div
            className="
              mx-auto flex max-w-7xl gap-1
              px-5 pb-3 sm:px-8
              lg:px-10 xl:px-12
            "
            dir="ltr"
          >
            {whatWeDoHeroData.map((image, index) => (
              <button
                key={image.id}
                type="button"
                onClick={() => setCurrentImage(index)}
                aria-label={`${t.showSlide} ${index + 1}`}
                aria-current={currentImage === index ? "true" : undefined}
                className="
                  h-5 flex-1 max-w-24
                  focus:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#F97316]
                "
              >
                <span
                  className={`
                    block h-0.5 w-full
                    transition-all duration-500
                    ${currentImage === index ? "bg-[#F97316]" : "bg-white/35"}
                  `}
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
