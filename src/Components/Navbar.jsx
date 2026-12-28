import { useCallback, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FaArrowRight, FaBars, FaChevronDown, FaTimes } from "react-icons/fa";

import logo from "../assets/DAFA-New-Logo.jpg";

// ============================================
// LANGUAGE CONFIGURATION
// ============================================

const LANGUAGES = {
  en: "EN",
  fa: "دری",
  ps: "پښتو",
};

const LANGUAGE_INDEX = {
  en: 0,
  fa: 1,
  ps: 2,
};

// ============================================
// TRANSLATIONS
// Key: [English, Dari, Pashto]
// ============================================

const TEXT = {
  brand: ["DAFA", "دافا", "دافا"],

  description: [
    "Demining Agency for Afghanistan",
    "مؤسسه ماین‌پاکی برای افغانستان",
    "د افغانستان د ماین پاکۍ مؤسسه",
  ],

  home: ["Home", "صفحه اصلی", "کور"],
  contact: ["Contact Us", "تماس با ما", "اړیکه"],
  about: ["About", "درباره ما", "زموږ په اړه"],
  aboutDAFA: ["About DAFA", "درباره دافا", "د دافا په اړه"],
  chart: ["Organization Chart", "تشکیلات سازمانی", "تشکیلاتي جوړښت"],
  members: ["Members", "اعضا", "غړي"],
  work: ["What We Do", "فعالیت‌های ما", "زموږ فعالیتونه"],
  projects: ["Projects", "پروژه‌ها", "پروژې"],
  achievements: ["Achievements", "دستاوردها", "لاسته راوړنې"],
  resources: ["Resources", "منابع", "سرچینې"],
  stories: ["Stories", "داستان‌ها", "کیسې"],
  news: ["News & Updates", "اخبار و تازه‌ها", "خبرونه او تازه معلومات"],
  certificates: ["Certificates", "تصدیق‌نامه‌ها", "سندونه"],

  skip: [
    "Skip to main content",
    "رفتن به محتوای اصلی",
    "اصلي منځپانګې ته لاړ شئ",
  ],

  language: ["Select language", "انتخاب زبان", "ژبه وټاکئ"],
  menu: ["Navigation menu", "منوی اصلی", "اصلي مینو"],
};

// ============================================
// NAVIGATION STRUCTURE
// ============================================

const NAV = [
  {
    key: "home",
    path: "/",
  },
  {
    key: "about",
    items: [
      { key: "aboutDAFA", path: "/about" },
      { key: "chart", path: "/organization-chart" },
      { key: "members", path: "/members" },
    ],
  },
  {
    key: "work",
    path: "/what-we-do",
  },
  {
    key: "projects",
    path: "/projects",
  },
  {
    key: "achievements",
    path: "/achievements",
  },
  {
    key: "resources",
    items: [
      { key: "stories", path: "/resources/stories" },
      { key: "news", path: "/resources/news-updates" },
      { key: "certificates", path: "/resources/certificates" },
    ],
  },
];

// ============================================
// UTILITIES
// ============================================

const cx = (...classes) => classes.filter(Boolean).join(" ");

