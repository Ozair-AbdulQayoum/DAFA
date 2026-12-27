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

const REQUEST_TIMEOUT_MS = 15000;

const INFO_ICONS = {
  location: FaMapMarkerAlt,
  phone: FaPhoneAlt,
  email: FaEnvelope,
  clock: FaClock,
};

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
    {
      name: "email",
      type: "email",
      required: true,
      autoComplete: "email",
    },
    {
      name: "phone",
      type: "tel",
      required: false,
      autoComplete: "tel",
    },
  ],
  [{ name: "subject", type: "text", required: true, autoComplete: "off" }],
  [{ name: "message", multiline: true, required: true, autoComplete: "off" }],
];

/* =====================================================
   TRANSLATIONS
===================================================== */

const translations = {
  en: {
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
        firstName: {
          label: "First name",
          placeholder: "Enter your first name",
        },
        lastName: {
          label: "Last name",
          placeholder: "Enter your last name",
        },
        email: {
          label: "Email address",
          placeholder: "you@example.com",
        },
        phone: {
          label: "Phone number",
          placeholder: "+93 xxx xxx xxx",
        },
        subject: {
          label: "Subject",
          placeholder: "How can we help you?",
        },
        message: {
          label: "Message",
          placeholder: "Write your message here...",
        },
      },

      buttonText: "Send message",
      sendingText: "Preparing...",
      successMessage: "Your email application has been opened.",
      errorMessage: "Something went wrong. Please try again.",
      mailtoMessage:
        "Your email application should open with your message ready to send.",
      requiredMessage: "This field is required.",
      emailMessage:
        "Enter a valid email address, for example name@example.com.",
      phoneMessage: "Enter a valid phone number, or leave this field empty.",
      messageLengthMessage: "Please write at least 10 characters.",
    },

    importantNotice: {
      title: "Important notice",
      text: "For urgent mine or explosive hazard concerns, please contact the appropriate local emergency or mine-action authorities. Do not approach or touch suspected explosive items.",
    },
  },

  fa: {
    badge: "با ما در تماس شوید",
    title: "تماس با",
    highlightedTitle: "دافا",

    description:
      "آیا پرسشی دارید، به معلومات بیشتر نیاز دارید یا می‌خواهید با ما همکاری کنید؟ با تیم مؤسسه ماین‌پاکی برای افغانستان تماس بگیرید.",

    info: {
      label: "معلومات تماس",
      title: "بیایید گفتگو را آغاز کنیم",
      description:
        "تیم ما آماده پاسخ‌گویی به پرسش‌های شما و ارائه معلومات درباره فعالیت‌های بشردوستانه ماین‌پاکی دافا است.",
      footerTitle: "مؤسسه ماین‌پاکی برای افغانستان",
      footerText: "برای ایجاد جوامع امن‌تر تلاش می‌کنیم.",
    },

    contactInfo: [
      {
        icon: "location",
        title: "دفتر ما",
        value: "کابل، افغانستان",
        link: null,
      },
      {
        icon: "phone",
        title: "شماره تماس",
        value: "+93 20 250 0000",
        link: "tel:+93202500000",
      },
      {
        icon: "email",
        title: "ایمیل",
        value: "info@dafa.af",
        link: "mailto:info@dafa.af",
      },
      {
        icon: "clock",
        title: "ساعات کاری",
        value: "شنبه تا پنجشنبه، ۸ صبح الی ۴ عصر",
        link: null,
      },
    ],

    form: {
      label: "پیام خود را ارسال کنید",
      title: "چگونه می‌توانیم کمک کنیم؟",
      description:
        "فورم زیر را تکمیل کنید تا تیم ما در اسرع وقت با شما تماس بگیرد.",

      fields: {
        firstName: {
          label: "نام",
          placeholder: "نام خود را وارد کنید",
        },
        lastName: {
          label: "تخلص",
          placeholder: "تخلص خود را وارد کنید",
        },
        email: {
          label: "آدرس ایمیل",
          placeholder: "you@example.com",
        },
        phone: {
          label: "شماره تماس",
          placeholder: "+93 xxx xxx xxx",
        },
        subject: {
          label: "موضوع",
          placeholder: "چگونه می‌توانیم کمک کنیم؟",
        },
        message: {
          label: "پیام",
          placeholder: "پیام خود را اینجا بنویسید...",
        },
      },

      buttonText: "ارسال پیام",
      sendingText: "در حال آماده‌سازی...",
      successMessage: "برنامه ایمیل شما باز شده است.",
      errorMessage: "مشکلی به وجود آمد. لطفاً دوباره تلاش کنید.",
      mailtoMessage: "برنامه ایمیل شما باید با پیام آماده ارسال باز شود.",
      requiredMessage: "تکمیل این بخش الزامی است.",
      emailMessage: "لطفاً یک آدرس ایمیل معتبر وارد کنید.",
      phoneMessage:
        "لطفاً شماره تماس معتبر وارد کنید یا این بخش را خالی بگذارید.",
      messageLengthMessage: "لطفاً حداقل ۱۰ حرف بنویسید.",
    },

    importantNotice: {
      title: "اطلاعیه مهم",
      text: "در صورت مشاهده ماین یا مواد انفجاری، با مراجع اضطراری محلی یا نهادهای مسئول ماین‌پاکی تماس بگیرید. هرگز به اشیای مشکوک نزدیک نشوید و به آن‌ها دست نزنید.",
    },
  },

  ps: {
    badge: "له موږ سره اړیکه ونیسئ",
    title: "اړیکه له",
    highlightedTitle: "دافا",

    description:
      "پوښتنه لرئ، نورو معلوماتو ته اړتیا لرئ، یا غواړئ له موږ سره همکاري وکړئ؟ د افغانستان د ماین پاکۍ مؤسسې له ټیم سره اړیکه ونیسئ.",

    info: {
      label: "د اړیکو معلومات",
      title: "راځئ خبرې اترې پیل کړو",
      description:
        "زموږ ټیم چمتو دی چې ستاسو پوښتنو ته ځواب ووایي او د دافا د بشري ماین پاکۍ فعالیتونو په اړه معلومات درکړي.",
      footerTitle: "د افغانستان د ماین پاکۍ مؤسسه",
      footerText: "د خوندي ټولنو لپاره هڅې کوو.",
    },

    contactInfo: [
      {
        icon: "location",
        title: "زموږ دفتر",
        value: "کابل، افغانستان",
        link: null,
      },
      {
        icon: "phone",
        title: "د اړیکې شمېره",
        value: "+93 20 250 0000",
        link: "tel:+93202500000",
      },
      {
        icon: "email",
        title: "برېښنالیک",
        value: "info@dafa.af",
        link: "mailto:info@dafa.af",
      },
      {
        icon: "clock",
        title: "د دفتر کاري وخت",
        value: "شنبه تر پنجشنبې، د سهار ۸ څخه د مازدیګر تر ۴ بجو",
        link: null,
      },
    ],

    form: {
      label: "موږ ته پیغام واستوئ",
      title: "څنګه مرسته درسره کولی شو؟",
      description:
        "لاندې فورمه ډکه کړئ، زموږ ټیم به ژر تر ژره له تاسو سره اړیکه ونیسي.",

      fields: {
        firstName: {
          label: "لومړی نوم",
          placeholder: "خپل لومړی نوم ولیکئ",
        },
        lastName: {
          label: "تخلص",
          placeholder: "خپل تخلص ولیکئ",
        },
        email: {
          label: "برېښنالیک",
          placeholder: "you@example.com",
        },
        phone: {
          label: "د اړیکې شمېره",
          placeholder: "+93 xxx xxx xxx",
        },
        subject: {
          label: "موضوع",
          placeholder: "څنګه مرسته درسره کولی شو؟",
        },
        message: {
          label: "پیغام",
          placeholder: "خپل پیغام دلته ولیکئ...",
        },
      },

      buttonText: "پیغام واستوئ",
      sendingText: "چمتو کېږي...",
      successMessage: "ستاسو د برېښنالیک پروګرام پرانیستل شو.",
      errorMessage: "یوه ستونزه رامنځته شوه. بیا هڅه وکړئ.",
      mailtoMessage:
        "ستاسو د برېښنالیک پروګرام باید د چمتو شوي پیغام سره پرانیستل شي.",
      requiredMessage: "د دې برخې ډکول اړین دي.",
      emailMessage: "مهرباني وکړئ یو معتبر برېښنالیک ولیکئ.",
      phoneMessage: "معتبره د اړیکې شمېره ولیکئ یا دا برخه تشه پرېږدئ.",
      messageLengthMessage: "مهرباني وکړئ لږ تر لږه ۱۰ توري ولیکئ.",
    },

    importantNotice: {
      title: "مهم خبرتیا",
      text: "که له ماین یا چاودېدونکو توکو سره مخ شئ، له اړوندو سیمه‌ییزو بیړنیو ادارو یا د ماین پاکۍ مسؤلو ادارو سره اړیکه ونیسئ. مشکوکو توکو ته مه نږدې کېږئ او لاس مه وروړئ.",
    },
  },
};

