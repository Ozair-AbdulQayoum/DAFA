import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";

/* ============================================================
   PROJECTS DATA — NO BACKEND API
============================================================ */

const projects = [
  {
    slug: "kandahar-humanitarian-demining-operations",
    images: [
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=85",
    ],
    location: "Kandahar Province",
    year: "2026",
    status: "Ongoing",
    translations: {
      en: {
        title: "Kandahar Humanitarian Demining Operations",
        description:
          "Professional demining operations supporting communities affected by landmines and explosive hazards.",
        location: "Kandahar Province",
      },
      fa: {
        title: "عملیات بشردوستانه ماین‌پاکی در کندهار",
        description:
          "عملیات مسلکی ماین‌پاکی برای حمایت از جوامعی که از ماین‌ها و مواد انفجاری متأثر شده‌اند.",
        location: "ولایت کندهار",
      },
      ps: {
        title: "په کندهار کې بشري ماین پاکولو عملیات",
        description:
          "د ماینونو او چاودېدونکو توکو له خطرونو څخه د اغېزمنو ټولنو د ملاتړ لپاره مسلکي ماین پاکولو عملیات.",
        location: "کندهار ولایت",
      },
    },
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
    status: "Ongoing",
    translations: {
      en: {
        title: "Nangarhar Explosive Risk Education",
        description:
          "Community-based awareness activities helping people recognize explosive hazards and adopt safer behaviors.",
        location: "Nangarhar Province",
      },
      fa: {
        title: "آموزش خطرات مواد انفجاری در ننگرهار",
        description:
          "فعالیت‌های آگاهی‌دهی اجتماعی برای کمک به مردم در شناسایی خطرات مواد انفجاری و اتخاذ رفتارهای مصون‌تر.",
        location: "ولایت ننگرهار",
      },
      ps: {
        title: "په ننګرهار کې د چاودېدونکو توکو د خطرونو پوهاوی",
        description:
          "د ټولنې د پوهاوي فعالیتونه چې خلکو سره د چاودېدونکو توکو د خطرونو په پېژندلو او خوندي چلند کې مرسته کوي.",
        location: "ننګرهار ولایت",
      },
    },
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
    status: "Ongoing",
    translations: {
      en: {
        title: "Herat Humanitarian Clearance Project",
        description:
          "Humanitarian clearance operations focused on reducing explosive hazards and improving safety for affected communities.",
        location: "Herat Province",
      },
      fa: {
        title: "پروژه بشردوستانه پاک‌سازی در هرات",
        description:
          "عملیات بشردوستانه پاک‌سازی با تمرکز بر کاهش خطرات مواد انفجاری و بهبود مصونیت جوامع آسیب‌دیده.",
        location: "ولایت هرات",
      },
      ps: {
        title: "په هرات کې د بشري پاکولو پروژه",
        description:
          "د چاودېدونکو توکو د خطرونو د کمولو او د اغېزمنو ټولنو د خوندیتوب د ښه کولو لپاره بشري پاکولو عملیات.",
        location: "هرات ولایت",
      },
    },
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
    status: "Completed",
    translations: {
      en: {
        title: "Community Protection Project",
        description:
          "Humanitarian mine action activities focused on reducing explosive hazards and strengthening community safety.",
        location: "Kabul Province",
      },
      fa: {
        title: "پروژه حفاظت از جوامع",
        description:
          "فعالیت‌های بشردوستانه ماین‌پاکی با هدف کاهش خطرات مواد انفجاری و تقویت مصونیت جوامع.",
        location: "ولایت کابل",
      },
      ps: {
        title: "د ټولنې د خوندیتوب پروژه",
        description:
          "د ماین پاکۍ بشري فعالیتونه چې د چاودېدونکو توکو د خطرونو کمولو او د ټولنې د خوندیتوب پیاوړتیا ته ځانګړي شوي دي.",
        location: "کابل ولایت",
      },
    },
  },
  {
    slug: "kabul-humanitarian-clearance-project",
    images: [
      "https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=85",
    ],
    location: "Kabul Province",
    year: "2025",
    status: "Completed",
    translations: {
      en: {
        title: "Kabul Humanitarian Clearance Project",
        description:
          "Clearing contaminated land and removing explosive hazards to restore safe access for communities.",
        location: "Kabul Province",
      },
      fa: {
        title: "پروژه بشردوستانه پاک‌سازی در کابل",
        description:
          "پاک‌سازی زمین‌های آلوده و حذف خطرات انفجاری برای فراهم‌سازی دسترسی مصون برای جوامع.",
        location: "ولایت کابل",
      },
      ps: {
        title: "په کابل کې د بشري پاکولو پروژه",
        description:
          "د ککړو ځمکو پاکول او د چاودېدونکو توکو د خطرونو لرې کول، ترڅو ټولنو ته خوندي لاسرسی برابر شي.",
        location: "کابل ولایت",
      },
    },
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
    status: "Completed",
    translations: {
      en: {
        title: "Nangarhar Community Clearance Project",
        description:
          "Clearance activities supporting communities affected by explosive hazards and contaminated land.",
        location: "Nangarhar Province",
      },
      fa: {
        title: "پروژه پاک‌سازی اجتماعی در ننگرهار",
        description:
          "فعالیت‌های پاک‌سازی برای حمایت از جوامع متأثر از خطرات انفجاری و زمین‌های آلوده.",
        location: "ولایت ننگرهار",
      },
      ps: {
        title: "په ننګرهار کې د ټولنې د پاکولو پروژه",
        description:
          "د هغو ټولنو د ملاتړ لپاره د پاکولو فعالیتونه چې د چاودېدونکو توکو او ککړو ځمکو له خطرونو اغېزمنې شوې دي.",
        location: "ننګرهار ولایت",
      },
    },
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
    status: "Completed",
    translations: {
      en: {
        title: "Balkh Land Release Project",
        description:
          "Supporting the safe release of contaminated land for communities, agriculture, and local development.",
        location: "Balkh Province",
      },
      fa: {
        title: "پروژه آزادسازی زمین در بلخ",
        description:
          "حمایت از آزادسازی مصون زمین‌های آلوده برای جوامع، زراعت و توسعه محلی.",
        location: "ولایت بلخ",
      },
      ps: {
        title: "په بلخ کې د ځمکو د خوشې کولو پروژه",
        description:
          "د ټولنو، کرنې او سیمه‌ییز پرمختګ لپاره د ککړو ځمکو د خوندي خوشې کولو ملاتړ.",
        location: "بلخ ولایت",
      },
    },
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
    status: "Completed",
    translations: {
      en: {
        title: "Community Clearance Initiative",
        description:
          "Community-focused mine clearance activities helping reduce risks and improve safe access to land.",
        location: "Kunduz Province",
      },
      fa: {
        title: "ابتکار پاک‌سازی اجتماعی",
        description:
          "فعالیت‌های ماین‌پاکی با تمرکز بر جامعه برای کاهش خطرات و بهبود دسترسی مصون به زمین.",
        location: "ولایت کندز",
      },
      ps: {
        title: "د ټولنې د پاکولو نوښت",
        description:
          "د ماین پاکۍ هغه فعالیتونه چې د خطرونو په کمولو او ځمکو ته د خوندي لاسرسي په ښه کولو کې مرسته کوي.",
        location: "کندز ولایت",
      },
    },
  },
  {
    slug: "kandahar-land-clearance-project",
    images: [
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?auto=format&fit=crop&w=1200&q=85",
    ],
    location: "Kandahar Province",
    year: "2024",
    status: "Completed",
    translations: {
      en: {
        title: "Kandahar Land Clearance Project",
        description:
          "Humanitarian clearance activities helping communities safely access agricultural and residential areas.",
        location: "Kandahar Province",
      },
      fa: {
        title: "پروژه پاک‌سازی زمین در کندهار",
        description:
          "فعالیت‌های بشردوستانه پاک‌سازی برای دسترسی مصون جوامع به زمین‌های زراعتی و مسکونی.",
        location: "ولایت کندهار",
      },
      ps: {
        title: "په کندهار کې د ځمکو پاکولو پروژه",
        description:
          "د ټولنو لپاره کرنیزو او استوګنیزو سیمو ته د خوندي لاسرسي په موخه بشري پاکولو فعالیتونه.",
        location: "کندهار ولایت",
      },
    },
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
    status: "Completed",
    translations: {
      en: {
        title: "Herat Community Safety Project",
        description:
          "Explosive hazard reduction activities supporting communities affected by land contamination.",
        location: "Herat Province",
      },
      fa: {
        title: "پروژه مصونیت اجتماعی در هرات",
        description:
          "فعالیت‌های کاهش خطرات مواد انفجاری برای حمایت از جوامع متأثر از آلودگی زمین.",
        location: "ولایت هرات",
      },
      ps: {
        title: "په هرات کې د ټولنې د خوندیتوب پروژه",
        description:
          "د ځمکو د ککړتیا له امله د اغېزمنو ټولنو د ملاتړ لپاره د چاودېدونکو توکو د خطرونو کمولو فعالیتونه.",
        location: "هرات ولایت",
      },
    },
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
    status: "Completed",
    translations: {
      en: {
        title: "Explosive Hazard Reduction Project",
        description:
          "Humanitarian operations addressing explosive hazards and supporting safer environments for communities.",
        location: "Logar Province",
      },
      fa: {
        title: "پروژه کاهش خطرات مواد انفجاری",
        description:
          "عملیات بشردوستانه برای رسیدگی به خطرات مواد انفجاری و ایجاد محیط مصون‌تر برای جوامع.",
        location: "ولایت لوگر",
      },
      ps: {
        title: "د چاودېدونکو توکو د خطرونو د کمولو پروژه",
        description:
          "بشري عملیات چې د چاودېدونکو توکو خطرونو ته رسېدنه کوي او د ټولنو لپاره خوندي چاپېریال برابروي.",
        location: "لوګر ولایت",
      },
    },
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
    status: "Completed",
    translations: {
      en: {
        title: "Safe Access & Community Support Project",
        description:
          "Mine action activities helping communities safely access land, roads, and essential services.",
        location: "Parwan Province",
      },
      fa: {
        title: "پروژه دسترسی مصون و حمایت از جوامع",
        description:
          "فعالیت‌های ماین‌پاکی برای کمک به دسترسی مصون جوامع به زمین، جاده‌ها و خدمات اساسی.",
        location: "ولایت پروان",
      },
      ps: {
        title: "خوندي لاسرسي او د ټولنې د ملاتړ پروژه",
        description:
          "د ماین پاکۍ فعالیتونه چې ټولنو سره ځمکو، سړکونو او اړینو خدمتونو ته په خوندي لاسرسي کې مرسته کوي.",
        location: "پروان ولایت",
      },
    },
  },
  {
    slug: "helmand-clearance-operation",
    images: [
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?auto=format&fit=crop&w=1200&q=85",
    ],
    location: "Helmand Province",
    year: "2023",
    status: "Completed",
    translations: {
      en: {
        title: "Helmand Clearance Operation",
        description:
          "Field-based humanitarian mine action operations designed to reduce risks to local communities.",
        location: "Helmand Province",
      },
      fa: {
        title: "عملیات پاک‌سازی در هلمند",
        description:
          "عملیات میدانی بشردوستانه ماین‌پاکی با هدف کاهش خطرات برای جوامع محلی.",
        location: "ولایت هلمند",
      },
      ps: {
        title: "په هلمند کې د پاکولو عملیات",
        description:
          "د سیمه‌ییزو ټولنو لپاره د خطرونو کمولو په موخه بشري او ساحوي ماین پاکولو عملیات.",
        location: "هلمند ولایت",
      },
    },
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
    status: "Completed",
    translations: {
      en: {
        title: "Balkh Safe Land Project",
        description:
          "Supporting the safe release of contaminated land for communities and local development.",
        location: "Balkh Province",
      },
      fa: {
        title: "پروژه زمین مصون در بلخ",
        description:
          "حمایت از آزادسازی مصون زمین‌های آلوده برای جوامع و توسعه محلی.",
        location: "ولایت بلخ",
      },
      ps: {
        title: "په بلخ کې د خوندي ځمکې پروژه",
        description:
          "د ټولنو او سیمه‌ییز پرمختګ لپاره د ککړو ځمکو د خوندي خوشې کولو ملاتړ.",
        location: "بلخ ولایت",
      },
    },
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
    status: "Completed",
    translations: {
      en: {
        title: "Kabul Explosive Hazard Reduction Project",
        description:
          "Humanitarian activities reducing explosive risks and improving safety for affected communities.",
        location: "Kabul Province",
      },
      fa: {
        title: "پروژه کاهش خطرات انفجاری در کابل",
        description:
          "فعالیت‌های بشردوستانه برای کاهش خطرات انفجاری و بهبود مصونیت جوامع آسیب‌دیده.",
        location: "ولایت کابل",
      },
      ps: {
        title: "په کابل کې د چاودېدونکو توکو د خطرونو د کمولو پروژه",
        description:
          "بشري فعالیتونه چې د چاودېدونکو توکو خطرونه کموي او د اغېزمنو ټولنو خوندیتوب ښه کوي.",
        location: "کابل ولایت",
      },
    },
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
    status: "Completed",
    translations: {
      en: {
        title: "Nangarhar Safe Communities Project",
        description:
          "Mine action activities supporting safer movement and access for communities affected by contamination.",
        location: "Nangarhar Province",
      },
      fa: {
        title: "پروژه جوامع مصون در ننگرهار",
        description:
          "فعالیت‌های ماین‌پاکی برای حمایت از رفت‌وآمد و دسترسی مصون جوامع متأثر از آلودگی.",
        location: "ولایت ننگرهار",
      },
      ps: {
        title: "په ننګرهار کې د خوندي ټولنو پروژه",
        description:
          "د ککړتیا له امله د اغېزمنو ټولنو لپاره د خوندي تګ راتګ او لاسرسي د ملاتړ په موخه د ماین پاکۍ فعالیتونه.",
        location: "ننګرهار ولایت",
      },
    },
  },
  {
    slug: "logar-humanitarian-clearance",
    images: [
      "https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=85",
    ],
    location: "Logar Province",
    year: "2022",
    status: "Completed",
    translations: {
      en: {
        title: "Logar Humanitarian Clearance",
        description:
          "Humanitarian mine clearance activities focused on reducing explosive risks in affected communities.",
        location: "Logar Province",
      },
      fa: {
        title: "پاک‌سازی بشردوستانه در لوگر",
        description:
          "فعالیت‌های بشردوستانه ماین‌پاکی با تمرکز بر کاهش خطرات انفجاری در جوامع آسیب‌دیده.",
        location: "ولایت لوگر",
      },
      ps: {
        title: "په لوګر کې بشري پاکول",
        description:
          "بشري ماین پاکولو فعالیتونه چې په اغېزمنو ټولنو کې د چاودېدونکو توکو د خطرونو کمولو ته ځانګړي شوي دي.",
        location: "لوګر ولایت",
      },
    },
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
    status: "Completed",
    translations: {
      en: {
        title: "Parwan Mine Action Project",
        description:
          "Mine action operations supporting safer movement, access, and livelihoods for local communities.",
        location: "Parwan Province",
      },
      fa: {
        title: "پروژه ماین‌پاکی در پروان",
        description:
          "عملیات ماین‌پاکی برای حمایت از رفت‌وآمد مصون، دسترسی و معیشت جوامع محلی.",
        location: "ولایت پروان",
      },
      ps: {
        title: "په پروان کې د ماین پاکۍ پروژه",
        description:
          "د سیمه‌ییزو ټولنو د خوندي تګ راتګ، لاسرسي او ژوند د ملاتړ لپاره د ماین پاکۍ عملیات.",
        location: "پروان ولایت",
      },
    },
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
    status: "Completed",
    translations: {
      en: {
        title: "Community Safety & Clearance Project",
        description:
          "Clearance and community safety activities designed to reduce risks from explosive hazards.",
        location: "Wardak Province",
      },
      fa: {
        title: "پروژه مصونیت و پاک‌سازی اجتماعی",
        description:
          "فعالیت‌های پاک‌سازی و مصونیت اجتماعی برای کاهش خطرات ناشی از مواد انفجاری.",
        location: "ولایت وردک",
      },
      ps: {
        title: "د ټولنې د خوندیتوب او پاکولو پروژه",
        description:
          "د چاودېدونکو توکو له خطرونو څخه د خطرونو کمولو لپاره د پاکولو او ټولنیز خوندیتوب فعالیتونه.",
        location: "وردګ ولایت",
      },
    },
  },
  {
    slug: "wardak-community-clearance",
    images: [
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=85",
    ],
    location: "Wardak Province",
    year: "2021",
    status: "Completed",
    translations: {
      en: {
        title: "Wardak Community Clearance Project",
        description:
          "Clearance operations helping reduce explosive hazards and improve safety for affected communities.",
        location: "Wardak Province",
      },
      fa: {
        title: "پروژه پاک‌سازی اجتماعی در وردک",
        description:
          "عملیات پاک‌سازی برای کاهش خطرات مواد انفجاری و بهبود مصونیت جوامع آسیب‌دیده.",
        location: "ولایت وردک",
      },
      ps: {
        title: "په وردګو کې د ټولنې د پاکولو پروژه",
        description:
          "د چاودېدونکو توکو د خطرونو د کمولو او د اغېزمنو ټولنو د خوندیتوب د ښه کولو لپاره د پاکولو عملیات.",
        location: "وردګ ولایت",
      },
    },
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
    status: "Completed",
    translations: {
      en: {
        title: "Paktiya Explosive Hazard Reduction",
        description:
          "Humanitarian activities addressing explosive hazards and supporting safer access to contaminated areas.",
        location: "Paktiya Province",
      },
      fa: {
        title: "پروژه کاهش خطرات انفجاری در پکتیا",
        description:
          "فعالیت‌های بشردوستانه برای رسیدگی به خطرات انفجاری و حمایت از دسترسی مصون به مناطق آلوده.",
        location: "ولایت پکتیا",
      },
      ps: {
        title: "په پکتیا کې د چاودېدونکو توکو د خطرونو کمول",
        description:
          "بشري فعالیتونه چې د چاودېدونکو توکو خطرونو ته رسېدنه کوي او ککړو سیمو ته د خوندي لاسرسي ملاتړ کوي.",
        location: "پکتیا ولایت",
      },
    },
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
    status: "Completed",
    translations: {
      en: {
        title: "Khost Safe Land Project",
        description:
          "Supporting communities through mine clearance and the safe release of contaminated land.",
        location: "Khost Province",
      },
      fa: {
        title: "پروژه زمین مصون در خوست",
        description:
          "حمایت از جوامع از طریق ماین‌پاکی و آزادسازی مصون زمین‌های آلوده.",
        location: "ولایت خوست",
      },
      ps: {
        title: "په خوست کې د خوندي ځمکې پروژه",
        description:
          "د ماین پاکۍ او د ککړو ځمکو د خوندي خوشې کولو له لارې د ټولنو ملاتړ.",
        location: "خوست ولایت",
      },
    },
  },
];

