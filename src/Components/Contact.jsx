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
   CONFIG
===================================================== */

// Vite env var. Change to process.env.REACT_APP_API_URL if you use CRA.
const API_URL = (import.meta.env?.VITE_API_URL || "").replace(/\/$/, "");
const CACHE_KEY = "dafa:contact";
const REQUEST_TIMEOUT_MS = 15000;

/**
 * API contract
 *
 * GET  /api/contact-page  -> same shape as DEFAULT_CONTACT below (directly or inside `{ data }`)
 *      contactInfo[].icon is a STRING: "location" | "phone" | "email" | "clock"
 *      contactInfo[].link is optional: "tel:..." | "mailto:..." | "https://..."
 *
 * POST /api/messages      -> JSON body:
 *      { firstName, lastName, email, phone, subject, message }
 *      Respond 2xx on success. The server must validate again (never trust the browser).
 */
const DEFAULT_CONTACT = {
  badge: "Get in touch",
  title: "Contact",
  highlightedTitle: "DAFA",
  description:
    "Have a question, need more information, or want to work with us? Contact the Demining Agency for Afghanistan team.",
  info: {
    label: "Contact information",
    title: "Let's start a conversation",
    description:
      "Our team is available to answer questions and provide information about DAFA's humanitarian mine-action activities.",
    footerTitle: "Demining Agency for Afghanistan",
    footerText: "Working toward safer communities.",
  },
  contactInfo: [
    {
      icon: "location",
      title: "Our Office",
      value: "Kabul, Afghanistan",
      link: null,
    },
    {
      icon: "phone",
      title: "Phone",
      value: "+93 20 250 0000",
      link: "tel:+93202500000",
    },
    {
      icon: "email",
      title: "Email",
      value: "info@dafa.af",
      link: "mailto:info@dafa.af",
    },
    {
      icon: "clock",
      title: "Office Hours",
      value: "Saturday – Thursday, 8:00 AM – 4:00 PM",
      link: null,
    },
  ],
  form: {
    label: "Send us a message",
    title: "How can we help?",
    description:
      "Complete the form below and our team will get back to you as soon as possible.",
    fields: {
      firstName: { label: "First name", placeholder: "Enter your first name" },
      lastName: { label: "Last name", placeholder: "Enter your last name" },
      email: { label: "Email address", placeholder: "you@example.com" },
      phone: { label: "Phone number", placeholder: "+93 xxx xxx xxx" },
      subject: { label: "Subject", placeholder: "How can we help you?" },
      message: { label: "Message", placeholder: "Write your message here..." },
    },
    buttonText: "Send message",
    sendingText: "Sending...",
    successMessage: "Your message has been submitted successfully.",
    errorMessage: "Something went wrong. Please try again in a moment.",
    mailtoMessage:
      "Your email app should open with your message ready to send.",
    requiredMessage: "This field is required.",
    emailMessage: "Enter a valid email address, for example name@example.com.",
    phoneMessage: "Enter a valid phone number, or leave this field empty.",
    messageLengthMessage: "Please write at least 10 characters.",
  },
  importantNotice: {
    title: "Important notice",
    text: "For urgent mine or explosive hazard concerns, please contact the appropriate local emergency or mine-action authorities. Do not approach or touch suspected explosive items.",
  },
};

const INFO_ICONS = {
  location: FaMapMarkerAlt,
  phone: FaPhoneAlt,
  email: FaEnvelope,
  clock: FaClock,
};

/* Form layout: each inner array is one row. */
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
  [{ name: "message", multiline: true, required: true, autoComplete: "off" }],
];

/* =====================================================
   HELPERS
===================================================== */

const cx = (...classes) => classes.filter(Boolean).join(" ");

// Only allow safe link types from the admin panel
const safeLink = (link) =>
  typeof link === "string" && /^(tel:|mailto:|https?:\/\/)/i.test(link)
    ? link
    : null;

const itemKey = (item) => item._id ?? item.id ?? `${item.icon}-${item.title}`;

const EASE = [0.22, 1, 0.36, 1];

const reveal = (direction, delay = 0) => ({
  initial: { opacity: 0, ...direction },
  whileInView: { opacity: 1, x: 0, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, delay, ease: EASE },
});

function normalizeContact(p) {
  const defaults = DEFAULT_CONTACT;
  const contactInfo = Array.isArray(p?.contactInfo)
    ? p.contactInfo.filter((item) => item?.title && item?.value)
    : [];

  return {
    ...defaults,
    ...p,
    info: { ...defaults.info, ...p?.info },
    contactInfo: contactInfo.length ? contactInfo : defaults.contactInfo,
    form: {
      ...defaults.form,
      ...p?.form,
      // merge field by field so one missing label never crashes the form
      fields: Object.fromEntries(
        Object.entries(defaults.form.fields).map(([key, value]) => [
          key,
          { ...value, ...p?.form?.fields?.[key] },
        ]),
      ),
    },
    importantNotice: { ...defaults.importantNotice, ...p?.importantNotice },
  };
}

