import React from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowLeft, FaArrowRight, FaCheckCircle } from "react-icons/fa";

// =====================================================
// BEYOND DEMINING DATA
// =====================================================

const beyondDeminingData = [
  // =====================================================
  // 1. VOCATIONAL TRAINING
  // =====================================================

  {
    slug: "vocational-training",
    title: "Vocational Training",
    shortTitle: "Vocational Training",
    abbreviation: "VT",

    description:
      "DAFA supports vulnerable and affected communities through vocational training opportunities that help people develop practical skills, strengthen livelihoods, and improve economic resilience.",

    images: [
      "/images/beyond-demining/vocational-training-1.jpg",
      "/images/beyond-demining/vocational-training-2.jpg",
      "/images/beyond-demining/vocational-training-3.jpg",
      "/images/beyond-demining/vocational-training-4.jpg",
      "/images/beyond-demining/vocational-training-5.jpg",
    ],

    overview:
      "Vocational training is an important part of DAFA's humanitarian support beyond mine action. Through skills development and practical learning opportunities, DAFA helps vulnerable community members build knowledge and capabilities that can contribute to employment, income generation, and sustainable livelihoods.",

    focus:
      "The program focuses on practical skills that respond to community needs and can create opportunities for participants to improve their economic situation.",

    activities: [
      "Identification of community training needs",
      "Selection of eligible participants",
      "Vocational and practical skills development",
      "Technical and hands-on training",
      "Livelihood skills development",
      "Community-based training",
      "Support for employment opportunities",
      "Support for income generation",
      "Monitoring and follow-up",
    ],

    impact:
      "By providing practical skills and learning opportunities, vocational training can help individuals strengthen their livelihoods and increase their ability to participate in local economic activities.",
  },

  // =====================================================
  // 2. CASH FOR WORK
  // =====================================================

  {
    slug: "cash-for-work-intervention",
    title: "Cash for Work Intervention",
    shortTitle: "Cash for Work",
    abbreviation: "CFW",

    description:
      "DAFA's Cash for Work interventions provide temporary employment opportunities while supporting useful community activities and helping vulnerable households meet immediate needs.",

    images: [
      "/images/beyond-demining/cash-for-work-1.jpg",
      "/images/beyond-demining/cash-for-work-2.jpg",
      "/images/beyond-demining/cash-for-work-3.jpg",
      "/images/beyond-demining/cash-for-work-4.jpg",
      "/images/beyond-demining/cash-for-work-5.jpg",
    ],

    overview:
      "Cash for Work provides short-term employment opportunities to vulnerable members of communities while supporting practical community activities. The approach combines immediate livelihood support with activities that can contribute to community recovery and resilience.",

    focus:
      "The intervention focuses on creating temporary income opportunities while involving local communities in activities that respond to identified humanitarian and community needs.",

    activities: [
      "Community needs assessment",
      "Identification of priority activities",
      "Selection of eligible participants",
      "Short-term employment opportunities",
      "Community-based work activities",
      "Cash assistance through employment",
      "Local community participation",
      "Activity monitoring",
      "Reporting and follow-up",
    ],

    impact:
      "Cash for Work can provide temporary income support to vulnerable households while encouraging community participation and contributing to locally identified priorities.",
  },

  // =====================================================
  // 3. EMERGENCY RELIEF
  // =====================================================

  {
    slug: "emergency-relief",
    title: "Emergency Relief",
    shortTitle: "Emergency Relief",
    abbreviation: "ER",

    description:
      "DAFA provides humanitarian emergency support to communities affected by crises, helping address immediate needs and contributing to coordinated emergency response efforts.",

    images: [
      "/images/beyond-demining/emergency-relief-1.jpg",
      "/images/beyond-demining/emergency-relief-2.jpg",
      "/images/beyond-demining/emergency-relief-3.jpg",
      "/images/beyond-demining/emergency-relief-4.jpg",
      "/images/beyond-demining/emergency-relief-5.jpg",
    ],

    overview:
      "DAFA's humanitarian support extends beyond mine action to assist communities facing urgent humanitarian challenges. Emergency relief activities are designed to respond to immediate needs and provide appropriate support to affected individuals and households.",

    focus:
      "Emergency support focuses on understanding urgent community needs, coordinating assistance, and providing appropriate humanitarian support in collaboration with relevant stakeholders.",

    activities: [
      "Emergency needs assessment",
      "Identification of affected households",
      "Humanitarian assistance",
      "Distribution of essential supplies",
      "Emergency support to vulnerable people",
      "Community-level response",
      "Coordination with humanitarian partners",
      "Emergency response monitoring",
      "Post-response follow-up",
    ],

    impact:
      "Emergency relief activities help affected communities respond to urgent challenges and provide essential support during difficult circumstances.",
  },

  // =====================================================
  // 4. OTHER HUMANITARIAN SUPPORT
  // =====================================================

  {
    slug: "other-humanitarian-support",
    title: "Other Humanitarian Support",
    shortTitle: "Humanitarian Support",
    abbreviation: "OHS",

    description:
      "DAFA's humanitarian support extends beyond demining through community-focused initiatives that respond to emerging needs and support vulnerable populations.",

    images: [
      "/images/beyond-demining/humanitarian-support-1.jpg",
      "/images/beyond-demining/humanitarian-support-2.jpg",
      "/images/beyond-demining/humanitarian-support-3.jpg",
      "/images/beyond-demining/humanitarian-support-4.jpg",
      "/images/beyond-demining/humanitarian-support-5.jpg",
    ],

    overview:
      "Beyond its core mine action activities, DAFA contributes to broader humanitarian efforts that support vulnerable communities. These initiatives are adapted to local circumstances and community needs and may be implemented in coordination with partners and other humanitarian stakeholders.",

    focus:
      "Humanitarian support activities are designed to complement DAFA's mine action work by addressing appropriate community needs and supporting people affected by humanitarian challenges.",

    activities: [
      "Community support initiatives",
      "Humanitarian assistance",
      "Support for vulnerable communities",
      "Community needs assessment",
      "Emergency and recovery support",
      "Community engagement",
      "Coordination with humanitarian partners",
      "Referral and support activities",
      "Monitoring and follow-up",
    ],

    impact:
      "These initiatives allow DAFA to contribute to broader humanitarian efforts and provide community-focused support alongside its core mine action activities.",
  },
];