/* =====================================================
   HELPERS
===================================================== */

const cx = (...classes) => classes.filter(Boolean).join(" ");

const itemKey = (item) => item._id ?? item.id ?? `${item.icon}-${item.title}`;

const EASE = [0.22, 1, 0.36, 1];

const reveal = (direction, delay = 0) => ({
  initial: { opacity: 0, ...direction },
  whileInView: { opacity: 1, x: 0, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, delay, ease: EASE },
});

/* =====================================================
   LANGUAGE HOOK
   Follows Navbar language selection
===================================================== */

function useContactLanguage() {
  const [language, setLanguage] = useState(() => {
    try {
      const saved = localStorage.getItem("dafa:language");
      return translations[saved] ? saved : "en";
    } catch {
      return "en";
    }
  });

  useEffect(() => {
    const updateLanguage = () => {
      let currentLanguage = "en";

      try {
        currentLanguage =
          document.documentElement.lang ||
          localStorage.getItem("dafa:language") ||
          "en";
      } catch {
        currentLanguage = document.documentElement.lang || "en";
      }

      setLanguage(translations[currentLanguage] ? currentLanguage : "en");
    };

    updateLanguage();

    const observer = new MutationObserver(updateLanguage);

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang", "dir"],
    });

    window.addEventListener("storage", updateLanguage);

    return () => {
      observer.disconnect();
      window.removeEventListener("storage", updateLanguage);
    };
  }, []);

  return language;
}

