import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaArrowRight, FaCheck } from "react-icons/fa";

// =====================================================
// ABOUT DAFA DATA
// =====================================================

const aboutDAFAData = {
  eyebrow: "WHO WE ARE",

  title: "Working Together for a Safer Afghanistan",

  description:
    "The Demining Agency for Afghanistan (DAFA) is a humanitarian organization dedicated to reducing the impact of landmines and explosive remnants of war on communities across Afghanistan.",

  images: [
    {
      src: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1400&q=85",
      alt: "Humanitarian team supporting communities through field activities",
    },
    {
      src: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1400&q=85",
      alt: "Humanitarian workers supporting local communities",
    },
    {
      src: "https://images.unsplash.com/photo-1489493585363-d69421e0edd3?auto=format&fit=crop&w=1400&q=85",
      alt: "Community development and humanitarian support",
    },
    {
      src: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=1400&q=85",
      alt: "Humanitarian community assistance and field work",
    },
  ],

  paragraphs: [
    "DAFA works to protect lives and support communities affected by landmines and other explosive hazards. Through humanitarian mine action, we help make contaminated areas safer and enable people to access land, essential services, livelihoods, and opportunities for development.",

    "Our work is rooted in a strong understanding of the communities we serve. By working closely with local communities, authorities, partners, and other humanitarian organizations, DAFA identifies priorities and delivers mine-action activities where they are needed most.",

    "From surveying and clearance to explosive ordnance disposal, risk education, and support for affected communities, our teams remain committed to delivering professional, responsible, and people-centered humanitarian services.",
  ],

  highlights: [
    {
      number: "01",
      title: "Community Focused",
      text: "Putting the safety and needs of affected communities at the center of our work.",
    },
    {
      number: "02",
      title: "Humanitarian Action",
      text: "Reducing the human impact of landmines and explosive remnants of war.",
    },
    {
      number: "03",
      title: "Professional Teams",
      text: "Delivering mine-action activities through trained and dedicated field teams.",
    },
  ],

  statement: {
    label: "OUR PURPOSE",
    text: "Creating safer environments where communities can live, work, and build their future with confidence.",
  },
};

// =====================================================
// ABOUT COMPONENT
// =====================================================

export default function About() {
  const shouldReduceMotion = useReducedMotion();
  const [activeImage, setActiveImage] = useState(0);

  const {
    eyebrow,
    title,
    description,
    images,
    paragraphs,
    highlights,
    statement,
  } = aboutDAFAData;

  // =====================================================
  // AUTO IMAGE SLIDER
  // =====================================================

  useEffect(() => {
    if (shouldReduceMotion || images.length <= 1) return;

    const interval = setInterval(() => {
      setActiveImage((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [images.length, shouldReduceMotion]);

  // =====================================================
  // ANIMATION
  // =====================================================

  const reveal = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 25,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  const transition = {
    duration: 0.7,
    ease: [0.22, 1, 0.36, 1],
  };

  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* SECTION HEADER */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={reveal}
          transition={transition}
          className="mb-12 max-w-3xl"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-12 bg-[#F97316]" />

            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#0A5A42]">
              {eyebrow}
            </span>
          </div>

          <h2 className="text-3xl font-black leading-tight tracking-tight text-[#0B3D2E] sm:text-4xl lg:text-5xl">
            {title}
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            {description}
          </p>
        </motion.div>

        {/* MAIN CONTENT */}

        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* IMAGE SLIDER */}

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
            transition={transition}
            className="relative"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-[#F8FBF9] shadow-[0_20px_55px_rgba(11,61,46,0.10)]">
              {images.map((image, index) => (
                <img
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ${
                    activeImage === index
                      ? "scale-100 opacity-100"
                      : "scale-105 opacity-0"
                  }`}
                />
              ))}

              <div className="absolute inset-0 bg-gradient-to-t from-[#082F24]/40 to-transparent" />

              <div className="absolute bottom-5 left-5 text-white">
                <span className="text-xs font-bold uppercase tracking-[0.2em]">
                  DAFA
                </span>

                <p className="mt-1 text-sm font-medium">
                  Serving communities across Afghanistan
                </p>
              </div>
            </div>

            {/* SLIDER INDICATORS */}

            <div className="mt-5 flex items-center justify-center gap-2">
              {images.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`Show image ${index + 1}`}
                  aria-current={activeImage === index}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeImage === index
                      ? "w-9 bg-[#F97316]"
                      : "w-3 bg-[#0B3D2E]/20 hover:bg-[#0B3D2E]/50"
                  }`}
                />
              ))}
            </div>
          </motion.div>

          {/* ABOUT TEXT */}

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
            transition={{ ...transition, delay: 0.1 }}
          >
            <div className="space-y-5">
              {paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[15px] leading-8 text-slate-600 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* HIGHLIGHTS */}

            <div className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {highlights.map((item) => (
                <div
                  key={item.number}
                  className="group flex gap-4 border-t border-[#0B3D2E]/10 py-4 transition-all duration-300"
                >
                  <span className="text-sm font-black text-[#F97316]">
                    {item.number}
                  </span>

                  <div>
                    <h3 className="font-bold text-[#0B3D2E]">{item.title}</h3>

                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      {item.text}
                    </p>
                  </div>

                  <FaCheck className="ml-auto mt-1 shrink-0 text-xs text-[#F97316]" />
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* PURPOSE STATEMENT */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={reveal}
          transition={transition}
          className="relative mt-16 overflow-hidden bg-[#0B3D2E] px-7 py-9 sm:px-10 sm:py-11 lg:px-14"
        >
          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F97316]">
                {statement.label}
              </span>

              <h3 className="mt-3 text-xl font-bold leading-8 text-white sm:text-2xl sm:leading-9">
                {statement.text}
              </h3>
            </div>

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F97316] text-white">
              <FaArrowRight />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
