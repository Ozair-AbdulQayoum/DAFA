import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, useInView, useReducedMotion } from "framer-motion";

import {
  FaArrowLeft,
  FaArrowRight,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaCheckCircle,
  FaUsers,
  FaUserTie,
  FaClock,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

// ============================================================
// PROJECT DETAILS DATA
// ============================================================

const projectDetails = [
  {
    slug: "kabul-humanitarian-clearance-project",
    name: "Kabul Humanitarian Clearance Project",

    organization: {
      name: "Demining Agency for Afghanistan",
      shortName: "DAFA",
      logo: "/images/logo/dafa-logo.png",
    },

    donor: {
      name: "International Humanitarian Donor",
      logo: "/images/donors/donor-logo.png",
    },

    location: "Kabul Province, Afghanistan",
    status: "Completed",
    startDate: "2022-01-15",
    endDate: "2024-12-20",

    team: {
      total: 45,
      staff: 32,
      supervisors: 5,
      technicalStaff: 8,
    },

    description:
      "The Kabul Humanitarian Clearance Project focused on reducing the risks posed by landmines and explosive remnants of war in affected communities across Kabul Province.",

    details:
      "Through humanitarian mine-action activities, the project supported the identification of contaminated areas, safe clearance of explosive hazards, and the release of land for community use. The work was carried out with a strong focus on safety, quality, and the protection of civilians.",

    objectives: [
      "Reduce the risks posed by landmines and explosive remnants of war.",
      "Clear contaminated land and make it safe for community use.",
      "Support safer access to homes, agricultural land, roads, and public areas.",
      "Contribute to safer and more resilient communities.",
    ],

    activities: [
      {
        title: "Survey & Assessment",
        description:
          "Survey and assessment of areas suspected of being contaminated by explosive hazards.",
      },
      {
        title: "Manual Mine Clearance",
        description:
          "Controlled clearance operations carried out by trained humanitarian mine-action teams.",
      },
      {
        title: "Hazard Identification & Marking",
        description:
          "Identification and marking of hazardous areas to protect communities and guide clearance operations.",
      },
      {
        title: "Quality & Safety Monitoring",
        description:
          "Continuous safety monitoring and quality assurance throughout field operations.",
      },
      {
        title: "Community Engagement",
        description:
          "Engagement with local communities to improve communication, awareness, and project coordination.",
      },
      {
        title: "Verification & Land Release",
        description:
          "Final verification of cleared areas before land is safely released for community use.",
      },
    ],

    impact:
      "The project contributed to safer communities by reducing exposure to explosive hazards and supporting the safe return of affected land to local communities.",

    gallery: [
      {
        image: "/images/projects/kabul/field-1.jpg",
        title: "Field Assessment",
      },
      {
        image: "/images/projects/kabul/field-2.jpg",
        title: "Mine Clearance Operations",
      },
      {
        image: "/images/projects/kabul/field-3.jpg",
        title: "Community Engagement",
      },
      { image: "/images/projects/kabul/field-4.jpg", title: "Land Release" },
      {
        image: "/images/projects/kabul/field-5.jpg",
        title: "Humanitarian Field Work",
      },
    ],
  },

  {
    slug: "kandahar-humanitarian-demining-operations",
    name: "Kandahar Humanitarian Demining Operations",

    organization: {
      name: "Demining Agency for Afghanistan",
      shortName: "DAFA",
      logo: "/images/logo/dafa-logo.png",
    },

    donor: {
      name: "International Humanitarian Donor",
      logo: "/images/donors/donor-logo.png",
    },

    location: "Kandahar Province, Afghanistan",
    status: "Ongoing",
    startDate: "2026-01-10",
    endDate: "2026-12-31",

    team: {
      total: 60,
      staff: 42,
      supervisors: 6,
      technicalStaff: 12,
    },

    description:
      "Professional humanitarian demining operations supporting communities affected by landmines and explosive hazards across Kandahar Province.",

    details:
      "The project focuses on identifying and clearing contaminated areas while supporting affected communities through safe land release, risk reduction, and community engagement activities.",

    objectives: [
      "Reduce explosive hazard risks for affected communities.",
      "Release contaminated land for safe community use.",
      "Improve safe access to homes, roads, and agricultural areas.",
      "Strengthen community safety and awareness.",
    ],

    activities: [
      {
        title: "Non-Technical Survey",
        description:
          "Collection and assessment of information about suspected hazardous areas.",
      },
      {
        title: "Technical Survey",
        description:
          "Detailed investigation of suspected hazardous areas before clearance.",
      },
      {
        title: "Manual Clearance",
        description:
          "Professional humanitarian mine clearance conducted by trained teams.",
      },
      {
        title: "Community Engagement",
        description:
          "Coordination and communication with communities throughout project implementation.",
      },
      {
        title: "Quality Assurance",
        description:
          "Monitoring operations to maintain safety and humanitarian mine-action standards.",
      },
      {
        title: "Land Release",
        description:
          "Verification and release of safe land back to communities.",
      },
    ],

    impact:
      "The project is helping reduce explosive hazards and create safer conditions for communities while enabling affected land to be safely used again.",

    gallery: [
      {
        image: "/images/projects/kandahar/field-1.jpg",
        title: "Field Operations",
      },
      {
        image: "/images/projects/kandahar/field-2.jpg",
        title: "Demining Team",
      },
      {
        image: "/images/projects/kandahar/field-3.jpg",
        title: "Community Safety",
      },
      {
        image: "/images/projects/kandahar/field-4.jpg",
        title: "Clearance Operations",
      },
      {
        image: "/images/projects/kandahar/field-5.jpg",
        title: "Field Assessment",
      },
    ],
  },

  {
    slug: "nangarhar-explosive-risk-education",
    name: "Nangarhar Explosive Risk Education",

    organization: {
      name: "Demining Agency for Afghanistan",
      shortName: "DAFA",
      logo: "/images/logo/dafa-logo.png",
    },

    donor: {
      name: "International Humanitarian Donor",
      logo: "/images/donors/donor-logo.png",
    },

    location: "Nangarhar Province, Afghanistan",
    status: "Ongoing",
    startDate: "2026-02-01",
    endDate: "2026-11-30",

    team: {
      total: 35,
      staff: 25,
      supervisors: 4,
      technicalStaff: 6,
    },

    description:
      "Community-based explosive risk education activities helping people recognize explosive hazards and adopt safer behaviors across affected communities in Nangarhar Province.",

    details:
      "The project delivers community-focused risk education sessions, awareness activities, and safety messaging designed to help children, families, and vulnerable communities understand the risks associated with landmines and explosive remnants of war.",

    objectives: [
      "Increase community awareness of explosive hazards.",
      "Promote safer behavior among affected communities.",
      "Reduce the risk of explosive hazard incidents.",
      "Support communities through accessible safety education.",
    ],

    activities: [
      {
        title: "Risk Education Sessions",
        description:
          "Delivery of structured explosive risk education sessions for affected communities.",
      },
      {
        title: "Community Awareness",
        description:
          "Awareness activities designed to communicate important explosive hazard safety messages.",
      },
      {
        title: "School Awareness Activities",
        description:
          "Safety education activities supporting children and young people in affected areas.",
      },
      {
        title: "Community Engagement",
        description:
          "Direct engagement with community members to identify concerns and improve safety communication.",
      },
      {
        title: "Safety Messaging",
        description:
          "Distribution of clear and practical messages about explosive hazard risks and safe behavior.",
      },
      {
        title: "Monitoring & Reporting",
        description:
          "Monitoring project activities and documenting community outreach and education results.",
      },
    ],

    impact:
      "The project supports safer communities by increasing knowledge about explosive hazards and encouraging safer behavior among people living in affected areas.",

    gallery: [
      {
        image: "/images/projects/nangarhar/field-1.jpg",
        title: "Community Education",
      },
      {
        image: "/images/projects/nangarhar/field-2.jpg",
        title: "Risk Education Session",
      },
      {
        image: "/images/projects/nangarhar/field-3.jpg",
        title: "Community Awareness",
      },
      {
        image: "/images/projects/nangarhar/field-4.jpg",
        title: "Field Outreach",
      },
    ],
  },

  {
    slug: "herat-clearance-project",
    name: "Herat Humanitarian Clearance Project",

    organization: {
      name: "Demining Agency for Afghanistan",
      shortName: "DAFA",
      logo: "/images/logo/dafa-logo.png",
    },

    donor: {
      name: "International Humanitarian Donor",
      logo: "/images/donors/donor-logo.png",
    },

    location: "Herat Province, Afghanistan",
    status: "Ongoing",
    startDate: "2026-03-15",
    endDate: "2027-02-28",

    team: {
      total: 52,
      staff: 36,
      supervisors: 5,
      technicalStaff: 11,
    },

    description:
      "Humanitarian clearance operations focused on reducing explosive hazards and improving safety for affected communities in Herat Province.",

    details:
      "The project combines survey, clearance, community engagement, quality assurance, and land-release activities to reduce explosive hazards and support safer access to land and essential community areas.",

    objectives: [
      "Identify and reduce explosive hazard risks.",
      "Clear contaminated areas and release safe land.",
      "Improve community access to land and essential areas.",
      "Strengthen safety and protection for affected communities.",
    ],

    activities: [
      {
        title: "Survey Operations",
        description:
          "Assessment of suspected hazardous areas to determine the presence and extent of explosive hazards.",
      },
      {
        title: "Technical Survey",
        description:
          "Detailed field investigation to support safe and effective clearance planning.",
      },
      {
        title: "Clearance Operations",
        description:
          "Humanitarian clearance conducted by trained and qualified field teams.",
      },
      {
        title: "Community Liaison",
        description:
          "Communication and coordination with communities throughout project implementation.",
      },
      {
        title: "Quality Control",
        description:
          "Continuous monitoring and quality control to support safe project implementation.",
      },
      {
        title: "Land Release",
        description:
          "Verification and release of land after completion of clearance activities.",
      },
    ],

    impact:
      "The project is contributing to safer communities by reducing explosive hazards and supporting the safe use of affected land.",

    gallery: [
      {
        image: "/images/projects/herat/field-1.jpg",
        title: "Survey Operations",
      },
      {
        image: "/images/projects/herat/field-2.jpg",
        title: "Clearance Activities",
      },
      {
        image: "/images/projects/herat/field-3.jpg",
        title: "Community Engagement",
      },
      { image: "/images/projects/herat/field-4.jpg", title: "Field Team" },
      { image: "/images/projects/herat/field-5.jpg", title: "Land Release" },
    ],
  },
];

// ============================================================
// HELPERS
// ============================================================

function formatDate(date) {
  if (!date) return "Not specified";

  const parsedDate = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Not specified";
  }

  return parsedDate.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function calculateDuration(startDate, endDate, status) {
  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);
  const today = new Date();

  today.setHours(0, 0, 0, 0);

  if (
    Number.isNaN(start.getTime()) ||
    Number.isNaN(end.getTime()) ||
    end < start
  ) {
    return {
      percentage: status === "Completed" ? 100 : 0,
      totalDays: 0,
      completedDays: 0,
      remainingDays: 0,
    };
  }

  const totalDays = Math.max(Math.ceil((end - start) / 86400000), 1);

  const elapsedDays = Math.max(Math.ceil((today - start) / 86400000), 0);

  const completedDays = Math.min(elapsedDays, totalDays);
  const remainingDays = Math.max(totalDays - completedDays, 0);

  const percentage =
    status === "Completed"
      ? 100
      : Math.min(Math.round((completedDays / totalDays) * 100), 100);

  return {
    percentage,
    totalDays,
    completedDays,
    remainingDays,
  };
}

