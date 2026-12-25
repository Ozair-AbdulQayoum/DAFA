import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowUp,
  FaChevronRight,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhone,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

/* =====================================================
   CONFIG
===================================================== */

// Vite env var. Change to process.env.REACT_APP_API_URL if you use CRA.
const API_URL = (import.meta.env?.VITE_API_URL || "").replace(/\/$/, "");
const CACHE_KEY = "dafa:footer";
const MAX_COLUMNS = 4;

/**
 * API contract for GET /api/footer (backend can return it directly or inside `{ data }`):
 * {
 *   content:     { organizationName, description, followLabel, contactLabel, contactTitle, bottomTagline },
 *   columns:     [{ _id?, title, items: [{ _id?, label, path }] }],
 *   legalLinks:  [{ _id?, label, path }],
 *   socialLinks: [{ _id?, icon, label, href }],      // icon: facebook | linkedin | youtube | twitter | instagram
 *   contactInfo: [{ _id?, type, title, value }]      // type: location | email | phone
 * }
 * Social links without a real https:// URL are hidden, so an empty field in the
 * admin panel never produces a dead icon.
 */
const DEFAULT_FOOTER = {
  content: {
    organizationName: "Demining Agency for Afghanistan",
    description:
      "DAFA works to reduce the impact of explosive hazards and support safer communities through humanitarian mine action across Afghanistan.",
    followLabel: "Follow DAFA",
    contactLabel: "Official Contact",
    contactTitle: "Get in Touch",
    bottomTagline: "Humanitarian Mine Action • Safety • Protection",
  },
  columns: [
    {
      title: "Explore",
      items: [
        { label: "About DAFA", path: "/about" },
        { label: "Organization Chart", path: "/organization-chart" },
        { label: "Members", path: "/members" },
        { label: "Projects", path: "/projects" },
        { label: "Achievements", path: "/achievements" },
        { label: "Contact", path: "/contact" },
      ],
    },
    {
      title: "Our Work",
      items: [
        { label: "What We Do", path: "/what-we-do" },
        { label: "Beyond Demining", path: "/beyond-demining" },
        { label: "Projects", path: "/projects" },
      ],
    },
    {
      title: "Resources",
      items: [
        { label: "Stories", path: "/resources/stories" },
        { label: "News & Updates", path: "/resources/news-updates" },
        { label: "Certificates", path: "/resources/certificates" },
      ],
    },
  ],
  legalLinks: [
    { label: "Privacy Policy", path: "/privacy-policy" },
    { label: "Terms of Use", path: "/terms-of-use" },
    { label: "Accessibility", path: "/accessibility" },
    { label: "Sitemap", path: "/sitemap" },
  ],
  socialLinks: [
    { icon: "facebook", label: "Facebook", href: "#" },
    { icon: "linkedin", label: "LinkedIn", href: "#" },
    { icon: "youtube", label: "YouTube", href: "#" },
  ],
  contactInfo: [
    { type: "location", title: "Head Office", value: "Kabul, Afghanistan" },
    { type: "email", title: "Email", value: "info@dafa.af" },
    { type: "phone", title: "Phone", value: "+93 XXX XXX XXX" },
  ],
};

const SOCIAL_ICONS = {
  facebook: FaFacebookF,
  linkedin: FaLinkedinIn,
  youtube: FaYoutube,
  twitter: FaTwitter,
  instagram: FaInstagram,
};