const readCache = () => {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    return raw ? normalizeContact(JSON.parse(raw)) : null;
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
function useContactData() {
  const [data, setData] = useState(() => readCache() ?? DEFAULT_CONTACT);

  useEffect(() => {
    if (!API_URL) return;

    const controller = new AbortController();

    (async () => {
      try {
        const res = await fetch(`${API_URL}/api/contact-page`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`Contact request failed: ${res.status}`);

        const json = await res.json();
        const next = normalizeContact(json?.data ?? json);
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

/** Returns `{ fieldName: "error message" }`; empty object means valid. */
function validate(values, form) {
  const errors = {};

  FIELD_ROWS.flat().forEach(({ name, required }) => {
    if (required && !values[name]) errors[name] = form.requiredMessage;
  });

  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) {
    errors.email = form.emailMessage;
  }

  if (values.phone) {
    const digits = values.phone.replace(/\D/g, "");
    if (
      !/^[\d\s()+\-.]+$/.test(values.phone) ||
      digits.length < 7 ||
      digits.length > 15
    ) {
      errors.phone = form.phoneMessage;
    }
  }

  if (values.message && !errors.message && values.message.length < 10) {
    errors.message = form.messageLengthMessage;
  }

  return errors;
}

/* =====================================================
   STYLE TOKENS
===================================================== */

// text-[16px] on mobile stops iOS Safari zooming in on focus.
const inputClass =
  "w-full rounded-xl border bg-slate-50 px-4 text-[16px] text-slate-700 outline-none transition-[border-color,background-color,box-shadow] duration-300 placeholder:text-slate-400 focus:bg-white focus:ring-4 motion-reduce:transition-none sm:text-sm";

const inputValid =
  "border-slate-200 focus:border-[#087B5A] focus:ring-[#087B5A]/10";

const inputInvalid =
  "border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-red-500/10";

/* =====================================================
   PAGE
===================================================== */

export default function Contact() {
  const data = useContactData();

  return (
    // Respects the visitor's reduced-motion setting for every animation inside
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby="contact-heading"
        className="bg-[#F8FAFC] pb-24 pt-32 font-[Poppins] sm:pb-28 sm:pt-36"
      >
        <div className="mx-auto max-w-7xl overflow-hidden px-5 sm:px-8 lg:px-10">
          {/* ============ HEADING ============ */}
          <motion.div
            {...reveal({ y: 30 })}
            className="mx-auto mb-12 max-w-3xl text-center sm:mb-16"
          >
            <div className="mb-5 flex items-center justify-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-8 bg-[#087B5A]/40 sm:w-10"
              />
              <p className="text-sm font-semibold text-[#087B5A]">
                {data.badge}
              </p>
              <span
                aria-hidden="true"
                className="h-px w-8 bg-[#087B5A]/40 sm:w-10"
              />
            </div>

            <h1
              id="contact-heading"
              className="text-3xl font-bold leading-tight tracking-tight text-[#0F172A] sm:text-4xl lg:text-5xl"
            >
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
            <FaExclamationTriangle
              size={18}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-[#F97316]"
            />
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
      <p className="text-sm font-semibold text-[#A7F3D0]">{info.label}</p>

      <h2 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">
        {info.title}
      </h2>

      <p className="mt-4 text-sm leading-7 text-green-50/75 sm:text-base">
        {info.description}
      </p>

      <ul className="mt-8 space-y-6 sm:mt-9 sm:space-y-7">
        {contactInfo.map((item) => {
          const Icon = INFO_ICONS[item.icon];
          const link = safeLink(item.link);

          const content = (
            <div className="group flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#A7F3D0] transition-colors duration-300 group-hover:bg-[#F97316] group-hover:text-white motion-reduce:transition-none">
                {Icon && <Icon size={16} aria-hidden="true" />}
              </div>

              <div className="min-w-0">
                <p className="text-xs font-semibold text-green-100/70">
                  {item.title}
                </p>
                <p className="mt-1 break-words text-sm font-medium leading-6 text-white/90">
                  {item.value}
                </p>
              </div>
            </div>
          );

          return (
            <li key={itemKey(item)}>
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
        <p className="text-xs leading-6 text-green-50/60">{info.footerTitle}</p>
        <p className="mt-1 text-sm font-semibold text-white/85">
          {info.footerText}
        </p>
      </div>
    </motion.div>
  );
}

/* =====================================================
   FORM FIELD
===================================================== */

function Field({ field, config, error }) {
  const { name, type = "text", required, autoComplete, multiline } = field;
  const id = `contact-${name}`;
  const errorId = `${id}-error`;

  const shared = {
    id,
    name,
    required,
    autoComplete,
    placeholder: config.placeholder,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? errorId : undefined,
    className: cx(
      inputClass,
      error ? inputInvalid : inputValid,
      multiline ? "resize-none py-3 leading-6" : "h-12",
    ),
  };

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-semibold text-[#0F172A]"
      >
        {config.label}
        {required && (
          <span aria-hidden="true" className="ml-0.5 text-[#F97316]">
            *
          </span>
        )}
      </label>

      {multiline ? (
        <textarea {...shared} rows={5} maxLength={3000} />
      ) : (
        <input
          {...shared}
          type={type}
          maxLength={type === "email" ? 254 : 120}
        />
      )}

      {error && (
        <p id={errorId} className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

/* =====================================================
   CONTACT FORM (right)
===================================================== */

function ContactForm({ form, contactInfo }) {
  // status: "idle" | "sending" | "success" | "mailto" | "error"
  const [status, setStatus] = useState("idle");
  const [errors, setErrors] = useState({});

  const formRef = useRef(null);
  const timerRef = useRef(null);
  const abortRef = useRef(null);

  useEffect(
    () => () => {
      clearTimeout(timerRef.current);
      const controller = abortRef.current;
      abortRef.current = null; // lets the submit handler tell "left the page" from "timed out"
      controller?.abort();
    },
    [],
  );

  const showStatus = (next, resetAfter = 0) => {
    setStatus(next);
    clearTimeout(timerRef.current);
    if (resetAfter) {
      timerRef.current = setTimeout(() => setStatus("idle"), resetAfter);
    }
  };

  // Clear a field's error as soon as the visitor edits it
  const handleInput = (event) => {
    const { name } = event.target;
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;

    const values = Object.fromEntries(
      Object.entries(Object.fromEntries(new FormData(event.currentTarget))).map(
        ([key, value]) => [
          key,
          typeof value === "string" ? value.trim() : value,
        ],
      ),
    );

    // Honeypot: real visitors never fill this hidden field
    if (values.website) {
      showStatus("success", 8000);
      return;
    }
    delete values.website;

    // Inline validation, then focus the first invalid field
    const found = validate(values, form);
    const firstInvalid = FIELD_ROWS.flat().find((f) => found[f.name]);
    if (firstInvalid) {
      setErrors(found);
      showStatus("idle");
      document.getElementById(`contact-${firstInvalid.name}`)?.focus();
      return;
    }
    setErrors({});

    /* No backend configured: open the visitor's email app instead of
       pretending the message was sent. */
    if (!API_URL) {
      const target = contactInfo.find((c) => c.icon === "email")?.value;

      if (!target) {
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
        .filter((line) => line !== undefined && line !== "")
        .join("\n");

      window.location.href = `mailto:${target}?subject=${encodeURIComponent(
        values.subject,
      )}&body=${encodeURIComponent(body)}`;

      showStatus("mailto", 8000);
      return;
    }

    setStatus("sending");

    const controller = new AbortController();
    abortRef.current = controller;
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const res = await fetch(`${API_URL}/api/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
        signal: controller.signal,
      });

      if (!res.ok) throw new Error(`Message request failed: ${res.status}`);

      formRef.current?.reset();
      showStatus("success", 8000);
    } catch (err) {
      // A user leaving the page aborts the request: no message needed
      if (err.name === "AbortError" && !abortRef.current) return;
      console.error(err);
      showStatus("error");
    } finally {
      clearTimeout(timeout);
    }
  };

  const sending = status === "sending";

  return (
    <motion.div
      {...reveal({ x: 35 }, 0.1)}
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9 lg:p-10"
    >
      <p className="text-sm font-semibold text-[#087B5A]">{form.label}</p>

      <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
        {form.title}
      </h2>

      <p className="mt-3 text-sm leading-6 text-slate-500">
        {form.description}
      </p>

      {/* One persistent live region so screen readers announce every status change */}
      <div aria-live="polite" aria-atomic="true" className="empty:hidden">
        {(status === "success" || status === "mailto") && (
          <motion.div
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

      {/* noValidate: we show our own accessible, translatable error messages */}
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        onInput={handleInput}
        noValidate
        className="mt-8 space-y-5"
      >
        {/* Honeypot (hidden from people and screen readers) */}
        <div
          aria-hidden="true"
          className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
        >
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {FIELD_ROWS.map((row) => (
          <div
            key={row.map((f) => f.name).join("-")}
            className={cx("grid gap-5", row.length > 1 && "sm:grid-cols-2")}
          >
            {row.map((field) => (
              <Field
                key={field.name}
                field={field}
                config={form.fields[field.name]}
                error={errors[field.name]}
              />
            ))}
          </div>
        ))}

        <button
          type="submit"
          disabled={sending}
          aria-busy={sending}
          className="group inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-xl bg-[#087B5A] px-6 py-4 text-sm font-bold text-white shadow-md transition-[transform,background-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:bg-[#0B3D2E] hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087B5A] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 motion-reduce:transition-none motion-reduce:hover:transform-none"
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