// ============================================================
// PROJECT NOT FOUND
// ============================================================

function ProjectNotFound() {
  return (
    <main className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-5">
      <div className="text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#087B5A]/10 text-2xl font-bold text-[#087B5A]">
          !
        </div>

        <h1 className="mt-5 text-3xl font-bold text-[#0F172A]">
          Project Not Found
        </h1>

        <p className="mt-3 text-slate-500">
          The project you are looking for does not exist or may have been moved.
        </p>

        <Link
          to="/projects"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#087B5A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0B3D2E]"
        >
          <FaArrowLeft size={11} />
          Back to Projects
        </Link>
      </div>
    </main>
  );
}

// ============================================================
// PROJECT DETAILS PAGE
// ============================================================

export default function ProjectDetails() {
  const { slug } = useParams();

  const shouldReduceMotion = useReducedMotion();

  const project = useMemo(
    () => projectDetails.find((item) => item.slug === slug),
    [slug],
  );

  if (!project) {
    return <ProjectNotFound />;
  }

  const duration = calculateDuration(
    project.startDate,
    project.endDate,
    project.status,
  );

  const isOngoing = project.status === "Ongoing";

  return (
    <main className="bg-white">
      {/* HERO */}

      <section className="relative overflow-hidden bg-[#0B3D2E]">
        <div className="h-[480px] w-full bg-gradient-to-br from-[#0B3D2E] via-[#087B5A] to-[#052E23]" />

        <div className="absolute inset-0 bg-gradient-to-r from-[#041F18]/95 via-[#0B3D2E]/75 to-transparent" />

        <div className="absolute inset-0">
          <div className="mx-auto flex h-full max-w-7xl items-end px-5 pb-16 sm:px-8 lg:px-10">
            <div className="max-w-4xl text-white">
              <Link
                to="/projects"
                className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-green-100 transition hover:text-white"
              >
                <FaArrowLeft size={11} />
                Back to Projects
              </Link>

              <p
                className={`text-xs font-bold uppercase tracking-[0.2em] ${
                  isOngoing ? "text-orange-300" : "text-[#A7F3D0]"
                }`}
              >
                {project.status}
              </p>

              <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                {project.name}
              </h1>

              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-green-50/80">
                <span className="flex items-center gap-2">
                  <FaMapMarkerAlt size={13} />
                  {project.location}
                </span>

                <span className="flex items-center gap-2">
                  <FaCalendarAlt size={13} />
                  {formatDate(project.startDate)} –{" "}
                  {formatDate(project.endDate)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ORGANIZATION AND DONOR */}

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-7 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <OrganizationItem
            name={project.organization.name}
            logo={project.organization.logo}
          />

          <OrganizationItem
            name={project.donor.name}
            logo={project.donor.logo}
          />
        </div>
      </section>

      {/* MAIN CONTENT */}

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* OVERVIEW AND INFORMATION */}

          <div className="grid gap-12 lg:grid-cols-[1.4fr_0.6fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#087B5A]">
                Project Overview
              </p>

              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#0F172A] sm:text-4xl">
                About the Project
              </h2>

              <p className="mt-6 text-base leading-8 text-slate-600">
                {project.description}
              </p>

              <p className="mt-5 text-base leading-8 text-slate-600">
                {project.details}
              </p>
            </div>

            <div className="h-fit rounded-3xl border border-slate-200 bg-slate-50 p-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#087B5A]">
                Project Information
              </p>

              <div className="mt-6 space-y-5">
                <InfoItem
                  label="Location"
                  value={project.location}
                  icon={<FaMapMarkerAlt />}
                />

                <InfoItem
                  label="Start Date"
                  value={formatDate(project.startDate)}
                />

                <InfoItem
                  label="End Date"
                  value={formatDate(project.endDate)}
                />

                <InfoItem
                  label="Status"
                  value={project.status}
                  icon={<FaCheckCircle />}
                  valueClass={isOngoing ? "text-[#F97316]" : "text-[#087B5A]"}
                />
              </div>
            </div>
          </div>

          {/* TIMELINE AND TEAM */}

          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            <ProjectTimeline
              project={project}
              duration={duration}
              isOngoing={isOngoing}
              reduceMotion={shouldReduceMotion}
            />

            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087B5A]">
                Project Team
              </p>

              <h3 className="mt-2 text-2xl font-bold text-[#0F172A]">
                People Behind the Project
              </h3>

              <div className="mt-7 grid grid-cols-2 gap-4">
                <TeamStat
                  icon={<FaUsers />}
                  number={project.team.total}
                  label="Total Team"
                />

                <TeamStat
                  icon={<FaUserTie />}
                  number={project.team.staff}
                  label="Field Staff"
                />

                <TeamStat
                  number={project.team.supervisors}
                  label="Supervisors"
                />

                <TeamStat
                  number={project.team.technicalStaff}
                  label="Technical Staff"
                />
              </div>
            </div>
          </div>

          {/* PROJECT GALLERY */}

          {project.gallery?.length > 0 && (
            <ProjectGallery
              key={project.slug}
              gallery={project.gallery}
              reduceMotion={shouldReduceMotion}
            />
          )}

          {/* OBJECTIVES */}

          <section className="mt-20 border-t border-slate-200 pt-16">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#087B5A]">
              Project Objectives
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#0F172A] sm:text-4xl">
              What We Aim to Achieve
            </h2>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {project.objectives.map((objective, index) => (
                <motion.div
                  key={objective}
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.5,
                    delay: shouldReduceMotion ? 0 : index * 0.08,
                  }}
                  className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-[#087B5A]/20 hover:shadow-sm"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#087B5A]/10 text-xs font-bold text-[#087B5A]">
                    {index + 1}
                  </span>

                  <p className="text-sm leading-7 text-slate-600">
                    {objective}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* ACTIVITIES */}

          <section className="mt-20 border-t border-slate-200 pt-16">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#087B5A]">
              Project Activities
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#0F172A] sm:text-4xl">
              What the Project Includes
            </h2>

            <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-600">
              The project follows a structured humanitarian mine-action process
              focused on safety, quality, and protection of affected
              communities.
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {project.activities.map((activity, index) => (
                <motion.div
                  key={activity.title}
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.5,
                    delay: shouldReduceMotion ? 0 : index * 0.06,
                  }}
                  className="group flex gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-[#087B5A]/30 hover:shadow-sm"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#087B5A]/10 text-sm font-bold text-[#087B5A] transition group-hover:bg-[#087B5A] group-hover:text-white">
                    {index + 1}
                  </span>

                  <div>
                    <h3 className="font-bold text-[#0F172A]">
                      {activity.title}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-slate-500">
                      {activity.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* PROJECT IMPACT */}

          <section className="mt-20 rounded-3xl bg-[#0B3D2E] p-8 sm:p-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A7F3D0]">
              Project Impact
            </p>

            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Making Communities Safer
            </h2>

            <p className="mt-5 max-w-3xl text-base leading-8 text-green-50/70">
              {project.impact}
            </p>
          </section>

          {/* BACK TO PROJECTS */}

          <div className="mt-12 border-t border-slate-200 pt-8">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-xl bg-[#087B5A] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0B3D2E]"
            >
              View All Projects
              <FaArrowRight size={12} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

// ============================================================
// ORGANIZATION ITEM
// ============================================================

function OrganizationItem({ name, logo }) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="flex items-center gap-4">
      <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-2">
        {!imageError ? (
          <img
            src={logo}
            alt={name}
            onError={() => setImageError(true)}
            className="max-h-full max-w-full object-contain"
          />
        ) : (
          <span className="text-xs font-extrabold text-[#087B5A]">DAFA</span>
        )}
      </div>

      <p className="font-bold text-[#0F172A]">{name}</p>
    </div>
  );
}

// ============================================================
// INFORMATION ITEM
// ============================================================

function InfoItem({ label, value, icon, valueClass = "text-[#0F172A]" }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
        {label}
      </p>

      <p
        className={`mt-1.5 flex items-center gap-2 text-sm font-semibold ${valueClass}`}
      >
        {icon && <span className="text-[#087B5A]">{icon}</span>}
        {value}
      </p>
    </div>
  );
}

