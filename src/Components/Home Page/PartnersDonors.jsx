import React, { useEffect } from "react";
import { motion, useAnimationControls, useReducedMotion } from "framer-motion";

// =====================================================
// DONOR LOGOS
// =====================================================

import donor1 from "../../assets/USA.jpg";
import donor2 from "../../assets/WRA.jpg";
import donor3 from "../../assets/USAID.svg";
import donor4 from "../../assets/UK.jpg";
import donor5 from "../../assets/Japan.webp";
import donor6 from "../../assets/Europe.png";
import donor7 from "../../assets/Germany.svg";
import donor8 from "../../assets/Canada.png";
import donor9 from "../../assets/Norway.webp";
import donor10 from "../../assets/Afghanistan.svg";
import donor11 from "../../assets/Denmark.webp";

// =====================================================
// UN AGENCY LOGOS
// =====================================================

import un1 from "../../assets/UNMAS.jpg";
import un2 from "../../assets/UNOPS.png";
import un3 from "../../assets/OCHA.png";
import un4 from "../../assets/AHF.png";
import un5 from "../../assets/UNESCO.png";
import un6 from "../../assets/UNDP.png";

// =====================================================
// PARTNER LOGOS
// =====================================================

import partner1 from "../../assets/Halo.png";
import partner2 from "../../assets/NPA.png";
import partner3 from "../../assets/DRC.png";
import partner4 from "../../assets/GICHD.png";
import partner5 from "../../assets/DMAC.png";

// =====================================================
// PARTNER DATA
// =====================================================

const partnerGroups = [
  {
    id: "donors",
    title: "Donors",
    accent: "#087B5A",
    direction: -1,
    duration: 45,
    logos: [
      { name: "United States of America", image: donor1 },
      { name: "Millennium Challenge Corporation", image: donor2 },
      {
        name: "United States Agency for International Development",
        image: donor3,
      },
      { name: "United Kingdom", image: donor4 },
      { name: "Government of Japan", image: donor5 },
      { name: "European Union", image: donor6 },
      { name: "Federal Republic of Germany", image: donor7 },
      { name: "Government of Canada", image: donor8 },
      { name: "Government of Norway", image: donor9 },
      { name: "Afghanistan", image: donor10 },
      { name: "Denmark", image: donor11 },
    ],
  },

  {
    id: "un-agencies",
    title: "UN Agencies",
    accent: "#2563EB",
    direction: 1,
    duration: 35,
    logos: [
      { name: "United Nations Mine Action Service", image: un1 },
      { name: "United Nations Office for Project Services", image: un2 },
      {
        name: "United Nations Office for the Coordination of Humanitarian Affairs",
        image: un3,
      },
      { name: "Afghanistan Humanitarian Fund", image: un4 },
      {
        name: "United Nations Educational, Scientific and Cultural Organization",
        image: un5,
      },
      { name: "United Nations Development Programme", image: un6 },
    ],
  },

  {
    id: "partners",
    title: "Our Partners & Supporters",
    accent: "#F97316",
    direction: -1,
    duration: 30,
    logos: [
      { name: "The HALO Trust", image: partner1 },
      { name: "Norwegian People's Aid", image: partner2 },
      { name: "Danish Refugee Council", image: partner3 },
      {
        name: "Geneva International Centre for Humanitarian Demining",
        image: partner4,
      },
      {
        name: "Directorate of Mine Action Coordination",
        image: partner5,
      },
    ],
  },
];

// =====================================================
// MAIN COMPONENT
// =====================================================

