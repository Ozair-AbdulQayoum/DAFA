import { useCallback, useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { FaArrowRight, FaBars, FaChevronDown, FaTimes } from "react-icons/fa";

import DefaultLogo from "../assets/DAFA-New-Logo.jpg";

/* =====================================================
   CONFIGURATION
===================================================== */

const DESKTOP_QUERY = "(min-width: 1280px)";
const SCROLL_THRESHOLD = 20;
const LANGUAGE_KEY = "dafa:language";

const DEFAULT_NAVBAR = {
  brand: {
    name: "DAFA",
    description: "Demining Agency for Afghanistan",
    logo: "",
  },

  home: { title: "Home", path: "/" },
  contact: { title: "Contact Us", path: "/contact" },

  navItems: [
    {
      title: "About",
      dropdown: true,
      items: [
        { title: "About DAFA", path: "/about" },
        { title: "Organization Chart", path: "/organization-chart" },
        { title: "Members", path: "/members" },
      ],
    },
    { title: "What We Do", path: "/what-we-do" },
    { title: "Projects", path: "/projects" },
    { title: "Achievements", path: "/achievements" },
    {
      title: "Resources",
      dropdown: true,
      items: [
        { title: "Stories", path: "/resources/stories" },
        { title: "News & Updates", path: "/resources/news-updates" },
        { title: "Certificates", path: "/resources/certificates" },
      ],
    },
  ],
};

/* =====================================================
   LANGUAGES
===================================================== */

const LANGUAGES = [
  { code: "en", label: "EN" },
  { code: "fa", label: "دری" },
  { code: "ps", label: "پښتو" },
];

/* =====================================================
   TRANSLATIONS
===================================================== */

const translations = {
  en: {
    brand: "DAFA",
    description: "Demining Agency for Afghanistan",
    home: "Home",
    contact: "Contact Us",
    about: "About",
    aboutDAFA: "About DAFA",
    organizationChart: "Organization Chart",
    members: "Members",
    whatWeDo: "What We Do",
    projects: "Projects",
    achievements: "Achievements",
    resources: "Resources",
    stories: "Stories",
    news: "News & Updates",
    certificates: "Certificates",
    skip: "Skip to main content",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    mainNavigation: "Main navigation",
    mobileNavigation: "Mobile navigation",
  },

  fa: {
    brand: "دافا",
    description: "مؤسسه ماین‌پاکی برای افغانستان",
    home: "صفحه اصلی",
    contact: "تماس با ما",
    about: "درباره ما",
    aboutDAFA: "درباره دافا",
    organizationChart: "تشکیلات سازمانی",
    members: "اعضا",
    whatWeDo: "فعالیت‌های ما",
    projects: "پروژه‌ها",
    achievements: "دستاوردها",
    resources: "منابع",
    stories: "داستان‌ها",
    news: "اخبار و تازه‌ها",
    certificates: "تصدیق‌نامه‌ها",
    skip: "رفتن به محتوای اصلی",
    openMenu: "باز کردن منو",
    closeMenu: "بستن منو",
    mainNavigation: "منوی اصلی",
    mobileNavigation: "منوی موبایل",
  },

  ps: {
    brand: "دافا",
    description: "د افغانستان د ماین پاکۍ مؤسسه",
    home: "کور",
    contact: "اړیکه",
    about: "زموږ په اړه",
    aboutDAFA: "د دافا په اړه",
    organizationChart: "تشکیلاتي جوړښت",
    members: "غړي",
    whatWeDo: "زموږ فعالیتونه",
    projects: "پروژې",
    achievements: "لاسته راوړنې",
    resources: "سرچینې",
    stories: "کیسې",
    news: "خبرونه او تازه معلومات",
    certificates: "سندونه",
    skip: "اصلي منځپانګې ته لاړ شئ",
    openMenu: "د نیویګېشن مینو خلاص کړئ",
    closeMenu: "د نیویګېشن مینو بند کړئ",
    mainNavigation: "اصلي نیویګېشن",
    mobileNavigation: "د موبایل نیویګېشن",
  },
};

const NAV_TRANSLATION_KEYS = {
  Home: "home",
  About: "about",
  "About DAFA": "aboutDAFA",
  "Organization Chart": "organizationChart",
  Members: "members",
  "What We Do": "whatWeDo",
  Projects: "projects",
  Achievements: "achievements",
  Resources: "resources",
  Stories: "stories",
  "News & Updates": "news",
  Certificates: "certificates",
  "Contact Us": "contact",
};

/* =====================================================
   HELPERS
===================================================== */

const cx = (...classes) => classes.filter(Boolean).join(" ");

const slugify = (text) =>
  String(text).trim().replace(/\s+/g, "-").toLowerCase();

const isExternal = (to) => /^(https?:|mailto:|tel:)/i.test(to || "");

const pathMatches = (pathname, path) =>
  path === "/"
    ? pathname === "/"
    : pathname === path || pathname.startsWith(`${path}/`);

const isGroupActive = (item, pathname) =>
  Boolean(
    item.dropdown && item.items?.some((sub) => pathMatches(pathname, sub.path)),
  );

const itemKey = (item) => item._id ?? item.id ?? item.path ?? item.title;

const getSavedLanguage = () => {
  try {
    const saved = localStorage.getItem(LANGUAGE_KEY);

    return LANGUAGES.some((language) => language.code === saved) ? saved : "en";
  } catch {
    return "en";
  }
};

const translate = (title, language) => {
  const key = NAV_TRANSLATION_KEYS[title];
  return key ? translations[language][key] : title;
};

/* =====================================================
   CUSTOM HOOKS
===================================================== */

function useMediaQuery(query) {
  const [matches, setMatches] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches,
  );

  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = (event) => setMatches(event.matches);

    setMatches(media.matches);
    media.addEventListener("change", onChange);

    return () => media.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

function useScrolled(threshold) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
}