const CONTACT_ICONS = {
  location: FaMapMarkerAlt,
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

const asList = (value, fallback) => (Array.isArray(value) ? value : fallback);

function normalizeFooter(payload) {
  return {
    content: { ...DEFAULT_FOOTER.content, ...payload?.content },
    columns: asList(payload?.columns, DEFAULT_FOOTER.columns).filter(
      (column) => column?.title && Array.isArray(column.items),
    ),
    legalLinks: asList(payload?.legalLinks, DEFAULT_FOOTER.legalLinks).filter(
      (link) => link?.label && link?.path,
    ),
    socialLinks: asList(payload?.socialLinks, DEFAULT_FOOTER.socialLinks),
    contactInfo: asList(payload?.contactInfo, DEFAULT_FOOTER.contactInfo),
  };
}

const readCache = () => {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    return raw ? normalizeFooter(JSON.parse(raw)) : null;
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

/** Cached data renders instantly; fresh data replaces it when it arrives. */
function useFooterData() {
  const [data, setData] = useState(() => readCache() ?? DEFAULT_FOOTER);

  useEffect(() => {
    if (!API_URL) return;

    const controller = new AbortController();

    (async () => {
      try {
        const res = await fetch(`${API_URL}/api/footer`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`Footer request failed: ${res.status}`);

        const json = await res.json();
        const next = normalizeFooter(json?.data ?? json);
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

/* =====================================================
   STYLE TOKENS
===================================================== */

const focusRing =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 focus-visible:ring-offset-[#06281E]";

/* =====================================================
   FOOTER
===================================================== */

export default function Footer() {
  const { content, columns, legalLinks, socialLinks, contactInfo } =
    useFooterData();

  const year = new Date().getFullYear();
  const visibleColumns = columns.slice(0, MAX_COLUMNS);
  const visibleSocials = socialLinks.filter(
    (s) => SOCIAL_ICONS[s.icon?.toLowerCase()] && isWebUrl(s.href),
  );

  return (
    <footer
      className="w-full bg-[#06281E] font-[Poppins] text-white"
      aria-labelledby="footer-heading"
    >
      <div aria-hidden="true" className="h-1 w-full bg-[#F97316]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* ---------- Main ---------- */}
        <div
          style={{ "--footer-cols": Math.max(visibleColumns.length, 1) }}
          className="grid gap-x-10 gap-y-12 border-b border-white/[0.10] py-14 sm:grid-cols-2 sm:py-16 lg:grid-cols-[1.6fr_repeat(var(--footer-cols),minmax(0,1fr))] lg:gap-12 lg:py-20"
        >
          <div className="max-w-sm sm:col-span-2 lg:col-span-1">
            <h2
              id="footer-heading"
              className="text-2xl font-black tracking-tight text-white"
            >
              {content.organizationName}
            </h2>
            <div
              aria-hidden="true"
              className="mt-4 h-1 w-10 rounded-full bg-[#F97316]"
            />
            <p className="mt-6 text-sm leading-7 text-white/65 sm:text-[15px]">
              {content.description}
            </p>

            {visibleSocials.length > 0 && (
              <div className="mt-8">
                <p className="text-sm font-semibold text-[#A7DCC9]">
                  {content.followLabel}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2.5">
                  {visibleSocials.map((social) => (
                    <li key={itemKey(social, "social")}>
                      <SocialButton social={social} />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {visibleColumns.map((column) => (
            <FooterColumn key={itemKey(column, "column")} column={column} />
          ))}
        </div>

        {/* ---------- Contact ---------- */}
        {contactInfo.length > 0 && (
          <section
            aria-labelledby="footer-contact-heading"
            className="border-b border-white/[0.10] py-10 sm:py-12"
          >
            <p className="text-sm font-semibold text-[#A7DCC9]">
              {content.contactLabel}
            </p>
            <h3
              id="footer-contact-heading"
              className="mb-6 mt-1 text-xl font-bold text-white"
            >
              {content.contactTitle}
            </h3>

            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {contactInfo.map((contact) => (
                <li key={itemKey(contact, contact.type)} className="flex">
                  <ContactItem {...contact} />
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* ---------- Bottom bar ---------- */}
        <div className="flex flex-col gap-5 py-7 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs leading-6 text-white/55">
              © {year} {content.organizationName}. All rights reserved.
            </p>
            {content.bottomTagline && (
              <p className="text-[11px] leading-6 tracking-wide text-white/40">
                {content.bottomTagline}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {legalLinks.length > 0 && (
              <nav aria-label="Legal and accessibility">
                <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  {legalLinks.map((item) => (
                    <li key={itemKey(item, "legal")}>
                      <FooterLink
                        path={item.path}
                        className={cx(
                          "rounded text-xs text-white/55 transition-colors duration-200 hover:text-[#A7F3D0]",
                          focusRing,
                        )}
                      >
                        {item.label}
                      </FooterLink>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            <BackToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}

/* =====================================================
   PARTS
===================================================== */

/** Router link for internal paths, plain <a> for external ones. */
function FooterLink({ path, className, children }) {
  if (isExternal(path)) {
    const opensTab = /^(https?:|\/\/)/i.test(path);
    return (
      <a
        href={path}
        className={className}
        {...(opensTab && { target: "_blank", rel: "noopener noreferrer" })}
      >
        {children}
        {opensTab && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }

  return (
    <Link to={path} className={className}>
      {children}
    </Link>
  );
}

function SocialButton({ social }) {
  const Icon = SOCIAL_ICONS[social.icon.toLowerCase()];

  return (
    <a
      href={social.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${social.label} (opens in a new tab)`}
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

function FooterColumn({ column }) {
  return (
    <div className="min-w-0">
      <h3 className="text-sm font-bold tracking-wide text-white">
        {column.title}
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
                className="shrink-0 text-[#F97316] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
              />
              <span>{item.label}</span>
            </FooterLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ContactItem({ type, title, value = "" }) {
  const Icon = CONTACT_ICONS[type];
  if (!Icon) return null;

  // Only link values that are real (the "XXX" placeholder is not).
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
        <p className="text-xs font-semibold text-white/55">{title}</p>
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

function BackToTop() {
  const handleClick = () => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cx(
        "group inline-flex min-h-[36px] items-center gap-2 rounded-md border border-white/[0.12] px-3 text-xs font-medium text-white/70 transition-colors duration-200",
        "hover:border-[#F97316] hover:text-white motion-reduce:transition-none",
        focusRing,
      )}
    >
      <FaArrowUp
        size={10}
        aria-hidden="true"
        className="text-[#F97316] transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transition-none"
      />
      Back to top
    </button>
  );
}
