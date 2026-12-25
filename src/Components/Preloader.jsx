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

const API = import.meta.env.VITE_API_URL;

const HEALTH_URL = API ? `${API.replace(/\/$/, "")}/api/health` : "/index.html";

const TIMEOUT_MS = 6000;
const RETRY_MS = 3000;
const CHECK_INTERVAL = 10000;
const SLOW_CONNECTION_MS = 1800;

const EASE = [0.22, 1, 0.36, 1];

// ============================================
// BROWSER LOAD CHECK
// ============================================

function usePageLoaded() {
  const [loaded, setLoaded] = useState(
    () => document.readyState === "complete",
  );

  useEffect(() => {
    const handleLoad = () => setLoaded(true);

    if (document.readyState === "complete") {
      setLoaded(true);
    } else {
      window.addEventListener("load", handleLoad, { once: true });
    }

    return () => {
      window.removeEventListener("load", handleLoad);
    };
  }, []);

  return loaded;
}

// ============================================
// GLOBAL SERVER CONNECTION MONITOR
// ============================================

function useServerConnection() {
  const [status, setStatus] = useState(() =>
    navigator.onLine ? "checking" : "offline",
  );

  useEffect(() => {
    let active = true;
    let retryTimer;
    let slowTimer;
    let timeoutTimer;
    let controller = null;

    const clearTimers = () => {
      clearTimeout(retryTimer);
      clearTimeout(slowTimer);
      clearTimeout(timeoutTimer);
    };

    const scheduleCheck = (delay) => {
      clearTimeout(retryTimer);

      if (active) {
        retryTimer = setTimeout(checkConnection, delay);
      }
    };

    const checkConnection = async () => {
      clearTimers();
      controller?.abort();

      if (!active) return;

      if (!navigator.onLine) {
        setStatus("offline");
        scheduleCheck(RETRY_MS);
        return;
      }

      setStatus("checking");

      const requestController = new AbortController();
      controller = requestController;

      slowTimer = setTimeout(() => {
        if (active && controller === requestController) {
          setStatus("slow");
        }
      }, SLOW_CONNECTION_MS);

      timeoutTimer = setTimeout(() => {
        requestController.abort();
      }, TIMEOUT_MS);

      try {
        const response = await fetch(`${HEALTH_URL}?t=${Date.now()}`, {
          method: "GET",
          cache: "no-store",
          signal: requestController.signal,
        });

        if (!response.ok) {
          throw new Error(`Server response: ${response.status}`);
        }

        if (active && controller === requestController) {
          setStatus("connected");
          scheduleCheck(CHECK_INTERVAL);
        }
      } catch {
        if (active && controller === requestController) {
          setStatus(navigator.onLine ? "slow" : "offline");
          scheduleCheck(RETRY_MS);
        }
      } finally {
        clearTimeout(slowTimer);
        clearTimeout(timeoutTimer);
      }
    };

    const handleOnline = () => {
      clearTimers();
      checkConnection();
    };

    const handleOffline = () => {
      controller?.abort();
      clearTimers();

      setStatus("offline");
      scheduleCheck(RETRY_MS);
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    checkConnection();

    return () => {
      active = false;

      clearTimers();
      controller?.abort();

      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return {
    status,
    ready: status === "connected",
  };
}

// ============================================
// PRELOADER CONNECTION MESSAGE
// ============================================

function ConnectionMessage({ status }) {
  if (status !== "slow" && status !== "offline") {
    return null;
  }

  const offline = status === "offline";

  return (
    <motion.div
      key={status}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.4 }}
      role="status"
      aria-live="polite"
      className="mt-9 flex flex-col items-center text-center"
    >
      <span className="relative mb-3 flex h-2.5 w-2.5">
        {!offline && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-50" />
        )}

        <span
          className={`relative h-2.5 w-2.5 rounded-full ${
            offline ? "bg-red-400" : "bg-amber-400"
          }`}
        />
      </span>

      <h3 className="text-sm font-semibold tracking-wide text-white">
        {offline ? "Connection Lost" : "Connection Is Taking Longer"}
      </h3>

      <p className="mt-2 max-w-xs text-xs leading-6 text-white/60 sm:text-sm">
        {offline
          ? "Please check your internet connection. DAFA will automatically reconnect when your connection returns."
          : "We're having trouble reaching the website server. Please wait while we try again."}
      </p>

      <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4ADE80]">
        {offline ? "Waiting for network" : "Reconnecting automatically"}
      </p>
    </motion.div>
  );
}

// ============================================
// GLOBAL CONNECTION NOTIFICATION
// BOTTOM-RIGHT CORNER CARD
// ============================================

