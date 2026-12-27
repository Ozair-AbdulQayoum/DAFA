import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaChevronRight,
  FaEnvelope,
  FaFacebookF,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhone,
  FaYoutube,
  FaMailBulk,
} from "react-icons/fa";

/* =====================================================
   FOOTER CONFIGURATION
===================================================== */

const MAX_COLUMNS = 4;

const FOOTER_DATA = {
  socialLinks: [
    { icon: "facebook", label: "Facebook", href: "#" },
    { icon: "linkedin", label: "LinkedIn", href: "#" },
    { icon: "youtube", label: "YouTube", href: "#" },
  ],

  contactInfo: [
    {
      type: "location",
      title: "Head Office",
      value:
        "Dehbori, Shaheed Square, House No. 63, District 03, Kabul, Afghanistan",
    },
    {
      type: "postbox",
      title: "Post Box",
      value: "Kabul 670",
    },
    {
      type: "email",
      title: "Email",
      value: "info@dafa.af",
    },
    {
      type: "phone",
      title: "Phone",
      value: "+93 XXX XXX XXX",
    },
  ],
};

/* =====================================================
   TRANSLATIONS
===================================================== */

const translations = {
  en: {
    organizationName: "Demining Agency for Afghanistan",

    description: `The Demining Agency for Afghanistan (DAFA) is a national humanitarian mine action NGO established in 1990, with 36 years of experience in making communities safer.

DAFA has implemented 120 projects across 32 provinces, released over 325 million m² of contaminated land, and destroyed thousands of mines and explosive remnants of war, benefiting an estimated 12 million people.`,

    followLabel: "Follow DAFA",
    contactLabel: "Official Contact",
    contactTitle: "Get in Touch",

    explore: "Explore",
    ourWork: "Our Work",
    resources: "Resources",

    about: "About DAFA",
    organizationChart: "Organization Chart",
    members: "Members",
    projects: "Projects",
    achievements: "Achievements",
    contact: "Contact",

    whatWeDo: "What We Do",
    beyondDemining: "Beyond Demining",

    stories: "Stories",
    news: "News & Updates",
    certificates: "Certificates",

    headOffice: "Head Office",
    postBox: "Post Box",
    email: "Email",
    phone: "Phone",

    bottomTagline: "Removing Hazards • Saving Lives • Restoring Communities",

    rights: "All rights reserved.",
    socialNewTab: "opens in a new tab",
  },

  fa: {
    organizationName: "مؤسسه ماین‌پاکی برای افغانستان",

    description: `مؤسسه ماین‌پاکی برای افغانستان (دافا) یک نهاد غیردولتی ملی و بشردوستانه در بخش ماین‌پاکی است که در سال ۱۹۹۰ تأسیس شده و با ۳۶ سال تجربه برای ایجاد جوامع امن‌تر فعالیت می‌کند.

دافا ۱۲۰ پروژه را در ۳۲ ولایت تطبیق کرده، بیش از ۳۲۵ میلیون متر مربع زمین آلوده را پاک‌سازی نموده و هزاران ماین و مواد منفجرناشده باقی‌مانده از جنگ را نابود کرده است که در مجموع حدود ۱۲ میلیون نفر از آن مستفید شده‌اند.`,

    followLabel: "دافا را دنبال کنید",
    contactLabel: "راه‌های ارتباط رسمی",
    contactTitle: "با ما در تماس شوید",

    explore: "بخش‌های سایت",
    ourWork: "فعالیت‌های ما",
    resources: "منابع",

    about: "درباره دافا",
    organizationChart: "تشکیلات سازمانی",
    members: "اعضا",
    projects: "پروژه‌ها",
    achievements: "دستاوردها",
    contact: "تماس با ما",

    whatWeDo: "فعالیت‌های ما",
    beyondDemining: "فراتر از ماین‌پاکی",

    stories: "داستان‌ها",
    news: "اخبار و تازه‌ها",
    certificates: "تصدیق‌نامه‌ها",

    headOffice: "دفتر مرکزی",
    postBox: "صندوق پستی",
    email: "ایمیل",
    phone: "شماره تماس",

    bottomTagline: "رفع خطرات • نجات جان انسان‌ها • بازسازی جوامع",

    rights: "تمامی حقوق محفوظ است.",
    socialNewTab: "در صفحه جدید باز می‌شود",
  },

  ps: {
    organizationName: "د افغانستان د ماین پاکۍ مؤسسه",

    description: `د افغانستان د ماین پاکۍ مؤسسه (دافا) یوه ملي او بشري نا دولتي اداره ده چې په ۱۹۹۰ کال کې رامنځته شوې او د خوندي ټولنو د جوړولو په برخه کې ۳۶ کلنه تجربه لري.

دافا په ۳۲ ولایتونو کې ۱۲۰ پروژې پلې کړې دي، له ۳۲۵ میلیونه مربع مترو څخه زیاته ککړه ځمکه یې پاکه کړې او زرګونه ماینونه او د جګړې پاتې چاودېدونکي توکي یې له منځه وړي دي، چې شاوخوا ۱۲ میلیونه خلکو ترې ګټه اخیستې ده.`,

    followLabel: "دافا تعقیب کړئ",
    contactLabel: "رسمي اړیکې",
    contactTitle: "له موږ سره اړیکه ونیسئ",

    explore: "د وېبپاڼې برخې",
    ourWork: "زموږ فعالیتونه",
    resources: "سرچینې",

    about: "د دافا په اړه",
    organizationChart: "تشکیلاتي جوړښت",
    members: "غړي",
    projects: "پروژې",
    achievements: "لاسته راوړنې",
    contact: "اړیکه",

    whatWeDo: "موږ څه کوو",
    beyondDemining: "له ماین پاکۍ ورهاخوا",

    stories: "کیسې",
    news: "خبرونه او تازه معلومات",
    certificates: "سندونه",

    headOffice: "مرکزي دفتر",
    postBox: "پوستي صندوق",
    email: "برېښنالیک",
    phone: "د اړیکې شمېره",

    bottomTagline: "د خطرونو له منځه وړل • د ژوند ژغورل • د ټولنو بیا رغونه",

    rights: "ټول حقوق خوندي دي.",
    socialNewTab: "په نوې پاڼه کې پرانیستل کېږي",
  },
};

