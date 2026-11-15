import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import {
  FaArrowRight,
  FaCheckCircle,
  FaClock,
  FaEnvelope,
  FaExclamationCircle,
  FaExclamationTriangle,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";

/* =====================================================
   DEFAULT DATA (used while loading or if the API fails)
   Shape matches what the backend should return from
   GET /api/contact-page
===================================================== */

const DEFAULT_CONTACT = {
  badge: "Get In Touch",
  title: "Contact",
  highlightedTitle: "DAFA",
  description:
    "Have a question, need more information, or want to work with us? Contact the Demining Agency for Afghanistan team.",
  info: {
    label: "Contact Information",
    title: "Let's Start a Conversation",
    description:
      "Our team is available to answer questions and provide information about DAFA's humanitarian mine-action activities.",
    footerTitle: "Demining Agency for Afghanistan",
    footerText: "Working toward safer communities.",
  },
  contactInfo: [
    {
      icon: FaMapMarkerAlt,
      title: "Our Office",
      value: "Kabul, Afghanistan",
      link: null,
    },
    {
      icon: FaPhoneAlt,
      title: "Phone",
      value: "+93 20 250 0000",
      link: "tel:+93202500000",
    },
    {
      icon: FaEnvelope,
      title: "Email",
      value: "info@dafa.af",
      link: "mailto:info@dafa.af",
    },
    {
      icon: FaClock,
      title: "Office Hours",
      value: "Saturday – Thursday, 8:00 AM – 4:00 PM",
      link: null,
    },
  ],
  form: {
    label: "Send Us a Message",
    title: "How Can We Help?",
    description:
      "Complete the form below and our team will get back to you as soon as possible.",
    fields: {
      firstName: { label: "First Name", placeholder: "Enter your first name" },
      lastName: { label: "Last Name", placeholder: "Enter your last name" },
      email: { label: "Email Address", placeholder: "you@example.com" },
      phone: { label: "Phone Number", placeholder: "+93 xxx xxx xxx" },
      subject: { label: "Subject", placeholder: "How can we help you?" },
      message: { label: "Message", placeholder: "Write your message here..." },
    },
    buttonText: "Send Message",
    sendingText: "Sending...",
    successMessage: "Your message has been submitted successfully.",
    errorMessage: "Something went wrong. Please try again in a moment.",
    mailtoMessage:
      "Your email app should open with your message ready to send.",
  },
  importantNotice: {
    title: "Important Notice",
    text: "For urgent mine or explosive hazard concerns, please contact the appropriate local emergency or mine-action authorities. Do not approach or touch suspected explosive items.",
  },
};

const INFO_ICONS = {
  location: FaMapMarkerAlt,
  phone: FaPhoneAlt,
  email: FaEnvelope,
  clock: FaClock,
};

// Vite env var. Change to process.env.REACT_APP_API_URL if you use CRA.
const API_URL = import.meta.env?.VITE_API_URL || "";

const cx = (...classes) => classes.filter(Boolean).join(" ");

// Only allow safe link types from the admin panel
const safeLink = (link) =>
  typeof link === "string" && /^(tel:|mailto:|https?:\/\/)/i.test(link)
    ? link
    : null;

const EASE = [0.22, 1, 0.36, 1];

const reveal = (direction, delay = 0) => ({
  initial: { opacity: 0, ...direction },
  whileInView: { opacity: 1, x: 0, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, delay, ease: EASE },
});

/* Form layout: each inner array is one row.
   text-[16px] on mobile stops iOS Safari zooming in on focus. */
const FIELD_ROWS = [
  [
    {
      name: "firstName",
      type: "text",
      required: true,
      autoComplete: "given-name",
    },
    {
      name: "lastName",
      type: "text",
      required: true,
      autoComplete: "family-name",
    },
  ],
  [
    { name: "email", type: "email", required: true, autoComplete: "email" },
    { name: "phone", type: "tel", required: false, autoComplete: "tel" },
  ],
  [{ name: "subject", type: "text", required: true, autoComplete: "off" }],
];

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-[16px] text-slate-700 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-[#087B5A] focus:bg-white focus:ring-4 focus:ring-[#087B5A]/10 motion-reduce:transition-none sm:text-sm";

/* =====================================================
   DATA HOOK
===================================================== */

function useContactData() {
  const [data, setData] = useState(DEFAULT_CONTACT);

  useEffect(() => {
    if (!API_URL) return;

    const controller = new AbortController();

    fetch(`${API_URL}/api/contact-page`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Contact request failed: ${res.status}`);
        return res.json();
      })
      .then((json) => {
        const p = json?.data ?? json;

        setData({
          ...DEFAULT_CONTACT,
          ...p,
          info: { ...DEFAULT_CONTACT.info, ...p?.info },
          contactInfo:
            Array.isArray(p?.contactInfo) && p.contactInfo.length
              ? p.contactInfo
              : DEFAULT_CONTACT.contactInfo,
          form: {
            ...DEFAULT_CONTACT.form,
            ...p?.form,
            fields: { ...DEFAULT_CONTACT.form.fields, ...p?.form?.fields },
          },
          importantNotice: {
            ...DEFAULT_CONTACT.importantNotice,
            ...p?.importantNotice,
          },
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
   CONTACT PAGE
===================================================== */

export default function Contact() {
  const data = useContactData();

  return (
    // Respects the visitor's reduced-motion setting for every animation inside
    <MotionConfig reducedMotion="user">
      <section className="relative overflow-hidden bg-[#F8FAFC] pb-24 pt-32 font-[Poppins] sm:pb-28 sm:pt-36">
        {/* Background */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-[#087B5A]/5 blur-3xl" />
          <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-[#0284C7]/5 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* ============ HEADING ============ */}
          <motion.div
            {...reveal({ y: 30 })}
            className="mx-auto mb-12 max-w-3xl text-center sm:mb-16"
          >
            <div className="mb-5 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-[#087B5A]/40 sm:w-10" />
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#087B5A] sm:text-sm">
                {data.badge}
              </p>
              <span className="h-px w-8 bg-[#087B5A]/40 sm:w-10" />
            </div>

            <h1 className="text-3xl font-bold leading-tight tracking-tight text-[#0F172A] sm:text-4xl lg:text-5xl">
              {data.title}{" "}
              <span className="text-[#087B5A]">{data.highlightedTitle}</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              {data.description}
            </p>
          </motion.div>

          {/* ============ MAIN AREA ============ */}
          <div className="grid gap-6 sm:gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <InfoCard info={data.info} contactInfo={data.contactInfo} />
            <ContactForm form={data.form} contactInfo={data.contactInfo} />
          </div>

          {/* ============ NOTICE ============ */}
          <motion.div
            {...reveal({ y: 25 })}
            role="note"
            className="mt-8 flex items-start gap-4 rounded-2xl border border-orange-200 bg-orange-50 px-5 py-5 sm:px-6"
          >
            <div className="mt-0.5 shrink-0 text-[#F97316]">
              <FaExclamationTriangle size={18} aria-hidden="true" />
            </div>

            <div>
              <h2 className="text-sm font-bold text-[#0F172A]">
                {data.importantNotice.title}
              </h2>
              <p className="mt-1 text-xs leading-6 text-slate-600 sm:text-sm">
                {data.importantNotice.text}
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}

/* =====================================================
   INFO CARD (left)
===================================================== */

function InfoCard({ info, contactInfo }) {
  return (
    <motion.div
      {...reveal({ x: -35 })}
      className="rounded-3xl bg-[#0B3D2E] p-6 text-white shadow-xl sm:p-9 lg:p-10"
    >
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A7F3D0]">
        {info.label}
      </p>

      <h2 className="mt-4 text-2xl font-bold leading-tight sm:text-3xl">
        {info.title}
      </h2>

      <p className="mt-4 text-sm leading-7 text-green-50/70 sm:text-base">
        {info.description}
      </p>

      <ul className="mt-8 space-y-6 sm:mt-9 sm:space-y-7">
        {contactInfo.map((item) => {
          const Icon =
            typeof item.icon === "string" ? INFO_ICONS[item.icon] : item.icon;
          const link = safeLink(item.link);

          const content = (
            <div className="group flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#A7F3D0] transition-all duration-300 group-hover:bg-[#F97316] group-hover:text-white motion-reduce:transition-none">
                {Icon && <Icon size={16} aria-hidden="true" />}
              </div>

              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-green-100/50">
                  {item.title}
                </p>
                <p className="mt-1 break-words text-sm font-medium leading-6 text-white/90">
                  {item.value}
                </p>
              </div>
            </div>
          );

          return (
            <li key={`${item.icon}-${item.title}`}>
              {link ? (
                <a
                  href={link}
                  className="block rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A7F3D0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B3D2E]"
                >
                  {content}
                </a>
              ) : (
                content
              )}
            </li>
          );
        })}
      </ul>

      <div className="mt-10 border-t border-white/10 pt-7">
        <p className="text-xs leading-6 text-green-50/50">{info.footerTitle}</p>
        <p className="mt-1 text-sm font-semibold text-white/80">
          {info.footerText}
        </p>
      </div>
    </motion.div>
  );
}

/* =====================================================
   CONTACT FORM (right)
===================================================== */

function ContactForm({ form, contactInfo }) {
  // status: "idle" | "sending" | "success" | "mailto" | "error"
  const [status, setStatus] = useState("idle");
  const timerRef = useRef(null);
  const formRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const showStatus = (next, resetAfter = 6000) => {
    setStatus(next);
    clearTimeout(timerRef.current);
    if (resetAfter)
      timerRef.current = setTimeout(() => setStatus("idle"), resetAfter);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;

    const values = Object.fromEntries(new FormData(event.currentTarget));

    // Honeypot: real visitors never fill this hidden field
    if (values.website) {
      showStatus("success");
      return;
    }
    delete values.website;

    /* No backend configured: open the visitor's email app instead of
       pretending the message was sent. */
    if (!API_URL) {
      const email = contactInfo.find(
        (c) => c.title?.toLowerCase() === "email",
      )?.value;

      if (!email) {
        showStatus("error");
        return;
      }

      const body = [
        values.message,
        "",
        `${values.firstName} ${values.lastName}`.trim(),
        values.email,
        values.phone,
      ]
        .filter((line) => line !== undefined && line !== null)
        .join("\n");

      window.location.href = `mailto:${email}?subject=${encodeURIComponent(
        values.subject || "",
      )}&body=${encodeURIComponent(body)}`;

      showStatus("mailto");
      return;
    }

    setStatus("sending");

    try {
      const res = await fetch(`${API_URL}/api/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!res.ok) throw new Error(`Message request failed: ${res.status}`);

      formRef.current?.reset();
      showStatus("success");
    } catch (err) {
      console.error(err);
      showStatus("error");
    }
  };

  const sending = status === "sending";

  return (
    <motion.div
      {...reveal({ x: 35 }, 0.1)}
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9 lg:p-10"
    >
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087B5A]">
        {form.label}
      </p>

      <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
        {form.title}
      </h2>

      <p className="mt-3 text-sm leading-6 text-slate-500">
        {form.description}
      </p>

      {/* Status messages (announced to screen readers) */}
      <div aria-live="polite" className="empty:hidden">
        {(status === "success" || status === "mailto") && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700"
          >
            <FaCheckCircle className="mt-0.5 shrink-0" aria-hidden="true" />
            <span>
              {status === "mailto" ? form.mailtoMessage : form.successMessage}
            </span>
          </motion.div>
        )}

        {status === "error" && (
          <motion.div
            role="alert"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
          >
            <FaExclamationCircle
              className="mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <span>{form.errorMessage}</span>
          </motion.div>
        )}
      </div>

      <form ref={formRef} onSubmit={handleSubmit} className="mt-8 space-y-5">
        {/* Honeypot (hidden from people and screen readers) */}
        <div
          aria-hidden="true"
          className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
        >
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {FIELD_ROWS.map((row, i) => (
          <div
            key={i}
            className={cx("grid gap-5", row.length > 1 && "sm:grid-cols-2")}
          >
            {row.map((field) => (
              <div key={field.name}>
                <label
                  htmlFor={field.name}
                  className="mb-2 block text-sm font-semibold text-[#0F172A]"
                >
                  {form.fields[field.name].label}
                  {field.required && (
                    <span aria-hidden="true" className="ml-0.5 text-[#F97316]">
                      *
                    </span>
                  )}
                </label>

                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  required={field.required}
                  autoComplete={field.autoComplete}
                  maxLength={field.type === "email" ? 254 : 120}
                  placeholder={form.fields[field.name].placeholder}
                  className={cx(inputClass, "h-12")}
                />
              </div>
            ))}
          </div>
        ))}

        <div>
          <label
            htmlFor="message"
            className="mb-2 block text-sm font-semibold text-[#0F172A]"
          >
            {form.fields.message.label}
            <span aria-hidden="true" className="ml-0.5 text-[#F97316]">
              *
            </span>
          </label>

          <textarea
            id="message"
            name="message"
            rows={5}
            required
            maxLength={3000}
            placeholder={form.fields.message.placeholder}
            className={cx(inputClass, "resize-none py-3 leading-6")}
          />
        </div>

        <button
          type="submit"
          disabled={sending}
          aria-busy={sending}
          className="group inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-xl bg-[#087B5A] px-6 py-4 text-sm font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0B3D2E] hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087B5A] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 motion-reduce:transition-none motion-reduce:hover:transform-none"
        >
          {sending ? (
            <>
              <span
                aria-hidden="true"
                className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white motion-reduce:animate-none"
              />
              <span>{form.sendingText}</span>
            </>
          ) : (
            <>
              <span>{form.buttonText}</span>
              <FaArrowRight
                size={12}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </>
          )}
        </button>
      </form>
    </motion.div>
  );
}
