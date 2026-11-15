import { useEffect, useLayoutEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  AnimatePresence,
  animate,
  motion,
  useReducedMotion,
} from "framer-motion";

import Logo from "../assets/DAFA-New-Logo.jpg";

/* =====================================================
   SETTINGS
===================================================== */

const DURATION_MS = 5000; // preloader stays for exactly 5 seconds
const CURTAIN_S = 1.1; // curtain slide-up duration (seconds)
const CURTAIN_EASE = [0.76, 0, 0.24, 1]; // smooth in-out

const BG = "#0F3D32";

// Sequence timeline (seconds from mount) - everything fits inside 5 s
const T_LOGO = 0.1;
const T_TYPING = 0.5;
const T_AGENCY = 1.2;
const T_COUNTER = 1.6; // counter block appears
const T_COUNT_START = 1.8; // number starts counting
const COUNT_DURATION = 1.9; // count-up length (ends at 3.7 s)

/* =====================================================
   TYPING TEXT (letter by letter + blinking cursor)
===================================================== */

function TypedText({ text, delayMs, speedMs = 120, instant }) {
  const [count, setCount] = useState(instant ? text.length : 0);

  useEffect(() => {
    if (instant) return;

    let interval;
    const start = setTimeout(() => {
      interval = setInterval(() => {
        setCount((c) => {
          if (c + 1 >= text.length) clearInterval(interval);
          return Math.min(c + 1, text.length);
        });
      }, speedMs);
    }, delayMs);

    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
  }, [text, delayMs, speedMs, instant]);

  return (
    <h1
      aria-label={text}
      className="flex items-center text-4xl font-bold tracking-[0.18em] text-white sm:text-5xl md:text-6xl"
    >
      <span aria-hidden="true">{text.slice(0, count)}</span>
      <motion.span
        aria-hidden="true"
        className="ml-1 inline-block h-[0.9em] w-[3px] rounded-sm bg-[#4ADE80] sm:w-1"
        animate={instant ? { opacity: 1 } : { opacity: [1, 0, 1] }}
        transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
      />
    </h1>
  );
}

/* =====================================================
   YEARS COUNTER (0 -> 36 with a soft finish pulse)
===================================================== */