/* ============================================================
   TRANSLATIONS
============================================================ */

const translations = {
  en: {
    eyebrow: "Our Projects",
    titleFirst: "Turning Humanitarian Action Into",
    titleSecond: "Measurable Impact",
    description:
      "Explore DAFA projects helping reduce explosive hazards, protect communities, and create safer futures across Afghanistan.",
    category: "Humanitarian Mine Action",
    ongoing: "Ongoing",
    completed: "Completed",
    location: "Location",
    year: "Year",
    explore: "Explore Project",
    viewAll: "View All Projects",
    emptyTitle: "No Ongoing Projects",
    emptyDescription: "There are currently no ongoing projects.",
    fallback: "DAFA Humanitarian Mine Action",
  },
  fa: {
    eyebrow: "پروژه‌های ما",
    titleFirst: "تبدیل اقدامات بشردوستانه به",
    titleSecond: "تأثیرات قابل اندازه‌گیری",
    description:
      "با پروژه‌های دافا آشنا شوید که به کاهش خطرات مواد انفجاری، حفاظت از جوامع و ایجاد آینده‌ای مصون‌تر در سراسر افغانستان کمک می‌کنند.",
    category: "فعالیت‌های بشردوستانه ماین‌پاکی",
    ongoing: "جریان دارد",
    completed: "تکمیل شده",
    location: "موقعیت",
    year: "سال",
    explore: "مشاهده پروژه",
    viewAll: "مشاهده همه پروژه‌ها",
    emptyTitle: "پروژه جاری وجود ندارد",
    emptyDescription: "در حال حاضر هیچ پروژه جاری ثبت نشده است.",
    fallback: "فعالیت‌های بشردوستانه ماین‌پاکی دافا",
  },
  ps: {
    eyebrow: "زموږ پروژې",
    titleFirst: "بشري فعالیتونه په",
    titleSecond: "د اندازه کولو وړ اغېز بدلول",
    description:
      "د دافا هغه پروژې وګورئ چې د چاودېدونکو توکو د خطرونو په کمولو، د ټولنو په ساتنه او په ټول افغانستان کې د خوندي راتلونکي په جوړولو کې مرسته کوي.",
    category: "بشري ماین پاکي",
    ongoing: "روانه",
    completed: "بشپړه شوې",
    location: "ځای",
    year: "کال",
    explore: "پروژه وګورئ",
    viewAll: "ټولې پروژې وګورئ",
    emptyTitle: "اوس مهال روانې پروژې نشته",
    emptyDescription: "اوس مهال هېڅ روانه پروژه نشته.",
    fallback: "د دافا بشري ماین پاکي",
  },
};

