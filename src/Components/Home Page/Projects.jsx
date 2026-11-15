import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";

/* ============================================================
   PROJECTS DATA — STORED DIRECTLY IN THIS FILE
============================================================ */

const projects = [
  // 2026 — ONGOING
  {
    slug: "kandahar-humanitarian-demining-operations",
    images: [
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=85",
    ],
    location: "Kandahar Province",
    year: "2026",
    title: "Kandahar Humanitarian Demining Operations",
    description:
      "Professional demining operations supporting communities affected by landmines and explosive hazards.",
    status: "Ongoing",
  },
  {
    slug: "nangarhar-explosive-risk-education",
    images: [
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=85",
    ],
    location: "Nangarhar Province",
    year: "2026",
    title: "Nangarhar Explosive Risk Education",
    description:
      "Community-based awareness activities helping people recognize explosive hazards and adopt safer behaviors.",
    status: "Ongoing",
  },
  {
    slug: "herat-clearance-project",
    images: [
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=85",
    ],
    location: "Herat Province",
    year: "2026",
    title: "Herat Humanitarian Clearance Project",
    description:
      "Humanitarian clearance operations focused on reducing explosive hazards and improving safety for affected communities.",
    status: "Ongoing",
  },
  {
    slug: "2026-community-protection-project",
    images: [
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1200&q=85",
    ],
    location: "Kabul Province",
    year: "2026",
    title: "Community Protection Project",
    description:
      "Humanitarian mine action activities focused on reducing explosive hazards and strengthening community safety.",
    status: "Completed",
  },

  // 2025 — COMPLETED
  {
    slug: "kabul-humanitarian-clearance-project",
    images: [
      "https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=85",
    ],
    location: "Kabul Province",
    year: "2025",
    title: "Kabul Humanitarian Clearance Project",
    description:
      "Clearing contaminated land and removing explosive hazards to restore safe access for communities.",
    status: "Completed",
  },
  {
    slug: "nangarhar-community-clearance-project",
    images: [
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1200&q=85",
    ],
    location: "Nangarhar Province",
    year: "2025",
    title: "Nangarhar Community Clearance Project",
    description:
      "Clearance activities supporting communities affected by explosive hazards and contaminated land.",
    status: "Completed",
  },
  {
    slug: "balkh-land-release-project",
    images: [
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=85",
    ],
    location: "Balkh Province",
    year: "2025",
    title: "Balkh Land Release Project",
    description:
      "Supporting the safe release of contaminated land for communities, agriculture, and local development.",
    status: "Completed",
  },
  {
    slug: "2025-community-clearance",
    images: [
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=85",
    ],
    location: "Kunduz Province",
    year: "2025",
    title: "Community Clearance Initiative",
    description:
      "Community-focused mine clearance activities helping reduce risks and improve safe access to land.",
    status: "Completed",
  },

  // 2024 — COMPLETED
  {
    slug: "kandahar-land-clearance-project",
    images: [
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?auto=format&fit=crop&w=1200&q=85",
    ],
    location: "Kandahar Province",
    year: "2024",
    title: "Kandahar Land Clearance Project",
    description:
      "Humanitarian clearance activities helping communities safely access agricultural and residential areas.",
    status: "Completed",
  },
  {
    slug: "herat-community-safety-project",
    images: [
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1509099836639-18ba1795216?auto=format&fit=crop&w=1200&q=85",
    ],
    location: "Herat Province",
    year: "2024",
    title: "Herat Community Safety Project",
    description:
      "Explosive hazard reduction activities supporting communities affected by land contamination.",
    status: "Completed",
  },
  {
    slug: "2024-explosive-hazard-reduction",
    images: [
      "https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=85",
    ],
    location: "Logar Province",
    year: "2024",
    title: "Explosive Hazard Reduction Project",
    description:
      "Humanitarian operations addressing explosive hazards and supporting safer environments for communities.",
    status: "Completed",
  },
  {
    slug: "2024-safe-access-project",
    images: [
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1200&q=85",
    ],
    location: "Parwan Province",
    year: "2024",
    title: "Safe Access & Community Support Project",
    description:
      "Mine action activities helping communities safely access land, roads, and essential services.",
    status: "Completed",
  },

  // 2023 — COMPLETED
  {
    slug: "helmand-clearance-operation",
    images: [
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?auto=format&fit=crop&w=1200&q=85",
    ],
    location: "Helmand Province",
    year: "2023",
    title: "Helmand Clearance Operation",
    description:
      "Field-based humanitarian mine action operations designed to reduce risks to local communities.",
    status: "Completed",
  },
  {
    slug: "balkh-safe-land-project",
    images: [
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=85",
    ],
    location: "Balkh Province",
    year: "2023",
    title: "Balkh Safe Land Project",
    description:
      "Supporting the safe release of contaminated land for communities and local development.",
    status: "Completed",
  },
  {
    slug: "kabul-explosive-hazard-project",
    images: [
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1200&q=85",
    ],
    location: "Kabul Province",
    year: "2023",
    title: "Kabul Explosive Hazard Reduction Project",
    description:
      "Humanitarian activities reducing explosive risks and improving safety for affected communities.",
    status: "Completed",
  },
  {
    slug: "nangarhar-safe-communities-project",
    images: [
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1509099836639-18ba1795216?auto=format&fit=crop&w=1200&q=85",
    ],
    location: "Nangarhar Province",
    year: "2023",
    title: "Nangarhar Safe Communities Project",
    description:
      "Mine action activities supporting safer movement and access for communities affected by contamination.",
    status: "Completed",
  },

  // 2022 — COMPLETED
  {
    slug: "logar-humanitarian-clearance",
    images: [
      "https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=85",
    ],
    location: "Logar Province",
    year: "2022",
    title: "Logar Humanitarian Clearance",
    description:
      "Humanitarian mine clearance activities focused on reducing explosive risks in affected communities.",
    status: "Completed",
  },
  {
    slug: "parwan-mine-action-project",
    images: [
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1509099836639-18ba1795216?auto=format&fit=crop&w=1200&q=85",
    ],
    location: "Parwan Province",
    year: "2022",
    title: "Parwan Mine Action Project",
    description:
      "Mine action operations supporting safer movement, access, and livelihoods for local communities.",
    status: "Completed",
  },
  {
    slug: "2022-community-safety-project",
    images: [
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=85",
    ],
    location: "Wardak Province",
    year: "2022",
    title: "Community Safety & Clearance Project",
    description:
      "Clearance and community safety activities designed to reduce risks from explosive hazards.",
    status: "Completed",
  },

  // 2021 — COMPLETED
  {
    slug: "wardak-community-clearance",
    images: [
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=85",
    ],
    location: "Wardak Province",
    year: "2021",
    title: "Wardak Community Clearance Project",
    description:
      "Clearance operations helping reduce explosive hazards and improve safety for affected communities.",
    status: "Completed",
  },
  {
    slug: "paktiya-explosive-hazard-reduction",
    images: [
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?auto=format&fit=crop&w=1200&q=85",
    ],
    location: "Paktiya Province",
    year: "2021",
    title: "Paktiya Explosive Hazard Reduction",
    description:
      "Humanitarian activities addressing explosive hazards and supporting safer access to contaminated areas.",
    status: "Completed",
  },
  {
    slug: "2021-safe-land-project",
    images: [
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1200&q=85",
    ],
    location: "Khost Province",
    year: "2021",
    title: "Khost Safe Land Project",
    description:
      "Supporting communities through mine clearance and the safe release of contaminated land.",
    status: "Completed",
  },
];

