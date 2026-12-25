import { useCallback, useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { FaArrowRight, FaBars, FaChevronDown, FaTimes } from "react-icons/fa";

import DefaultLogo from "../assets/DAFA-New-Logo.jpg";

/* =====================================================
   CONFIG
===================================================== */

// Vite env var. Change to process.env.REACT_APP_API_URL if you use CRA.
const API_URL = (import.meta.env?.VITE_API_URL || "").replace(/\/$/, "");

// Must match Tailwind `xl` (1280px)
const DESKTOP_QUERY = "(min-width: 1280px)";
const SCROLL_THRESHOLD = 20;
const CACHE_KEY = "dafa:navbar";

/**
 * API contract for GET /api/navbar (backend can return it directly or inside `{ data }`):
 * {
 *   brand:    { name, description, logo },
 *   home:     { title, path },
 *   contact:  { title, path },
 *   navItems: [
 *     { _id?, title, path }                          // simple link
 *     { _id?, title, dropdown: true, items: [{ _id?, title, path }] }
 *   ]
 * }
 * `path` may be internal ("/about") or external ("https://...", "mailto:...").
 * `brand.logo` may be a full URL or a path served by the backend ("/uploads/logo.png").
 */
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
   HELPERS
===================================================== */

const cx = (...classes) => classes.filter(Boolean).join(" ");

const slugify = (text) =>
  String(text).trim().replace(/\s+/g, "-").toLowerCase();

const isExternal = (to) => /^(https?:|mailto:|tel:)/i.test(to || "");

const resolveAssetUrl = (src) => {
  if (!src) return "";
  if (/^(https?:|data:|blob:)/i.test(src)) return src;
  return `${API_URL}${src.startsWith("/") ? "" : "/"}${src}`;
};

const pathMatches = (pathname, path) =>
  path === "/"
    ? pathname === "/"
    : pathname === path || pathname.startsWith(`${path}/`);

const isGroupActive = (item, pathname) =>
  Boolean(
    item.dropdown && item.items?.some((s) => pathMatches(pathname, s.path)),
  );

const itemKey = (item) => item._id ?? item.id ?? item.path ?? item.title;

function normalizeNavbar(payload) {
  const navItems = Array.isArray(payload?.navItems)
    ? payload.navItems.filter((item) => item?.title)
    : [];

  return {
    brand: { ...DEFAULT_NAVBAR.brand, ...payload?.brand },
    home: { ...DEFAULT_NAVBAR.home, ...payload?.home },
    contact: { ...DEFAULT_NAVBAR.contact, ...payload?.contact },
    navItems: navItems.length ? navItems : DEFAULT_NAVBAR.navItems,
  };
}

const readCache = () => {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    return raw ? normalizeNavbar(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
};

const writeCache = (data) => {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(data));
  } catch {
    /* storage unavailable – ignore */
  }
};

/* =====================================================
   HOOKS
===================================================== */

/** Cached data renders instantly (no flicker); fresh data replaces it when it arrives. */
function useNavbarData() {
  const [data, setData] = useState(() => readCache() ?? DEFAULT_NAVBAR);

  useEffect(() => {
    if (!API_URL) return;

    const controller = new AbortController();

    (async () => {
      try {
        const res = await fetch(`${API_URL}/api/navbar`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`Navbar request failed: ${res.status}`);

        const json = await res.json();
        const next = normalizeNavbar(json?.data ?? json);
        setData(next);
        writeCache(next);
      } catch (err) {
        if (err.name !== "AbortError") console.error(err);
      }
    })();

    return () => controller.abort();
  }, []);

  return data;
}