/* ============================================================
   LANGUAGE HOOK — CONNECTED TO NAVBAR
============================================================ */

function useProjectsLanguage() {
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

/* ============================================================
   PROJECT CARD
============================================================ */

function ProjectCard({
  project,
  index,
  shouldReduceMotion,
  language,
  t,
  isRTL,
}) {
  const [currentImage, setCurrentImage] = useState(0);

  const images = project.images || [];
  const content =
    project.translations?.[language] || project.translations?.en || {};

  const title = content.title || "DAFA Project";
  const description = content.description || "";
  const location = content.location || project.location;

  useEffect(() => {
    setCurrentImage(0);

    if (shouldReduceMotion || images.length <= 1) return;

    const interval = window.setInterval(() => {
      setCurrentImage((previous) => (previous + 1) % images.length);
    }, 4000);

    return () => window.clearInterval(interval);
  }, [shouldReduceMotion, images.length, project.slug]);

  const status =
    project.status?.toLowerCase() === "ongoing" ? t.ongoing : t.completed;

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
        aria-label={`${t.explore}: ${title}`}
        className="relative block h-[450px] overflow-hidden rounded-2xl border border-[#0B3D2E]/10 bg-[#0B3D2E] shadow-[0_14px_35px_rgba(15,23,42,0.09)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(15,23,42,0.15)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7FBF8] sm:h-[480px] sm:rounded-3xl lg:h-[500px]"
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
              {t.fallback}
            </span>
          </div>
        )}

        {/* IMAGE OVERLAYS */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#031F18] via-[#0B3D2E]/30 to-black/5 opacity-95" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#031F18] via-[#031F18]/80 to-transparent" />

        {/* SLIDER INDICATORS */}
        {images.length > 1 && (
          <div
            aria-hidden="true"
            className={`absolute bottom-6 z-10 flex items-center gap-1.5 ${
              isRTL ? "left-6" : "right-6"
            }`}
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
            {status}
          </span>
        </div>

        {/* PROJECT CONTENT */}
        <div
          className={`absolute bottom-0 left-0 right-0 z-10 p-5 sm:p-6 lg:p-7 ${
            isRTL ? "text-right" : "text-left"
          }`}
        >
          <div
            className={`mb-4 h-[3px] w-8 rounded-full bg-[#F97316] transition-all duration-500 group-hover:w-14 ${
              isRTL ? "mr-0 ml-auto" : ""
            }`}
          />

          <p className="mb-2 text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#A7F3D0]">
            {t.category}
          </p>

          <h3 className="max-w-[96%] text-xl font-extrabold leading-[1.25] tracking-[-0.025em] text-white sm:text-2xl">
            {title}
          </h3>

          {/* METADATA */}
          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-white/10 py-3">
            {location && (
              <ProjectMeta
                icon={<FaMapMarkerAlt />}
                label={t.location}
                value={location}
                isRTL={isRTL}
              />
            )}

            {project.year && (
              <ProjectMeta
                icon={<FaCalendarAlt />}
                label={t.year}
                value={project.year}
                isRTL={isRTL}
              />
            )}
          </div>

          {/* DESCRIPTION */}
          {description && (
            <p className="mt-3 line-clamp-2 max-w-[95%] text-xs leading-6 text-white/70 sm:text-sm">
              {description}
            </p>
          )}

          {/* EXPLORE PROJECT */}
          <span className="mt-4 inline-flex min-h-10 items-center gap-3 border-b border-white/30 pb-1 text-xs font-bold text-white transition-all duration-300 group-hover:gap-4 group-hover:border-[#F97316] group-hover:text-[#F97316]">
            <span>{t.explore}</span>
            <FaArrowRight
              className={`text-[10px] transition-transform duration-300 group-hover:translate-x-1 ${
                isRTL ? "rotate-180 group-hover:-translate-x-1" : ""
              }`}
            />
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

function ProjectMeta({ icon, label, value, isRTL }) {
  return (
    <div className="min-w-0">
      <div
        className={`flex items-center gap-1.5 ${
          isRTL ? "flex-row-reverse justify-end" : ""
        }`}
      >
        <span className="text-[9px] text-[#A7F3D0]">{icon}</span>
        <span className="text-[8px] font-bold uppercase tracking-[0.12em] text-white/45">
          {label}
        </span>
      </div>

      <p
        className={`mt-1 truncate text-[10px] font-semibold text-white/75 ${
          isRTL ? "text-right" : "text-left"
        }`}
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
  const language = useProjectsLanguage();

  const t = translations[language] || translations.en;
  const isRTL = language === "fa" || language === "ps";

  // Show only the first 3 ongoing projects.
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
      dir={isRTL ? "rtl" : "ltr"}
      lang={language}
      className="relative overflow-hidden bg-[#F7FBF8] py-10 sm:py-12 lg:py-14"
      style={{
        fontFamily: isRTL
          ? "'Noto Naskh Arabic', serif"
          : "Poppins, sans-serif",
      }}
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
              {t.eyebrow}
            </span>

            <span className="h-[2px] w-8 rounded-full bg-[#F97316] sm:w-10" />
          </div>

          {/* CLEAN TITLE — NO COLORED BACKGROUND */}
          <h2
            id="projects-section-title"
            className="text-2xl font-extrabold leading-[1.3] tracking-[-0.035em] text-[#0F172A] sm:text-3xl lg:text-[2.7rem]"
          >
            {t.titleFirst}
            <span className="block text-[#0B3D2E]">{t.titleSecond}</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            {t.description}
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
                language={language}
                t={t}
                isRTL={isRTL}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center">
            <h3 className="text-xl font-bold text-[#0B3D2E]">{t.emptyTitle}</h3>

            <p className="mt-2 text-sm text-slate-500">{t.emptyDescription}</p>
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
            <span>{t.viewAll}</span>

            <FaArrowRight
              className={`text-xs transition-transform duration-300 group-hover:translate-x-1 ${
                isRTL ? "rotate-180 group-hover:-translate-x-1" : ""
              }`}
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