export default function PartnersDonors() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="partners-donors"
      aria-labelledby="partners-donors-heading"
      className="
        overflow-hidden
        bg-[#F8FBF9]
        py-16
        sm:py-20
        lg:py-24
      "
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* SECTION HEADER */}

        <motion.header
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-[2px] w-9 rounded-full bg-[#F97316]" />

            <span
              className="
              text-[10px]
              font-extrabold
              uppercase
              tracking-[0.2em]
              text-[#0A5A42]
              sm:text-xs
            "
            >
              Partners &amp; Donors
            </span>

            <span className="h-[2px] w-9 rounded-full bg-[#F97316]" />
          </div>

          <h2
            id="partners-donors-heading"
            className="
              text-3xl
              font-extrabold
              leading-tight
              tracking-[-0.04em]
              text-[#0F172A]
              sm:text-4xl
              lg:text-[2.7rem]
            "
          >
            Working together
            <span className="block text-[#0B3D2E]">for safer communities.</span>
          </h2>

          <p
            className="
            mx-auto
            mt-5
            max-w-2xl
            text-sm
            leading-7
            text-slate-500
            sm:text-base
          "
          >
            DAFA works with donors, international partners, and humanitarian
            organizations to support mine action and strengthen safer
            communities across Afghanistan.
          </p>
        </motion.header>
      </div>

      {/* PARTNER GROUPS */}

      <div
        className="
        mt-14
        space-y-14
        sm:mt-16
        sm:space-y-16
        lg:mt-20
        lg:space-y-20
      "
      >
        {partnerGroups.map((group, index) => (
          <PartnerMarquee
            key={group.id}
            group={group}
            index={index}
            shouldReduceMotion={shouldReduceMotion}
          />
        ))}
      </div>
    </section>
  );
}

// =====================================================
// PARTNER MARQUEE
// =====================================================

function PartnerMarquee({ group, index, shouldReduceMotion }) {
  const { logos, title, accent, direction, duration } = group;

  // Independent animation controls for each marquee.

  const controls = useAnimationControls();

  // Starting and ending positions.

  const startPosition = direction === -1 ? "0%" : "-50%";
  const endPosition = direction === -1 ? "-50%" : "0%";

  // Start infinite marquee animation.

  useEffect(() => {
    if (shouldReduceMotion) {
      controls.stop();
      return;
    }

    controls.start({
      x: endPosition,
      transition: {
        x: {
          duration,
          ease: "linear",
          repeat: Infinity,
          repeatType: "loop",
        },
      },
    });

    return () => controls.stop();
  }, [controls, duration, endPosition, shouldReduceMotion]);

  // Pause animation when hovering.

  const handleHoverStart = () => {
    if (!shouldReduceMotion) {
      controls.stop();
    }
  };

  // Resume animation when leaving.

  const handleHoverEnd = () => {
    if (shouldReduceMotion) return;

    controls.start({
      x: endPosition,
      transition: {
        x: {
          duration,
          ease: "linear",
          repeat: Infinity,
          repeatType: "loop",
        },
      },
    });
  };

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: 0.65,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {/* GROUP TITLE */}

      <div
        className="
        mx-auto
        mb-7
        flex
        max-w-7xl
        items-center
        gap-4
        px-5
        sm:px-8
        lg:px-10
      "
      >
        <span
          className="h-[2px] w-9 shrink-0 rounded-full"
          style={{ backgroundColor: accent }}
        />

        <h3
          className="
          shrink-0
          text-base
          font-bold
          tracking-tight
          text-[#0F172A]
          sm:text-lg
          lg:text-xl
        "
        >
          {title}
        </h3>

        <span className="h-px flex-1 bg-slate-200" />
      </div>

      {/* MARQUEE VIEWPORT */}

      <div
        className="group relative overflow-hidden"
        onMouseEnter={handleHoverStart}
        onMouseLeave={handleHoverEnd}
        onFocus={handleHoverStart}
        onBlur={handleHoverEnd}
      >
        {/* LEFT FADE */}

        <div
          className="
          pointer-events-none
          absolute
          inset-y-0
          left-0
          z-10
          w-12
          bg-gradient-to-r
          from-[#F8FBF9]
          to-transparent
          sm:w-24
          lg:w-36
        "
        />

        {/* RIGHT FADE */}

        <div
          className="
          pointer-events-none
          absolute
          inset-y-0
          right-0
          z-10
          w-12
          bg-gradient-to-l
          from-[#F8FBF9]
          to-transparent
          sm:w-24
          lg:w-36
        "
        />

        {/* FRAMER MOTION TRACK */}

        <motion.div
          className="
            flex
            w-max
            items-center
          "
          initial={{
            x: startPosition,
          }}
          animate={controls}
          style={{
            willChange: shouldReduceMotion ? "auto" : "transform",
          }}
        >
          {/* FIRST LOGO SET */}

          <div
            className="
            flex
            shrink-0
            items-center
            gap-12
            pr-12
            sm:gap-16
            sm:pr-16
            lg:gap-20
            lg:pr-20
          "
          >
            {logos.map((partner, logoIndex) => (
              <PartnerLogo
                key={`${partner.name}-first-${logoIndex}`}
                partner={partner}
                shouldReduceMotion={shouldReduceMotion}
              />
            ))}
          </div>

          {/* DUPLICATE LOGO SET */}

          <div
            className="
              flex
              shrink-0
              items-center
              gap-12
              pr-12
              sm:gap-16
              sm:pr-16
              lg:gap-20
              lg:pr-20
            "
            aria-hidden="true"
          >
            {logos.map((partner, logoIndex) => (
              <PartnerLogo
                key={`${partner.name}-second-${logoIndex}`}
                partner={partner}
                shouldReduceMotion={shouldReduceMotion}
                ariaHidden
              />
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

// =====================================================
// PARTNER LOGO
// =====================================================

function PartnerLogo({ partner, shouldReduceMotion, ariaHidden = false }) {
  return (
    <motion.div
      className="
        flex
        w-36
        shrink-0
        flex-col
        items-center
        justify-center
        sm:w-44
        lg:w-48
      "
      whileHover={
        shouldReduceMotion
          ? undefined
          : {
              y: -5,
              scale: 1.04,
            }
      }
      transition={{
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1],
      }}
      aria-hidden={ariaHidden || undefined}
    >
      {/* LOGO */}

      <div
        className="
        flex
        h-20
        w-full
        items-center
        justify-center
        sm:h-24
      "
      >
        <img
          src={partner.image}
          alt={ariaHidden ? "" : `${partner.name} logo`}
          loading="lazy"
          decoding="async"
          draggable="false"
          className="
            max-h-14
            max-w-[130px]
            object-contain
            transition-transform
            duration-500
            sm:max-h-20
            sm:max-w-[165px]
          "
        />
      </div>

      {/* ORGANIZATION NAME */}

      <span
        className="
        mt-3
        max-w-[190px]
        text-center
        text-xs
        font-medium
        leading-5
        text-slate-500
        sm:text-sm
      "
      >
        {partner.name}
      </span>
    </motion.div>
  );
}