function GlobalConnectionMessage({ status }) {
  const offline = status === "offline";
  const visible = status === "slow" || offline;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={status}
          initial={{ opacity: 0, y: 25, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 15, scale: 0.95 }}
          transition={{
            duration: 0.3,
            ease: "easeOut",
          }}
          role="alert"
          aria-live="assertive"
          className="fixed bottom-6 right-6 z-[10000] w-[320px] max-w-[calc(100vw-32px)] rounded-xl border border-white/10 bg-[#0B3028] p-4 text-white shadow-2xl backdrop-blur-md"
        >
          <div className="flex items-start gap-3">
            {/* STATUS INDICATOR */}

            <span className="relative mt-1 flex h-2.5 w-2.5 shrink-0">
              {!offline && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-60" />
              )}

              <span
                className={`relative h-2.5 w-2.5 rounded-full ${
                  offline ? "bg-red-400" : "bg-amber-400"
                }`}
              />
            </span>

            {/* MESSAGE */}

            <div className="min-w-0">
              <p className="text-sm font-semibold text-white">
                {offline ? "Connection Lost" : "Website Server Unavailable"}
              </p>

              <p className="mt-1 text-xs leading-5 text-white/65">
                {offline
                  ? "Check your internet connection. Reconnecting automatically..."
                  : "The server is not responding. We are trying again..."}
              </p>

              <p className="mt-2 text-[10px] font-semibold uppercase tracking-wider text-[#4ADE80]">
                Reconnecting automatically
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

function Preloader({ isFirst, onDone, connectionStatus, serverReady }) {
  const [scope, animate] = useAnimate();

  const countRef = useRef(null);
  const frameRef = useRef(null);

  const reduce = Boolean(useReducedMotion());

  const [animated, setAnimated] = useState(false);

  const pageLoaded = usePageLoaded();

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

          if (!startTime) startTime = timestamp;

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

      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }

      running.forEach((animation) => animation.stop());
    };
  }, [animate, isFirst, reduce]);

  // ==========================================
  // LOADING CONDITIONS
  // ==========================================

  useEffect(() => {
    if (animated && pageLoaded && serverReady) {
      onDone();
    }
  }, [animated, pageLoaded, serverReady, onDone]);

  const hidden = { opacity: 0 };

  // ==========================================
  // PRELOADER UI
  // ==========================================

  return (
    <motion.div
      ref={scope}
      role="status"
      aria-label="Loading the DAFA website"
      initial={false}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{
        duration: reduce ? 0 : 0.5,
        ease: "easeInOut",
      }}
      className="fixed inset-0 z-[9999] flex flex-col items-center overflow-hidden bg-[#0B3028] text-center text-white"
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 36%, rgba(74,222,128,.16), transparent 55%), linear-gradient(180deg, transparent 55%, rgba(0,0,0,.28))",
      }}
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

        {/* AGENCY NAME */}

        <div className="mt-6 overflow-hidden">
          <h1
            data-a="name"
            style={hidden}
            className="pl-[0.2em] text-4xl font-bold tracking-[0.2em] sm:text-6xl"
          >
            DAFA
          </h1>
        </div>

        {/* FULL NAME */}

        <p
          data-a="full"
          style={hidden}
          className="mt-2 text-sm text-[#D5F5E0] sm:text-lg"
        >
          Demining Agency of Afghanistan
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
          <span className="text-2xl font-semibold text-[#4ADE80]">+</span> Years
          of Experience
        </p>

        {/* CONNECTION MESSAGE */}

        <AnimatePresence mode="wait">
          <ConnectionMessage status={connectionStatus} />
        </AnimatePresence>
      </div>

      {/* TAGLINE */}

      <p
        data-a="tagline"
        style={hidden}
        className="absolute inset-x-0 bottom-0 px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-xs tracking-wide text-white/65 sm:text-sm"
      >
        Building a Mine-Free Afghanistan.
      </p>
    </motion.div>
  );
}

// ============================================
// PRELOADER GATE
// GLOBAL CONNECTION MONITORING
// ============================================

export default function PreloaderGate({ children }) {
  const { pathname } = useLocation();

  const [visit, setVisit] = useState({
    id: 0,
    pathname,
    done: false,
  });

  const siteRef = useRef(null);

  // ==========================================
  // GLOBAL CONNECTION CHECKER
  // ==========================================

  const { status: connectionStatus, ready: serverReady } =
    useServerConnection();

  // ==========================================
  // RESTART PRELOADER ON ROUTE CHANGE
  // ==========================================

  if (visit.pathname !== pathname) {
    setVisit((current) => ({
      id: current.id + 1,
      pathname,
      done: false,
    }));
  }

  const { id, done } = visit;

  const finish = useCallback(() => {
    setVisit((current) =>
      current.id === id ? { ...current, done: true } : current,
    );
  }, [id]);

  // ==========================================
  // BLOCK WEBSITE DURING PRELOADER
  // ==========================================

  useLayoutEffect(() => {
    const site = siteRef.current;

    if (!site) return;

    const previousOverflow = document.body.style.overflow;

    site.inert = !done;

    document.body.style.overflow = done ? previousOverflow : "hidden";

    return () => {
      site.inert = false;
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
            serverReady={serverReady}
          />
        )}
      </AnimatePresence>

      {/* GLOBAL BOTTOM-RIGHT NOTIFICATION */}

      {done && <GlobalConnectionMessage status={connectionStatus} />}
    </>
  );
}
