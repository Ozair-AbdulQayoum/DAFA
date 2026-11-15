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
} from "react-icons/fa";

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
};

const CONTACT_ICONS = {
  location: FaMapMarkerAlt,
  email: FaEnvelope,
  phone: FaPhone,
};

const API_URL = import.meta.env?.VITE_API_URL || "";
const cx = (...classes) => classes.filter(Boolean).join(" ");
const focusRing =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 focus-visible:ring-offset-[#06281E]";
const isExternal = (path = "") => /^(https?:)?\/\//.test(path);

function useFooterData() {
  const [data, setData] = useState(DEFAULT_FOOTER);

  useEffect(() => {
    if (!API_URL) return undefined;

    const controller = new AbortController();
    fetch(`${API_URL}/api/footer`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok)
          throw new Error(`Footer request failed: ${response.status}`);
        return response.json();
      })
      .then((json) => {
        const payload = json?.data ?? json;
        const list = (value, fallback) =>
          Array.isArray(value) ? value : fallback;

        setData({
          content: { ...DEFAULT_FOOTER.content, ...payload?.content },
          columns: list(payload?.columns, DEFAULT_FOOTER.columns),
          legalLinks: list(payload?.legalLinks, DEFAULT_FOOTER.legalLinks),
          socialLinks: list(payload?.socialLinks, DEFAULT_FOOTER.socialLinks),
          contactInfo: list(payload?.contactInfo, DEFAULT_FOOTER.contactInfo),
        });
      })
      .catch((error) => {
        if (error.name !== "AbortError") console.error(error);
      });

    return () => controller.abort();
  }, []);

  return data;
}

export default function Footer() {
  const { content, columns, legalLinks, socialLinks, contactInfo } =
    useFooterData();
  const currentYear = new Date().getFullYear();
  const columnCount = Math.min(Math.max(columns.length, 1), 4);

  return (
    <footer
      className="relative w-full overflow-hidden bg-[#06281E] font-[Poppins] text-white"
      aria-labelledby="footer-heading"
    >
      <div aria-hidden="true" className="h-1 w-full bg-[#F97316]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-[#087B5A]/10 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-[#F97316]/[0.025] blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.8)_1px,transparent_1px)] bg-[size:48px_48px] opacity-[0.02]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div
          style={{ "--footer-cols": columnCount }}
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
            <p className="mt-6 text-sm leading-7 text-white/60 sm:text-[15px]">
              {content.description}
            </p>

            {socialLinks.length > 0 && (
              <div className="mt-8">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A7DCC9]">
                  {content.followLabel}
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {socialLinks.map((social) => (
                    <SocialButton key={social.label} social={social} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {columns.slice(0, 4).map((column) => (
            <FooterColumn
              key={column.title}
              title={column.title}
              items={column.items}
            />
          ))}
        </div>

        {contactInfo.length > 0 && (
          <div className="border-b border-white/[0.10] py-10 sm:py-12">
            <div className="mb-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A7DCC9]">
                {content.contactLabel}
              </p>
              <h3 className="mt-2 text-xl font-bold text-white">
                {content.contactTitle}
              </h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {contactInfo.map((contact) => (
                <ContactItem
                  key={`${contact.type}-${contact.title}`}
                  {...contact}
                />
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col gap-5 py-7 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs leading-6 text-white/40">
              © {currentYear} {content.organizationName}. All rights reserved.
            </p>
            {content.bottomTagline && (
              <p className="text-[11px] leading-6 tracking-wide text-white/30">
                {content.bottomTagline}
              </p>
            )}
          </div>
          {legalLinks.length > 0 && (
            <nav
              aria-label="Legal and accessibility links"
              className="flex flex-wrap items-center gap-x-5 gap-y-2"
            >
              {legalLinks.map((item) => (
                <FooterLink
                  key={item.label}
                  path={item.path}
                  className={cx(
                    "rounded text-xs text-white/40 transition-colors duration-200 hover:text-[#A7F3D0]",
                    focusRing,
                  )}
                >
                  {item.label}
                </FooterLink>
              ))}
            </nav>
          )}
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ path, className, children }) {
  if (isExternal(path)) {
    return (
      <a
        href={path}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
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

function SocialButton({ social }) {
  const Icon =
    SOCIAL_ICONS[social.icon] || SOCIAL_ICONS[social.label?.toLowerCase()];
  if (!Icon) return null;

  if (!social.href || social.href === "#") {
    return (
      <span
        title={`${social.label} link unavailable`}
        aria-label={`${social.label} link unavailable`}
        className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/[0.08] text-white/20"
      >
        <Icon size={14} aria-hidden="true" />
      </span>
    );
  }

  return (
    <a
      href={social.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit DAFA on ${social.label}`}
      className={cx(
        "group flex h-11 w-11 items-center justify-center rounded-lg border border-white/[0.10] text-white/55 transition-all duration-200",
        "hover:-translate-y-0.5 hover:border-[#F97316] hover:bg-[#F97316] hover:text-white",
        "motion-reduce:transition-none motion-reduce:hover:transform-none",
        focusRing,
      )}
    >
      <Icon
        size={14}
        aria-hidden="true"
        className="transition-transform duration-200 group-hover:scale-110 motion-reduce:transition-none"
      />
    </a>
  );
}

function FooterColumn({ title, items = [] }) {
  return (
    <nav aria-label={title} className="min-w-0">
      <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-white">
        {title}
      </h3>
      <div
        aria-hidden="true"
        className="mt-4 h-[2px] w-8 rounded-full bg-[#F97316]"
      />
      <ul className="mt-6 space-y-3">
        {items.map((item) => (
          <li key={`${item.label}-${item.path}`}>
            <FooterLink
              path={item.path}
              className={cx(
                "group inline-flex min-h-[32px] items-center gap-2 text-sm text-white/55 transition-all duration-200",
                "hover:translate-x-1 hover:text-white motion-reduce:transition-none motion-reduce:hover:transform-none",
                focusRing,
                "focus-visible:rounded",
              )}
            >
              <FaChevronRight
                size={7}
                aria-hidden="true"
                className="shrink-0 text-[#F97316] opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100 motion-reduce:transition-none"
              />
              <span>{item.label}</span>
            </FooterLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function ContactItem({ type, title, value = "" }) {
  const Icon = CONTACT_ICONS[type];
  if (!Icon) return null;

  const href =
    type === "email" && value.includes("@")
      ? `mailto:${value}`
      : type === "phone" && !/x/i.test(value.replace(/^\+/, ""))
        ? `tel:${value.replace(/[^\d+]/g, "")}`
        : null;

  const body = (
    <>
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0A5A42] text-[#A7DCC9] transition-colors duration-200 group-hover:bg-[#087B5A] motion-reduce:transition-none">
        <Icon size={15} aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/35">
          {title}
        </p>
        <p className="mt-1 break-words text-sm font-medium leading-6 text-white/70">
          {value}
        </p>
      </div>
    </>
  );
  const baseClass =
    "group flex min-h-[72px] min-w-0 items-center gap-4 rounded-xl border border-white/[0.08] bg-white/[0.025] p-4";

  if (href) {
    return (
      <a
        href={href}
        className={cx(
          baseClass,
          "transition-all duration-200 hover:border-[#087B5A]/50 hover:bg-white/[0.045] motion-reduce:transition-none",
          focusRing,
        )}
      >
        {body}
      </a>
    );
  }
  return <div className={baseClass}>{body}</div>;
}
