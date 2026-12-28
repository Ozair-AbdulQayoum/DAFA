import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import {
  AnimatePresence,
  motion,
  useAnimate,
  useReducedMotion,
} from "framer-motion";

import { useLocation } from "react-router-dom";
import LOGO from "../assets/DAFA-New-Logo.jpg";

// ============================================
// CONFIGURATION
// ============================================

const EASE = [0.22, 1, 0.36, 1];

const LANGUAGE_CODES = {
  en: "en",
  fa: "fa-AF",
  ps: "ps-AF",
};

// ============================================
// TRANSLATIONS
// ============================================

const translations = {
  en: {
    brand: "DAFA",
    agencyName: "Demining Agency for Afghanistan",
    years: "Years of Experience",
    tagline: "Removing Hazards • Saving Lives • Restoring Communities",

    connectionLost: "Connection Lost",
    connectionDescription:
      "Please check your internet connection. DAFA will continue loading, and your connection will be monitored automatically.",
    waitingNetwork: "Waiting for network",

    offlineTitle: "Connection Lost",
    offlineDescription:
      "Please check your internet connection. You can continue browsing when your connection returns.",
    reconnecting: "Waiting for internet connection",

    loading: "Loading the DAFA website",
  },

  fa: {
    brand: "دافا",
    agencyName: "مؤسسه ماین‌پاکی برای افغانستان",
    years: "سال تجربه کاری",
    tagline: "رفع خطرات • نجات جان انسان‌ها • بازسازی جوامع",

    connectionLost: "اتصال اینترنت قطع شده است",
    connectionDescription:
      "لطفاً اتصال اینترنت خود را بررسی کنید. بارگذاری دافا ادامه می‌یابد و وضعیت اتصال به‌صورت خودکار بررسی می‌شود.",
    waitingNetwork: "در انتظار اتصال اینترنت",

    offlineTitle: "اتصال اینترنت قطع شده است",
    offlineDescription:
      "لطفاً اتصال اینترنت خود را بررسی کنید. پس از برقراری اتصال، می‌توانید به مرور وب‌سایت ادامه دهید.",
    reconnecting: "در انتظار اتصال اینترنت",

    loading: "وب‌سایت دافا در حال بارگذاری است",
  },

  ps: {
    brand: "دافا",
    agencyName: "د افغانستان د ماین پاکۍ مؤسسه",
    years: "کلنه کاري تجربه",
    tagline: "د خطرونو له منځه وړل • د ژوند ژغورل • د ټولنو بیا رغونه",

    connectionLost: "د انټرنېټ اړیکه پرې شوې ده",
    connectionDescription:
      "مهرباني وکړئ خپل د انټرنېټ اتصال وګورئ. د دافا وېبپاڼه به بارولو ته دوام ورکړي او د اتصال وضعیت به په اتومات ډول وڅارل شي.",
    waitingNetwork: "د انټرنېټ اتصال ته په تمه",

    offlineTitle: "د انټرنېټ اړیکه پرې شوې ده",
    offlineDescription:
      "مهرباني وکړئ خپل د انټرنېټ اتصال وګورئ. کله چې اتصال بېرته فعال شي، تاسو کولی شئ وېبپاڼې ته دوام ورکړئ.",
    reconnecting: "د انټرنېټ اتصال ته په تمه",

    loading: "د دافا وېبپاڼه د بارېدو په حال کې ده",
  },
};

// ============================================
// LANGUAGE NORMALIZATION
// ============================================

function normalizeLanguage(language) {
  const value = String(language || "en")
    .trim()
    .toLowerCase();

  if (["fa", "fa-af", "dari", "dr"].includes(value)) {
    return "fa";
  }

  if (["ps", "ps-af", "pas", "pashto"].includes(value)) {
    return "ps";
  }

  return "en";
}

// ============================================
// BROWSER LOAD CHECK
// ============================================