// =====================================================
// BEYOND DEMINING DETAILS COMPONENT
// =====================================================

export default function BeyondDeminingDetails() {
  const { slug } = useParams();

  const activity = beyondDeminingData.find((item) => item.slug === slug);

  // =====================================================
  // NOT FOUND
  // =====================================================

  if (!activity) {
    return (
      <main className="min-h-[60vh] bg-white">
        <div className="mx-auto flex max-w-4xl flex-col items-center px-5 py-32 text-center">
          <h1 className="text-3xl font-bold text-[#0F172A]">
            Activity Not Found
          </h1>

          <p className="mt-4 text-slate-500">
            The humanitarian activity you are looking for could not be found.
          </p>

          <Link
            to="/beyond-demining"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#087B5A] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#0B3D2E]"
          >
            <FaArrowLeft size={12} />
            Back to Humanitarian Support
          </Link>
        </div>
      </main>
    );
  }

  const images = activity.images || [];
  const activities = activity.activities || [];

  return (
    <main className="bg-white">
      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative overflow-hidden bg-[#06281E]">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#A7F3D0]/10 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#0284C7]/10 blur-3xl" />

        <div className="pointer-events-none absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:60px_60px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24 lg:px-10 lg:py-28">
          {/* Back */}

          <motion.div
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              to="/beyond-demining"
              className="inline-flex items-center gap-2 text-sm font-semibold text-green-50/70 transition hover:text-white"
            >
              <FaArrowLeft size={11} />
              Humanitarian Support
            </Link>
          </motion.div>

          {/* Hero Content */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-10 max-w-4xl"
          >
            <span className="inline-flex rounded-lg bg-[#A7F3D0]/10 px-3 py-1.5 text-xs font-bold tracking-wider text-[#A7F3D0]">
              {activity.abbreviation}
            </span>

            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
              {activity.title}
            </h1>

            <p className="mt-6 max-w-3xl text-base leading-8 text-green-50/70 sm:text-lg">
              {activity.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          OVERVIEW
      ===================================================== */}

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            {/* Overview */}

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#087B5A]">
                Overview
              </p>

              <h2 className="mt-3 text-3xl font-bold text-[#0F172A] sm:text-4xl">
                {activity.shortTitle}
              </h2>

              <p className="mt-6 text-base leading-8 text-slate-600">
                {activity.overview}
              </p>

              {activity.focus && (
                <div className="mt-8 rounded-2xl border-l-4 border-[#087B5A] bg-[#F8FAFC] p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#087B5A]">
                    Our Focus
                  </p>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {activity.focus}
                  </p>
                </div>
              )}
            </motion.div>

            {/* Key Areas */}

            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7"
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#087B5A]">
                Humanitarian Support
              </p>

              <h3 className="mt-3 text-xl font-bold text-[#0F172A]">
                Key Areas
              </h3>

              <div className="mt-6 space-y-4">
                {activities.slice(0, 5).map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <FaCheckCircle
                      className="mt-1 shrink-0 text-[#087B5A]"
                      size={15}
                    />

                    <span className="text-sm leading-6 text-slate-600">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================
          IMAGE GALLERY
      ===================================================== */}

      {images.length > 0 && (
        <section className="border-y border-slate-100 bg-[#F8FAFC] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#087B5A]">
                Field Activities
              </p>

              <h2 className="mt-3 text-3xl font-bold text-[#0F172A] sm:text-4xl">
                Our Work in Action
              </h2>

              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-500">
                Explore DAFA's humanitarian activities and community-focused
                work through the field.
              </p>
            </motion.div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {images.map((image, index) => (
                <motion.div
                  key={image}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                >
                  <div className="h-72 overflow-hidden bg-[#E8F3EF]">
                    <img
                      src={image}
                      alt={`${activity.title} ${index + 1}`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =====================================================
          ACTIVITIES
      ===================================================== */}

      {activities.length > 0 && (
        <section className="py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#087B5A]">
                What We Do
              </p>

              <h2 className="mt-3 text-3xl font-bold text-[#0F172A] sm:text-4xl">
                Key Activities
              </h2>

              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-500">
                Our humanitarian interventions are designed around community
                needs and delivered through coordinated activities.
              </p>
            </motion.div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {activities.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.04,
                  }}
                  className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#087B5A]/10 text-[#087B5A]">
                    <FaCheckCircle size={14} />
                  </span>

                  <span className="pt-1 text-sm font-medium leading-6 text-slate-700">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =====================================================
          IMPACT
      ===================================================== */}

      {activity.impact && (
        <section className="bg-[#06281E] py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A7F3D0]">
                Our Impact
              </p>

              <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                Supporting Communities
              </h2>

              <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-green-50/70">
                {activity.impact}
              </p>
            </motion.div>
          </div>
        </section>
      )}

      {/* =====================================================
          BOTTOM NAVIGATION
      ===================================================== */}

      <section className="border-t border-slate-100 bg-[#F8FAFC] py-14">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 sm:px-8 md:flex-row lg:px-10">
          <Link
            to="/beyond-demining"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#087B5A] transition hover:text-[#0B3D2E]"
          >
            <FaArrowLeft size={11} />
            Back to Humanitarian Support
          </Link>

          <Link
            to="/what-we-do"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#087B5A] transition hover:text-[#0B3D2E]"
          >
            Explore Mine Action Activities
            <FaArrowRight size={11} />
          </Link>
        </div>
      </section>
    </main>
  );
}
