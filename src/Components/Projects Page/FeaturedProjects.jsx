import React, { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

/* ============================================================
   LANGUAGE
============================================================ */

const getLanguage = () => {
  if (typeof window === "undefined") return "en";

  const savedLanguage = localStorage.getItem("language");
  const htmlLanguage = document.documentElement.lang;
  const language = (savedLanguage || htmlLanguage || "en").toLowerCase();

  if (["fa", "fa-af", "dari", "dr"].includes(language)) return "fa";
  if (["ps", "ps-af", "pas", "pashto"].includes(language)) return "ps";

  return "en";
};

function useWebsiteLanguage() {
  const [language, setLanguage] = useState(getLanguage);

  useEffect(() => {
    const updateLanguage = () => setLanguage(getLanguage());

    window.addEventListener("languageChanged", updateLanguage);
    window.addEventListener("storage", updateLanguage);

    const observer = new MutationObserver(updateLanguage);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });

    return () => {
      window.removeEventListener("languageChanged", updateLanguage);
      window.removeEventListener("storage", updateLanguage);
      observer.disconnect();
    };
  }, []);

  return language;
}

/* ============================================================
   PROJECT DATA
============================================================ */

const projects = [
  // 2026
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

  // 2025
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

  // 2024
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
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=85",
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

  // 2023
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
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=85",
    ],
    location: "Nangarhar Province",
    year: "2023",
    title: "Nangarhar Safe Communities Project",
    description:
      "Mine action activities supporting safer movement and access for communities affected by contamination.",
    status: "Completed",
  },

  // 2022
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
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=85",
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

  // 2021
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
   TRANSLATIONS
============================================================ */