/* =====================================================
   VALIDATION
===================================================== */

function validate(values, form) {
  const errors = {};

  FIELD_ROWS.flat().forEach(({ name, required }) => {
    if (required && !values[name]) {
      errors[name] = form.requiredMessage;
    }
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
  const language = useContactLanguage();

  const data = translations[language];

  const isRTL = language === "fa" || language === "ps";

  const fontFamily = isRTL
    ? "'Noto Naskh Arabic', serif"
    : "Poppins, sans-serif";

  return (
    <MotionConfig reducedMotion="user">
      <section
        dir={isRTL ? "rtl" : "ltr"}
        lang={language}
        style={{ fontFamily }}
        aria-labelledby="contact-heading"
        className="bg-[#F8FAFC] pb-24 pt-32 sm:pb-28 sm:pt-36"
      >
        <div className="mx-auto max-w-7xl overflow-hidden px-5 sm:px-8 lg:px-10">
          {/* HEADING */}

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

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              {data.description}
            </p>
          </motion.div>

          {/* MAIN AREA */}

          <div className="grid gap-6 sm:gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <InfoCard
              info={data.info}
              contactInfo={data.contactInfo}
              isRTL={isRTL}
            />

            <ContactForm
              form={data.form}
              contactInfo={data.contactInfo}
              isRTL={isRTL}
            />
          </div>

          {/* IMPORTANT NOTICE */}

          <motion.div
            {...reveal({ y: 25 })}
            role="note"
            className="mt-8 flex items-start gap-4 rounded-2xl border border-orange-200 bg-orange-50 px-5 py-5 sm:px-6"
          >
            <FaExclamationTriangle
              size={18}
              aria-hidden="true"
              className="mt-1 shrink-0 text-[#F97316]"
            />

            <div>
              <h2 className="text-sm font-bold text-[#0F172A]">
                {data.importantNotice.title}
              </h2>

              <p className="mt-1 text-xs leading-7 text-slate-600 sm:text-sm">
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
   INFO CARD
===================================================== */

function InfoCard({ info, contactInfo, isRTL }) {
  return (
    <motion.div
      {...reveal({ x: isRTL ? 35 : -35 })}
      className="rounded-3xl bg-[#0B3D2E] p-6 text-white shadow-xl sm:p-9 lg:p-10"
    >
      <p className="text-sm font-semibold text-[#A7F3D0]">{info.label}</p>

      <h2 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">
        {info.title}
      </h2>

      <p className="mt-4 text-sm leading-8 text-green-50/75 sm:text-base">
        {info.description}
      </p>

      <ul className="mt-8 space-y-6 sm:mt-9 sm:space-y-7">
        {contactInfo.map((item) => {
          const Icon = INFO_ICONS[item.icon];

          const content = (
            <div className="group flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#A7F3D0] transition-colors duration-300 group-hover:bg-[#F97316] group-hover:text-white motion-reduce:transition-none">
                {Icon && <Icon size={16} aria-hidden="true" />}
              </div>

              <div className="min-w-0">
                <p className="text-xs font-semibold text-green-100/70">
                  {item.title}
                </p>

                <p className="mt-1 break-words text-sm font-medium leading-7 text-white/90">
                  {item.value}
                </p>
              </div>
            </div>
          );

          return (
            <li key={itemKey(item)}>
              {item.link ? (
                <a
                  href={item.link}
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
        <p className="text-xs leading-7 text-green-50/60">{info.footerTitle}</p>

        <p className="mt-1 text-sm font-semibold leading-7 text-white/85">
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
      multiline ? "resize-none py-3 leading-7" : "h-12",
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
          <span aria-hidden="true" className="mx-1 text-[#F97316]">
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
   CONTACT FORM
===================================================== */

function ContactForm({ form, contactInfo, isRTL }) {
  const [status, setStatus] = useState("idle");
  const [errors, setErrors] = useState({});

  const formRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  const showStatus = (next, resetAfter = 0) => {
    setStatus(next);

    clearTimeout(timerRef.current);

    if (resetAfter) {
      timerRef.current = setTimeout(() => {
        setStatus("idle");
      }, resetAfter);
    }
  };

  const handleInput = (event) => {
    const { name } = event.target;

    if (errors[name]) {
      setErrors((previous) => ({
        ...previous,
        [name]: undefined,
      }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (status === "sending") return;

    const formData = new FormData(event.currentTarget);

    const values = Object.fromEntries(formData.entries());

    Object.keys(values).forEach((key) => {
      if (typeof values[key] === "string") {
        values[key] = values[key].trim();
      }
    });

    // Honeypot protection
    if (values.website) {
      showStatus("success", 8000);
      return;
    }

    delete values.website;

    // VALIDATION

    const foundErrors = validate(values, form);

    const firstInvalid = FIELD_ROWS.flat().find(
      (field) => foundErrors[field.name],
    );

    if (firstInvalid) {
      setErrors(foundErrors);
      showStatus("idle");

      document.getElementById(`contact-${firstInvalid.name}`)?.focus();

      return;
    }

    setErrors({});

    // FIND OFFICIAL EMAIL

    const target = contactInfo.find((item) => item.icon === "email")?.value;

    if (!target || !target.includes("@")) {
      showStatus("error");
      return;
    }

    // PREPARE EMAIL

    const body = [
      `Name: ${values.firstName} ${values.lastName}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone || "Not provided"}`,
      "",
      "Message:",
      values.message,
    ].join("\n");

    const mailtoURL = `mailto:${target}?subject=${encodeURIComponent(
      values.subject,
    )}&body=${encodeURIComponent(body)}`;

    // OPEN EMAIL APPLICATION

    try {
      window.location.href = mailtoURL;

      showStatus("mailto", 8000);
    } catch (error) {
      console.error(error);
      showStatus("error");
    }
  };

  return (
    <motion.div
      {...reveal({ x: isRTL ? -35 : 35 }, 0.1)}
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9 lg:p-10"
    >
      <p className="text-sm font-semibold text-[#087B5A]">{form.label}</p>

      <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
        {form.title}
      </h2>

      <p className="mt-3 text-sm leading-7 text-slate-500">
        {form.description}
      </p>

      {/* STATUS MESSAGES */}

      <div aria-live="polite" aria-atomic="true" className="empty:hidden">
        {(status === "success" || status === "mailto") && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium leading-7 text-green-700"
          >
            <FaCheckCircle className="mt-1 shrink-0" aria-hidden="true" />

            <span>{form.mailtoMessage}</span>
          </motion.div>
        )}

        {status === "error" && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium leading-7 text-red-700"
          >
            <FaExclamationCircle className="mt-1 shrink-0" aria-hidden="true" />

            <span>{form.errorMessage}</span>
          </motion.div>
        )}
      </div>

      {/* FORM */}

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        onInput={handleInput}
        noValidate
        className="mt-8 space-y-5"
      >
        {/* HONEYPOT */}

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

        {/* INPUT FIELDS */}

        {FIELD_ROWS.map((row) => (
          <div
            key={row.map((field) => field.name).join("-")}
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

        {/* SUBMIT BUTTON */}

        <button
          type="submit"
          disabled={status === "sending"}
          aria-busy={status === "sending"}
          className="group inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-xl bg-[#087B5A] px-6 py-4 text-sm font-bold text-white shadow-md transition-[transform,background-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:bg-[#0B3D2E] hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087B5A] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 motion-reduce:transition-none motion-reduce:hover:transform-none"
        >
          <span>{form.buttonText}</span>

          <FaArrowRight
            size={12}
            aria-hidden="true"
            className={cx(
              "transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none",
              isRTL && "rotate-180 group-hover:-translate-x-1",
            )}
          />
        </button>
      </form>
    </motion.div>
  );
}
