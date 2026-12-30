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
// LANGUAGE HELPERS
// ============================================================

const getLanguage = () => {
  const saved =
    localStorage.getItem("language") || document.documentElement.lang || "en";

  const value = saved.toLowerCase();

  if (value.startsWith("fa") || value === "dari" || value === "dr") {
    return "fa";
  }

  if (value.startsWith("ps") || value === "pashto" || value === "pas") {
    return "ps";
  }

  return "en";
};

const translations = {
  en: {
    back: "Back to Projects",
    notFound: "Project Not Found",
    notFoundText:
      "The project you are looking for does not exist or may have been moved.",
    projectOverview: "Project Overview",
    aboutProject: "About the Project",
    projectInformation: "Project Information",
    location: "Location",
    startDate: "Start Date",
    endDate: "End Date",
    status: "Status",
    completed: "Completed",
    ongoing: "Ongoing",
    timeline: "Project Timeline",
    projectDuration: "Project Duration",
    complete: "Complete",
    daysRemaining: "days remaining",
    projectCompleted: "Project completed",
    projectTeam: "Project Team",
    peopleBehind: "People Behind the Project",
    totalTeam: "Total Team",
    fieldStaff: "Field Staff",
    supervisors: "Supervisors",
    technicalStaff: "Technical Staff",
    fieldDocumentation: "Field Documentation",
    projectInField: "Project in the Field",
    fieldImage: "Field Image",
    previousImage: "Previous field image",
    nextImage: "Next field image",
    showImage: "Show field image",
    objectives: "Project Objectives",
    objectivesTitle: "What We Aim to Achieve",
    activities: "Project Activities",
    activitiesTitle: "What the Project Includes",
    activitiesText:
      "The project follows a structured humanitarian mine-action process focused on safety, quality, and protection of affected communities.",
    impact: "Project Impact",
    impactTitle: "Making Communities Safer",
    viewAll: "View All Projects",
    notSpecified: "Not specified",
    organization: "Implementing Organization",
    donor: "Donor",
    organizationName: "Demining Agency for Afghanistan",
    donorName: "International Humanitarian Donor",
  },

  fa: {
    back: "بازگشت به پروژه‌ها",
    notFound: "پروژه پیدا نشد",
    notFoundText:
      "پروژه‌ای که به دنبال آن هستید وجود ندارد یا ممکن است انتقال داده شده باشد.",
    projectOverview: "مروری بر پروژه",
    aboutProject: "درباره پروژه",
    projectInformation: "معلومات پروژه",
    location: "موقعیت",
    startDate: "تاریخ آغاز",
    endDate: "تاریخ پایان",
    status: "وضعیت",
    completed: "تکمیل‌شده",
    ongoing: "در حال اجرا",
    timeline: "زمان‌بندی پروژه",
    projectDuration: "مدت پروژه",
    complete: "تکمیل",
    daysRemaining: "روز باقی‌مانده",
    projectCompleted: "پروژه تکمیل شده است",
    projectTeam: "تیم پروژه",
    peopleBehind: "تیم اجرایی پروژه",
    totalTeam: "مجموع اعضای تیم",
    fieldStaff: "کارمندان ساحوی",
    supervisors: "سرپرستان",
    technicalStaff: "کارمندان تخنیکی",
    fieldDocumentation: "مستندسازی ساحوی",
    projectInField: "فعالیت‌های پروژه در ساحه",
    fieldImage: "تصویر ساحوی",
    previousImage: "تصویر قبلی",
    nextImage: "تصویر بعدی",
    showImage: "نمایش تصویر ساحوی",
    objectives: "اهداف پروژه",
    objectivesTitle: "اهداف مورد نظر ما",
    activities: "فعالیت‌های پروژه",
    activitiesTitle: "فعالیت‌های شامل پروژه",
    activitiesText:
      "این پروژه بر اساس یک روند منظم اقدامات بشردوستانه ماین‌پاکی اجرا می‌شود که بر مصونیت، کیفیت و حفاظت از جوامع آسیب‌دیده تمرکز دارد.",
    impact: "تأثیر پروژه",
    impactTitle: "ایجاد جوامع مصون‌تر",
    viewAll: "مشاهده تمام پروژه‌ها",
    notSpecified: "مشخص نشده",
    organization: "سازمان تطبیق‌کننده",
    donor: "تمویل‌کننده",
    organizationName: "مؤسسه ماین‌پاکی برای افغانستان",
    donorName: "تمویل‌کننده بین‌المللی امور بشردوستانه",
  },

  ps: {
    back: "پروژو ته بېرته ستنېدل",
    notFound: "پروژه ونه موندل شوه",
    notFoundText:
      "هغه پروژه چې تاسو یې لټوئ شتون نه لري یا ښايي بل ځای ته لېږدول شوې وي.",
    projectOverview: "د پروژې لنډه کتنه",
    aboutProject: "د پروژې په اړه",
    projectInformation: "د پروژې معلومات",
    location: "ځای",
    startDate: "د پیل نېټه",
    endDate: "د پای نېټه",
    status: "حالت",
    completed: "بشپړه شوې",
    ongoing: "روانه",
    timeline: "د پروژې مهال‌وېش",
    projectDuration: "د پروژې موده",
    complete: "بشپړ",
    daysRemaining: "ورځې پاتې دي",
    projectCompleted: "پروژه بشپړه شوې ده",
    projectTeam: "د پروژې ټیم",
    peopleBehind: "د پروژې کاري ټیم",
    totalTeam: "د ټیم ټول غړي",
    fieldStaff: "ساحوي کارکوونکي",
    supervisors: "څارونکي",
    technicalStaff: "تخنیکي کارکوونکي",
    fieldDocumentation: "ساحوي مستندسازي",
    projectInField: "په ساحه کې د پروژې فعالیتونه",
    fieldImage: "ساحوي انځور",
    previousImage: "مخکینی انځور",
    nextImage: "راتلونکی انځور",
    showImage: "ساحوي انځور ښکاره کول",
    objectives: "د پروژې موخې",
    objectivesTitle: "زموږ موخې",
    activities: "د پروژې فعالیتونه",
    activitiesTitle: "د پروژې مهم فعالیتونه",
    activitiesText:
      "دا پروژه د بشري ماین‌پاکۍ د منظم بهیر له مخې ترسره کېږي چې پر خوندیتوب، کیفیت او د اغېزمنو ټولنو پر ساتنه تمرکز لري.",
    impact: "د پروژې اغېز",
    impactTitle: "د خوندي ټولنو رامنځته کول",
    viewAll: "ټولې پروژې وګورئ",
    notSpecified: "نه دی مشخص شوی",
    organization: "پلي کوونکې اداره",
    donor: "تمویل کوونکی",
    organizationName: "د افغانستان د ماین پاکۍ مؤسسه",
    donorName: "نړیوال بشري تمویل‌کوونکی",
  },
};

