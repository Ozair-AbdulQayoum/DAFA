import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaArrowRight, FaCheck } from "react-icons/fa";

// =====================================================
// IMAGES
// =====================================================

const images = [
  {
    src: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1400&q=85",
    alt: {
      en: "Humanitarian team supporting communities",
      fa: "تیم بشردوستانه در حمایت از جوامع",
      ps: "د بشري مرستو ټیم د ټولنو په ملاتړ کې",
    },
  },
  {
    src: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1400&q=85",
    alt: {
      en: "Humanitarian workers supporting local communities",
      fa: "کارکنان بشردوستانه در حمایت از جوامع محلی",
      ps: "بشري کارکوونکي د سیمه‌ییزو ټولنو په ملاتړ کې",
    },
  },
  {
    src: "https://images.unsplash.com/photo-1489493585363-d69421e0edd3?auto=format&fit=crop&w=1400&q=85",
    alt: {
      en: "Community development and humanitarian support",
      fa: "توسعه جامعه و حمایت بشردوستانه",
      ps: "د ټولنې پرمختګ او بشري ملاتړ",
    },
  },
  {
    src: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=1400&q=85",
    alt: {
      en: "Humanitarian community assistance",
      fa: "کمک‌های بشردوستانه به جامعه",
      ps: "ټولنې ته بشري مرستې",
    },
  },
];

// =====================================================
// TRANSLATIONS
// =====================================================