/* =====================================================
   FOOTER NAVIGATION DATA
===================================================== */

const FOOTER_COLUMNS = [
  {
    title: "explore",
    items: [
      { label: "about", path: "/about" },
      { label: "organizationChart", path: "/organization-chart" },
      { label: "members", path: "/members" },
      { label: "projects", path: "/projects" },
      { label: "achievements", path: "/achievements" },
      { label: "contact", path: "/contact" },
    ],
  },

  {
    title: "ourWork",
    items: [
      { label: "whatWeDo", path: "/what-we-do" },
      { label: "beyondDemining", path: "/beyond-demining" },
      { label: "projects", path: "/projects" },
    ],
  },

  {
    title: "resources",
    items: [
      { label: "stories", path: "/resources/stories" },
      { label: "news", path: "/resources/news-updates" },
      { label: "certificates", path: "/resources/certificates" },
    ],
  },
];

/* =====================================================
   ICONS
===================================================== */

const SOCIAL_ICONS = {
  facebook: FaFacebookF,
  linkedin: FaLinkedinIn,
  youtube: FaYoutube,
};

const CONTACT_ICONS = {
  location: FaMapMarkerAlt,
  postbox: FaMailBulk,
  email: FaEnvelope,
  phone: FaPhone,
};

/* =====================================================
   HELPERS
===================================================== */

const cx = (...classes) => classes.filter(Boolean).join(" ");

const isExternal = (path = "") => /^(https?:|mailto:|tel:|\/\/)/i.test(path);

const isWebUrl = (url = "") => /^https?:\/\//i.test(url);

const itemKey = (item, fallback) =>
  item._id ?? item.id ?? `${fallback}-${item.label ?? item.title}`;