// ============================================================
// PROJECT DATA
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
      {
        image: "/images/projects/kabul/field-4.jpg",
        title: "Land Release",
      },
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
      {
        image: "/images/projects/herat/field-4.jpg",
        title: "Field Team",
      },
      {
        image: "/images/projects/herat/field-5.jpg",
        title: "Land Release",
      },
    ],
  },
];

// ============================================================
// PROJECT CONTENT TRANSLATIONS
// ============================================================

const projectTranslations = {
  fa: {
    "kabul-humanitarian-clearance-project": {
      name: "پروژه بشردوستانه پاک‌سازی ماین در کابل",
      location: "ولایت کابل، افغانستان",
      description:
        "پروژه بشردوستانه پاک‌سازی ماین در کابل با هدف کاهش خطرات ناشی از ماین‌ها و بقایای مواد منفجره جنگ در جوامع آسیب‌دیده ولایت کابل اجرا شد.",
      details:
        "این پروژه از طریق فعالیت‌های بشردوستانه ماین‌پاکی، شناسایی مناطق آلوده، پاک‌سازی مصون خطرات انفجاری و آزادسازی زمین برای استفاده مردم را حمایت کرد. تمام فعالیت‌ها با تمرکز بر مصونیت، کیفیت و حفاظت از افراد ملکی انجام شد.",
      impact:
        "این پروژه با کاهش خطرات مواد منفجره و فراهم‌سازی زمینه استفاده مصون از زمین‌های آزادشده، به ایجاد جوامع مصون‌تر کمک کرد.",
      objectives: [
        "کاهش خطرات ناشی از ماین‌ها و بقایای مواد منفجره جنگ.",
        "پاک‌سازی زمین‌های آلوده و آماده‌سازی آن‌ها برای استفاده مصون مردم.",
        "فراهم‌سازی دسترسی مصون‌تر به خانه‌ها، زمین‌های زراعتی، سرک‌ها و ساحات عمومی.",
        "کمک به ایجاد جوامع مصون‌تر و مقاوم‌تر.",
      ],
      activities: [
        [
          "سروی و ارزیابی",
          "سروی و ارزیابی ساحاتی که احتمال آلودگی آن‌ها به مواد منفجره وجود دارد.",
        ],
        [
          "ماین‌پاکی دستی",
          "عملیات کنترول‌شده پاک‌سازی توسط تیم‌های آموزش‌دیده ماین‌پاکی بشردوستانه.",
        ],
        [
          "شناسایی و علامت‌گذاری خطرات",
          "شناسایی و علامت‌گذاری ساحات خطرناک برای حفاظت از مردم و راهنمایی عملیات پاک‌سازی.",
        ],
        [
          "نظارت بر کیفیت و مصونیت",
          "نظارت دوامدار بر مصونیت و تضمین کیفیت در جریان فعالیت‌های ساحوی.",
        ],
        [
          "مشارکت جامعه",
          "همکاری با جوامع محلی برای بهبود ارتباطات، آگاهی‌دهی و هماهنگی پروژه.",
        ],
        [
          "تأیید و آزادسازی زمین",
          "تأیید نهایی ساحات پاک‌سازی‌شده پیش از آزادسازی مصون زمین برای استفاده مردم.",
        ],
      ],
      gallery: [
        "ارزیابی ساحوی",
        "عملیات ماین‌پاکی",
        "مشارکت جامعه",
        "آزادسازی زمین",
        "فعالیت‌های بشردوستانه ساحوی",
      ],
    },

    "kandahar-humanitarian-demining-operations": {
      name: "عملیات بشردوستانه ماین‌پاکی در کندهار",
      location: "ولایت کندهار، افغانستان",
      description:
        "عملیات حرفه‌ای بشردوستانه ماین‌پاکی برای حمایت از جوامعی که در ولایت کندهار از ماین‌ها و خطرات انفجاری آسیب دیده‌اند.",
      details:
        "این پروژه بر شناسایی و پاک‌سازی ساحات آلوده تمرکز دارد و از طریق آزادسازی مصون زمین، کاهش خطرات و همکاری با جوامع محلی از مردم آسیب‌دیده حمایت می‌کند.",
      impact:
        "این پروژه به کاهش خطرات انفجاری و ایجاد شرایط مصون‌تر برای جوامع کمک می‌کند و زمینه استفاده دوباره و مصون از زمین‌های آسیب‌دیده را فراهم می‌سازد.",
      objectives: [
        "کاهش خطرات مواد منفجره برای جوامع آسیب‌دیده.",
        "آزادسازی زمین‌های آلوده برای استفاده مصون مردم.",
        "بهبود دسترسی مصون به خانه‌ها، سرک‌ها و زمین‌های زراعتی.",
        "تقویت مصونیت و آگاهی جوامع محلی.",
      ],
      activities: [
        [
          "سروی غیرتخنیکی",
          "جمع‌آوری و ارزیابی معلومات درباره ساحات مشکوک به آلودگی.",
        ],
        ["سروی تخنیکی", "بررسی دقیق ساحات مشکوک پیش از آغاز عملیات پاک‌سازی."],
        [
          "ماین‌پاکی دستی",
          "پاک‌سازی بشردوستانه ماین توسط تیم‌های آموزش‌دیده و مسلکی.",
        ],
        [
          "مشارکت جامعه",
          "هماهنگی و ارتباط با جوامع در تمام مراحل تطبیق پروژه.",
        ],
        [
          "تضمین کیفیت",
          "نظارت بر عملیات برای حفظ مصونیت و معیارهای ماین‌پاکی بشردوستانه.",
        ],
        ["آزادسازی زمین", "تأیید و بازگرداندن زمین مصون به جوامع محلی."],
      ],
      gallery: [
        "عملیات ساحوی",
        "تیم ماین‌پاکی",
        "مصونیت جامعه",
        "عملیات پاک‌سازی",
        "ارزیابی ساحوی",
      ],
    },

    "nangarhar-explosive-risk-education": {
      name: "آموزش خطرات مواد منفجره در ننگرهار",
      location: "ولایت ننگرهار، افغانستان",
      description:
        "فعالیت‌های آموزش خطرات مواد منفجره در سطح جامعه که به مردم کمک می‌کند خطرات انفجاری را شناسایی کرده و رفتارهای مصون‌تری را در جوامع آسیب‌دیده ولایت ننگرهار اتخاذ کنند.",
      details:
        "این پروژه جلسات آموزشی، فعالیت‌های آگاهی‌دهی و پیام‌های مصونیتی را برای کمک به کودکان، خانواده‌ها و جوامع آسیب‌پذیر ارائه می‌کند تا خطرات ماین‌ها و بقایای مواد منفجره جنگ را بهتر درک کنند.",
      impact:
        "این پروژه با افزایش آگاهی درباره خطرات مواد منفجره و تشویق مردم به رفتارهای مصون‌تر، به ایجاد جوامع امن‌تر کمک می‌کند.",
      objectives: [
        "افزایش آگاهی جوامع درباره خطرات مواد منفجره.",
        "تشویق رفتارهای مصون‌تر در میان جوامع آسیب‌دیده.",
        "کاهش خطر رویدادهای ناشی از مواد منفجره.",
        "حمایت از جوامع از طریق آموزش قابل دسترس مصونیتی.",
      ],
      activities: [
        [
          "جلسات آموزش خطرات",
          "برگزاری جلسات منظم آموزش خطرات مواد منفجره برای جوامع آسیب‌دیده.",
        ],
        [
          "آگاهی‌دهی جامعه",
          "فعالیت‌های آگاهی‌دهی برای انتقال پیام‌های مهم مصونیتی.",
        ],
        [
          "آگاهی‌دهی در مکاتب",
          "فعالیت‌های آموزشی مصونیتی برای کودکان و جوانان در مناطق آسیب‌دیده.",
        ],
        [
          "مشارکت جامعه",
          "ارتباط مستقیم با اعضای جامعه برای شناسایی نگرانی‌ها و بهبود پیام‌رسانی مصونیتی.",
        ],
        [
          "پیام‌های مصونیتی",
          "توزیع پیام‌های واضح و کاربردی درباره خطرات مواد منفجره و رفتار مصون.",
        ],
        [
          "نظارت و گزارش‌دهی",
          "نظارت بر فعالیت‌های پروژه و ثبت نتایج آموزش و آگاهی‌دهی جامعه.",
        ],
      ],
      gallery: [
        "آموزش جامعه",
        "جلسه آموزش خطرات",
        "آگاهی‌دهی جامعه",
        "فعالیت‌های ساحوی",
      ],
    },

    "herat-clearance-project": {
      name: "پروژه بشردوستانه پاک‌سازی ماین در هرات",
      location: "ولایت هرات، افغانستان",
      description:
        "عملیات بشردوستانه پاک‌سازی با تمرکز بر کاهش خطرات انفجاری و بهبود مصونیت جوامع آسیب‌دیده در ولایت هرات.",
      details:
        "این پروژه سروی، پاک‌سازی، مشارکت جامعه، تضمین کیفیت و آزادسازی زمین را با هم ترکیب می‌کند تا خطرات انفجاری کاهش یافته و دسترسی مصون به زمین و ساحات ضروری جامعه فراهم شود.",
      impact:
        "این پروژه با کاهش خطرات انفجاری و حمایت از استفاده مصون زمین‌های آسیب‌دیده، به ایجاد جوامع مصون‌تر کمک می‌کند.",
      objectives: [
        "شناسایی و کاهش خطرات مواد منفجره.",
        "پاک‌سازی ساحات آلوده و آزادسازی زمین‌های مصون.",
        "بهبود دسترسی جوامع به زمین و ساحات ضروری.",
        "تقویت مصونیت و حفاظت از جوامع آسیب‌دیده.",
      ],
      activities: [
        [
          "عملیات سروی",
          "ارزیابی ساحات مشکوک برای تعیین موجودیت و میزان خطرات انفجاری.",
        ],
        [
          "سروی تخنیکی",
          "بررسی دقیق ساحوی برای برنامه‌ریزی مصون و مؤثر عملیات پاک‌سازی.",
        ],
        [
          "عملیات پاک‌سازی",
          "پاک‌سازی بشردوستانه توسط تیم‌های آموزش‌دیده و واجد شرایط.",
        ],
        ["ارتباط با جامعه", "ارتباط و هماهنگی با جوامع در جریان تطبیق پروژه."],
        ["کنترول کیفیت", "نظارت دوامدار و کنترول کیفیت برای تطبیق مصون پروژه."],
        [
          "آزادسازی زمین",
          "تأیید و آزادسازی زمین پس از تکمیل فعالیت‌های پاک‌سازی.",
        ],
      ],
      gallery: [
        "عملیات سروی",
        "فعالیت‌های پاک‌سازی",
        "مشارکت جامعه",
        "تیم ساحوی",
        "آزادسازی زمین",
      ],
    },
  },

  ps: {
    "kabul-humanitarian-clearance-project": {
      name: "په کابل کې د بشري ماین‌پاکۍ پروژه",
      location: "کابل ولایت، افغانستان",
      description:
        "د کابل د بشري ماین‌پاکۍ پروژه په کابل ولایت کې د ماینونو او د جګړې د چاودېدونکو پاتې شونو له امله د رامنځته کېدونکو خطرونو د کمولو لپاره جوړه شوې وه.",
      details:
        "دې پروژې د بشري ماین‌پاکۍ د فعالیتونو له لارې د ککړو سیمو په پېژندلو، د چاودېدونکو توکو په خوندي پاکولو او د ځمکو په بېرته خوشې کولو کې مرسته وکړه. ټول فعالیتونه د خوندیتوب، کیفیت او د ملکي وګړو د ساتنې په پام کې نیولو سره ترسره شول.",
      impact:
        "دې پروژې د چاودېدونکو توکو د خطرونو په کمولو او خلکو ته د ځمکو د خوندي بېرته سپارلو له لارې د خوندي ټولنو په جوړولو کې مرسته وکړه.",
      objectives: [
        "د ماینونو او د جګړې د چاودېدونکو پاتې شونو خطرونه کمول.",
        "ککړې ځمکې پاکول او د خلکو د خوندي کارونې لپاره یې چمتو کول.",
        "کورونو، کرنیزو ځمکو، سړکونو او عامه ځایونو ته خوندي لاسرسی برابرول.",
        "د خوندي او پیاوړو ټولنو په جوړولو کې مرسته کول.",
      ],
      activities: [
        [
          "سروې او ارزونه",
          "د هغو سیمو سروې او ارزونه چې د چاودېدونکو توکو د ککړتیا شک پکې وي.",
        ],
        [
          "لاسي ماین‌پاکي",
          "د روزل شویو بشري ماین‌پاکۍ ټیمونو له خوا د پاکولو کنټرول شوي عملیات.",
        ],
        [
          "د خطرونو پېژندنه او نښه کول",
          "د خلکو د خوندیتوب او د پاکولو د عملیاتو د لارښوونې لپاره د خطرناکو سیمو پېژندنه او نښه کول.",
        ],
        [
          "د کیفیت او خوندیتوب څارنه",
          "د ساحوي فعالیتونو پر مهال د خوندیتوب دوامداره څارنه او د کیفیت ډاډمنول.",
        ],
        [
          "د ټولنې ګډون",
          "د اړیکو، پوهاوي او د پروژې د همغږۍ د ښه کولو لپاره له سیمه‌ییزو ټولنو سره همکاري.",
        ],
        [
          "تصدیق او د ځمکې خوشې کول",
          "خلکو ته د ځمکې له سپارلو مخکې د پاکو شویو سیمو وروستی تصدیق.",
        ],
      ],
      gallery: [
        "ساحوي ارزونه",
        "د ماین‌پاکۍ عملیات",
        "د ټولنې ګډون",
        "د ځمکې خوشې کول",
        "بشري ساحوي فعالیتونه",
      ],
    },

    "kandahar-humanitarian-demining-operations": {
      name: "په کندهار کې د بشري ماین‌پاکۍ عملیات",
      location: "کندهار ولایت، افغانستان",
      description:
        "په کندهار ولایت کې د ماینونو او چاودېدونکو توکو له خطرونو څخه د اغېزمنو ټولنو د ملاتړ لپاره مسلکي بشري ماین‌پاکۍ عملیات.",
      details:
        "دا پروژه د ککړو سیمو پر پېژندلو او پاکولو تمرکز کوي او د ځمکو د خوندي خوشې کولو، د خطرونو کمولو او له ټولنو سره د همکارۍ له لارې د اغېزمنو خلکو ملاتړ کوي.",
      impact:
        "دا پروژه د چاودېدونکو توکو د خطرونو په کمولو او د ټولنو لپاره د خوندي شرایطو په رامنځته کولو کې مرسته کوي او د اغېزمنو ځمکو بیا خوندي کارونې ته زمینه برابروي.",
      objectives: [
        "د اغېزمنو ټولنو لپاره د چاودېدونکو توکو خطرونه کمول.",
        "ککړې ځمکې د خلکو د خوندي کارونې لپاره خوشې کول.",
        "کورونو، سړکونو او کرنیزو سیمو ته خوندي لاسرسی ښه کول.",
        "د ټولنو خوندیتوب او پوهاوی پیاوړی کول.",
      ],
      activities: [
        [
          "غیرتخنیکي سروې",
          "د مشکوکو خطرناکو سیمو په اړه د معلوماتو راټولول او ارزونه.",
        ],
        ["تخنیکي سروې", "د پاکولو له عملیاتو مخکې د مشکوکو سیمو تفصیلي څېړنه."],
        ["لاسي پاکول", "د روزل شویو ټیمونو له خوا مسلکي بشري ماین‌پاکي."],
        [
          "د ټولنې ګډون",
          "د پروژې د پلي کېدو په ټولو پړاوونو کې له ټولنو سره همغږي او اړیکې.",
        ],
        [
          "د کیفیت ډاډ",
          "د خوندیتوب او بشري ماین‌پاکۍ د معیارونو د ساتلو لپاره د عملیاتو څارنه.",
        ],
        ["د ځمکې خوشې کول", "د خوندي ځمکې تصدیق او بېرته ټولنو ته سپارل."],
      ],
      gallery: [
        "ساحوي عملیات",
        "د ماین‌پاکۍ ټیم",
        "د ټولنې خوندیتوب",
        "د پاکولو عملیات",
        "ساحوي ارزونه",
      ],
    },

    "nangarhar-explosive-risk-education": {
      name: "په ننګرهار کې د چاودېدونکو توکو د خطرونو پوهاوی",
      location: "ننګرهار ولایت، افغانستان",
      description:
        "په ټولنه کې د چاودېدونکو توکو د خطرونو په اړه د پوهاوي فعالیتونه چې خلکو سره د خطرونو په پېژندلو او د خوندي چلند په خپلولو کې مرسته کوي.",
      details:
        "دا پروژه د پوهاوي غونډې، ښوونیز فعالیتونه او د خوندیتوب پیغامونه وړاندې کوي، څو ماشومان، کورنۍ او زیان‌منې ټولنې د ماینونو او د جګړې د چاودېدونکو پاتې شونو خطرونه درک کړي.",
      impact:
        "دا پروژه د چاودېدونکو توکو په اړه د پوهې په زیاتولو او د خوندي چلند په هڅولو سره د ټولنو د خوندیتوب ملاتړ کوي.",
      objectives: [
        "د چاودېدونکو توکو په اړه د ټولنې پوهاوی زیاتول.",
        "په اغېزمنو ټولنو کې خوندي چلند ته وده ورکول.",
        "د چاودېدونکو توکو له امله د پېښو خطر کمول.",
        "د لاسرسي وړ خوندیتوب زده‌کړو له لارې د ټولنو ملاتړ کول.",
      ],
      activities: [
        [
          "د خطرونو د پوهاوي غونډې",
          "د اغېزمنو ټولنو لپاره د چاودېدونکو توکو د خطرونو په اړه منظمې ښوونیزې غونډې.",
        ],
        [
          "د ټولنې پوهاوی",
          "د چاودېدونکو توکو د خوندیتوب مهم پیغامونو د رسولو لپاره د پوهاوي فعالیتونه.",
        ],
        [
          "په ښوونځیو کې پوهاوی",
          "په اغېزمنو سیمو کې د ماشومانو او ځوانانو لپاره د خوندیتوب ښوونیز فعالیتونه.",
        ],
        [
          "د ټولنې ګډون",
          "د اندېښنو د پېژندلو او د خوندیتوب د اړیکو د ښه کولو لپاره له خلکو سره مستقیمې اړیکې.",
        ],
        [
          "د خوندیتوب پیغامونه",
          "د چاودېدونکو توکو د خطرونو او خوندي چلند په اړه د روښانه او عملي پیغامونو خپرول.",
        ],
        [
          "څارنه او راپور ورکول",
          "د پروژې د فعالیتونو څارنه او د ټولنې د پوهاوي د پایلو ثبتول.",
        ],
      ],
      gallery: [
        "د ټولنې ښوونه",
        "د خطرونو د پوهاوي غونډه",
        "د ټولنې پوهاوی",
        "ساحوي فعالیتونه",
      ],
    },

    "herat-clearance-project": {
      name: "په هرات کې د بشري ماین‌پاکۍ پروژه",
      location: "هرات ولایت، افغانستان",
      description:
        "په هرات ولایت کې د چاودېدونکو توکو د خطرونو د کمولو او د اغېزمنو ټولنو د خوندیتوب د ښه کولو لپاره د بشري پاکولو عملیات.",
      details:
        "دا پروژه سروې، پاکول، د ټولنې ګډون، د کیفیت ډاډ او د ځمکې خوشې کول سره یوځای کوي، څو خطرونه کم او ځمکو او اړینو ټولنیزو سیمو ته خوندي لاسرسی برابر کړي.",
      impact:
        "دا پروژه د چاودېدونکو توکو د خطرونو په کمولو او د اغېزمنو ځمکو د خوندي کارونې په ملاتړ سره د خوندي ټولنو په جوړولو کې مرسته کوي.",
      objectives: [
        "د چاودېدونکو توکو خطرونه پېژندل او کمول.",
        "ککړې سیمې پاکول او خوندي ځمکې خوشې کول.",
        "ځمکو او اړینو سیمو ته د ټولنې لاسرسی ښه کول.",
        "د اغېزمنو ټولنو خوندیتوب او ساتنه پیاوړې کول.",
      ],
      activities: [
        [
          "د سروې عملیات",
          "د مشکوکو خطرناکو سیمو ارزونه، څو د چاودېدونکو توکو شتون او کچه معلومه شي.",
        ],
        [
          "تخنیکي سروې",
          "د خوندي او اغېزمن پاکولو د پلان لپاره تفصیلي ساحوي څېړنه.",
        ],
        [
          "د پاکولو عملیات",
          "د روزل شویو او وړ ساحوي ټیمونو له خوا بشري پاکول.",
        ],
        [
          "له ټولنې سره اړیکې",
          "د پروژې د پلي کېدو پر مهال له ټولنو سره اړیکې او همغږي.",
        ],
        [
          "د کیفیت کنټرول",
          "د پروژې د خوندي پلي کېدو لپاره دوامداره څارنه او د کیفیت کنټرول.",
        ],
        [
          "د ځمکې خوشې کول",
          "د پاکولو د فعالیتونو له بشپړېدو وروسته د ځمکې تصدیق او خوشې کول.",
        ],
      ],
      gallery: [
        "د سروې عملیات",
        "د پاکولو فعالیتونه",
        "د ټولنې ګډون",
        "ساحوي ټیم",
        "د ځمکې خوشې کول",
      ],
    },
  },
};

