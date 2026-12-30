import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import {
  FaCalendarAlt,
  FaCertificate,
  FaDownload,
  FaFilePdf,
  FaShieldAlt,
} from "react-icons/fa";

// =====================================================
// LANGUAGE
// =====================================================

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

// =====================================================
// CERTIFICATE DATA
// =====================================================

const certificates = [
  {
    id: 1,
    title: "DAFA Official Certificate",
    description:
      "Official certificate recognizing DAFA's commitment to professional humanitarian mine-action activities.",
    date: "December 2025",
    type: "Official Certificate",
    image:
      "https://d2xsxph8kpxj0f.cloudfront.net/310419663031859983/3L5tNb8JhpUjZayNjVpBfP/certification-visual-eabbLgFZAeKWxkrri4Wssp.webp",
    pdf: "/certificates/dafa-official-certificate-2025.pdf",
  },
  {
    id: 2,
    title: "Humanitarian Mine Action Certificate",
    description:
      "Certificate related to DAFA's humanitarian mine-action work and professional field activities.",
    date: "2025",
    type: "Humanitarian Mine Action",
    image:
      "https://img.magnific.com/vector-gratis/certificado-voluntario-ong-moderno_23-2149203849.jpg?q=80&semt=ais_hybrid&w=740",
    pdf: "/certificates/dafa-humanitarian-mine-action.pdf",
  },
  {
    id: 3,
    title: "Training & Capacity Building Certificate",
    description:
      "Official certificate recognizing participation in training and capacity-building activities.",
    date: "2025",
    type: "Training Certificate",
    image:
      "https://i.etsystatic.com/64197655/r/il/a7b504/7817763605/il_794xN.7817763605_7lvv.jpg",
    pdf: "/certificates/dafa-training-certificate.pdf",
  },
  {
    id: 4,
    title: "Professional Recognition Certificate",
    description:
      "Certificate recognizing DAFA's continued contribution to humanitarian activities and community safety.",
    date: "2024",
    type: "Professional Recognition",
    image:
      "https://media.licdn.com/dms/image/v2/D4D22AQES9aLWv-KdKg/feedshare-shrink_800/feedshare-shrink_800/0/1710489044684?e=2147483647&t=-xz6APOsNBUFly3eRXgQyLgqehbhX7TlVs2GZXmEtSw&v=beta",
    pdf: "/certificates/dafa-professional-recognition.pdf",
  },
  {
    id: 5,
    title: "Partnership Certificate",
    description:
      "Certificate reflecting DAFA's cooperation and partnership in humanitarian mine-action activities.",
    date: "2024",
    type: "Partnership",
    image:
      "https://d2xsxph8kpxj0f.cloudfront.net/310419663031859983/3L5tNb8JhpUjZayNjVpBfP/certification-visual-eabbLgFZAeKWxkrri4Wssp.webp",
    pdf: "/certificates/dafa-partnership-certificate.pdf",
  },
];

// =====================================================
// TRANSLATIONS
// =====================================================