const translations = {
  en: {
    eyebrow: "Our Projects",
    heading: "Projects Making a",
    headingAccent: "Measurable Difference",
    description:
      "Explore humanitarian mine action projects carried out by DAFA to support safer communities across Afghanistan.",
    ongoing: "Ongoing",
    completed: "Completed",
    explore: "Explore Project",
    fallback: "DAFA Humanitarian Mine Action",
    province: "Province",
    projects: {
      "kandahar-humanitarian-demining-operations": {
        title: "Kandahar Humanitarian Demining Operations",
        location: "Kandahar Province",
        description:
          "Professional demining operations supporting communities affected by landmines and explosive hazards.",
      },
      "nangarhar-explosive-risk-education": {
        title: "Nangarhar Explosive Risk Education",
        location: "Nangarhar Province",
        description:
          "Community-based awareness activities helping people recognize explosive hazards and adopt safer behaviors.",
      },
      "herat-clearance-project": {
        title: "Herat Humanitarian Clearance Project",
        location: "Herat Province",
        description:
          "Humanitarian clearance operations focused on reducing explosive hazards and improving safety for affected communities.",
      },
      "2026-community-protection-project": {
        title: "Community Protection Project",
        location: "Kabul Province",
        description:
          "Humanitarian mine action activities focused on reducing explosive hazards and strengthening community safety.",
      },
      "kabul-humanitarian-clearance-project": {
        title: "Kabul Humanitarian Clearance Project",
        location: "Kabul Province",
        description:
          "Clearing contaminated land and removing explosive hazards to restore safe access for communities.",
      },
      "nangarhar-community-clearance-project": {
        title: "Nangarhar Community Clearance Project",
        location: "Nangarhar Province",
        description:
          "Clearance activities supporting communities affected by explosive hazards and contaminated land.",
      },
      "balkh-land-release-project": {
        title: "Balkh Land Release Project",
        location: "Balkh Province",
        description:
          "Supporting the safe release of contaminated land for communities, agriculture, and local development.",
      },
      "2025-community-clearance": {
        title: "Community Clearance Initiative",
        location: "Kunduz Province",
        description:
          "Community-focused mine clearance activities helping reduce risks and improve safe access to land.",
      },
      "kandahar-land-clearance-project": {
        title: "Kandahar Land Clearance Project",
        location: "Kandahar Province",
        description:
          "Humanitarian clearance activities helping communities safely access agricultural and residential areas.",
      },
      "herat-community-safety-project": {
        title: "Herat Community Safety Project",
        location: "Herat Province",
        description:
          "Explosive hazard reduction activities supporting communities affected by land contamination.",
      },
      "2024-explosive-hazard-reduction": {
        title: "Explosive Hazard Reduction Project",
        location: "Logar Province",
        description:
          "Humanitarian operations addressing explosive hazards and supporting safer environments for communities.",
      },
      "2024-safe-access-project": {
        title: "Safe Access & Community Support Project",
        location: "Parwan Province",
        description:
          "Mine action activities helping communities safely access land, roads, and essential services.",
      },
      "helmand-clearance-operation": {
        title: "Helmand Clearance Operation",
        location: "Helmand Province",
        description:
          "Field-based humanitarian mine action operations designed to reduce risks to local communities.",
      },
      "balkh-safe-land-project": {
        title: "Balkh Safe Land Project",
        location: "Balkh Province",
        description:
          "Supporting the safe release of contaminated land for communities and local development.",
      },
      "kabul-explosive-hazard-project": {
        title: "Kabul Explosive Hazard Reduction Project",
        location: "Kabul Province",
        description:
          "Humanitarian activities reducing explosive risks and improving safety for affected communities.",
      },
      "nangarhar-safe-communities-project": {
        title: "Nangarhar Safe Communities Project",
        location: "Nangarhar Province",
        description:
          "Mine action activities supporting safer movement and access for communities affected by contamination.",
      },
      "logar-humanitarian-clearance": {
        title: "Logar Humanitarian Clearance",
        location: "Logar Province",
        description:
          "Humanitarian mine clearance activities focused on reducing explosive risks in affected communities.",
      },
      "parwan-mine-action-project": {
        title: "Parwan Mine Action Project",
        location: "Parwan Province",
        description:
          "Mine action operations supporting safer movement, access, and livelihoods for local communities.",
      },
      "2022-community-safety-project": {
        title: "Community Safety & Clearance Project",
        location: "Wardak Province",
        description:
          "Clearance and community safety activities designed to reduce risks from explosive hazards.",
      },
      "wardak-community-clearance": {
        title: "Wardak Community Clearance Project",
        location: "Wardak Province",
        description:
          "Clearance operations helping reduce explosive hazards and improve safety for affected communities.",
      },
      "paktiya-explosive-hazard-reduction": {
        title: "Paktiya Explosive Hazard Reduction",
        location: "Paktiya Province",
        description:
          "Humanitarian activities addressing explosive hazards and supporting safer access to contaminated areas.",
      },
      "2021-safe-land-project": {
        title: "Khost Safe Land Project",
        location: "Khost Province",
        description:
          "Supporting communities through mine clearance and the safe release of contaminated land.",
      },
    },
  },

  fa: {
    eyebrow: "پروژه‌های ما",
    heading: "پروژه‌هایی که",
    headingAccent: "تغییرات ملموس ایجاد می‌کنند",
    description:
      "با پروژه‌های ماین‌پاکی بشردوستانه دافا آشنا شوید که برای ایجاد جوامع امن‌تر در سراسر افغانستان اجرا می‌شوند.",
    ongoing: "در حال اجرا",
    completed: "تکمیل‌شده",
    explore: "مشاهده پروژه",
    fallback: "فعالیت‌های بشردوستانه ماین‌پاکی دافا",
    province: "ولایت",
    projects: {
      "kandahar-humanitarian-demining-operations": {
        title: "عملیات ماین‌پاکی بشردوستانه در کندهار",
        location: "ولایت کندهار",
        description:
          "عملیات مسلکی ماین‌پاکی برای حمایت از جوامعی که از ماین‌ها و مواد انفجاری متأثر شده‌اند.",
      },
      "nangarhar-explosive-risk-education": {
        title: "آموزش خطرات مواد انفجاری در ننگرهار",
        location: "ولایت ننگرهار",
        description:
          "فعالیت‌های آگاهی‌دهی اجتماعی برای کمک به مردم در شناسایی خطرات مواد انفجاری و رعایت رفتارهای مصون.",
      },
      "herat-clearance-project": {
        title: "پروژه پاک‌سازی بشردوستانه هرات",
        location: "ولایت هرات",
        description:
          "عملیات پاک‌سازی بشردوستانه برای کاهش خطرات مواد انفجاری و بهبود مصونیت جوامع آسیب‌دیده.",
      },
      "2026-community-protection-project": {
        title: "پروژه حفاظت از جوامع",
        location: "ولایت کابل",
        description:
          "فعالیت‌های ماین‌پاکی بشردوستانه برای کاهش خطرات مواد انفجاری و تقویت مصونیت جوامع.",
      },
      "kabul-humanitarian-clearance-project": {
        title: "پروژه پاک‌سازی بشردوستانه کابل",
        location: "ولایت کابل",
        description:
          "پاک‌سازی زمین‌های آلوده و برداشتن مواد انفجاری برای فراهم‌سازی دسترسی مصون برای جوامع.",
      },
      "nangarhar-community-clearance-project": {
        title: "پروژه پاک‌سازی اجتماعی ننگرهار",
        location: "ولایت ننگرهار",
        description:
          "فعالیت‌های پاک‌سازی برای حمایت از جوامعی که از مواد انفجاری و زمین‌های آلوده متأثر شده‌اند.",
      },
      "balkh-land-release-project": {
        title: "پروژه آزادسازی زمین در بلخ",
        location: "ولایت بلخ",
        description:
          "حمایت از آزادسازی مصون زمین‌های آلوده برای جوامع، زراعت و انکشاف محلی.",
      },
      "2025-community-clearance": {
        title: "ابتکار پاک‌سازی اجتماعی",
        location: "ولایت کندز",
        description:
          "فعالیت‌های ماین‌پاکی با تمرکز بر جامعه برای کاهش خطرات و بهبود دسترسی مصون به زمین.",
      },
      "kandahar-land-clearance-project": {
        title: "پروژه پاک‌سازی زمین در کندهار",
        location: "ولایت کندهار",
        description:
          "فعالیت‌های پاک‌سازی بشردوستانه برای فراهم‌سازی دسترسی مصون جوامع به زمین‌های زراعتی و مسکونی.",
      },
      "herat-community-safety-project": {
        title: "پروژه مصونیت اجتماعی هرات",
        location: "ولایت هرات",
        description:
          "فعالیت‌های کاهش خطرات مواد انفجاری برای حمایت از جوامع متأثر از آلودگی زمین.",
      },
      "2024-explosive-hazard-reduction": {
        title: "پروژه کاهش خطرات مواد انفجاری",
        location: "ولایت لوگر",
        description:
          "عملیات بشردوستانه برای رسیدگی به خطرات مواد انفجاری و ایجاد محیط مصون‌تر برای جوامع.",
      },
      "2024-safe-access-project": {
        title: "پروژه دسترسی مصون و حمایت از جوامع",
        location: "ولایت پروان",
        description:
          "فعالیت‌های ماین‌پاکی برای فراهم‌سازی دسترسی مصون جوامع به زمین، سرک‌ها و خدمات اساسی.",
      },
      "helmand-clearance-operation": {
        title: "عملیات پاک‌سازی هلمند",
        location: "ولایت هلمند",
        description:
          "عملیات میدانی ماین‌پاکی بشردوستانه برای کاهش خطرات در جوامع محلی.",
      },
      "balkh-safe-land-project": {
        title: "پروژه زمین مصون بلخ",
        location: "ولایت بلخ",
        description:
          "حمایت از آزادسازی مصون زمین‌های آلوده برای جوامع و انکشاف محلی.",
      },
      "kabul-explosive-hazard-project": {
        title: "پروژه کاهش خطرات مواد انفجاری کابل",
        location: "ولایت کابل",
        description:
          "فعالیت‌های بشردوستانه برای کاهش خطرات مواد انفجاری و بهبود مصونیت جوامع آسیب‌دیده.",
      },
      "nangarhar-safe-communities-project": {
        title: "پروژه جوامع مصون ننگرهار",
        location: "ولایت ننگرهار",
        description:
          "فعالیت‌های ماین‌پاکی برای حمایت از رفت‌وآمد و دسترسی مصون جوامع متأثر از آلودگی.",
      },
      "logar-humanitarian-clearance": {
        title: "پاک‌سازی بشردوستانه لوگر",
        location: "ولایت لوگر",
        description:
          "فعالیت‌های ماین‌پاکی بشردوستانه با تمرکز بر کاهش خطرات مواد انفجاری در جوامع آسیب‌دیده.",
      },
      "parwan-mine-action-project": {
        title: "پروژه اقدامات ماین‌پاکی پروان",
        location: "ولایت پروان",
        description:
          "عملیات ماین‌پاکی برای حمایت از رفت‌وآمد مصون، دسترسی و معیشت جوامع محلی.",
      },
      "2022-community-safety-project": {
        title: "پروژه مصونیت و پاک‌سازی جوامع",
        location: "ولایت میدان وردک",
        description:
          "فعالیت‌های پاک‌سازی و مصونیت اجتماعی برای کاهش خطرات ناشی از مواد انفجاری.",
      },
      "wardak-community-clearance": {
        title: "پروژه پاک‌سازی اجتماعی وردک",
        location: "ولایت میدان وردک",
        description:
          "عملیات پاک‌سازی برای کاهش خطرات مواد انفجاری و بهبود مصونیت جوامع آسیب‌دیده.",
      },
      "paktiya-explosive-hazard-reduction": {
        title: "کاهش خطرات مواد انفجاری در پکتیا",
        location: "ولایت پکتیا",
        description:
          "فعالیت‌های بشردوستانه برای رسیدگی به خطرات مواد انفجاری و فراهم‌سازی دسترسی مصون به مناطق آلوده.",
      },
      "2021-safe-land-project": {
        title: "پروژه زمین مصون خوست",
        location: "ولایت خوست",
        description:
          "حمایت از جوامع از طریق ماین‌پاکی و آزادسازی مصون زمین‌های آلوده.",
      },
    },
  },

  ps: {
    eyebrow: "زموږ پروژې",
    heading: "هغه پروژې چې",
    headingAccent: "د پام وړ بدلون رامنځته کوي",
    description:
      "د دافا د بشري ماین‌پاکۍ هغه پروژې وپېژنئ چې په ټول افغانستان کې د خوندي ټولنو د جوړولو لپاره پلي کېږي.",
    ongoing: "روان",
    completed: "بشپړه شوې",
    explore: "پروژه وګورئ",
    fallback: "د دافا بشري ماین‌پاکي",
    province: "ولایت",
    projects: {
      "kandahar-humanitarian-demining-operations": {
        title: "په کندهار کې د بشري ماین‌پاکۍ عملیات",
        location: "کندهار ولایت",
        description:
          "د ماینونو او چاودېدونکو توکو له ګواښ سره مخ ټولنو د ملاتړ لپاره مسلکي ماین‌پاکي عملیات.",
      },
      "nangarhar-explosive-risk-education": {
        title: "په ننګرهار کې د چاودېدونکو توکو د خطرونو زده کړه",
        location: "ننګرهار ولایت",
        description:
          "د ټولنې د پوهاوي فعالیتونه چې خلکو سره د چاودېدونکو توکو د خطرونو په پېژندلو او خوندي چلند کې مرسته کوي.",
      },
      "herat-clearance-project": {
        title: "د هرات د بشري پاک‌کارۍ پروژه",
        location: "هرات ولایت",
        description:
          "د چاودېدونکو توکو د خطرونو کمولو او د اغېزمنو ټولنو د خوندیتوب ښه کولو لپاره بشري پاک‌کاري.",
      },
      "2026-community-protection-project": {
        title: "د ټولنې د خوندیتوب پروژه",
        location: "کابل ولایت",
        description:
          "د چاودېدونکو توکو د خطرونو کمولو او د ټولنې د خوندیتوب پیاوړتیا لپاره د بشري ماین‌پاکۍ فعالیتونه.",
      },
      "kabul-humanitarian-clearance-project": {
        title: "د کابل د بشري پاک‌کارۍ پروژه",
        location: "کابل ولایت",
        description:
          "د ککړو ځمکو پاکول او د چاودېدونکو توکو لرې کول، څو ټولنې خوندي لاسرسی ولري.",
      },
      "nangarhar-community-clearance-project": {
        title: "د ننګرهار د ټولنې د پاک‌کارۍ پروژه",
        location: "ننګرهار ولایت",
        description:
          "د هغو ټولنو د ملاتړ لپاره د پاک‌کارۍ فعالیتونه چې د چاودېدونکو توکو او ککړو ځمکو له امله اغېزمنې شوې دي.",
      },
      "balkh-land-release-project": {
        title: "د بلخ د ځمکو د آزادولو پروژه",
        location: "بلخ ولایت",
        description:
          "د ټولنو، کرنې او سیمه‌ییز پرمختګ لپاره د ککړو ځمکو د خوندي آزادولو ملاتړ.",
      },
      "2025-community-clearance": {
        title: "د ټولنې د پاک‌کارۍ نوښت",
        location: "کندز ولایت",
        description:
          "د ماین‌پاکۍ هغه فعالیتونه چې د خطرونو کمولو او ځمکو ته د خوندي لاسرسي په موخه ترسره کېږي.",
      },
      "kandahar-land-clearance-project": {
        title: "په کندهار کې د ځمکو د پاکولو پروژه",
        location: "کندهار ولایت",
        description:
          "د بشري پاک‌کارۍ فعالیتونه چې ټولنو ته کرنیزو او استوګنیزو سیمو ته خوندي لاسرسی برابروي.",
      },
      "herat-community-safety-project": {
        title: "د هرات د ټولنې د خوندیتوب پروژه",
        location: "هرات ولایت",
        description:
          "د چاودېدونکو توکو د خطرونو کمولو فعالیتونه چې د ځمکو د ککړتیا له امله د اغېزمنو ټولنو ملاتړ کوي.",
      },
      "2024-explosive-hazard-reduction": {
        title: "د چاودېدونکو توکو د خطرونو کمولو پروژه",
        location: "لوګر ولایت",
        description:
          "بشري عملیات چې د چاودېدونکو توکو خطرونه کموي او د ټولنو لپاره خوندي چاپېریال رامنځته کوي.",
      },
      "2024-safe-access-project": {
        title: "خوندي لاسرسي او د ټولنې د ملاتړ پروژه",
        location: "پروان ولایت",
        description:
          "د ماین‌پاکۍ فعالیتونه چې خلکو ته ځمکو، سړکونو او اړینو خدمتونو ته خوندي لاسرسی برابروي.",
      },
      "helmand-clearance-operation": {
        title: "په هلمند کې د پاک‌کارۍ عملیات",
        location: "هلمند ولایت",
        description:
          "سیمه‌ییز بشري ماین‌پاکي عملیات چې د ځایي ټولنو لپاره د خطرونو د کمولو په موخه ترسره کېږي.",
      },
      "balkh-safe-land-project": {
        title: "د بلخ د خوندي ځمکو پروژه",
        location: "بلخ ولایت",
        description:
          "د ټولنو او سیمه‌ییز پرمختګ لپاره د ککړو ځمکو د خوندي آزادولو ملاتړ.",
      },
      "kabul-explosive-hazard-project": {
        title: "په کابل کې د چاودېدونکو توکو د خطرونو کمولو پروژه",
        location: "کابل ولایت",
        description:
          "بشري فعالیتونه چې د چاودېدونکو توکو خطرونه کموي او د اغېزمنو ټولنو خوندیتوب ښه کوي.",
      },
      "nangarhar-safe-communities-project": {
        title: "د ننګرهار د خوندي ټولنو پروژه",
        location: "ننګرهار ولایت",
        description:
          "د ماین‌پاکۍ فعالیتونه چې د ککړتیا له امله اغېزمنو ټولنو ته د خوندي تګ راتګ او لاسرسي ملاتړ کوي.",
      },
      "logar-humanitarian-clearance": {
        title: "د لوګر بشري پاک‌کاري",
        location: "لوګر ولایت",
        description:
          "د بشري ماین‌پاکۍ فعالیتونه چې په اغېزمنو ټولنو کې د چاودېدونکو توکو د خطرونو کمولو ته ځانګړي شوي دي.",
      },
      "parwan-mine-action-project": {
        title: "د پروان د ماین‌پاکۍ پروژه",
        location: "پروان ولایت",
        description:
          "د ماین‌پاکۍ عملیات چې د سیمه‌ییزو ټولنو د خوندي تګ راتګ، لاسرسي او ژوندانه ملاتړ کوي.",
      },
      "2022-community-safety-project": {
        title: "د ټولنې د خوندیتوب او پاک‌کارۍ پروژه",
        location: "میدان وردګ ولایت",
        description:
          "د پاک‌کارۍ او ټولنیز خوندیتوب فعالیتونه چې د چاودېدونکو توکو خطرونه کموي.",
      },
      "wardak-community-clearance": {
        title: "د وردګو د ټولنې د پاک‌کارۍ پروژه",
        location: "میدان وردګ ولایت",
        description:
          "د پاک‌کارۍ عملیات چې د چاودېدونکو توکو خطرونه کموي او د اغېزمنو ټولنو خوندیتوب ښه کوي.",
      },
      "paktiya-explosive-hazard-reduction": {
        title: "په پکتیا کې د چاودېدونکو توکو د خطرونو کمول",
        location: "پکتیا ولایت",
        description:
          "بشري فعالیتونه چې د چاودېدونکو توکو خطرونه کموي او ککړو سیمو ته خوندي لاسرسی برابروي.",
      },
      "2021-safe-land-project": {
        title: "د خوست د خوندي ځمکو پروژه",
        location: "خوست ولایت",
        description:
          "د ماین‌پاکۍ او د ککړو ځمکو د خوندي آزادولو له لارې د ټولنو ملاتړ.",
      },
    },
  },
};