function useMediaQuery(query) {
  const [matches, setMatches] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches,
  );

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = (e) => setMatches(e.matches);
    setMatches(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

function useScrolled(threshold) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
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
   STYLE TOKENS
===================================================== */

const focusRing =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDBA74] focus-visible:ring-offset-2 focus-visible:ring-offset-[#087B5A]";

const desktopItemBase =
  "group relative flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-md px-3 py-2 text-[13px] font-medium tracking-[0.01em] transition-colors duration-200 motion-reduce:transition-none";

const desktopItemState = (on) =>
  on
    ? "bg-white/[0.10] font-semibold text-white"
    : "text-white/80 hover:bg-white/[0.06] hover:text-white";

const mobileItemBase =
  "flex min-h-[50px] w-full items-center rounded-lg px-4 text-left text-[15px] transition-colors duration-200 motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70";

const mobileItemState = (on) =>
  on
    ? "bg-white/[0.11] font-semibold text-white"
    : "font-medium text-white/85 hover:bg-white/[0.06] hover:text-white";

/* =====================================================
   SMALL COMPONENTS
===================================================== */

/** Router link for internal paths, plain <a> for external ones (admin can add either). */
function SmartLink({ to, end, className, children, onClick }) {
  if (isExternal(to)) {
    const opensTab = /^https?:/i.test(to);
    return (
      <a
        href={to}
        onClick={onClick}
        {...(opensTab && { target: "_blank", rel: "noopener noreferrer" })}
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

/* ---------- Desktop ---------- */

function DesktopLink({ item, onNavigate }) {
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
          <span>{item.title}</span>
          <ActiveIndicator active={isActive} />
        </>
      )}
    </SmartLink>
  );
}

function DesktopDropdown({ item, open, active, onToggle, onNavigate }) {
  const id = `dropdown-${slugify(item.title)}`;

  return (
    <>
      <button
        type="button"
        onClick={(e) => onToggle(item.title, e.currentTarget)}
        aria-expanded={open}
        aria-controls={id}
        className={cx(
          desktopItemBase,
          desktopItemState(open || active),
          focusRing,
        )}
      >
        <span>{item.title}</span>
        <Chevron open={open} size={8} />
        <ActiveIndicator active={open || active} />
      </button>

      {/* `invisible` when closed removes the links from the tab order */}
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
            <span>{sub.title}</span>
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

/* ---------- Mobile ---------- */

function MobileLink({ item, onNavigate }) {
  return (
    <SmartLink
      to={item.path}
      end={item.path === "/"}
      onClick={onNavigate}
      className={({ isActive }) =>
        cx(mobileItemBase, mobileItemState(isActive))
      }
    >
      {item.title}
    </SmartLink>
  );
}

function MobileDropdown({ item, open, active, onToggle, onNavigate }) {
  const id = `mobile-dropdown-${slugify(item.title)}`;

  return (
    <>
      <button
        type="button"
        onClick={(e) => onToggle(item.title, e.currentTarget)}
        aria-expanded={open}
        aria-controls={id}
        className={cx(
          mobileItemBase,
          "justify-between",
          mobileItemState(open || active),
        )}
      >
        <span>{item.title}</span>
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
                <span>{sub.title}</span>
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
   NAVBAR
===================================================== */

export default function Navbar() {
  const { brand, home, contact, navItems } = useNavbarData();
  const { pathname } = useLocation();

  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const isScrolled = useScrolled(SCROLL_THRESHOLD);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const navRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const mobileToggleRef = useRef(null);
  const lastTriggerRef = useRef(null); // dropdown button to refocus after Escape

  const closeMenus = useCallback(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  }, []);

  const closeDropdown = useCallback(() => setOpenDropdown(null), []);

  const toggleDropdown = useCallback((title, trigger) => {
    lastTriggerRef.current = trigger;
    setOpenDropdown((prev) => (prev === title ? null : title));
  }, []);

  useBodyScrollLock(mobileMenuOpen);

  /* Close everything on route change */
  useEffect(() => {
    closeMenus();
  }, [pathname, closeMenus]);

  /* Close everything when the viewport grows to desktop
     (otherwise body scroll could stay locked) */
  useEffect(() => {
    if (isDesktop) closeMenus();
  }, [isDesktop, closeMenus]);

  /* Move focus into the mobile menu when it opens */
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const frame = requestAnimationFrame(() =>
      mobileMenuRef.current?.querySelector("a, button")?.focus(),
    );
    return () => cancelAnimationFrame(frame);
  }, [mobileMenuOpen]);

  /* Escape: close dropdown first, then the mobile menu; restore focus */
  useEffect(() => {
    if (!openDropdown && !mobileMenuOpen) return;

    const onKeyDown = (e) => {
      if (e.key !== "Escape") return;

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

  /* Outside click / tap closes an open dropdown.
     The mobile panel lives outside navRef, so it counts as "inside". */
  useEffect(() => {
    if (!openDropdown) return;

    const onPointerDown = (e) => {
      const inside =
        navRef.current?.contains(e.target) ||
        mobileMenuRef.current?.contains(e.target);
      if (!inside) setOpenDropdown(null);
    };

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [openDropdown]);

  const logoSrc = resolveAssetUrl(brand.logo) || DefaultLogo;

  return (
    <>
      {/* Keyboard users can jump past the navigation.
          Requires <main id="main-content"> in your layout. */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#087B5A] focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* ===================== HEADER ===================== */}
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
            aria-label={`${brand.name} home`}
            className={cx(
              "group flex min-w-0 shrink items-center gap-2.5 rounded-lg",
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
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = DefaultLogo;
                }}
                className="h-full w-full rounded-[6px] object-cover"
              />
            </div>

            <div className="min-w-0">
              <div className="truncate text-[16px] font-extrabold leading-none tracking-tight text-white sm:text-[18px]">
                {brand.name}
              </div>
              {/* Narrower on xl so the desktop menu is never squeezed */}
              <div className="mt-1 hidden max-w-[180px] truncate text-[10px] font-medium leading-none tracking-wide text-white/60 sm:block md:max-w-[260px] xl:max-w-[150px] 2xl:max-w-[220px]">
                {brand.description}
              </div>
            </div>
          </NavLink>

          {/* DESKTOP NAV */}
          <nav
            className="hidden min-w-0 flex-1 justify-center xl:flex"
            aria-label="Main navigation"
          >
            <ul className="flex items-center gap-0.5 rounded-lg border border-white/[0.07] bg-[#063F30]/20 p-1 2xl:gap-1">
              <li>
                <DesktopLink item={home} onNavigate={closeDropdown} />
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
                    />
                  ) : (
                    <DesktopLink item={item} onNavigate={closeDropdown} />
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* DESKTOP CTA */}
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
            {contact.title}
            <FaArrowRight
              size={10}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
            />
          </SmartLink>

          {/* MOBILE TOGGLE */}
          <button
            ref={mobileToggleRef}
            type="button"
            onClick={() => {
              setMobileMenuOpen((open) => !open);
              setOpenDropdown(null);
            }}
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-lg text-white transition-colors duration-200 hover:bg-white/[0.11] hover:text-[#FDBA74] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#087B5A] motion-reduce:transition-none motion-reduce:active:transform-none xl:hidden"
          >
            {mobileMenuOpen ? (
              <FaTimes aria-hidden="true" />
            ) : (
              <FaBars aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* ===================== MOBILE MENU ===================== */}
      {/* `invisible` when closed removes everything inside from the tab order and screen readers */}
      <div
        id="mobile-navigation"
        className={cx(
          "fixed inset-0 z-[90] font-[Poppins] transition-[opacity,visibility] duration-200 motion-reduce:transition-none xl:hidden",
          mobileMenuOpen ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        {/* Backdrop: mouse/touch only; keyboard users close with Escape or the toggle */}
        <div
          aria-hidden="true"
          onClick={closeMenus}
          className="absolute inset-0 bg-black/50"
        />

        <div
          ref={mobileMenuRef}
          className={cx(
            "absolute inset-x-3 overflow-y-auto overscroll-contain rounded-2xl border border-white/10 bg-[#087B5A] p-2",
            "shadow-[0_18px_40px_rgba(0,0,0,0.24)] transition-[opacity,transform] duration-200 motion-reduce:transition-none",
            "sm:inset-x-5 md:left-auto md:w-[380px]", // compact card on tablets, full width on phones
            // Offsets follow the header height; dvh avoids the mobile URL-bar jump
            isScrolled
              ? "top-[70px] max-h-[calc(100dvh-84px)]"
              : "top-[84px] max-h-[calc(100dvh-98px)]",
            mobileMenuOpen
              ? "translate-y-0 opacity-100"
              : "-translate-y-2 opacity-0",
          )}
        >
          <nav aria-label="Mobile navigation" className="px-1 pb-2 pt-1">
            <ul className="flex flex-col">
              <li>
                <MobileLink item={home} onNavigate={closeMenus} />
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
                    />
                  ) : (
                    <MobileLink item={item} onNavigate={closeMenus} />
                  )}
                </li>
              ))}

              <li className="mt-2 border-t border-white/10 pt-2">
                <SmartLink
                  to={contact.path}
                  onClick={closeMenus}
                  className="group flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-[#F97316] px-5 text-[14px] font-bold tracking-wide text-white shadow-md transition-[background-color,transform] duration-200 hover:bg-[#EA580C] active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDBA74] focus-visible:ring-offset-2 focus-visible:ring-offset-[#087B5A] motion-reduce:transition-none motion-reduce:active:transform-none"
                >
                  {contact.title}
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