function YearsCounter({ target, label, instant }) {
  const [value, setValue] = useState(instant ? target : 0);
  const [done, setDone] = useState(instant);

  useEffect(() => {
    if (instant) return;

    const controls = animate(0, target, {
      delay: T_COUNT_START,
      duration: COUNT_DURATION,
      ease: [0.16, 1, 0.3, 1], // easeOutExpo: fast start, gentle landing
      onUpdate: (v) => setValue(Math.round(v)),
      onComplete: () => setDone(true),
    });

    return () => controls.stop();
  }, [target, instant]);

  const fade = instant
    ? { initial: false }
    : {
        initial: { opacity: 0, y: 14 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.7, delay: T_COUNTER, ease: "easeOut" },
      };

  return (
    <motion.div {...fade} className="mt-7 flex flex-col items-center sm:mt-9">
      {/* Screen readers get the final sentence; the animation is decorative */}
      <span className="sr-only">
        {target} {label}
      </span>

      <div
        aria-hidden="true"
        className="relative flex items-center justify-center"
      >
        {/* Soft glow behind the number, pulses once when the count lands */}
        <motion.span
          className="absolute h-24 w-24 rounded-full bg-[#4ADE80]/20 blur-2xl sm:h-28 sm:w-28"
          animate={
            done && !instant
              ? { scale: [1, 1.5, 1.15], opacity: [0.5, 1, 0.6] }
              : { scale: 1, opacity: 0.4 }
          }
          transition={{ duration: 0.9, ease: "easeOut" }}
        />

        <motion.div
          className="relative flex items-baseline bg-gradient-to-b from-white to-[#86EFAC] bg-clip-text font-extrabold leading-none tabular-nums text-transparent"
          animate={done && !instant ? { scale: [1, 1.1, 1] } : { scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="inline-block min-w-[2ch] text-center text-6xl sm:text-7xl">
            {value}
          </span>
          <span className="ml-1 text-3xl text-[#4ADE80] sm:text-4xl">+</span>
        </motion.div>
      </div>

      {/* Label flanked by growing lines */}
      <div aria-hidden="true" className="mt-4 flex items-center gap-3">
        <motion.span
          className="h-px w-8 origin-right bg-gradient-to-l from-white/50 to-transparent sm:w-12"
          initial={instant ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{
            duration: 0.8,
            delay: T_COUNTER + 0.2,
            ease: "easeOut",
          }}
        />
        <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-white/80 sm:text-xs">
          {label}
        </span>
        <motion.span
          className="h-px w-8 origin-left bg-gradient-to-r from-white/50 to-transparent sm:w-12"
          initial={instant ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{
            duration: 0.8,
            delay: T_COUNTER + 0.2,
            ease: "easeOut",
          }}
        />
      </div>
    </motion.div>
  );
}

/* =====================================================
   COMPONENT
   Place once, inside <BrowserRouter>, above <Routes>.
===================================================== */

export default function Preloader({
  name = "DAFA",
  agency = "Demining Agency of Afghanistan",
  years = 36,
  yearsLabel = "Years of Experience in Demining",
  logo = Logo,
  duration = DURATION_MS,
}) {
  const { pathname } = useLocation();
  const reduceMotion = useReducedMotion();

  const [visible, setVisible] = useState(true); // true on first paint: no flash
  const [run, setRun] = useState(1); // new key = animations restart

  /* Runs on first load AND every route change (links, back, forward).
     useLayoutEffect covers the page before the browser paints it, so the
     new page never flashes. The cleanup clears the previous timer, so two
     timers can never run at once. */
  useLayoutEffect(() => {
    setVisible(true);
    setRun((r) => r + 1);

    const timer = setTimeout(() => setVisible(false), duration);
    return () => clearTimeout(timer);
  }, [pathname, duration]);

  /* Lock page scroll while the preloader is visible */
  useEffect(() => {
    if (!visible) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [visible]);

  const fade = (delay) =>
    reduceMotion
      ? { initial: false }
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: "easeOut" },
        };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={run}
          role="status"
          aria-live="polite"
          aria-busy="true"
          initial={{ y: 0 }}
          animate={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: {
              duration: reduceMotion ? 0.01 : CURTAIN_S,
              ease: CURTAIN_EASE,
            },
          }}
          style={{ backgroundColor: BG }}
          className="fixed inset-0 z-[9999] font-[Poppins] will-change-transform"
        >
          <span className="sr-only">Loading {name} website…</span>

          {/* Curved bottom edge: travels with the curtain for a premium reveal */}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 10"
            preserveAspectRatio="none"
            className="pointer-events-none absolute left-0 top-full h-[6vh] w-full"
            style={{ marginTop: "-1px" }}
          >
            <path d="M0 0 H100 V0 Q50 10 0 0 Z" fill={BG} />
          </svg>

          {/* Soft green accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <motion.span
              className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#16A34A]/15 blur-3xl sm:h-96 sm:w-96"
              animate={
                reduceMotion ? undefined : { x: [0, 40, 0], y: [0, 30, 0] }
              }
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.span
              className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#4ADE80]/10 blur-3xl sm:h-96 sm:w-96"
              animate={
                reduceMotion ? undefined : { x: [0, -40, 0], y: [0, -30, 0] }
              }
              transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          {/* Content, centered both ways */}
          <div className="relative flex h-full w-full flex-col items-center justify-center px-6 text-center">
            {/* 1. Logo */}
            <motion.div {...fade(T_LOGO)}>
              <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-white p-1 shadow-2xl shadow-black/30 sm:h-28 sm:w-28 md:h-32 md:w-32">
                <img
                  src={logo}
                  alt=""
                  className="h-full w-full rounded-xl object-cover"
                />
              </div>
            </motion.div>

            {/* 2. DAFA typing */}
            <div className="mt-7 flex h-12 items-center sm:mt-9 sm:h-16">
              <TypedText
                text={name}
                delayMs={T_TYPING * 1000}
                instant={reduceMotion}
              />
            </div>

            {/* 3. Agency name */}
            <motion.p
              {...fade(T_AGENCY)}
              className="mt-2 max-w-md text-sm font-medium tracking-wide text-white sm:text-base md:text-lg"
            >
              {agency}
            </motion.p>

            {/* 4. 36 counter + label */}
            <YearsCounter
              target={years}
              label={yearsLabel}
              instant={reduceMotion}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