// ============================================================
// PROJECT TIMELINE
// ============================================================

function ProjectTimeline({ project, duration, isOngoing, reduceMotion }) {
  const timelineRef = useRef(null);

  const isInView = useInView(timelineRef, {
    once: true,
    amount: 0.35,
  });

  const shouldAnimate = isInView && !reduceMotion;

  return (
    <motion.div
      ref={timelineRef}
      initial={reduceMotion ? false : { opacity: 0, y: 30 }}
      animate={
        reduceMotion || isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
      }
      transition={{ duration: reduceMotion ? 0 : 0.6 }}
      className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087B5A]">
            Project Timeline
          </p>

          <h3 className="mt-2 text-2xl font-bold text-[#0F172A]">
            Project Duration
          </h3>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#087B5A]/10 text-[#087B5A]">
          <FaClock />
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-8">
        <motion.div
          className="relative h-36 w-36 shrink-0 rounded-full"
          initial={false}
          animate={{
            background: `conic-gradient(#087B5A ${shouldAnimate || reduceMotion ? duration.percentage : 0}%, #E2E8F0 0)`,
          }}
          transition={{
            duration: reduceMotion ? 0 : 1.5,
            ease: "easeOut",
          }}
        >
          <div className="absolute inset-3 flex items-center justify-center rounded-full bg-white">
            <div className="text-center">
              <AnimatedNumber
                value={duration.percentage}
                startAnimation={shouldAnimate || reduceMotion}
                reduceMotion={reduceMotion}
                suffix="%"
                className="text-3xl font-extrabold text-[#0F172A]"
              />

              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Complete
              </p>
            </div>
          </div>
        </motion.div>

        <div className="space-y-3">
          <div>
            <p className="text-xs uppercase tracking-wider text-slate-400">
              Timeline
            </p>

            <p className="mt-1 text-sm font-bold text-[#0F172A]">
              {formatDate(project.startDate)}
            </p>

            <p className="text-sm font-bold text-[#0F172A]">
              {formatDate(project.endDate)}
            </p>
          </div>

          <p className="text-sm text-slate-500">
            {isOngoing ? (
              <>
                <AnimatedNumber
                  value={duration.remainingDays}
                  startAnimation={shouldAnimate || reduceMotion}
                  reduceMotion={reduceMotion}
                />{" "}
                days remaining
              </>
            ) : (
              "Project completed"
            )}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

// ============================================================
// ANIMATED NUMBER
// ============================================================

function AnimatedNumber({
  value,
  startAnimation,
  reduceMotion = false,
  suffix = "",
  className = "",
}) {
  const [displayValue, setDisplayValue] = useState(
    startAnimation && reduceMotion ? Number(value) || 0 : 0,
  );

  useEffect(() => {
    const target = Number(value) || 0;

    if (!startAnimation) {
      setDisplayValue(0);
      return;
    }

    if (reduceMotion || target === 0) {
      setDisplayValue(target);
      return;
    }

    const animationDuration = 1400;
    const startTime = performance.now();

    let animationFrame;

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / animationDuration, 1);

      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setDisplayValue(Math.round(easedProgress * target));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setDisplayValue(target);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [startAnimation, value, reduceMotion]);

  return (
    <span className={className}>
      {displayValue}
      {suffix}
    </span>
  );
}

// ============================================================
// PROJECT GALLERY
// ============================================================

function ProjectGallery({ gallery, reduceMotion }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const galleryRef = useRef(null);
  const currentImage = gallery[currentIndex];

  useEffect(() => {
    const element = galleryRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || reduceMotion || gallery.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((previous) => (previous + 1) % gallery.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isVisible, gallery.length, reduceMotion]);

  const previousImage = () => {
    setCurrentIndex((previous) =>
      previous === 0 ? gallery.length - 1 : previous - 1,
    );
  };

  const nextImage = () => {
    setCurrentIndex((previous) => (previous + 1) % gallery.length);
  };

  if (!currentImage) return null;

  return (
    <motion.div
      ref={galleryRef}
      initial={reduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: reduceMotion ? 0 : 0.7 }}
      className="mt-16"
    >
      <div className="mb-6 flex items-end justify-between gap-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087B5A]">
            Field Documentation
          </p>

          <h3 className="mt-2 text-2xl font-bold text-[#0F172A] sm:text-3xl">
            Project in the Field
          </h3>
        </div>

        {gallery.length > 1 && (
          <div className="hidden text-sm font-semibold text-slate-400 sm:block">
            {currentIndex + 1} / {gallery.length}
          </div>
        )}
      </div>

      <div className="group relative h-[300px] overflow-hidden rounded-3xl bg-[#0B3D2E] shadow-lg sm:h-[420px] lg:h-[520px]">
        <motion.img
          key={currentImage.image}
          src={currentImage.image}
          alt={currentImage.title}
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
          initial={reduceMotion ? false : { opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#041F18]/90 via-[#041F18]/10 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A7F3D0]">
            Field Image
          </p>

          <h4 className="mt-2 text-xl font-bold text-white sm:text-2xl">
            {currentImage.title}
          </h4>
        </div>

        {gallery.length > 1 && (
          <>
            <button
              type="button"
              onClick={previousImage}
              aria-label="Previous field image"
              className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-md transition-all duration-300 hover:bg-[#087B5A] sm:left-6"
            >
              <FaChevronLeft size={13} />
            </button>

            <button
              type="button"
              onClick={nextImage}
              aria-label="Next field image"
              className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-md transition-all duration-300 hover:bg-[#087B5A] sm:right-6"
            >
              <FaChevronRight size={13} />
            </button>
          </>
        )}

        {gallery.length > 1 && (
          <div className="absolute bottom-6 right-6 flex items-center gap-2">
            {gallery.map((image, index) => (
              <button
                key={image.image}
                type="button"
                onClick={() => setCurrentIndex(index)}
                aria-label={`Show field image ${index + 1}`}
                aria-current={index === currentIndex ? "true" : undefined}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "w-7 bg-white"
                    : "w-2 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ============================================================
// TEAM STAT
// ============================================================

function TeamStat({ icon, number, label }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
    >
      <div className="flex items-center gap-3">
        {icon && <span className="text-[#087B5A]">{icon}</span>}

        <span className="text-2xl font-extrabold text-[#0F172A]">{number}</span>
      </div>

      <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
        {label}
      </p>
    </motion.div>
  );
}