// ============================================================
// HELPERS
// ============================================================

function formatDate(date, language = "en") {
  if (!date) return translations[language].notSpecified;

  const parsedDate = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return translations[language].notSpecified;
  }

  const locale =
    language === "fa" ? "fa-AF" : language === "ps" ? "ps-AF" : "en-US";

  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsedDate);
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

function getTranslatedProject(project, language) {
  const t = translations[language];

  if (language === "en") return project;

  const translated = projectTranslations[language]?.[project.slug];

  return {
    ...project,

    name: translated?.name || project.name,
    location: translated?.location || project.location,
    description: translated?.description || project.description,
    details: translated?.details || project.details,
    impact: translated?.impact || project.impact,

    organization: {
      ...project.organization,
      name: t.organizationName,
    },

    donor: {
      ...project.donor,
      name: t.donorName,
    },

    objectives: translated?.objectives || project.objectives,

    activities: project.activities.map((activity, index) => ({
      title: translated?.activities?.[index]?.[0] || activity.title,
      description: translated?.activities?.[index]?.[1] || activity.description,
    })),

    gallery: project.gallery.map((item, index) => ({
      ...item,
      title: translated?.gallery?.[index] || item.title,
    })),
  };
}

// ============================================================
// PROJECT NOT FOUND
// ============================================================