function usePageLoaded() {
  const [loaded, setLoaded] = useState(
    () => document.readyState === "complete",
  );

  useEffect(() => {
    if (document.readyState === "complete") {
      setLoaded(true);
      return;
    }

    const handleLoad = () => {
      setLoaded(true);
    };

    window.addEventListener("load", handleLoad, {
      once: true,
    });

    return () => {
      window.removeEventListener("load", handleLoad);
    };
  }, []);

  return loaded;
}

// ============================================
// INTERNET CONNECTION MONITOR
// NO API / NO SERVER REQUESTS
// ============================================

function useInternetConnection() {
  const [online, setOnline] = useState(() => navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setOnline(true);
    const handleOffline = () => setOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return {
    status: online ? "online" : "offline",
  };
}

// ============================================
// PRELOADER CONNECTION MESSAGE
// ============================================

function ConnectionMessage({ status, t }) {
  if (status !== "offline") return null;

  return (
    <motion.div
      key="offline"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.4 }}
      role="status"
      aria-live="polite"
      className="mt-9 flex flex-col items-center text-center"
    >
      <span className="relative mb-3 flex h-2.5 w-2.5">
        <span className="relative h-2.5 w-2.5 rounded-full bg-red-400" />
      </span>

      <h3 className="text-sm font-semibold tracking-wide text-white">
        {t.connectionLost}
      </h3>

      <p className="mt-2 max-w-xs text-xs leading-7 text-white/60 sm:text-sm">
        {t.connectionDescription}
      </p>

      <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4ADE80]">
        {t.waitingNetwork}
      </p>
    </motion.div>
  );
}

// ============================================
// GLOBAL CONNECTION NOTIFICATION
// ============================================