const FOCUS_RING =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDBA74] focus-visible:ring-offset-2 focus-visible:ring-offset-[#087B5A]";

const getActiveState = (active) =>
  active
    ? "bg-white/15 font-semibold text-white"
    : "text-white/80 hover:bg-white/10 hover:text-white";

// ============================================
// LANGUAGE NORMALIZATION
// ============================================

function normalizeLanguage(language) {
  const value = String(language || "en")
    .toLowerCase()
    .trim()
    .replace(/_/g, "-");

  if (["fa", "fa-af", "dr", "dari"].includes(value)) {
    return "fa";
  }

  if (["ps", "ps-af", "pas", "pashto"].includes(value)) {
    return "ps";
  }

  return "en";
}

// ============================================
// NAVBAR COMPONENT
// ============================================

export default function Navbar({ language = "en", setLanguage }) {
  const { pathname } = useLocation();

  // ==========================================
  // LANGUAGE
  // ==========================================

  const currentLanguage = normalizeLanguage(language);

  const languageIndex = LANGUAGE_INDEX[currentLanguage];
  const isRTL = currentLanguage !== "en";

  const t = useCallback(
    (key) => TEXT[key]?.[languageIndex] ?? key,
    [languageIndex],
  );

  const fontStyle = {
    fontFamily: isRTL
      ? "'Noto Naskh Arabic', sans-serif"
      : "Poppins, sans-serif",
  };

  // ==========================================
  // STATE
  // ==========================================

  const [menu, setMenu] = useState(false);
  const [dropdown, setDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  const headerRef = useRef(null);
  const toggleRef = useRef(null);

  // ==========================================
  // CLOSE MENUS
  // ==========================================

  const close = useCallback(() => {
    setMenu(false);
    setDropdown(null);
  }, []);

  // ==========================================
  // ROUTE CHANGE
  // ==========================================

  useEffect(() => {
    close();
  }, [pathname, close]);

  // ==========================================
  // SCROLL EFFECT
  // ==========================================

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    const wideScreen = window.matchMedia("(min-width: 1280px)");

    const onWideScreenChange = (event) => {
      if (event.matches) {
        close();
      }
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    wideScreen.addEventListener("change", onWideScreenChange);

    return () => {
      window.removeEventListener("scroll", onScroll);
      wideScreen.removeEventListener("change", onWideScreenChange);
    };
  }, [close]);

  // ==========================================
  // LOCK BODY SCROLL ON MOBILE MENU
  // ==========================================

  useEffect(() => {
    if (!menu) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menu]);

  // ==========================================
  // KEYBOARD & OUTSIDE CLICK
  // ==========================================

  useEffect(() => {
    if (!menu && !dropdown) return;

    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;

      if (menu) {
        toggleRef.current?.focus();
      } else {
        headerRef.current?.querySelector('[aria-expanded="true"]')?.focus();
      }

      close();
    };

    const onPointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) {
        close();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menu, dropdown, close]);

  // ==========================================
  // SKIP TO MAIN CONTENT
  // ==========================================

  const skipToMain = (event) => {
    event.preventDefault();

    const main = document.querySelector("#main-content, main");

    if (!main) return;

    main.tabIndex = -1;
    main.focus({ preventScroll: true });
    main.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // ==========================================
  // NAVIGATION LINK
  // ==========================================

  const renderLink = (item, extra = "") => (
    <NavLink
      key={item.key}
      to={item.path}
      end={item.path === "/"}
      onClick={close}
      className={({ isActive }) =>
        cx(
          "flex min-h-[44px] items-center whitespace-nowrap rounded-lg px-3 text-[13px] transition-colors duration-200",
          FOCUS_RING,
          getActiveState(isActive),
          extra,
        )
      }
    >
      {t(item.key)}
    </NavLink>
  );

  // ==========================================
  // NAVIGATION ITEMS
  // ==========================================

  const renderNavigationItems = (mobile = false) =>
    NAV.map((item) => {
      // Normal navigation link
      if (!item.items) {
        return <li key={item.key}>{renderLink(item)}</li>;
      }

      // Dropdown navigation
      const isOpen = dropdown === item.key;

      const isActive = item.items.some(
        (sub) => pathname === sub.path || pathname.startsWith(`${sub.path}/`),
      );

      const dropdownId = `navigation-dropdown-${item.key}`;

      return (
        <li
          key={item.key}
          className="relative"
          onBlur={(event) => {
            if (
              !mobile &&
              event.relatedTarget &&
              !event.currentTarget.contains(event.relatedTarget)
            ) {
              setDropdown(null);
            }
          }}
        >
          <button
            type="button"
            aria-expanded={isOpen}
            aria-haspopup="true"
            aria-controls={dropdownId}
            onClick={() => {
              setDropdown((previous) =>
                previous === item.key ? null : item.key,
              );
            }}
            className={cx(
              "flex min-h-[44px] w-full items-center justify-between gap-2 whitespace-nowrap rounded-lg px-3 text-[13px] transition-colors duration-200",
              FOCUS_RING,
              getActiveState(isOpen || isActive),
            )}
          >
            {t(item.key)}

            <FaChevronDown
              size={9}
              aria-hidden="true"
              className={cx(
                "transition-transform duration-200",
                isOpen && "rotate-180",
              )}
            />
          </button>

          {isOpen && (
            <ul
              id={dropdownId}
              className={
                mobile
                  ? "my-1 rounded-lg bg-[#063F30]/60 p-1"
                  : "absolute start-0 top-full z-50 mt-2 w-60 rounded-xl border border-white/10 bg-[#087B5A] p-1.5 shadow-xl"
              }
            >
              {item.items.map((sub) => (
                <li key={sub.key}>{renderLink(sub)}</li>
              ))}
            </ul>
          )}
        </li>
      );
    });

  // ==========================================
  // LANGUAGE SWITCHER
  // ==========================================

  const languageSwitcher = (
    <div
      dir="ltr"
      role="group"
      aria-label={t("language")}
      className="flex justify-center rounded-lg border border-white/15 bg-[#063F30]/50 p-1"
    >
      {Object.entries(LANGUAGES).map(([code, label]) => {
        const active = currentLanguage === code;

        return (
          <button
            key={code}
            type="button"
            lang={code === "fa" ? "fa-AF" : code === "ps" ? "ps-AF" : "en"}
            aria-pressed={active}
            onClick={() => {
              if (typeof setLanguage === "function") {
                setLanguage(code);
              }

              setDropdown(null);
            }}
            className={cx(
              "min-w-[38px] rounded-md px-2.5 py-2 text-xs font-bold transition-colors duration-200",
              FOCUS_RING,
              active
                ? "bg-white text-[#087B5A]"
                : "text-white/80 hover:bg-white/10 hover:text-white",
            )}
          >
            {label}
          </button>
        );
      })}
    </div>
  );

  // ==========================================
  // CONTACT BUTTON
  // ==========================================

  const contactButton = (extra = "") => (
    <Link
      to="/contact"
      onClick={close}
      className={cx(
        "min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#F97316] px-4 text-[13px] font-bold text-white transition-colors duration-200 hover:bg-[#EA580C]",
        FOCUS_RING,
        extra,
      )}
    >
      {t("contact")}

      <FaArrowRight
        size={10}
        aria-hidden="true"
        className={isRTL ? "rotate-180" : ""}
      />
    </Link>
  );

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <>
      {/* SKIP LINK */}

      <a
        href="#main-content"
        onClick={skipToMain}
        className="
          sr-only
          focus:not-sr-only focus:fixed
          focus:start-4 focus:top-4
          focus:z-[200] focus:rounded-md
          focus:bg-white focus:px-4 focus:py-2
          focus:text-[#087B5A]
        "
      >
        {t("skip")}
      </a>

      {/* MOBILE OVERLAY */}

      {menu && (
        <div
          aria-hidden="true"
          onClick={close}
          className="fixed inset-0 z-[90] bg-black/50 xl:hidden"
        />
      )}

      {/* HEADER */}

      <header
        ref={headerRef}
        dir={isRTL ? "rtl" : "ltr"}
        style={fontStyle}
        className={cx(
          "fixed inset-x-0 top-0 z-[100] px-3 transition-all duration-300 sm:px-5",
          scrolled ? "pt-2" : "pt-3",
        )}
      >
        <div
          className={cx(
            "mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#087B5A] px-3 transition-all duration-300 sm:px-5",
            scrolled ? "h-[60px] shadow-lg" : "h-[70px] shadow-md",
          )}
        >
          {/* LOGO & BRAND */}

          <Link
            to="/"
            onClick={close}
            aria-label={`${t("brand")} - ${t("home")}`}
            className={cx(
              "flex min-w-0 items-center gap-3 rounded-lg",
              FOCUS_RING,
            )}
          >
            <img
              src={logo}
              alt=""
              draggable="false"
              className="
                h-11 w-11 shrink-0 rounded-lg
                bg-white object-contain p-0.5
              "
            />

            <span className="min-w-0 xl:hidden 2xl:block">
              <span className="block truncate text-xl font-extrabold leading-tight text-white">
                {t("brand")}
              </span>

              <span className="block max-w-[230px] truncate text-[11px] leading-relaxed text-white/80">
                {t("description")}
              </span>
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}

          <nav aria-label={t("menu")} className="hidden xl:block">
            <ul className="flex items-center gap-0.5">
              {renderNavigationItems(false)}
            </ul>
          </nav>

          {/* DESKTOP ACTIONS */}

          <div className="hidden shrink-0 items-center gap-2 xl:flex">
            {languageSwitcher}
            {contactButton("flex")}
          </div>

          {/* MOBILE MENU BUTTON */}

          <button
            ref={toggleRef}
            type="button"
            onClick={() => {
              setMenu((previous) => !previous);
              setDropdown(null);
            }}
            aria-label={menu ? "Close navigation menu" : t("menu")}
            aria-expanded={menu}
            aria-controls="mobile-navigation"
            className={cx(
              "flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 text-lg text-white transition-colors hover:bg-white/10 xl:hidden",
              FOCUS_RING,
            )}
          >
            {menu ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* MOBILE NAVIGATION */}

        {menu && (
          <nav
            id="mobile-navigation"
            aria-label={t("menu")}
            dir={isRTL ? "rtl" : "ltr"}
            style={fontStyle}
            className="
              absolute inset-x-3 top-full mt-2
              max-h-[calc(100dvh-100px)]
              overflow-y-auto overscroll-contain
              rounded-2xl bg-[#087B5A] p-3
              shadow-2xl sm:inset-x-5
              md:start-auto md:w-[380px] xl:hidden
            "
          >
            {/* MOBILE LANGUAGE SWITCHER */}

            {languageSwitcher}

            {/* MOBILE LINKS */}

            <ul className="mt-2">{renderNavigationItems(true)}</ul>

            {/* MOBILE CONTACT */}

            {contactButton("mt-2 flex w-full")}
          </nav>
        )}
      </header>
    </>
  );
}
