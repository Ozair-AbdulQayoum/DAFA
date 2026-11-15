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

export const aboutData = {
  label: "About DAFA",
  title: "Protecting Communities. Building Safer Futures.",
  description:
    "DAFA is a humanitarian mine action organization with decades of experience reducing explosive hazards across Afghanistan. Through professional field teams and community-focused operations, DAFA works to make communities safer and help people build a more secure future.",
  image: {
    src: aboutImg,
    alt: "DAFA humanitarian mine action team working in Afghanistan",
    label: "Humanitarian Mine Action",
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
  button: {
    text: "Learn More About DAFA",
    path: "/about",
  },
};

const DEFAULT_ABOUT = {
  ...aboutData,
  title: "Protecting Communities.",
  highlight: "Building Safer Futures.",
  image: {
    ...aboutData.image,
    badge: { value: "36+", text: "Years of Humanitarian Mine Action" },
  },
};
const ICONS = {
  mission: FaHandsHelping,
  team: FaUsers,
  operations: FaMapMarkedAlt,
  safety: FaShieldAlt,
  global: FaGlobeAsia,
};

// Vite env var. Change to process.env.REACT_APP_API_URL if you use CRA.
const API_URL = import.meta.env?.VITE_API_URL || "";

const EASE = [0.22, 1, 0.36, 1];

const reveal = (direction = {}, delay = 0, amount = 0.2) => ({
  initial: { opacity: 0, ...direction },
  whileInView: { opacity: 1, x: 0, y: 0 },
  viewport: { once: true, amount },
  transition: { duration: 0.65, delay, ease: EASE },
});

/* =====================================================
   DATA HOOK
===================================================== */

function useAboutData() {
  const [data, setData] = useState(DEFAULT_ABOUT);

  useEffect(() => {
    if (!API_URL) return;

    const controller = new AbortController();

    fetch(`${API_URL}/api/about-section`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`About request failed: ${res.status}`);
        return res.json();
      })
      .then((json) => {
        const p = json?.data ?? json;

        setData({
          ...DEFAULT_ABOUT,
          ...p,
          image: { ...DEFAULT_ABOUT.image, ...p?.image },
          highlights:
            Array.isArray(p?.highlights) && p.highlights.length
              ? p.highlights
              : DEFAULT_ABOUT.highlights,
          button: { ...DEFAULT_ABOUT.button, ...p?.button },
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
        className="relative overflow-hidden bg-[#F7FBF8] py-16 font-[Poppins] sm:py-20 lg:py-24"
      >
        {/* Soft background accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-[#087B5A]/[0.06] blur-3xl" />
          <div className="absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-[#F97316]/[0.05] blur-3xl" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-12">
          {/* ============ SECTION LABEL ============ */}
          <motion.div
            {...reveal({ y: -10 }, 0, 0.3)}
            className="mb-9 flex items-center justify-center gap-3 sm:mb-11"
          >
            <span
              aria-hidden="true"
              className="h-[2px] w-8 rounded-full bg-[#F97316] sm:w-11"
            />
            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0B3D2E] sm:text-xs sm:tracking-[0.22em]">
              {label}
            </span>
            <span
              aria-hidden="true"
              className="h-[2px] w-8 rounded-full bg-[#F97316] sm:w-11"
            />
          </motion.div>

          {/* ============ MAIN GRID ============ */}
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
            {/* ---------- IMAGE ---------- */}
            <motion.div
              {...reveal({ x: -24 })}
              className="relative order-1 w-full pb-6"
            >
              {/* Offset frame + dot pattern (decorative) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-3 -top-3 h-full w-full rounded-3xl border-2 border-[#F97316]/25 sm:-left-4 sm:-top-4"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 -right-2 hidden h-24 w-24 bg-[radial-gradient(#0B3D2E_1.5px,transparent_1.5px)] bg-[size:12px_12px] opacity-20 sm:block"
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
                  <div className="absolute left-4 top-5 rounded-lg border border-white/20 bg-[#031F18]/75 px-3.5 py-2 backdrop-blur-md sm:left-5 sm:top-6">
                    <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/95 sm:text-[10px]">
                      {image.label}
                    </p>
                  </div>
                )}
              </div>

              {/* Floating badge */}
              {image.badge?.value && (
                <motion.div
                  {...reveal({ y: 16 }, 0.35, 0.4)}
                  className="absolute bottom-0 right-4 flex max-w-[calc(100%-2rem)] items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-[0_14px_36px_rgba(15,23,42,0.16)] sm:right-6 sm:px-5 sm:py-4"
                >
                  <span className="bg-gradient-to-b from-[#F97316] to-[#EA580C] bg-clip-text text-3xl font-extrabold leading-none tracking-tight text-transparent sm:text-4xl">
                    {image.badge.value}
                  </span>
                  <span className="max-w-[9.5rem] text-[11px] font-semibold leading-4 text-[#0B3D2E] sm:text-xs sm:leading-[1.15rem]">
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
                  <span className="block bg-gradient-to-r from-[#0B3D2E] to-[#087B5A] bg-clip-text text-transparent">
                    {highlight}
                  </span>
                )}
              </h2>

              <div
                aria-hidden="true"
                className="mt-6 h-1 w-14 rounded-full bg-[#F97316]"
              />

              <p className="mt-6 max-w-xl text-[15px] leading-7 text-slate-600 sm:text-base sm:leading-8 lg:text-[16px]">
                {description}
              </p>

              {/* Highlights:
                  mobile + lg  → horizontal rows (icon left)
                  md + xl      → three columns (icon on top) */}
              <ul className="mt-8 grid gap-3 sm:mt-9 md:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                {highlights.map((item, i) => {
                  const Icon = ICONS[item.icon];

                  return (
                    <motion.li
                      key={item.title}
                      {...reveal({ y: 12 }, 0.12 + i * 0.08, 0.3)}
                      className="group relative flex gap-4 overflow-hidden rounded-2xl border border-[#0B3D2E]/10 bg-white p-4 shadow-[0_3px_12px_rgba(15,23,42,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0B3D2E]/20 hover:shadow-[0_14px_30px_rgba(15,23,42,0.09)] motion-reduce:transition-none motion-reduce:hover:transform-none md:flex-col md:gap-0 lg:flex-row lg:gap-4 xl:flex-col xl:gap-0"
                    >
                      {/* Accent line that grows on hover */}
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-[#F97316] transition-transform duration-300 group-hover:scale-x-100 motion-reduce:transition-none"
                      />

                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0B3D2E]/[0.07] text-[#0B3D2E] transition-colors duration-300 group-hover:bg-[#0B3D2E] group-hover:text-white motion-reduce:transition-none md:mb-4 lg:mb-0 xl:mb-4">
                        {Icon && <Icon size={16} aria-hidden="true" />}
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-[13px] font-bold leading-5 text-[#0F172A]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          {item.description}
                        </p>
                      </div>
                    </motion.li>
                  );
                })}
              </ul>

              {/* CTA */}
              <motion.div
                {...reveal({ y: 10 }, 0.3, 0.3)}
                className="mt-8 sm:mt-9"
              >
                <Link
                  to={button.path}
                  className="group inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-xl bg-[#0B3D2E] px-7 text-sm font-bold text-white shadow-[0_8px_22px_rgba(11,61,46,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0A5A42] hover:shadow-[0_12px_28px_rgba(11,61,46,0.24)] active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:transform-none sm:w-auto"
                >
                  <span>{button.text}</span>
                  <FaArrowRight
                    size={10}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                  />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