/* ============================================================
   PROJECT CARD
============================================================ */

function ProjectCard({ project, index, shouldReduceMotion }) {
  const [currentImage, setCurrentImage] = useState(0);

  const images = project.images?.length
    ? project.images
    : project.image
      ? [project.image]
      : [];

  const title = project.title || project.shortTitle || "DAFA Project";

  useEffect(() => {
    setCurrentImage(0);

    if (shouldReduceMotion || images.length <= 1) return;

    const interval = window.setInterval(() => {
      setCurrentImage((previous) => (previous + 1) % images.length);
    }, 4000);

    return () => window.clearInterval(interval);
  }, [shouldReduceMotion, images.length, project.slug]);

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.55,
        delay: shouldReduceMotion ? 0 : index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group"
    >
      <Link
        to={`/projects/${project.slug}`}
        aria-label={`Explore ${title}`}
        className="group relative block h-[450px] overflow-hidden rounded-2xl border border-[#0B3D2E]/10 bg-[#0B3D2E] shadow-[0_14px_35px_rgba(15,23,42,0.09)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(15,23,42,0.15)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7FBF8] sm:h-[480px] sm:rounded-3xl lg:h-[500px]"
      >
        {/* IMAGE SLIDER */}
        {images.length > 0 ? (
          images.map((image, imageIndex) => (
            <img
              key={`${image}-${imageIndex}`}
              src={image}
              alt=""
              aria-hidden="true"
              loading={index === 0 && imageIndex === 0 ? "eager" : "lazy"}
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1000ms] ease-out ${
                imageIndex === currentImage
                  ? "scale-100 opacity-100 group-hover:scale-[1.055]"
                  : "scale-[1.03] opacity-0"
              }`}
            />
          ))
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-[#0B3D2E]">
            <span className="px-6 text-center text-sm font-semibold text-white/80">
              DAFA Humanitarian Mine Action
            </span>
          </div>
        )}

        {/* OVERLAYS */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#031F18] via-[#0B3D2E]/30 to-black/5 opacity-95" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#031F18] via-[#031F18]/80 to-transparent" />

        {/* IMAGE INDICATORS */}
        {images.length > 1 && (
          <div
            aria-hidden="true"
            className="absolute bottom-6 right-6 z-10 flex items-center gap-1.5"
          >
            {images.map((_, imageIndex) => (
              <span
                key={imageIndex}
                className={`h-[2px] rounded-full transition-all duration-500 ${
                  imageIndex === currentImage
                    ? "w-7 bg-[#F97316]"
                    : "w-3 bg-white/40"
                }`}
              />
            ))}
          </div>
        )}

        {/* TOP INFORMATION */}
        <div className="absolute left-5 right-5 top-5 z-10 flex items-start justify-between sm:left-6 sm:right-6 sm:top-6">
          <span className="text-3xl font-light leading-none tracking-[-0.05em] text-white/90 sm:text-4xl">
            {String(index + 1).padStart(2, "0")}
          </span>

          <span className="rounded-full border border-white/20 bg-[#031F18]/45 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.16em] text-white backdrop-blur-md">
            {project.status || "Ongoing"}
          </span>
        </div>

        {/* PROJECT CONTENT */}
        <div className="absolute bottom-0 left-0 right-0 z-10 p-5 sm:p-6 lg:p-7">
          <div className="mb-4 h-[3px] w-8 rounded-full bg-[#F97316] transition-all duration-500 group-hover:w-14" />

          <p className="mb-2 text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#A7F3D0]">
            Humanitarian Mine Action
          </p>

          <h3 className="max-w-[92%] text-xl font-extrabold leading-[1.15] tracking-[-0.025em] text-white sm:text-2xl">
            {title}
          </h3>

          {/* METADATA */}
          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-white/10 py-3">
            {project.location && (
              <ProjectMeta
                icon={<FaMapMarkerAlt />}
                label="Location"
                value={project.location}
              />
            )}

            {project.year && (
              <ProjectMeta
                icon={<FaCalendarAlt />}
                label="Year"
                value={project.year}
              />
            )}
          </div>

          {/* DESCRIPTION */}
          {project.description && (
            <p className="mt-3 line-clamp-2 max-w-[95%] text-xs leading-5 text-white/70 sm:text-sm sm:leading-6">
              {project.description}
            </p>
          )}

          {/* EXPLORE PROJECT */}
          <span className="mt-4 inline-flex min-h-10 items-center gap-3 border-b border-white/30 pb-1 text-xs font-bold text-white transition-all duration-300 group-hover:gap-4 group-hover:border-[#F97316] group-hover:text-[#F97316]">
            <span>Explore Project</span>
            <FaArrowRight className="text-[10px] transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>

        {/* HOVER BORDER */}
        <div className="pointer-events-none absolute inset-0 rounded-2xl border border-white/0 transition-colors duration-500 group-hover:border-white/20 sm:rounded-3xl" />
      </Link>
    </motion.article>
  );
}

/* ============================================================
   PROJECT METADATA
============================================================ */

function ProjectMeta({ icon, label, value }) {
  return (
    <div className="min-w-0">
      <div className="flex items-center gap-1.5">
        <span className="text-[9px] text-[#A7F3D0]">{icon}</span>
        <span className="text-[8px] font-bold uppercase tracking-[0.12em] text-white/35">
          {label}
        </span>
      </div>

      <p
        className="mt-1 truncate text-[10px] font-semibold text-white/75"
        title={value}
      >
        {value}
      </p>
    </div>
  );
}

/* ============================================================
   FEATURED PROJECTS SECTION
============================================================ */

export default function Projects() {
  const shouldReduceMotion = useReducedMotion();

  // Display only the first 3 ongoing projects
  const featuredProjects = projects
    .filter(
      (project) =>
        project?.status?.toLowerCase() === "ongoing" && project?.slug,
    )
    .slice(0, 3);

  return (
    <section
      id="projects"
      aria-labelledby="projects-section-title"
      className="relative overflow-hidden bg-[#F7FBF8] py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* SECTION HEADER */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto mb-8 max-w-3xl text-center sm:mb-9 lg:mb-10"
        >
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 rounded-full bg-[#F97316] sm:w-10" />
            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0B3D2E] sm:text-xs">
              Our Projects
            </span>
            <span className="h-[2px] w-8 rounded-full bg-[#F97316] sm:w-10" />
          </div>

          <h2
            id="projects-section-title"
            className="text-2xl font-extrabold leading-[1.08] tracking-[-0.04em] text-[#0F172A] sm:text-3xl lg:text-[2.7rem]"
          >
            Turning Humanitarian Action Into
            <span className="block text-[#0B3D2E]">Measurable Impact</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base sm:leading-7">
            Explore DAFA projects helping reduce explosive hazards, protect
            communities, and create safer futures across Afghanistan.
          </p>
        </motion.div>

        {/* ONGOING PROJECTS */}
        {featuredProjects.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {featuredProjects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
                shouldReduceMotion={shouldReduceMotion}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center">
            <h3 className="text-xl font-bold text-[#0B3D2E]">
              No Ongoing Projects
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              There are currently no ongoing projects.
            </p>
          </div>
        )}

        {/* VIEW ALL PROJECTS */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.5,
            delay: shouldReduceMotion ? 0 : 0.15,
          }}
          className="mt-8 flex justify-center sm:mt-10"
        >
          <Link
            to="/projects"
            className="group inline-flex min-h-[50px] items-center justify-center gap-3 rounded-xl bg-[#0B3D2E] px-6 text-sm font-bold text-white shadow-[0_8px_22px_rgba(11,61,46,0.13)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0A5A42] hover:shadow-[0_12px_28px_rgba(11,61,46,0.18)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
          >
            <span>View All Projects</span>
            <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