function GlobalConnectionMessage({ status, t, isRTL }) {
  const offline = status === "offline";

  return (
    <AnimatePresence>
      {offline && (
        <motion.div
          key="offline"
          initial={{ opacity: 0, y: 25, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 15, scale: 0.95 }}
          transition={{
            duration: 0.3,
            ease: "easeOut",
          }}
          role="alert"
          aria-live="assertive"
          dir={isRTL ? "rtl" : "ltr"}
          className={`fixed bottom-6 z-[10000] w-[320px] max-w-[calc(100vw-32px)] rounded-xl border border-white/10 bg-[#0B3028] p-4 text-white shadow-2xl backdrop-blur-md ${
            isRTL ? "left-6" : "right-6"
          }`}
        >
          <div className="flex items-start gap-3">
            <span className="relative mt-1 flex h-2.5 w-2.5 shrink-0">
              <span className="relative h-2.5 w-2.5 rounded-full bg-red-400" />
            </span>

            <div className="min-w-0">
              <p className="text-sm font-semibold text-white">
                {t.offlineTitle}
              </p>

              <p className="mt-1 text-xs leading-6 text-white/65">
                {t.offlineDescription}
              </p>

              <p className="mt-2 text-[10px] font-semibold uppercase tracking-wider text-[#4ADE80]">
                {t.reconnecting}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ============================================
// MAIN PRELOADER
// ============================================

function Preloader({ isFirst, onDone, connectionStatus, t, language, isRTL }) {
  const [scope, animate] = useAnimate();

  const countRef = useRef(null);
  const frameRef = useRef(null);

  const reduce = Boolean(useReducedMotion());

  const [animated, setAnimated] = useState(false);

  const pageLoaded = usePageLoaded();

  const fontFamily = isRTL
    ? "'Noto Naskh Arabic', serif"
    : "Poppins, sans-serif";

  // ==========================================
  // ANIMATION SEQUENCE
  // ==========================================

  useEffect(() => {
    let cancelled = false;
    const running = [];

    const play = (target, keyframes, duration, delay = 0) => {
      const controls = animate(target, keyframes, {
        duration: reduce ? 0 : duration,
        delay: reduce ? 0 : delay,
        ease: EASE,
      });

      running.push(controls);

      return controls;
    };

    // ========================================
    // EXPERIENCE COUNTER
    // ========================================

    const animateCounter = () => {
      return new Promise((resolve) => {
        if (reduce) {
          if (countRef.current) {
            countRef.current.textContent = "36";
          }

          resolve();
          return;
        }

        const duration = 1000;
        let startTime = null;

        const update = (timestamp) => {
          if (cancelled) {
            resolve();
            return;
          }

          if (!startTime) {
            startTime = timestamp;
          }

          const progress = Math.min((timestamp - startTime) / duration, 1);

          const eased = 1 - Math.pow(1 - progress, 3);

          const value = Math.round(eased * 36);

          if (countRef.current) {
            countRef.current.textContent = String(value);
          }

          if (progress < 1) {
            frameRef.current = requestAnimationFrame(update);
          } else {
            resolve();
          }
        };

        frameRef.current = requestAnimationFrame(update);
      });
    };

    // ========================================
    // PLAY ANIMATIONS
    // ========================================

    const startAnimation = async () => {
      await Promise.all([
        play(
          "[data-a=logo]",
          {
            opacity: [isFirst ? 1 : 0, 1],
            scale: reduce ? 1 : [0.92, 1],
          },
          0.7,
        ),

        play(
          "[data-a=name]",
          {
            opacity: [0, 1],
            y: reduce ? 0 : ["100%", "0%"],
          },
          0.5,
          0.15,
        ),

        play(
          "[data-a=full]",
          {
            opacity: [0, 1],
            y: [8, 0],
          },
          0.4,
          0.3,
        ),

        play(
          "[data-a=line]",
          {
            opacity: [0, 1],
            scaleX: reduce ? 1 : [0, 1],
          },
          0.5,
          0.35,
        ),

        play(
          "[data-a=years]",
          {
            opacity: [0, 1],
            y: [8, 0],
          },
          0.3,
          0.45,
        ),

        play(
          "[data-a=tagline]",
          {
            opacity: [0, 1],
            y: [8, 0],
          },
          0.5,
          0.9,
        ),

        animateCounter(),
      ]);

      if (cancelled) return;

      if (countRef.current) {
        countRef.current.textContent = "36";
      }

      setAnimated(true);
    };

    startAnimation();

    return () => {
      cancelled = true;

      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }

      running.forEach((animation) => animation.stop());
    };
  }, [animate, isFirst, reduce]);

  // ==========================================
  // FINISH PRELOADER
  // ==========================================

  useEffect(() => {
    if (animated && pageLoaded) {
      onDone();
    }
  }, [animated, pageLoaded, onDone]);

  const hidden = { opacity: 0 };

  // ==========================================
  // PRELOADER UI
  // ==========================================

  return (
    <motion.div
      ref={scope}
      role="status"
      aria-label={t.loading}
      dir={isRTL ? "rtl" : "ltr"}
      lang={LANGUAGE_CODES[language]}
      initial={false}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{
        duration: reduce ? 0 : 0.5,
        ease: "easeInOut",
      }}
      style={{
        fontFamily,
        backgroundImage:
          "radial-gradient(circle at 50% 36%, rgba(74,222,128,.16), transparent 55%), linear-gradient(180deg, transparent 55%, rgba(0,0,0,.28))",
      }}
      className="fixed inset-0 z-[9999] flex flex-col items-center overflow-hidden bg-[#0B3028] text-center text-white"
    >
      {/* BACKGROUND DECORATION */}

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {[320, 500, 700].map((size) => (
          <span
            key={size}
            className="absolute left-1/2 top-[36%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#4ADE80]/[0.07]"
            style={{
              width: size,
              height: size,
            }}
          />
        ))}
      </div>

      {/* MAIN CONTENT */}

      <div className="relative flex flex-1 flex-col items-center justify-center px-6 pb-16">
        {/* LOGO */}

        <div
          data-a="logo"
          style={{
            opacity: isFirst ? 1 : 0,
            width: "min(128px, 22vh)",
            height: "min(128px, 22vh)",
          }}
        >
          <motion.img
            src={LOGO}
            alt="DAFA logo"
            animate={reduce ? undefined : { y: [0, -6, 0] }}
            transition={{
              duration: 3.6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="h-full w-full rounded-full bg-white object-contain p-2 shadow-[0_0_50px_rgba(74,222,128,.22)]"
          />
        </div>

        {/* BRAND NAME */}

        <div className="mt-6 overflow-hidden">
          <h1
            data-a="name"
            style={{
              ...hidden,
              letterSpacing: isRTL ? "normal" : "0.2em",
            }}
            className="text-4xl font-bold sm:text-6xl"
          >
            {t.brand}
          </h1>
        </div>

        {/* FULL ORGANIZATION NAME */}

        <p
          data-a="full"
          style={hidden}
          className="mt-3 text-sm leading-8 text-[#D5F5E0] sm:text-lg"
        >
          {t.agencyName}
        </p>

        {/* ACCENT LINE */}

        <span
          data-a="line"
          style={hidden}
          className="my-5 block h-px w-48 origin-center bg-gradient-to-r from-transparent via-[#4ADE80] to-transparent sm:w-72"
        />

        {/* EXPERIENCE COUNTER */}

        <p
          data-a="years"
          style={hidden}
          className="text-sm text-white/80 sm:text-base"
        >
          <span
            ref={countRef}
            className="text-3xl font-semibold tabular-nums text-[#4ADE80] sm:text-4xl"
          >
            0
          </span>
          <span className="text-2xl font-semibold text-[#4ADE80]">+</span>{" "}
          {t.years}
        </p>

        {/* CONNECTION MESSAGE */}

        <AnimatePresence mode="wait">
          <ConnectionMessage status={connectionStatus} t={t} />
        </AnimatePresence>
      </div>

      {/* TAGLINE */}

      <p
        data-a="tagline"
        style={hidden}
        className="absolute inset-x-0 bottom-0 px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-xs leading-7 tracking-wide text-white/65 sm:text-sm"
      >
        {t.tagline}
      </p>
    </motion.div>
  );
}

// ============================================
// PRELOADER GATE
// ============================================

export default function PreloaderGate({ children, language = "en" }) {
  const { pathname } = useLocation();

  const currentLanguage = normalizeLanguage(language);

  const t = translations[currentLanguage];

  const isRTL = currentLanguage === "fa" || currentLanguage === "ps";

  const { status: connectionStatus } = useInternetConnection();

  // ==========================================
  // VISIT STATE
  // ==========================================

  const [visit, setVisit] = useState(() => ({
    id: 0,
    pathname,
    done: false,
  }));

  const siteRef = useRef(null);

  // ==========================================
  // ROUTE CHANGE DETECTION
  // ==========================================

  useLayoutEffect(() => {
    setVisit((current) => {
      if (current.pathname === pathname) {
        return current;
      }

      return {
        id: current.id + 1,
        pathname,
        done: false,
      };
    });
  }, [pathname]);

  const { id, done } = visit;

  // ==========================================
  // FINISH HANDLER
  // ==========================================

  const finish = useCallback(() => {
    setVisit((current) => {
      if (current.id !== id) {
        return current;
      }

      return {
        ...current,
        done: true,
      };
    });
  }, [id]);

  // ==========================================
  // SCROLL LOCK & CONTENT ACCESSIBILITY
  // ==========================================

  useLayoutEffect(() => {
    const site = siteRef.current;

    if (!site) return;

    const previousOverflow = document.body.style.overflow;
    const previousInert = site.inert;

    site.inert = !done;

    document.body.style.overflow = done ? previousOverflow : "hidden";

    return () => {
      site.inert = previousInert;
      document.body.style.overflow = previousOverflow;
    };
  }, [done]);

  // ==========================================
  // MAIN RENDER
  // ==========================================

  return (
    <>
      {/* WEBSITE CONTENT */}

      <div ref={siteRef}>{children}</div>

      {/* PRELOADER */}

      <AnimatePresence>
        {!done && (
          <Preloader
            key={id}
            isFirst={id === 0}
            onDone={finish}
            connectionStatus={connectionStatus}
            t={t}
            language={currentLanguage}
            isRTL={isRTL}
          />
        )}
      </AnimatePresence>

      {/* GLOBAL OFFLINE NOTIFICATION */}

      {done && (
        <GlobalConnectionMessage
          status={connectionStatus}
          t={t}
          isRTL={isRTL}
        />
      )}
    </>
  );
}