const translations = {
  en: {
    eyebrow: "WHO WE ARE",
    title: "Working Together for a Safer Afghanistan",
    description:
      "The Demining Agency for Afghanistan (DAFA) is a humanitarian organization dedicated to reducing the impact of landmines and explosive remnants of war on communities across Afghanistan.",
    paragraphs: [
      "DAFA works to protect lives and support communities affected by landmines and other explosive hazards. Through humanitarian mine action, we help make contaminated areas safer and enable people to access land, essential services, livelihoods, and opportunities for development.",
      "Our work is rooted in a strong understanding of the communities we serve. By working closely with local communities, authorities, partners, and other humanitarian organizations, DAFA identifies priorities and delivers mine-action activities where they are needed most.",
      "From surveying and clearance to explosive ordnance disposal, risk education, and support for affected communities, our teams remain committed to delivering professional, responsible, and people-centered humanitarian services.",
    ],
    highlights: [
      {
        number: "01",
        title: "Community Focused",
        text: "Putting the safety and needs of affected communities at the center of our work.",
      },
      {
        number: "02",
        title: "Humanitarian Action",
        text: "Reducing the human impact of landmines and explosive remnants of war.",
      },
      {
        number: "03",
        title: "Professional Teams",
        text: "Delivering mine-action activities through trained and dedicated field teams.",
      },
    ],
    statement: {
      label: "OUR PURPOSE",
      text: "Creating safer environments where communities can live, work, and build their future with confidence.",
    },
    imageCaption: "Serving communities across Afghanistan",
    slideLabel: "Show image",
  },

  fa: {
    eyebrow: "ما کی هستیم",
    title: "همکاری برای افغانستانی امن‌تر",
    description:
      "مؤسسه ماین‌پاکی برای افغانستان (DAFA) یک نهاد بشردوستانه است که با هدف کاهش تأثیر ماین‌ها و مواد منفجره باقی‌مانده از جنگ بر جوامع سراسر افغانستان فعالیت می‌کند.",
    paragraphs: [
      "DAFA برای حفاظت از جان انسان‌ها و حمایت از جوامعی که از ماین‌ها و سایر خطرات انفجاری آسیب دیده‌اند، فعالیت می‌کند. ما از طریق فعالیت‌های بشردوستانه ماین‌پاکی، مناطق آلوده را ایمن‌تر ساخته و زمینه دسترسی مردم به زمین، خدمات اساسی، معیشت و فرصت‌های توسعه را فراهم می‌کنیم.",
      "فعالیت‌های ما بر شناخت عمیق از جوامعی که به آن‌ها خدمت می‌کنیم استوار است. DAFA با همکاری نزدیک با جوامع محلی، مقامات، شرکا و سایر سازمان‌های بشردوستانه، اولویت‌ها را شناسایی کرده و فعالیت‌های ماین‌پاکی را در مناطقی که بیشترین نیاز وجود دارد، اجرا می‌کند.",
      "از بررسی و پاک‌سازی مناطق آلوده گرفته تا خنثی‌سازی مواد منفجره، آموزش خطرات ماین و حمایت از جوامع آسیب‌دیده، تیم‌های ما متعهد به ارائه خدمات بشردوستانه مسلکی، مسئولانه و مردم‌محور هستند.",
    ],
    highlights: [
      {
        number: "01",
        title: "تمرکز بر جامعه",
        text: "قرار دادن امنیت و نیازهای جوامع آسیب‌دیده در مرکز فعالیت‌های ما.",
      },
      {
        number: "02",
        title: "اقدامات بشردوستانه",
        text: "کاهش تأثیرات انسانی ماین‌ها و مواد منفجره باقی‌مانده از جنگ.",
      },
      {
        number: "03",
        title: "تیم‌های مسلکی",
        text: "اجرای فعالیت‌های ماین‌پاکی توسط تیم‌های آموزش‌دیده و متعهد.",
      },
    ],
    statement: {
      label: "هدف ما",
      text: "ایجاد محیطی امن‌تر تا جوامع بتوانند با اطمینان زندگی کنند، کار نمایند و آینده خود را بسازند.",
    },
    imageCaption: "در خدمت جوامع سراسر افغانستان",
    slideLabel: "نمایش تصویر",
  },

  ps: {
    eyebrow: "موږ څوک یو",
    title: "د خوندي افغانستان لپاره ګډ کار",
    description:
      "د افغانستان د ماین پاکۍ مؤسسه (DAFA) یوه بشري اداره ده چې په ټول افغانستان کې د ماینونو او جګړې د پاتې چاودېدونکو توکو پر خلکو د اغېزو د کمولو لپاره کار کوي.",
    paragraphs: [
      "DAFA د خلکو د ژوند ژغورلو او هغو ټولنو د ملاتړ لپاره کار کوي چې د ماینونو او نورو چاودېدونکو توکو له خطر سره مخ دي. موږ د بشري ماین پاکۍ د فعالیتونو له لارې ککړې سیمې خوندي کوو او خلکو ته ځمکو، اړینو خدمتونو، د ژوند د سرچینو او پرمختیایي فرصتونو ته د لاسرسي زمینه برابروو.",
      "زموږ فعالیتونه د هغو ټولنو د اړتیاوو پر ژورې پوهې ولاړ دي چې موږ ورته خدمت کوو. DAFA له سیمه‌ییزو ټولنو، چارواکو، شریکانو او نورو بشري ادارو سره په نږدې همکارۍ لومړیتوبونه پېژني او د ماین پاکۍ فعالیتونه په هغو سیمو کې ترسره کوي چې ډېره اړتیا ورته وي.",
      "د سروې او پاکولو څخه نیولې، د چاودېدونکو توکو خنثی کولو، د ماینونو د خطرونو د پوهاوي او د اغېزمنو ټولنو تر ملاتړ پورې، زموږ ټیمونه د مسلکي، مسؤلانه او خلکو ته د لومړیتوب ورکولو بشري خدمتونو وړاندې کولو ته ژمن دي.",
    ],
    highlights: [
      {
        number: "01",
        title: "ټولنې ته لومړیتوب",
        text: "د اغېزمنو ټولنو خوندیتوب او اړتیاوې زموږ د فعالیتونو په مرکز کې دي.",
      },
      {
        number: "02",
        title: "بشري فعالیتونه",
        text: "د ماینونو او جګړې د پاتې چاودېدونکو توکو د انساني اغېزو کمول.",
      },
      {
        number: "03",
        title: "مسلکي ټیمونه",
        text: "د روزل شویو او ژمنو ساحوي ټیمونو له لارې د ماین پاکۍ فعالیتونه ترسره کول.",
      },
    ],
    statement: {
      label: "زموږ موخه",
      text: "د داسې خوندي چاپېریال رامنځته کول چېرې چې ټولنې په ډاډه زړه ژوند، کار او خپل راتلونکی جوړ کړي.",
    },
    imageCaption: "په ټول افغانستان کې د ټولنو خدمت",
    slideLabel: "انځور ښکاره کړئ",
  },
};

// =====================================================
// LANGUAGE HELPER
// =====================================================

const getLanguage = () => {
  try {
    // The saved language is checked first.
    const savedLanguage = localStorage.getItem("dafa:language");

    // HTML language is used as a fallback.
    const htmlLanguage = document.documentElement.lang;

    const currentLanguage = (
      savedLanguage ||
      htmlLanguage ||
      "en"
    ).toLowerCase();

    if (currentLanguage.startsWith("fa")) return "fa";
    if (currentLanguage.startsWith("ps")) return "ps";

    return "en";
  } catch (error) {
    console.error("Language detection error:", error);
    return "en";
  }
};

// =====================================================
// ABOUT COMPONENT
// =====================================================