function ProjectNotFound({ language }) {
  const t = translations[language];
  const isRTL = language !== "en";

  return (
    <main
      dir={isRTL ? "rtl" : "ltr"}
      className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-5"
    >
      <div className="text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#087B5A]/10 text-2xl font-bold text-[#087B5A]">
          !
        </div>

        <h1 className="mt-5 text-3xl font-bold text-[#0F172A]">{t.notFound}</h1>

        <p className="mt-3 text-slate-500">{t.notFoundText}</p>

        <Link
          to="/projects"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#087B5A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0B3D2E]"
        >
          {isRTL ? <FaArrowRight size={11} /> : <FaArrowLeft size={11} />}

          {t.back}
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

  const [language, setLanguage] = useState(getLanguage);

  useEffect(() => {
    const updateLanguage = () => {
      setLanguage(getLanguage());
    };

    window.addEventListener("languageChanged", updateLanguage);
    window.addEventListener("storage", updateLanguage);

    const observer = new MutationObserver(updateLanguage);

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang", "dir"],
    });

    return () => {
      window.removeEventListener("languageChanged", updateLanguage);
      window.removeEventListener("storage", updateLanguage);
      observer.disconnect();
    };
  }, []);

  const t = translations[language];

  const originalProject = useMemo(
    () => projectDetails.find((item) => item.slug === slug),
    [slug],
  );

  const project = useMemo(
    () =>
      originalProject ? getTranslatedProject(originalProject, language) : null,
    [originalProject, language],
  );

  if (!project) {
    return <ProjectNotFound language={language} />;
  }

  const duration = calculateDuration(
    project.startDate,
    project.endDate,
    project.status,
  );

  const isOngoing = project.status === "Ongoing";
  const isRTL = language !== "en";

  const formattedStart = formatDate(project.startDate, language);
  const formattedEnd = formatDate(project.endDate, language);

  return (
    <main dir={isRTL ? "rtl" : "ltr"} className="bg-white">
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
                {isRTL ? <FaArrowRight size={11} /> : <FaArrowLeft size={11} />}

                {t.back}
              </Link>

              <p
                className={`text-xs font-bold uppercase tracking-[0.2em] ${
                  isOngoing ? "text-orange-300" : "text-[#A7F3D0]"
                }`}
              >
                {isOngoing ? t.ongoing : t.completed}
              </p>

              <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-[1.25] tracking-tight text-white sm:text-5xl lg:text-6xl">
                {project.name}
              </h1>

              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-green-50/80">
                <span className="flex items-center gap-2">
                  <FaMapMarkerAlt size={13} />
                  {project.location}
                </span>

                <span className="flex items-center gap-2">
                  <FaCalendarAlt size={13} />
                  {formattedStart} – {formattedEnd}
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
            label={t.organization}
          />

          <OrganizationItem
            name={project.donor.name}
            logo={project.donor.logo}
            label={t.donor}
          />
        </div>
      </section>

      {/* MAIN CONTENT */}

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* OVERVIEW */}

          <div className="grid gap-12 lg:grid-cols-[1.4fr_0.6fr]">
            <div>
              <SectionLabel>{t.projectOverview}</SectionLabel>

              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#0F172A] sm:text-4xl">
                {t.aboutProject}
              </h2>

              <p className="mt-6 text-base leading-8 text-slate-600">
                {project.description}
              </p>

              <p className="mt-5 text-base leading-8 text-slate-600">
                {project.details}
              </p>
            </div>

            <div className="h-fit rounded-3xl border border-slate-200 bg-slate-50 p-7">
              <SectionLabel>{t.projectInformation}</SectionLabel>

              <div className="mt-6 space-y-5">
                <InfoItem
                  label={t.location}
                  value={project.location}
                  icon={<FaMapMarkerAlt />}
                />

                <InfoItem label={t.startDate} value={formattedStart} />

                <InfoItem label={t.endDate} value={formattedEnd} />

                <InfoItem
                  label={t.status}
                  value={isOngoing ? t.ongoing : t.completed}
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
              language={language}
            />

            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <SectionLabel>{t.projectTeam}</SectionLabel>

              <h3 className="mt-2 text-2xl font-bold text-[#0F172A]">
                {t.peopleBehind}
              </h3>

              <div className="mt-7 grid grid-cols-2 gap-4">
                <TeamStat
                  icon={<FaUsers />}
                  number={project.team.total}
                  label={t.totalTeam}
                />

                <TeamStat
                  icon={<FaUserTie />}
                  number={project.team.staff}
                  label={t.fieldStaff}
                />

                <TeamStat
                  number={project.team.supervisors}
                  label={t.supervisors}
                />

                <TeamStat
                  number={project.team.technicalStaff}
                  label={t.technicalStaff}
                />
              </div>
            </div>
          </div>

          {/* PROJECT GALLERY */}

          {project.gallery?.length > 0 && (
            <ProjectGallery
              key={`${project.slug}-${language}`}
              gallery={project.gallery}
              reduceMotion={shouldReduceMotion}
              language={language}
            />
          )}

          {/* OBJECTIVES */}

          <section className="mt-20 border-t border-slate-200 pt-16">
            <SectionLabel>{t.objectives}</SectionLabel>

            <h2 className="mt-3 text-3xl font-bold text-[#0F172A] sm:text-4xl">
              {t.objectivesTitle}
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
            <SectionLabel>{t.activities}</SectionLabel>

            <h2 className="mt-3 text-3xl font-bold text-[#0F172A] sm:text-4xl">
              {t.activitiesTitle}
            </h2>

            <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-600">
              {t.activitiesText}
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
            <SectionLabel light>{t.impact}</SectionLabel>

            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              {t.impactTitle}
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
              {t.viewAll}

              {isRTL ? <FaArrowLeft size={12} /> : <FaArrowRight size={12} />}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

