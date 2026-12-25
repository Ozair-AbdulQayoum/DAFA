import { useEffect, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaGlobeAsia,
  FaHandsHelping,
  FaMapMarkedAlt,
  FaShieldAlt,
  FaUsers,
} from "react-icons/fa";

// Adjust this path if About.jsx lives somewhere other than src/Components/<folder>/
import aboutImg from "../../../src/assets/About-img.png";

/* =====================================================
   CONFIG
===================================================== */

// Vite env var. Change to process.env.REACT_APP_API_URL if you use CRA.
const API_URL = (import.meta.env?.VITE_API_URL || "").replace(/\/$/, "");
const CACHE_KEY = "dafa:about";
const EASE = [0.22, 1, 0.36, 1];

/**
 * API contract for GET /api/about-section (directly or inside `{ data }`):
 * {
 *   label, title, highlight, description,
 *   image:      { src, alt, label, badge: { value, text } },
 *   highlights: [{ _id?, title, description, icon }],   // icon: mission | team | operations | safety | global
 *   button:     { text, path }
 * }
 * `image.src` may be a full URL or a path served by the backend (e.g. "/uploads/about.webp").
 */
const DEFAULT_ABOUT = {
  label: "About DAFA",
  title: "Protecting Communities.",
  highlight: "Building Safer Futures.",
  description:
    "DAFA is a humanitarian mine action organization with decades of experience reducing explosive hazards across Afghanistan. Through professional field teams and community-focused operations, DAFA works to make communities safer and help people build a more secure future.",
  image: {
    src: aboutImg,
    alt: "DAFA humanitarian mine action team working in Afghanistan",
    label: "Humanitarian Mine Action",
    badge: { value: "36+", text: "Years of Humanitarian Mine Action" },
  },
  highlights: [
    {
      title: "Humanitarian Mission",
      description: "Protecting people from explosive hazards.",
      icon: "mission",
    },
    {
      title: "Experienced Teams",
      description: "Skilled professionals working in challenging environments.",
      icon: "team",
    },
    {
      title: "Nationwide Operations",
      description: "Supporting safer communities across Afghanistan.",
      icon: "operations",
    },
  ],
  button: { text: "Learn More About DAFA", path: "/about" },
};

const ICONS = {
  mission: FaHandsHelping,
  team: FaUsers,
  operations: FaMapMarkedAlt,
  safety: FaShieldAlt,
  global: FaGlobeAsia,
};

/* =====================================================
   HELPERS
===================================================== */

const isExternal = (to = "") => /^(https?:|mailto:|tel:)/i.test(to);

const resolveAssetUrl = (src) => {
  if (!src) return "";
  if (/^(https?:|data:|blob:)/i.test(src)) return src;
  // Only backend data goes through here (the bundled default image does not)
  return `${API_URL}${src.startsWith("/") ? "" : "/"}${src}`;
};

const itemKey = (item) => item._id ?? item.id ?? item.title;

const reveal = (direction = {}, delay = 0) => ({
  initial: { opacity: 0, ...direction },
  whileInView: { opacity: 1, x: 0, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.65, delay, ease: EASE },
});

function normalizeAbout(p) {
  const highlights = Array.isArray(p?.highlights)
    ? p.highlights.filter((item) => item?.title)
    : [];

  return {
    ...DEFAULT_ABOUT,
    ...p,
    image: {
      ...DEFAULT_ABOUT.image,
      ...p?.image,
      src: p?.image?.src
        ? resolveAssetUrl(p.image.src)
        : DEFAULT_ABOUT.image.src,
      badge: { ...DEFAULT_ABOUT.image.badge, ...p?.image?.badge },
    },
    highlights: highlights.length ? highlights : DEFAULT_ABOUT.highlights,
    button: { ...DEFAULT_ABOUT.button, ...p?.button },
  };
}

const readCache = () => {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    return raw ? normalizeAbout(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
};

const writeCache = (raw) => {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(raw));
  } catch {
    /* storage unavailable – ignore */
  }
};

/** Cached data renders instantly; fresh data replaces it when it arrives. */
function useAboutData() {
  const [data, setData] = useState(() => readCache() ?? DEFAULT_ABOUT);

  useEffect(() => {
    if (!API_URL) return;

    const controller = new AbortController();

    (async () => {
      try {
        const res = await fetch(`${API_URL}/api/about-section`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`About request failed: ${res.status}`);

        const json = await res.json();
        const raw = json?.data ?? json;
        setData(normalizeAbout(raw));
        writeCache(raw);
      } catch (err) {
        if (err.name !== "AbortError") console.error(err);
      }
    })();

    return () => controller.abort();
  }, []);

  return data;
}

/** Router link for internal paths, plain <a> for external ones. */
function CtaLink({ to, className, children }) {
  if (isExternal(to)) {
    const opensTab = /^https?:/i.test(to);
    return (
      <a
        href={to}
        className={className}
        {...(opensTab && { target: "_blank", rel: "noopener noreferrer" })}
      >
        {children}
      </a>
    );
  }
  return (
    <Link to={to} className={className}>
      {children}
    </Link>
  );
}

/* =====================================================
   ABOUT SECTION
===================================================== */