const focusRing =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 focus-visible:ring-offset-[#06281E]";

/* =====================================================
   LANGUAGE HOOK
   Follows the language selected in Navbar
===================================================== */

function useFooterLanguage() {
  const [language, setLanguage] = useState(() => {
    try {
      const savedLanguage = localStorage.getItem("dafa:language");
      return translations[savedLanguage] ? savedLanguage : "en";
    } catch {
      return "en";
    }
  });

  useEffect(() => {
    const updateLanguage = () => {
      const currentLanguage =
        document.documentElement.lang ||
        localStorage.getItem("dafa:language") ||
        "en";

      setLanguage(translations[currentLanguage] ? currentLanguage : "en");
    };

    // Initial language
    updateLanguage();

    // Listen for language changes made by Navbar
    const observer = new MutationObserver(updateLanguage);

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang", "dir"],
    });

    // Also support changes from another browser tab
    window.addEventListener("storage", updateLanguage);

    return () => {
      observer.disconnect();
      window.removeEventListener("storage", updateLanguage);
    };
  }, []);

  return language;
}

/* =====================================================
   MAIN FOOTER
===================================================== */

export default function Footer() {
  const language = useFooterLanguage();

  const t = translations[language];

  const isRTL = language === "fa" || language === "ps";

  const year = new Date().getFullYear();

  const visibleColumns = FOOTER_COLUMNS.slice(0, MAX_COLUMNS);

  const visibleSocials = FOOTER_DATA.socialLinks.filter(
    (social) =>
      SOCIAL_ICONS[social.icon?.toLowerCase()] && isWebUrl(social.href),
  );

  const fontFamily = isRTL
    ? "'Noto Naskh Arabic', serif"
    : "Poppins, sans-serif";

  return (
    <footer
      dir={isRTL ? "rtl" : "ltr"}
      lang={language}
      style={{ fontFamily }}
      className="w-full bg-[#06281E] text-white"
      aria-labelledby="footer-heading"
    >
      {/* TOP ACCENT */}

      <div aria-hidden="true" className="h-1 w-full bg-[#F97316]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* MAIN FOOTER */}

        <div
          style={{
            "--footer-cols": Math.max(visibleColumns.length, 1),
          }}
          className="grid gap-x-10 gap-y-12 border-b border-white/[0.10] py-14 sm:grid-cols-2 sm:py-16 lg:grid-cols-[1.6fr_repeat(var(--footer-cols),minmax(0,1fr))] lg:gap-12 lg:py-20"
        >
          {/* ORGANIZATION INFORMATION */}

          <div className="max-w-sm sm:col-span-2 lg:col-span-1">
            <h2
              id="footer-heading"
              className={cx(
                "text-2xl font-black tracking-tight text-white",
                isRTL && "leading-relaxed",
              )}
            >
              {t.organizationName}
            </h2>

            <div
              aria-hidden="true"
              className="mt-4 h-1 w-10 rounded-full bg-[#F97316]"
            />

            <p
              className={cx(
                "mt-6 whitespace-pre-line text-sm leading-7 text-white/65 sm:text-[15px]",
                isRTL && "leading-9",
              )}
            >
              {t.description}
            </p>

            {/* SOCIAL MEDIA */}

            {visibleSocials.length > 0 && (
              <div className="mt-8">
                <p className="text-sm font-semibold text-[#A7DCC9]">
                  {t.followLabel}
                </p>

                <ul className="mt-4 flex flex-wrap gap-2.5">
                  {visibleSocials.map((social) => (
                    <li key={itemKey(social, "social")}>
                      <SocialButton social={social} language={language} t={t} />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* NAVIGATION COLUMNS */}

          {visibleColumns.map((column) => (
            <FooterColumn
              key={itemKey(column, "column")}
              column={column}
              t={t}
              isRTL={isRTL}
            />
          ))}
        </div>

        {/* CONTACT SECTION */}

        {FOOTER_DATA.contactInfo.length > 0 && (
          <section
            aria-labelledby="footer-contact-heading"
            className="border-b border-white/[0.10] py-10 sm:py-12"
          >
            <p className="text-sm font-semibold text-[#A7DCC9]">
              {t.contactLabel}
            </p>

            <h3
              id="footer-contact-heading"
              className="mb-6 mt-1 text-xl font-bold text-white"
            >
              {t.contactTitle}
            </h3>

            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {FOOTER_DATA.contactInfo.map((contact) => (
                <li key={itemKey(contact, contact.type)} className="flex">
                  <ContactItem {...contact} t={t} />
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* BOTTOM BAR */}

        <div className="border-t border-white/[0.10] py-8">
          <div className="flex flex-col items-center justify-center gap-2 text-center">
            {/* COPYRIGHT */}

            <p className="text-xs leading-6 text-white/60">
              © {year} {t.organizationName}. {t.rights}
            </p>

            {/* DAFA TAGLINE */}

            <p className="text-[11px] font-medium leading-6 tracking-wide text-white/45">
              {t.bottomTagline}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* =====================================================
   FOOTER LINK
===================================================== */

function FooterLink({ path, className, children }) {
  if (isExternal(path)) {
    const opensTab = /^(https?:|\/\/)/i.test(path);

    return (
      <a
        href={path}
        className={className}
        {...(opensTab && {
          target: "_blank",
          rel: "noopener noreferrer",
        })}
      >
        {children}
      </a>
    );
  }

  return (
    <Link to={path} className={className}>
      {children}
    </Link>
  );
}

/* =====================================================
   SOCIAL BUTTON
===================================================== */

function SocialButton({ social, language, t }) {
  const Icon = SOCIAL_ICONS[social.icon.toLowerCase()];

  return (
    <a
      href={social.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${social.label} (${t.socialNewTab})`}
      className={cx(
        "group flex h-11 w-11 items-center justify-center rounded-lg border border-white/[0.10] text-white/65 transition-[transform,background-color,border-color,color] duration-200",
        "hover:-translate-y-0.5 hover:border-[#F97316] hover:bg-[#F97316] hover:text-white",
        "motion-reduce:transition-none motion-reduce:hover:transform-none",
        focusRing,
      )}
    >
      <Icon size={14} aria-hidden="true" />
    </a>
  );
}

/* =====================================================
   FOOTER COLUMN
===================================================== */

function FooterColumn({ column, t, isRTL }) {
  return (
    <div className="min-w-0">
      <h3 className="text-sm font-bold tracking-wide text-white">
        {t[column.title]}
      </h3>

      <div
        aria-hidden="true"
        className="mt-3 h-[2px] w-8 rounded-full bg-[#F97316]"
      />

      <ul className="mt-6 space-y-3">
        {column.items.map((item) => (
          <li key={itemKey(item, column.title)}>
            <FooterLink
              path={item.path}
              className={cx(
                "group inline-flex min-h-[32px] items-center gap-2 rounded text-sm text-white/65 transition-[transform,color] duration-200",
                "hover:translate-x-1 hover:text-white motion-reduce:transition-none motion-reduce:hover:transform-none",
                focusRing,
              )}
            >
              <FaChevronRight
                size={7}
                aria-hidden="true"
                className={cx(
                  "shrink-0 text-[#F97316] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none",
                  isRTL && "rotate-180",
                )}
              />

              <span>{t[item.label]}</span>
            </FooterLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* =====================================================
   CONTACT ITEM
===================================================== */

function ContactItem({ type, title, value = "", t }) {
  const Icon = CONTACT_ICONS[type];

  if (!Icon) return null;

  const digits = value.replace(/\D/g, "");

  const href =
    type === "email" && value.includes("@")
      ? `mailto:${value}`
      : type === "phone" && digits.length >= 7
        ? `tel:${value.replace(/[^\d+]/g, "")}`
        : null;

  const body = (
    <>
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0A5A42] text-[#A7DCC9] transition-colors duration-200 group-hover:bg-[#087B5A] motion-reduce:transition-none">
        <Icon size={15} aria-hidden="true" />
      </div>

      <div className="min-w-0">
        <p className="text-xs font-semibold text-white/55">
          {
            t[
              type === "location"
                ? "headOffice"
                : type === "postbox"
                  ? "postBox"
                  : type
            ]
          }
        </p>

        <p className="mt-0.5 break-words text-sm font-medium leading-6 text-white/80">
          {value}
        </p>
      </div>
    </>
  );

  const baseClass =
    "group flex min-h-[72px] w-full min-w-0 items-center gap-4 rounded-xl border border-white/[0.08] bg-white/[0.025] p-4";

  return href ? (
    <a
      href={href}
      className={cx(
        baseClass,
        "transition-colors duration-200 hover:border-[#087B5A]/60 hover:bg-white/[0.045] motion-reduce:transition-none",
        focusRing,
      )}
    >
      {body}
    </a>
  ) : (
    <div className={baseClass}>{body}</div>
  );
}