// ============================================================
// SECTION LABEL
// ============================================================

function SectionLabel({ children, light = false }) {
  return (
    <p
      className={`text-xs font-bold uppercase tracking-[0.2em] ${
        light ? "text-[#A7F3D0]" : "text-[#087B5A]"
      }`}
    >
      {children}
    </p>
  );
}

// ============================================================
// ORGANIZATION ITEM
// ============================================================

function OrganizationItem({ name, logo, label }) {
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

      <div>
        <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          {label}
        </p>

        <p className="font-bold text-[#0F172A]">{name}</p>
      </div>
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

function ProjectTimeline({
  project,
  duration,
  isOngoing,
  reduceMotion,
  language,
}) {
  const t = translations[language];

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
      transition={{
        duration: reduceMotion ? 0 : 0.6,
      }}
      className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"
    >
      <div className="flex items-center justify-between">
        <div>
          <SectionLabel>{t.timeline}</SectionLabel>

          <h3 className="mt-2 text-2xl font-bold text-[#0F172A]">
            {t.projectDuration}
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
            background: `conic-gradient(#087B5A ${
              shouldAnimate || reduceMotion ? duration.percentage : 0
            }%, #E2E8F0 0)`,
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
                {t.complete}
              </p>
            </div>
          </div>
        </motion.div>

        <div className="space-y-3">
          <div>
            <p className="text-xs uppercase tracking-wider text-slate-400">
              {t.timeline}
            </p>

            <p className="mt-1 text-sm font-bold text-[#0F172A]">
              {formatDate(project.startDate, language)}
            </p>

            <p className="text-sm font-bold text-[#0F172A]">
              {formatDate(project.endDate, language)}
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
                {t.daysRemaining}
              </>
            ) : (
              t.projectCompleted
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

    return () => {
      cancelAnimationFrame(animationFrame);
    };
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

function ProjectGallery({ gallery, reduceMotion, language }) {
  const t = translations[language];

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
    if (!isVisible || reduceMotion || gallery.length <= 1) {
      return;
    }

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
      viewport={{
        once: true,
        margin: "-100px",
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.7,
      }}
      className="mt-16"
    >
      <div className="mb-6 flex items-end justify-between gap-5">
        <div>
          <SectionLabel>{t.fieldDocumentation}</SectionLabel>

          <h3 className="mt-2 text-2xl font-bold text-[#0F172A] sm:text-3xl">
            {t.projectInField}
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
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#041F18]/90 via-[#041F18]/10 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A7F3D0]">
            {t.fieldImage}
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
              aria-label={t.previousImage}
              className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-md transition-all duration-300 hover:bg-[#087B5A] sm:left-6"
            >
              <FaChevronLeft size={13} />
            </button>

            <button
              type="button"
              onClick={nextImage}
              aria-label={t.nextImage}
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
                aria-label={`${t.showImage} ${index + 1}`}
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
      initial={{
        opacity: 0,
        y: 15,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.5,
      }}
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