const translations = {
  en: {
    eyebrow: "DAFA Documentation",
    heading: "Official",
    headingHighlight: "Certificates",
    description:
      "Explore DAFA's official certificates, recognitions, training documentation, and partnership records.",
    preview: "Document Preview",
    featured: "Featured",
    document: "Document",
    officialPDF: "Official PDF",
    issued: "Issued",
    download: "Download PDF",
    trustNote:
      "Official documentation is provided in PDF format for reference and download.",
    certificate: "Official Certificate",
    humanitarian: "Humanitarian Mine Action",
    training: "Training Certificate",
    recognition: "Professional Recognition",
    partnership: "Partnership",
    certificates: [
      {
        title: "DAFA Official Certificate",
        description:
          "Official certificate recognizing DAFA's commitment to professional humanitarian mine-action activities.",
        date: "December 2025",
      },
      {
        title: "Humanitarian Mine Action Certificate",
        description:
          "Certificate related to DAFA's humanitarian mine-action work and professional field activities.",
        date: "2025",
      },
      {
        title: "Training & Capacity Building Certificate",
        description:
          "Official certificate recognizing participation in training and capacity-building activities.",
        date: "2025",
      },
      {
        title: "Professional Recognition Certificate",
        description:
          "Certificate recognizing DAFA's continued contribution to humanitarian activities and community safety.",
        date: "2024",
      },
      {
        title: "Partnership Certificate",
        description:
          "Certificate reflecting DAFA's cooperation and partnership in humanitarian mine-action activities.",
        date: "2024",
      },
    ],
  },

  fa: {
    eyebrow: "اسناد دافا",
    heading: "تصدیق‌نامه‌های",
    headingHighlight: "رسمی",
    description:
      "با تصدیق‌نامه‌های رسمی، تقدیرنامه‌ها، اسناد آموزشی و مدارک همکاری دافا آشنا شوید.",
    preview: "پیش‌نمایش سند",
    featured: "ویژه",
    document: "سند",
    officialPDF: "فایل رسمی PDF",
    issued: "تاریخ صدور",
    download: "دانلود فایل PDF",
    trustNote: "اسناد رسمی برای مطالعه و دانلود در قالب PDF ارائه شده‌اند.",
    certificate: "تصدیق‌نامه رسمی",
    humanitarian: "ماین‌پاکی بشردوستانه",
    training: "تصدیق‌نامه آموزشی",
    recognition: "تقدیر مسلکی",
    partnership: "مشارکت",
    certificates: [
      {
        title: "تصدیق‌نامه رسمی دافا",
        description:
          "این تصدیق‌نامه تعهد دافا را به انجام فعالیت‌های مسلکی ماین‌پاکی بشردوستانه به رسمیت می‌شناسد.",
        date: "دسامبر ۲۰۲۵",
      },
      {
        title: "تصدیق‌نامه ماین‌پاکی بشردوستانه",
        description:
          "این تصدیق‌نامه به فعالیت‌های بشردوستانه ماین‌پاکی و کارهای مسلکی ساحوی دافا مربوط می‌شود.",
        date: "۲۰۲۵",
      },
      {
        title: "تصدیق‌نامه آموزش و ارتقای ظرفیت",
        description:
          "این تصدیق‌نامه اشتراک در برنامه‌های آموزشی و فعالیت‌های ارتقای ظرفیت را به رسمیت می‌شناسد.",
        date: "۲۰۲۵",
      },
      {
        title: "تصدیق‌نامه تقدیر مسلکی",
        description:
          "این تصدیق‌نامه از سهم‌گیری دوامدار دافا در فعالیت‌های بشردوستانه و تأمین مصونیت جوامع قدردانی می‌کند.",
        date: "۲۰۲۴",
      },
      {
        title: "تصدیق‌نامه مشارکت",
        description:
          "این تصدیق‌نامه نشان‌دهنده همکاری و مشارکت دافا در فعالیت‌های بشردوستانه ماین‌پاکی است.",
        date: "۲۰۲۴",
      },
    ],
  },

  ps: {
    eyebrow: "د دافا اسناد",
    heading: "رسمي",
    headingHighlight: "سندونه",
    description:
      "د دافا له رسمي سندونو، ستاینلیکونو، روزنیزو اسنادو او د همکارۍ له اسنادو سره بلد شئ.",
    preview: "د سند مخکتنه",
    featured: "ځانګړی",
    document: "سند",
    officialPDF: "رسمي PDF فایل",
    issued: "د صادرېدو نېټه",
    download: "PDF ډاونلوډ کړئ",
    trustNote: "رسمي اسناد د کتنې او ډاونلوډ لپاره د PDF په بڼه وړاندې شوي دي.",
    certificate: "رسمي سند",
    humanitarian: "بشري ماین پاکي",
    training: "روزنیز سند",
    recognition: "مسلکي ستاینه",
    partnership: "ملګرتیا",
    certificates: [
      {
        title: "د دافا رسمي سند",
        description:
          "دا رسمي سند د بشري ماین پاکۍ د مسلکي فعالیتونو په برخه کې د دافا ژمنتیا څرګندوي.",
        date: "دسمبر ۲۰۲۵",
      },
      {
        title: "د بشري ماین پاکۍ سند",
        description:
          "دا سند د دافا د بشري ماین پاکۍ فعالیتونو او مسلکي ساحوي کارونو پورې تړاو لري.",
        date: "۲۰۲۵",
      },
      {
        title: "د روزنې او ظرفیت لوړونې سند",
        description:
          "دا رسمي سند په روزنیزو پروګرامونو او د ظرفیت لوړونې په فعالیتونو کې ګډون تاییدوي.",
        date: "۲۰۲۵",
      },
      {
        title: "د مسلکي ستاینې سند",
        description:
          "دا سند د بشري فعالیتونو او د ټولنو د خوندیتوب په برخه کې د دافا دوامداره ونډه ستایي.",
        date: "۲۰۲۴",
      },
      {
        title: "د ملګرتیا سند",
        description:
          "دا سند د بشري ماین پاکۍ په فعالیتونو کې د دافا همکاري او ملګرتیا څرګندوي.",
        date: "۲۰۲۴",
      },
    ],
  },
};

// =====================================================
// HELPERS
// =====================================================

const getCertificateType = (type, content) => {
  const types = {
    "Official Certificate": content.certificate,
    "Humanitarian Mine Action": content.humanitarian,
    "Training Certificate": content.training,
    "Professional Recognition": content.recognition,
    Partnership: content.partnership,
  };

  return types[type] || type;
};