function useBodyScrollLock(locked) {
  useEffect(() => {
    if (!locked) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [locked]);
}

/* =====================================================
   STYLES
===================================================== */

const focusRing =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDBA74] focus-visible:ring-offset-2 focus-visible:ring-offset-[#087B5A]";

const desktopItemBase =
  "group relative flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-md px-3 py-2 text-[13px] font-medium tracking-[0.01em] transition-colors duration-200 motion-reduce:transition-none";

const desktopItemState = (active) =>
  active
    ? "bg-white/[0.10] font-semibold text-white"
    : "text-white/80 hover:bg-white/[0.06] hover:text-white";

const mobileItemBase =
  "flex min-h-[50px] w-full items-center rounded-lg px-4 text-left text-[15px] transition-colors duration-200 motion-reduce:transition-none";

const mobileItemState = (active) =>
  active
    ? "bg-white/[0.11] font-semibold text-white"
    : "font-medium text-white/85 hover:bg-white/[0.06] hover:text-white";

/* =====================================================
   LANGUAGE SWITCHER
===================================================== */

function LanguageSwitcher({ language, onChange, mobile = false }) {
  return (
    <div
      dir="ltr"
      aria-label="Select language"
      className={cx(
        "flex shrink-0 items-center rounded-lg border border-white/15 bg-[#063F30]/50 p-1",
        mobile ? "w-full justify-center" : "",
      )}
    >
      {LANGUAGES.map((item) => {
        const active = language === item.code;

        return (
          <button
            key={item.code}
            type="button"
            onClick={() => onChange(item.code)}
            aria-pressed={active}
            className={cx(
              "min-w-[38px] rounded-md px-2.5 py-2 text-[12px] font-bold transition-all duration-200",
              active
                ? "bg-white text-[#087B5A] shadow-sm"
                : "text-white/75 hover:bg-white/10 hover:text-white",
            )}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

/* =====================================================
   SMART LINK
===================================================== */

function SmartLink({ to, end, className, children, onClick }) {
  if (isExternal(to)) {
    const opensTab = /^https?:/i.test(to);

    return (
      <a
        href={to}
        onClick={onClick}
        {...(opensTab && {
          target: "_blank",
          rel: "noopener noreferrer",
        })}
        className={
          typeof className === "function"
            ? className({ isActive: false })
            : className
        }
      >
        {typeof children === "function"
          ? children({ isActive: false })
          : children}
      </a>
    );
  }

  return (
    <NavLink to={to} end={end} onClick={onClick} className={className}>
      {children}
    </NavLink>
  );
}

/* =====================================================
   ACTIVE INDICATOR
===================================================== */

function ActiveIndicator({ active }) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        "absolute bottom-1 left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-[#F97316]",
        "transition-[width,opacity] duration-200 motion-reduce:transition-none",
        active ? "w-5 opacity-100" : "w-0 opacity-0",
      )}
    />
  );
}

function Chevron({ open, size }) {
  return (
    <FaChevronDown
      size={size}
      aria-hidden="true"
      className={cx(
        "transition-transform duration-200 motion-reduce:transition-none",
        open ? "rotate-180 text-[#FDBA74]" : "text-white/55",
      )}
    />
  );
}

/* =====================================================
   DESKTOP NAVIGATION
===================================================== */

function DesktopLink({ item, onNavigate, language }) {
  return (
    <SmartLink
      to={item.path}
      end={item.path === "/"}
      onClick={onNavigate}
      className={({ isActive }) =>
        cx(desktopItemBase, desktopItemState(isActive), focusRing)
      }
    >
      {({ isActive }) => (
        <>
          <span>{translate(item.title, language)}</span>
          <ActiveIndicator active={isActive} />
        </>
      )}
    </SmartLink>
  );
}

function DesktopDropdown({
  item,
  open,
  active,
  onToggle,
  onNavigate,
  language,
}) {
  const id = `dropdown-${slugify(item.title)}`;

  return (
    <>
      <button
        type="button"
        onClick={(event) => onToggle(item.title, event.currentTarget)}
        aria-expanded={open}
        aria-controls={id}
        className={cx(
          desktopItemBase,
          desktopItemState(open || active),
          focusRing,
        )}
      >
        <span>{translate(item.title, language)}</span>
        <Chevron open={open} size={8} />
        <ActiveIndicator active={open || active} />
      </button>

      <div
        id={id}
        className={cx(
          "absolute left-1/2 top-full z-50 mt-2 w-60 -translate-x-1/2 origin-top rounded-xl border border-white/10 bg-[#087B5A] p-1.5",
          "shadow-[0_16px_36px_rgba(0,0,0,0.22)]",
          "transition-[opacity,transform,visibility] duration-200 motion-reduce:transition-none",
          open
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible translate-y-1 scale-[0.98] opacity-0",
        )}
      >
        {item.items?.map((sub) => (
          <SmartLink
            key={itemKey(sub)}
            to={sub.path}
            onClick={onNavigate}
            className={({ isActive }) =>
              cx(
                "group/item flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2.5 text-[13px]",
                "transition-colors duration-200 motion-reduce:transition-none",
                isActive
                  ? "bg-white/[0.12] font-semibold text-white"
                  : "text-white/80 hover:bg-white/[0.07] hover:text-white",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDBA74] focus-visible:ring-offset-1 focus-visible:ring-offset-[#087B5A]",
              )
            }
          >
            <span>{translate(sub.title, language)}</span>

            <FaArrowRight
              size={9}
              aria-hidden="true"
              className="text-[#F97316] opacity-0 transition-[opacity,transform] duration-200 group-hover/item:translate-x-1 group-hover/item:opacity-100 motion-reduce:transition-none"
            />
          </SmartLink>
        ))}
      </div>
    </>
  );
}

/* =====================================================
   MOBILE NAVIGATION
===================================================== */

function MobileLink({ item, onNavigate, language }) {
  return (
    <SmartLink
      to={item.path}
      end={item.path === "/"}
      onClick={onNavigate}
      className={({ isActive }) =>
        cx(mobileItemBase, mobileItemState(isActive))
      }
    >
      {translate(item.title, language)}
    </SmartLink>
  );
}

function MobileDropdown({
  item,
  open,
  active,
  onToggle,
  onNavigate,
  language,
}) {
  const id = `mobile-dropdown-${slugify(item.title)}`;

  return (
    <>
      <button
        type="button"
        onClick={(event) => onToggle(item.title, event.currentTarget)}
        aria-expanded={open}
        aria-controls={id}
        className={cx(
          mobileItemBase,
          "justify-between",
          mobileItemState(open || active),
        )}
      >
        <span>{translate(item.title, language)}</span>
        <Chevron open={open} size={10} />
      </button>

      <div
        id={id}
        className={cx(
          "grid transition-[grid-template-rows,opacity] duration-300 motion-reduce:transition-none",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className={cx("overflow-hidden", !open && "invisible")}>
          <div className="my-1 rounded-lg border border-white/10 bg-[#063F30]/60 p-1">
            {item.items?.map((sub) => (
              <SmartLink
                key={itemKey(sub)}
                to={sub.path}
                onClick={onNavigate}
                className={({ isActive }) =>
                  cx(
                    "group/item flex min-h-[46px] items-center justify-between rounded-md px-4 py-2.5 text-[14px]",
                    "transition-colors duration-200 motion-reduce:transition-none",
                    isActive
                      ? "bg-white/[0.12] font-semibold text-white"
                      : "text-white/75 hover:bg-white/[0.08] hover:text-white",
                    "focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70",
                  )
                }
              >
                <span>{translate(sub.title, language)}</span>

                <FaArrowRight
                  size={9}
                  aria-hidden="true"
                  className="text-[#F97316] transition-transform duration-200 group-hover/item:translate-x-1 motion-reduce:transition-none"
                />
              </SmartLink>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

/* =====================================================
   MAIN NAVBAR
===================================================== */

export default function Navbar() {
  const { home, contact, navItems } = DEFAULT_NAVBAR;
  const { pathname } = useLocation();

  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const isScrolled = useScrolled(SCROLL_THRESHOLD);

  const [language, setLanguage] = useState(getSavedLanguage);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const navRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const mobileToggleRef = useRef(null);
  const lastTriggerRef = useRef(null);

  const t = translations[language];
  const isRTL = language !== "en";

  /* LANGUAGE CHANGE */

  const changeLanguage = useCallback((nextLanguage) => {
    if (!translations[nextLanguage]) return;

    setLanguage(nextLanguage);

    try {
      localStorage.setItem(LANGUAGE_KEY, nextLanguage);
    } catch {
      // Storage unavailable
    }

    setOpenDropdown(null);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isRTL ? "rtl" : "ltr";
  }, [language, isRTL]);

  /* MENU CONTROLS */

  const closeMenus = useCallback(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  }, []);

  const closeDropdown = useCallback(() => {
    setOpenDropdown(null);
  }, []);

  const toggleDropdown = useCallback((title, trigger) => {
    lastTriggerRef.current = trigger;

    setOpenDropdown((previous) => (previous === title ? null : title));
  }, []);

  useBodyScrollLock(mobileMenuOpen);

  /* CLOSE AFTER NAVIGATION */

  useEffect(() => {
    closeMenus();
  }, [pathname, closeMenus]);

  /* CLOSE WHEN DESKTOP VIEW IS ACTIVE */

  useEffect(() => {
    if (isDesktop) closeMenus();
  }, [isDesktop, closeMenus]);

  /* FOCUS MOBILE MENU */

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const frame = requestAnimationFrame(() =>
      mobileMenuRef.current?.querySelector("a, button")?.focus(),
    );

    return () => cancelAnimationFrame(frame);
  }, [mobileMenuOpen]);

  /* ESCAPE KEY */

  useEffect(() => {
    if (!openDropdown && !mobileMenuOpen) return;

    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;

      if (openDropdown) {
        setOpenDropdown(null);
        lastTriggerRef.current?.focus();
        return;
      }

      setMobileMenuOpen(false);
      mobileToggleRef.current?.focus();
    };

    document.addEventListener("keydown", onKeyDown);

    return () => document.removeEventListener("keydown", onKeyDown);
  }, [openDropdown, mobileMenuOpen]);

  /* OUTSIDE CLICK */

  useEffect(() => {
    if (!openDropdown) return;

    const onPointerDown = (event) => {
      const inside =
        navRef.current?.contains(event.target) ||
        mobileMenuRef.current?.contains(event.target);

      if (!inside) setOpenDropdown(null);
    };

    document.addEventListener("pointerdown", onPointerDown);

    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [openDropdown]);

  const logoSrc = DEFAULT_NAVBAR.brand.logo || DefaultLogo;

  const brandFont = isRTL
    ? "'Noto Naskh Arabic', serif"
    : "Poppins, sans-serif";

  return (
    <>
      {/* SKIP LINK */}

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#087B5A] focus:shadow-lg"
      >
        {t.skip}
      </a>

      {/* HEADER */}

      <header
        className={cx(
          "fixed inset-x-0 top-0 z-[100] px-3 font-[Poppins]",
          "transition-[padding] duration-300 motion-reduce:transition-none",
          "sm:px-5 lg:px-6",
          isScrolled ? "pt-2" : "pt-3",
        )}
      >
        <div
          ref={navRef}
          className={cx(
            "mx-auto flex w-full max-w-7xl items-center justify-between gap-3 border border-white/[0.10] px-3",
            "transition-[height,background-color,box-shadow,border-radius] duration-300 motion-reduce:transition-none",
            "sm:gap-4 sm:px-5 lg:px-6",
            isScrolled
              ? "h-[60px] rounded-xl bg-[#087B5A] shadow-[0_8px_24px_rgba(6,63,48,0.18)]"
              : "h-[70px] rounded-2xl bg-[#087B5A]/95 shadow-[0_5px_20px_rgba(6,63,48,0.12)]",
          )}
        >
          {/* BRAND */}

          <NavLink
            to={home.path}
            onClick={closeMenus}
            aria-label={`${t.brand} home`}
            className={cx(
              "group flex min-w-0 shrink items-center gap-3 rounded-lg",
              focusRing,
            )}
          >
            <div
              className={cx(
                "flex shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/80 bg-white p-[2px] shadow-sm",
                "transition-[width,height] duration-300 motion-reduce:transition-none",
                isScrolled ? "h-10 w-10" : "h-11 w-11 sm:h-12 sm:w-12",
              )}
            >
              <img
                src={logoSrc}
                alt=""
                width={48}
                height={48}
                className="h-full w-full rounded-[6px] object-cover"
              />
            </div>

            <div className="min-w-0">
              <div
                className={cx(
                  "truncate font-extrabold leading-tight text-white",
                  language === "en"
                    ? "text-[18px] tracking-tight sm:text-[20px]"
                    : "text-[23px] sm:text-[26px]",
                )}
                style={{ fontFamily: brandFont }}
              >
                {t.brand}
              </div>

              <div
                className={cx(
                  "mt-1 max-w-[230px] text-white/80",
                  language === "en"
                    ? "truncate text-[10px] leading-none sm:text-[11px]"
                    : "text-[12px] leading-relaxed sm:text-[14px]",
                )}
                style={{ fontFamily: brandFont }}
              >
                {t.description}
              </div>
            </div>
          </NavLink>

          {/* DESKTOP NAVIGATION */}

          <nav
            className="hidden min-w-0 flex-1 justify-center xl:flex"
            aria-label={t.mainNavigation}
          >
            <ul className="flex items-center gap-0.5 rounded-lg border border-white/[0.07] bg-[#063F30]/20 p-1 2xl:gap-1">
              <li>
                <DesktopLink
                  item={home}
                  onNavigate={closeDropdown}
                  language={language}
                />
              </li>

              {navItems.map((item) => (
                <li key={itemKey(item)} className="relative">
                  {item.dropdown ? (
                    <DesktopDropdown
                      item={item}
                      open={openDropdown === item.title}
                      active={isGroupActive(item, pathname)}
                      onToggle={toggleDropdown}
                      onNavigate={closeDropdown}
                      language={language}
                    />
                  ) : (
                    <DesktopLink
                      item={item}
                      onNavigate={closeDropdown}
                      language={language}
                    />
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* DESKTOP LANGUAGE SWITCHER */}

          <div className="hidden shrink-0 xl:block">
            <LanguageSwitcher language={language} onChange={changeLanguage} />
          </div>

          {/* DESKTOP CONTACT BUTTON */}

          <SmartLink
            to={contact.path}
            onClick={closeMenus}
            className={cx(
              "group hidden min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-md bg-[#F97316] px-4 text-[13px] font-bold tracking-wide text-white",
              "shadow-[0_3px_10px_rgba(0,0,0,0.12)] transition-[background-color,transform,box-shadow] duration-200",
              "hover:-translate-y-0.5 hover:bg-[#EA580C] hover:shadow-[0_6px_14px_rgba(0,0,0,0.16)] active:translate-y-0",
              "motion-reduce:transition-none motion-reduce:hover:transform-none xl:flex",
              focusRing,
            )}
          >
            {t.contact}

            <FaArrowRight
              size={10}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
            />
          </SmartLink>

          {/* MOBILE MENU BUTTON */}

          <button
            ref={mobileToggleRef}
            type="button"
            onClick={() => {
              setMobileMenuOpen((open) => !open);
              setOpenDropdown(null);
            }}
            aria-label={mobileMenuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-lg text-white transition-colors duration-200 hover:bg-white/[0.11] hover:text-[#FDBA74] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#087B5A] xl:hidden"
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}

      <div
        id="mobile-navigation"
        className={cx(
          "fixed inset-0 z-[90] font-[Poppins] transition-[opacity,visibility] duration-200 motion-reduce:transition-none xl:hidden",
          mobileMenuOpen ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        {/* BACKDROP */}

        <div
          aria-hidden="true"
          onClick={closeMenus}
          className="absolute inset-0 bg-black/50"
        />

        {/* MOBILE PANEL */}

        <div
          ref={mobileMenuRef}
          className={cx(
            "absolute inset-x-3 overflow-y-auto overscroll-contain rounded-2xl border border-white/10 bg-[#087B5A] p-2",
            "shadow-[0_18px_40px_rgba(0,0,0,0.24)] transition-[opacity,transform] duration-200 motion-reduce:transition-none",
            "sm:inset-x-5 md:left-auto md:w-[380px]",
            isScrolled
              ? "top-[70px] max-h-[calc(100dvh-84px)]"
              : "top-[84px] max-h-[calc(100dvh-98px)]",
            mobileMenuOpen
              ? "translate-y-0 opacity-100"
              : "-translate-y-2 opacity-0",
          )}
        >
          <nav aria-label={t.mobileNavigation} className="px-1 pb-2 pt-1">
            {/* MOBILE LANGUAGE SWITCHER */}

            <div className="mb-2 border-b border-white/10 px-3 pb-3 pt-2">
              <LanguageSwitcher
                language={language}
                onChange={changeLanguage}
                mobile
              />
            </div>

            <ul className="flex flex-col">
              <li>
                <MobileLink
                  item={home}
                  onNavigate={closeMenus}
                  language={language}
                />
              </li>

              {navItems.map((item) => (
                <li key={itemKey(item)}>
                  {item.dropdown ? (
                    <MobileDropdown
                      item={item}
                      open={openDropdown === item.title}
                      active={isGroupActive(item, pathname)}
                      onToggle={toggleDropdown}
                      onNavigate={closeMenus}
                      language={language}
                    />
                  ) : (
                    <MobileLink
                      item={item}
                      onNavigate={closeMenus}
                      language={language}
                    />
                  )}
                </li>
              ))}

              <li className="mt-2 border-t border-white/10 pt-2">
                <SmartLink
                  to={contact.path}
                  onClick={closeMenus}
                  className="group flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-[#F97316] px-5 text-[14px] font-bold tracking-wide text-white shadow-md transition-[background-color,transform] duration-200 hover:bg-[#EA580C] active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDBA74] focus-visible:ring-offset-2 focus-visible:ring-offset-[#087B5A] motion-reduce:transition-none"
                >
                  {t.contact}

                  <FaArrowRight
                    size={10}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                  />
                </SmartLink>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
}