export default function About() {
  const shouldReduceMotion = useReducedMotion();

  const [language, setLanguage] = useState(getLanguage);
  const [activeImage, setActiveImage] = useState(0);

  const content = translations[language] || translations.en;
  const isRTL = language === "fa" || language === "ps";

  // =====================================================
  // LIVE LANGUAGE DETECTION
  // =====================================================

  useEffect(() => {
    const updateLanguage = () => {
      const newLanguage = getLanguage();

      setLanguage((previousLanguage) =>
        previousLanguage === newLanguage ? previousLanguage : newLanguage,
      );
    };

    // Detect changes to the HTML lang attribute.
    const observer = new MutationObserver(updateLanguage);

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });

    // Detect custom language changes from the Navbar.
    window.addEventListener("languageChanged", updateLanguage);

    // Detect changes made in another browser tab.
    window.addEventListener("storage", updateLanguage);

    // Fallback: detect same-tab localStorage changes.
    const languageInterval = window.setInterval(updateLanguage, 300);

    updateLanguage();

    return () => {
      observer.disconnect();

      window.removeEventListener("languageChanged", updateLanguage);

      window.removeEventListener("storage", updateLanguage);

      window.clearInterval(languageInterval);
    };
  }, []);

  // =====================================================
  // AUTO IMAGE SLIDER
  // =====================================================

  useEffect(() => {
    if (shouldReduceMotion) return;

    const interval = window.setInterval(() => {
      setActiveImage((previous) => (previous + 1) % images.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [shouldReduceMotion]);

  // =====================================================
  // ANIMATIONS
  // =====================================================

  const reveal = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 25,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  const transition = {
    duration: shouldReduceMotion ? 0 : 0.7,
    ease: [0.22, 1, 0.36, 1],
  };

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <section
      dir={isRTL ? "rtl" : "ltr"}
      lang={language}
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* SECTION HEADER */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={reveal}
          transition={transition}
          className="mb-12 max-w-3xl"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-12 bg-[#F97316]" />

            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#0A5A42]">
              {content.eyebrow}
            </span>
          </div>

          <h2 className="text-3xl font-black leading-tight tracking-tight text-[#0B3D2E] sm:text-4xl lg:text-5xl">
            {content.title}
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            {content.description}
          </p>
        </motion.div>

        {/* MAIN CONTENT */}

        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* IMAGE SLIDER */}

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
            transition={transition}
            className="relative"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-[#F8FBF9] shadow-[0_20px_55px_rgba(11,61,46,0.10)]">
              {images.map((image, index) => (
                <img
                  key={image.src}
                  src={image.src}
                  alt={image.alt[language]}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ${
                    activeImage === index
                      ? "scale-100 opacity-100"
                      : "scale-105 opacity-0"
                  }`}
                />
              ))}

              <div className="absolute inset-0 bg-gradient-to-t from-[#082F24]/40 to-transparent" />

              <div
                className={`absolute bottom-5 text-white ${
                  isRTL ? "right-5 text-right" : "left-5 text-left"
                }`}
              >
                <span className="text-xs font-bold uppercase tracking-[0.2em]">
                  DAFA
                </span>

                <p className="mt-1 text-sm font-medium">
                  {content.imageCaption}
                </p>
              </div>
            </div>

            {/* SLIDER INDICATORS */}

            <div className="mt-5 flex items-center justify-center gap-2">
              {images.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`${content.slideLabel} ${index + 1}`}
                  aria-current={activeImage === index ? "true" : undefined}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeImage === index
                      ? "w-9 bg-[#F97316]"
                      : "w-3 bg-[#0B3D2E]/20 hover:bg-[#0B3D2E]/50"
                  }`}
                />
              ))}
            </div>
          </motion.div>

          {/* ABOUT TEXT */}

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
            transition={{ ...transition, delay: 0.1 }}
          >
            <div className="space-y-5">
              {content.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[15px] leading-8 text-slate-600 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* HIGHLIGHTS */}

            <div className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {content.highlights.map((item) => (
                <div
                  key={item.number}
                  className="group flex items-start gap-4 border-t border-[#0B3D2E]/10 py-4 transition-all duration-300"
                >
                  <span className="shrink-0 text-sm font-black text-[#F97316]">
                    {item.number}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-[#0B3D2E]">{item.title}</h3>

                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      {item.text}
                    </p>
                  </div>

                  <FaCheck className="mt-1 shrink-0 text-xs text-[#F97316]" />
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* PURPOSE STATEMENT */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={reveal}
          transition={transition}
          className="relative mt-16 overflow-hidden bg-[#0B3D2E] px-7 py-9 sm:px-10 sm:py-11 lg:px-14"
        >
          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F97316]">
                {content.statement.label}
              </span>

              <h3 className="mt-3 text-xl font-bold leading-8 text-white sm:text-2xl sm:leading-9">
                {content.statement.text}
              </h3>
            </div>

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F97316] text-white">
              <FaArrowRight className={isRTL ? "rotate-180" : ""} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