/* ============================================================
   PROJECT CARD
============================================================ */

function ProjectCard({ project, index, language, direction, labels }) {
  const shouldReduceMotion = useReducedMotion();
  const [currentImage, setCurrentImage] = useState(0);

  const images = project.images?.length
    ? project.images
    : project.image
      ? [project.image]
      : [];

  const localizedProject = labels.projects[project.slug] || project;

  const title = localizedProject.title || project.title || "DAFA Project";
  const location = localizedProject.location || project.location;
  const description = localizedProject.description || project.description;

  const isRTL = direction === "rtl";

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
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 25 }}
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
        to={project.slug ? `/projects/${project.slug}` : "/projects"}
        aria-label={`${labels.explore}: ${title}`}
        className="
          group relative block h-[450px] overflow-hidden
          rounded-2xl border border-[#0B3D2E]/10
          bg-[#0B3D2E]
          shadow-[0_14px_35px_rgba(15,23,42,0.09)]
          transition-all duration-500
          hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(15,23,42,0.15)]
          focus:outline-none focus-visible:ring-2
          focus-visible:ring-[#F97316] focus-visible:ring-offset-2
          focus-visible:ring-offset-[#F7FBF8]
          sm:h-[480px] sm:rounded-3xl lg:h-[500px]
        "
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
              className={`
                absolute inset-0 h-full w-full object-cover
                transition-all duration-[1000ms] ease-out
                ${
                  imageIndex === currentImage
                    ? "scale-100 opacity-100 group-hover:scale-[1.055]"
                    : "scale-[1.03] opacity-0"
                }
              `}
            />
          ))
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-[#0B3D2E]">
            <span className="px-6 text-center text-sm font-semibold text-white/80">
              {labels.fallback}
            </span>
          </div>
        )}

        {/* OVERLAYS */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#031F18] via-[#0B3D2E]/30 to-black/5 opacity-95"
        />

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#031F18] via-[#031F18]/80 to-transparent"
        />

        {/* IMAGE INDICATORS */}
        {images.length > 1 && (
          <div
            aria-hidden="true"
            className={`absolute bottom-6 ${
              isRTL ? "left-6" : "right-6"
            } z-10 flex items-center gap-1.5`}
          >
            {images.map((_, imageIndex) => (
              <span
                key={imageIndex}
                className={`
                  h-[2px] rounded-full transition-all duration-500
                  ${
                    imageIndex === currentImage
                      ? "w-7 bg-[#F97316]"
                      : "w-3 bg-white/40"
                  }
                `}
              />
            ))}
          </div>
        )}

        {/* TOP INFORMATION */}
        <div className="absolute inset-x-5 top-5 z-10 flex items-start justify-between sm:inset-x-6 sm:top-6">
          <div className="text-3xl font-light leading-none tracking-[-0.05em] text-white/90 sm:text-4xl">
            {String(index + 1).padStart(2, "0")}
          </div>

          <span
            className="
              rounded-full border border-white/20
              bg-[#031F18]/45 px-3 py-1.5
              text-[9px] font-extrabold uppercase
              tracking-[0.16em] text-white backdrop-blur-md
            "
          >
            {project.status === "Ongoing" ? labels.ongoing : labels.completed}
          </span>
        </div>

        {/* PROJECT CONTENT */}
        <div
          className={`absolute bottom-0 left-0 right-0 z-10 p-5 sm:p-6 lg:p-7 ${
            isRTL ? "text-right" : "text-left"
          }`}
        >
          <div
            aria-hidden="true"
            className={`mb-4 h-[3px] w-8 rounded-full bg-[#F97316] transition-all duration-500 group-hover:w-14 ${
              isRTL ? "mr-0 ml-auto" : ""
            }`}
          />

          {/* METADATA */}
          <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white/60">
            {location && <span>{location}</span>}

            {project.year && (
              <>
                {location && (
                  <span aria-hidden="true" className="text-white/25">
                    /
                  </span>
                )}
                <span>{project.year}</span>
              </>
            )}
          </div>

          {/* TITLE */}
          <h3 className="max-w-[92%] text-xl font-extrabold leading-[1.35] tracking-[-0.025em] text-white sm:text-2xl">
            {title}
          </h3>

          {/* DESCRIPTION */}
          {description && (
            <p className="mt-3 max-w-[95%] line-clamp-3 text-xs leading-6 text-white/70 sm:text-sm sm:leading-7">
              {description}
            </p>
          )}

          {/* LINK LABEL */}
          <span
            className={`
              mt-5 inline-flex min-h-10 items-center gap-3
              border-b border-white/30 pb-1
              text-xs font-bold text-white
              transition-all duration-300
              group-hover:gap-4 group-hover:border-[#F97316]
              group-hover:text-[#F97316]
            `}
          >
            <span>{labels.explore}</span>
            <FaArrowRight
              aria-hidden="true"
              className={`text-[10px] transition-transform duration-300 group-hover:translate-x-1 ${
                isRTL ? "rotate-180 group-hover:-translate-x-1" : ""
              }`}
            />
          </span>
        </div>

        {/* HOVER BORDER */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0 rounded-2xl
            border border-white/0 transition-colors duration-500
            group-hover:border-white/20 sm:rounded-3xl
          "
        />
      </Link>
    </motion.article>
  );
}

/* ============================================================
   FEATURED PROJECTS
============================================================ */

export default function FeaturedProjects() {
  const shouldReduceMotion = useReducedMotion();
  const language = useWebsiteLanguage();

  const labels = translations[language] || translations.en;
  const direction = language === "en" ? "ltr" : "rtl";

  const localizedProjects = useMemo(() => projects, []);

  return (
    <section
      id="projects"
      aria-labelledby="projects-section-title"
      dir={direction}
      lang={language}
      className="relative overflow-hidden bg-[#F7FBF8] py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* HEADER */}
        <motion.div
          initial={{
            opacity: shouldReduceMotion ? 1 : 0,
            y: shouldReduceMotion ? 0 : 18,
          }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto mb-8 max-w-3xl text-center sm:mb-9 lg:mb-10"
        >
          <div className="mb-3 flex items-center justify-center gap-3">
            <span
              aria-hidden="true"
              className="h-[2px] w-8 rounded-full bg-[#F97316] sm:w-10"
            />

            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0B3D2E] sm:text-xs">
              {labels.eyebrow}
            </span>

            <span
              aria-hidden="true"
              className="h-[2px] w-8 rounded-full bg-[#F97316] sm:w-10"
            />
          </div>

          <h2
            id="projects-section-title"
            className="text-2xl font-extrabold leading-[1.35] tracking-[-0.04em] text-[#0F172A] sm:text-3xl lg:text-[2.7rem]"
          >
            {labels.heading}
            <span className="block text-[#0B3D2E]">{labels.headingAccent}</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
            {labels.description}
          </p>
        </motion.div>

        {/* PROJECT GRID */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {localizedProjects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              language={language}
              direction={direction}
              labels={labels}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