export default function About() {
  const { label, title, highlight, description, image, highlights, button } =
    useAboutData();

  return (
    // Respects the visitor's reduced-motion setting for every animation inside
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby="about-section-title"
        className="overflow-hidden bg-[#F7FBF8] py-16 font-[Poppins] sm:py-20 lg:py-24"
      >
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-12">
          {/* ============ SECTION LABEL ============ */}
          <div className="mb-9 flex items-center justify-center gap-3 sm:mb-11">
            <span
              aria-hidden="true"
              className="h-[2px] w-8 rounded-full bg-[#F97316] sm:w-11"
            />
            <p className="text-sm font-semibold text-[#0B3D2E]">{label}</p>
            <span
              aria-hidden="true"
              className="h-[2px] w-8 rounded-full bg-[#F97316] sm:w-11"
            />
          </div>

          {/* ============ MAIN GRID ============ */}
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
            {/* ---------- IMAGE ---------- */}
            <motion.div
              {...reveal({ x: -24 })}
              className="relative order-1 w-full pb-6"
            >
              {/* Offset frame (decorative) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-3 -top-3 h-full w-full rounded-3xl border-2 border-[#F97316]/25 sm:-left-4 sm:-top-4"
              />

              <div className="group relative overflow-hidden rounded-2xl border border-[#0B3D2E]/10 bg-[#0B3D2E] shadow-[0_24px_60px_rgba(15,23,42,0.16)] sm:rounded-3xl">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-[300px] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100 sm:h-[380px] md:h-[440px] lg:h-[500px] xl:h-[540px]"
                />

                {/* Overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#031F18]/60 via-transparent to-[#031F18]/20"
                />

                {/* Top accent bar */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 h-1 w-20 bg-[#F97316] sm:w-28"
                />

                {/* Label chip */}
                {image.label && (
                  <p className="absolute left-4 top-5 rounded-lg border border-white/20 bg-[#031F18]/75 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md sm:left-5 sm:top-6">
                    {image.label}
                  </p>
                )}
              </div>

              {/* Floating badge */}
              {image.badge?.value && (
                <motion.div
                  {...reveal({ y: 16 }, 0.35)}
                  className="absolute bottom-0 right-4 flex max-w-[calc(100%-2rem)] items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-[0_14px_36px_rgba(15,23,42,0.16)] sm:right-6 sm:px-5 sm:py-4"
                >
                  <span className="text-3xl font-extrabold leading-none tracking-tight text-[#EA580C] sm:text-4xl">
                    {image.badge.value}
                  </span>
                  <span className="max-w-[9.5rem] text-xs font-semibold leading-[1.15rem] text-[#0B3D2E]">
                    {image.badge.text}
                  </span>
                </motion.div>
              )}
            </motion.div>

            {/* ---------- CONTENT ---------- */}
            <motion.div {...reveal({ x: 24 }, 0.08)} className="order-2 w-full">
              <h2
                id="about-section-title"
                className="max-w-2xl text-[2rem] font-extrabold leading-[1.08] tracking-[-0.04em] text-[#0F172A] sm:text-4xl md:text-[2.5rem] lg:text-[2.75rem] xl:text-[3.1rem]"
              >
                {title}
                {highlight && (
                  <span className="block text-[#087B5A]">{highlight}</span>
                )}
              </h2>

              <div
                aria-hidden="true"
                className="mt-6 h-1 w-14 rounded-full bg-[#F97316]"
              />

              <p className="mt-6 max-w-xl text-[15px] leading-7 text-slate-600 sm:text-base sm:leading-8">
                {description}
              </p>

              {/* Highlights:
                  mobile + lg  → horizontal rows (icon left)
                  md + xl      → three columns (icon on top) */}
              <ul className="mt-8 grid gap-3 sm:mt-9 md:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                {highlights.map((item) => {
                  const Icon = ICONS[item.icon] ?? FaShieldAlt;

                  return (
                    <li
                      key={itemKey(item)}
                      className="group flex gap-4 rounded-2xl border border-[#0B3D2E]/10 bg-white p-4 shadow-[0_3px_12px_rgba(15,23,42,0.03)] transition-[border-color,box-shadow] duration-300 hover:border-[#0B3D2E]/25 hover:shadow-[0_14px_30px_rgba(15,23,42,0.09)] motion-reduce:transition-none md:flex-col md:gap-0 lg:flex-row lg:gap-4 xl:flex-col xl:gap-0"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0B3D2E]/[0.07] text-[#0B3D2E] transition-colors duration-300 group-hover:bg-[#0B3D2E] group-hover:text-white motion-reduce:transition-none md:mb-4 lg:mb-0 xl:mb-4">
                        <Icon size={16} aria-hidden="true" />
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-sm font-bold leading-5 text-[#0F172A]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-5 text-slate-600">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* CTA */}
              <div className="mt-8 sm:mt-9">
                <CtaLink
                  to={button.path}
                  className="group inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-xl bg-[#0B3D2E] px-7 text-sm font-bold text-white shadow-[0_8px_22px_rgba(11,61,46,0.18)] transition-[transform,background-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:bg-[#0A5A42] hover:shadow-[0_12px_28px_rgba(11,61,46,0.24)] active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:transform-none sm:w-auto"
                >
                  <span>{button.text}</span>
                  <FaArrowRight
                    size={10}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                  />
                </CtaLink>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