// =====================================================
// CERTIFICATE CARD
// =====================================================

function CertificateCard({
  certificate,
  index,
  content,
  isRTL,
  shouldReduceMotion,
}) {
  const isFeatured = index === 0;
  const translated = content.certificates[index];

  return (
    <motion.article
      key={certificate.id}
      initial={{
        opacity: 0,
        y: shouldReduceMotion ? 0 : 35,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        margin: "-70px",
      }}
      transition={{
        duration: 0.65,
        delay: shouldReduceMotion ? 0 : index * 0.06,
      }}
      className={`
        group relative overflow-hidden rounded-[24px]
        border border-[#0B3D2E]/10
        bg-white
        shadow-[0_12px_40px_rgba(15,23,42,0.07)]
        transition-all duration-500
        hover:-translate-y-1
        hover:border-[#0F8A63]/25
        hover:shadow-[0_24px_60px_rgba(15,23,42,0.12)]
        ${isFeatured ? "lg:rounded-[30px]" : ""}
      `}
    >
      {/* Top Status Bar */}

      <div className="absolute inset-x-0 top-0 z-20 h-1 bg-gradient-to-r from-[#0B3D2E] via-[#0F8A63] to-[#F97316]" />

      <div
        className={`
          grid
          ${
            isFeatured
              ? "lg:grid-cols-[1.15fr_0.85fr]"
              : "lg:grid-cols-[0.85fr_1.15fr]"
          }
        `}
      >
        {/* Certificate Preview */}

        <div
          className={`
            relative overflow-hidden bg-[#E9EFEC]
            ${
              isFeatured
                ? "min-h-[300px] sm:min-h-[400px] lg:min-h-[440px]"
                : "min-h-[280px] sm:min-h-[350px]"
            }
          `}
        >
          <img
            src={certificate.image}
            alt={`${translated.title} - ${
              isRTL ? "پیش‌نمایش سند" : "Document preview"
            }`}
            className="
              absolute inset-0 h-full w-full object-cover
              transition-transform duration-700
              group-hover:scale-[1.045]
            "
            loading={index === 0 ? "eager" : "lazy"}
          />

          {/* Image Overlay */}

          <div className="absolute inset-0 bg-gradient-to-t from-[#031F18]/70 via-[#031F18]/10 to-transparent" />

          <div className="absolute inset-0 bg-gradient-to-r from-[#0B3D2E]/10 to-transparent" />

          {/* Document Label */}

          <div
            className={`absolute top-5 sm:top-7 ${
              isRTL ? "right-5 sm:right-7" : "left-5 sm:left-7"
            }`}
          >
            <div className="flex items-center gap-2 rounded-full border border-white/20 bg-[#031F18]/65 px-3.5 py-2 text-[9px] font-extrabold uppercase tracking-[0.12em] text-white backdrop-blur-md">
              <FaFilePdf size={10} />
              {content.preview}
            </div>
          </div>

          {/* Featured Badge */}

          {isFeatured && (
            <div
              className={`absolute top-5 sm:top-7 ${
                isRTL ? "left-5 sm:left-7" : "right-5 sm:right-7"
              }`}
            >
              <span className="rounded-full bg-[#F97316] px-3.5 py-2 text-[9px] font-extrabold uppercase tracking-[0.12em] text-white shadow-lg">
                {content.featured}
              </span>
            </div>
          )}

          {/* Bottom Image Information */}

          <div
            className={`absolute inset-x-0 bottom-0 p-5 sm:p-7 ${
              isRTL ? "text-right" : "text-left"
            }`}
          >
            <div className="flex items-center gap-2 text-[10px] font-bold text-white/85">
              <FaCertificate size={11} className="shrink-0 text-[#F97316]" />
              {getCertificateType(certificate.type, content)}
            </div>
          </div>
        </div>

        {/* Information Panel */}

        <div className="relative flex flex-col justify-between p-6 sm:p-8 lg:p-10">
          {/* Decorative Number */}

          <div
            className={`pointer-events-none absolute top-3 select-none text-7xl font-black leading-none tracking-[-0.08em] text-[#0B3D2E]/[0.035] sm:text-8xl ${
              isRTL ? "left-5 sm:left-8" : "right-5 sm:right-8"
            }`}
          >
            0{certificate.id}
          </div>

          <div className="relative z-10">
            {/* Meta */}

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <div className="flex items-center gap-2 text-[10px] font-extrabold text-[#0F8A63]">
                <FaCertificate size={11} />
                {getCertificateType(certificate.type, content)}
              </div>

              <span className="hidden h-1 w-1 rounded-full bg-slate-300 sm:block" />

              <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
                <FaCalendarAlt size={11} className="shrink-0 text-[#F97316]" />
                {translated.date}
              </div>
            </div>

            {/* Title */}

            <h3
              className={`
                mt-5 max-w-xl font-extrabold leading-[1.35]
                text-[#0F172A]
                transition-colors duration-300
                group-hover:text-[#0F8A63]
                ${
                  isFeatured
                    ? "text-2xl sm:text-3xl lg:text-4xl"
                    : "text-2xl sm:text-3xl"
                }
              `}
            >
              {translated.title}
            </h3>

            {/* Accent */}

            <div
              className={`mt-5 h-[3px] w-10 rounded-full bg-[#F97316] transition-all duration-500 group-hover:w-16 ${
                isRTL ? "mr-0" : "ml-0"
              }`}
            />

            {/* Description */}

            <p className="mt-5 max-w-xl text-sm leading-8 text-slate-500 sm:text-[15px]">
              {translated.description}
            </p>

            {/* Document Details */}

            <div className="mt-7 grid grid-cols-2 gap-3 sm:max-w-md">
              <div className="rounded-xl border border-slate-100 bg-[#F8FAFC] p-4">
                <p className="text-[9px] font-extrabold text-slate-400">
                  {content.document}
                </p>

                <p className="mt-1 text-sm font-bold text-[#0F172A]">
                  {content.officialPDF}
                </p>
              </div>

              <div className="rounded-xl border border-slate-100 bg-[#F8FAFC] p-4">
                <p className="text-[9px] font-extrabold text-slate-400">
                  {content.issued}
                </p>

                <p className="mt-1 text-sm font-bold text-[#0F172A]">
                  {translated.date}
                </p>
              </div>
            </div>
          </div>

          {/* Download Action */}

          <div className="relative z-10 mt-8 border-t border-slate-100 pt-6">
            <a
              href={certificate.pdf}
              download
              className="
                inline-flex min-h-11 items-center justify-center gap-3
                rounded-xl bg-[#0B3D2E]
                px-6 py-3
                text-xs font-extrabold
                text-white
                transition-all duration-300
                hover:bg-[#0F8A63]
                hover:shadow-lg hover:shadow-[#0F8A63]/20
                focus:outline-none focus:ring-2
                focus:ring-[#0F8A63] focus:ring-offset-2
              "
            >
              <FaDownload size={11} />
              {content.download}
            </a>
          </div>

          {/* Bottom Orange Line */}

          <div
            className={`absolute bottom-0 h-1 w-0 bg-[#F97316] transition-all duration-500 group-hover:w-full ${
              isRTL ? "right-0" : "left-0"
            }`}
          />
        </div>
      </div>
    </motion.article>
  );
}

// =====================================================
// MAIN COMPONENT
// =====================================================

export default function CertificateCards() {
  const [language, setLanguage] = useState(getLanguage);
  const shouldReduceMotion = useReducedMotion();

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

  const content = translations[language] || translations.en;
  const isRTL = language !== "en";

  return (
    <section
      dir={isRTL ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-[#F6F9F7] py-20 sm:py-24 lg:py-28"
    >
      {/* =================================================
          BACKGROUND DECORATIONS
      ================================================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-20 h-[500px] w-[500px] rounded-full bg-[#0F8A63]/5 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 bottom-0 h-[500px] w-[500px] rounded-full bg-[#F97316]/5 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(#0B3D2E 1px, transparent 1px), linear-gradient(90deg, #0B3D2E 1px, transparent 1px)",
            backgroundSize: "42px 42px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* =================================================
            SECTION HEADER
        ================================================= */}

        <motion.div
          key={`header-${language}`}
          initial={
            shouldReduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 25,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            margin: "-80px",
          }}
          transition={{
            duration: 0.7,
          }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#F97316]" />

            <p className="text-[11px] font-extrabold text-[#0F8A63]">
              {content.eyebrow}
            </p>

            <span className="h-px w-10 bg-[#F97316]" />
          </div>

          <h2 className="text-3xl font-extrabold leading-tight text-[#0F172A] sm:text-4xl lg:text-5xl">
            {content.heading}{" "}
            <span className="text-[#0F8A63]">{content.headingHighlight}</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            {content.description}
          </p>
        </motion.div>

        {/* =================================================
            CERTIFICATE COLLECTION
        ================================================= */}

        <div className="mt-14 space-y-7">
          {certificates.map((certificate, index) => (
            <CertificateCard
              key={`${language}-${certificate.id}`}
              certificate={certificate}
              index={index}
              content={content}
              isRTL={isRTL}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>

        {/* =================================================
            BOTTOM TRUST NOTE
        ================================================= */}

        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 15,
                }
          }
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
          className="mx-auto mt-10 flex max-w-2xl items-center justify-center gap-3 text-center"
        >
          <FaShieldAlt className="shrink-0 text-[#0F8A63]" size={14} />

          <p className="text-xs leading-6 text-slate-400">
            {content.trustNote}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
