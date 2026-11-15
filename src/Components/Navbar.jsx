import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { FaArrowRight, FaBars, FaChevronDown, FaTimes } from "react-icons/fa";

import DefaultLogo from "../assets/DAFA-New-Logo.jpg";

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

// Vite env var. Change to process.env.REACT_APP_API_URL if you use CRA.
const API_URL = import.meta.env?.VITE_API_URL || "";

// Desktop layout starts at Tailwind `xl` (1280px)
const DESKTOP_MIN_WIDTH = 1280;

const cx = (...classes) => classes.filter(Boolean).join(" ");

/* =====================================================
   DATA HOOK
===================================================== */

function useNavbarData() {
  const [data, setData] = useState(DEFAULT_NAVBAR);

  useEffect(() => {
    if (!API_URL) return;

    const controller = new AbortController();

    fetch(`${API_URL}/api/navbar`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Navbar request failed: ${res.status}`);
        return res.json();
      })
      .then((json) => {
        const payload = json?.data ?? json;
        setData({
          brand: { ...DEFAULT_NAVBAR.brand, ...payload?.brand },
          home: { ...DEFAULT_NAVBAR.home, ...payload?.home },
          contact: { ...DEFAULT_NAVBAR.contact, ...payload?.contact },
          navItems:
            Array.isArray(payload?.navItems) && payload.navItems.length
              ? payload.navItems
              : DEFAULT_NAVBAR.navItems,
        });
      })
      .catch((err) => {
        if (err.name !== "AbortError") console.error(err);
      });

    return () => controller.abort();
  }, []);

  return data;
}

/* =====================================================
   SHARED CLASS STRINGS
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
   COMPONENT
===================================================== */

export default function Navbar() {
  const { brand, home, contact, navItems } = useNavbarData();
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const navRef = useRef(null);
  const mobileMenuButtonRef = useRef(null);
  const mobileMenuRef = useRef(null);

  const closeMenus = useCallback(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  }, []);

  /* Sticky style on scroll */
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Close menus on route change */
  useEffect(() => {
    closeMenus();
  }, [location.pathname, closeMenus]);

  /* Close mobile menu if the window grows to desktop width
     (otherwise body scroll stays locked) */
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= DESKTOP_MIN_WIDTH) closeMenus();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [closeMenus]);

  /* Lock body scroll while the mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  /* Escape key */
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== "Escape") return;

      if (openDropdown) {
        setOpenDropdown(null);
        return;
      }

      if (mobileMenuOpen) {
        setMobileMenuOpen(false);
        requestAnimationFrame(() => mobileMenuButtonRef.current?.focus());
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen, openDropdown]);

  /* Outside click.
     FIX: the mobile panel lives outside navRef, so it must be
     counted as "inside" too. Before, tapping a mobile dropdown
     button fired mousedown (close) then click (toggle), so an
     open dropdown could never be closed by tapping it. */
  useEffect(() => {
    const onPointerDown = (e) => {
      const insideNav = navRef.current?.contains(e.target);
      const insideMobile = mobileMenuRef.current?.contains(e.target);
      if (!insideNav && !insideMobile) setOpenDropdown(null);
    };

    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  const toggleDropdown = (title) =>
    setOpenDropdown((prev) => (prev === title ? null : title));

  const getDropdownId = (title, prefix = "dropdown") =>
    `${prefix}-${title.replace(/\s+/g, "-").toLowerCase()}`;

  const isDropdownActive = useMemo(
    () => (item) =>
      Boolean(
        item.dropdown &&
        item.items?.some(
          (s) =>
            location.pathname === s.path ||
            location.pathname.startsWith(`${s.path}/`),
        ),
      ),
    [location.pathname],
  );

  const logoSrc = brand.logo || DefaultLogo;

  return (
    <>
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
          {/* LOGO / BRAND */}
          <NavLink
            to="/"
            onClick={closeMenus}
            aria-label={`${brand.name} Home`}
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
                alt={`${brand.name} logo`}
                className="h-full w-full rounded-[6px] object-cover"
              />
            </div>

            <div className="min-w-0">
              <div className="truncate text-[16px] font-extrabold leading-none tracking-tight text-white sm:text-[18px]">
                {brand.name}
              </div>
              {/* Hidden on very small screens; narrower on xl so the
                  desktop menu never gets squeezed */}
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
                <NavLink
                  to={home.path}
                  end
                  onClick={() => setOpenDropdown(null)}
                  className={({ isActive }) =>
                    cx(desktopItemBase, desktopItemState(isActive), focusRing)
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{home.title}</span>
                      <ActiveIndicator active={isActive} />
                    </>
                  )}
                </NavLink>
              </li>

              {navItems.map((item) => {
                const active = isDropdownActive(item);
                const open = openDropdown === item.title;
                const id = getDropdownId(item.title);

                return (
                  <li key={item.title} className="relative">
                    {item.dropdown ? (
                      <>
                        <button
                          type="button"
                          onClick={() => toggleDropdown(item.title)}
                          aria-haspopup="menu"
                          aria-expanded={open}
                          aria-controls={id}
                          className={cx(
                            desktopItemBase,
                            desktopItemState(open || active),
                            focusRing,
                          )}
                        >
                          <span>{item.title}</span>
                          <FaChevronDown
                            size={8}
                            aria-hidden="true"
                            className={cx(
                              "transition-transform duration-200 motion-reduce:transition-none",
                              open
                                ? "rotate-180 text-[#FDBA74]"
                                : "text-white/55",
                            )}
                          />
                          <ActiveIndicator active={open || active} />
                        </button>

                        <div
                          id={id}
                          role="menu"
                          aria-hidden={!open}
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
                            <NavLink
                              key={sub.path}
                              to={sub.path}
                              role="menuitem"
                              tabIndex={open ? 0 : -1}
                              onClick={() => setOpenDropdown(null)}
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
                            </NavLink>
                          ))}
                        </div>
                      </>
                    ) : (
                      <NavLink
                        to={item.path}
                        onClick={() => setOpenDropdown(null)}
                        className={({ isActive }) =>
                          cx(
                            desktopItemBase,
                            desktopItemState(isActive),
                            focusRing,
                          )
                        }
                      >
                        {({ isActive }) => (
                          <>
                            <span>{item.title}</span>
                            <ActiveIndicator active={isActive} />
                          </>
                        )}
                      </NavLink>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* DESKTOP CTA */}
          <NavLink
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
          </NavLink>

          {/* MOBILE TOGGLE */}
          <button
            ref={mobileMenuButtonRef}
            type="button"
            onClick={() => {
              setMobileMenuOpen((p) => !p);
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
      <div
        id="mobile-navigation"
        aria-hidden={!mobileMenuOpen}
        className={cx(
          "fixed inset-0 z-[90] font-[Poppins] transition-[opacity,visibility] duration-200 motion-reduce:transition-none xl:hidden",
          mobileMenuOpen ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={closeMenus}
          tabIndex={mobileMenuOpen ? 0 : -1}
          className="absolute inset-0 cursor-default bg-black/50"
        />

        <div
          ref={mobileMenuRef}
          className={cx(
            "absolute inset-x-3 overflow-y-auto overscroll-contain rounded-2xl border border-white/10 bg-[#087B5A] p-2",
            "shadow-[0_18px_40px_rgba(0,0,0,0.24)] transition-[opacity,transform] duration-200 motion-reduce:transition-none",
            "sm:inset-x-5 md:left-auto md:w-[380px]", // compact card on tablets, full width on phones
            // Header height + top padding differs when scrolled; dvh avoids the mobile browser URL-bar jump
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
                <NavLink
                  to={home.path}
                  end
                  onClick={closeMenus}
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  className={({ isActive }) =>
                    cx(mobileItemBase, mobileItemState(isActive))
                  }
                >
                  {home.title}
                </NavLink>
              </li>

              {navItems.map((item) => {
                const active = isDropdownActive(item);
                const open = openDropdown === item.title;
                const id = getDropdownId(item.title, "mobile-dropdown");

                return (
                  <li key={item.title}>
                    {item.dropdown ? (
                      <>
                        <button
                          type="button"
                          onClick={() => toggleDropdown(item.title)}
                          aria-expanded={open}
                          aria-controls={id}
                          tabIndex={mobileMenuOpen ? 0 : -1}
                          className={cx(
                            mobileItemBase,
                            "justify-between",
                            mobileItemState(open || active),
                          )}
                        >
                          <span>{item.title}</span>
                          <FaChevronDown
                            size={10}
                            aria-hidden="true"
                            className={cx(
                              "transition-transform duration-200 motion-reduce:transition-none",
                              open
                                ? "rotate-180 text-[#FDBA74]"
                                : "text-white/55",
                            )}
                          />
                        </button>

                        <div
                          id={id}
                          className={cx(
                            "grid transition-[grid-template-rows,opacity] duration-300 motion-reduce:transition-none",
                            open
                              ? "grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0",
                          )}
                        >
                          {/* `invisible` when closed keeps hidden links out of the tab order */}
                          <div
                            className={cx(
                              "overflow-hidden",
                              !open && "invisible",
                            )}
                          >
                            <div className="my-1 rounded-lg border border-white/10 bg-[#063F30]/60 p-1">
                              {item.items?.map((sub) => (
                                <NavLink
                                  key={sub.path}
                                  to={sub.path}
                                  onClick={closeMenus}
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
                                </NavLink>
                              ))}
                            </div>
                          </div>
                        </div>
                      </>
                    ) : (
                      <NavLink
                        to={item.path}
                        onClick={closeMenus}
                        tabIndex={mobileMenuOpen ? 0 : -1}
                        className={({ isActive }) =>
                          cx(mobileItemBase, mobileItemState(isActive))
                        }
                      >
                        {item.title}
                      </NavLink>
                    )}
                  </li>
                );
              })}

              <li className="mt-2 border-t border-white/10 pt-2">
                <NavLink
                  to={contact.path}
                  onClick={closeMenus}
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  className="group flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-[#F97316] px-5 text-[14px] font-bold tracking-wide text-white shadow-md transition-[background-color,transform] duration-200 hover:bg-[#EA580C] active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDBA74] focus-visible:ring-offset-2 focus-visible:ring-offset-[#087B5A] motion-reduce:transition-none motion-reduce:active:transform-none"
                >
                  {contact.title}
                  <FaArrowRight
                    size={10}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                  />
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </>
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
