import { useEffect, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

/* =====================================================
   CONFIG
===================================================== */

const EASE = [0.22, 1, 0.36, 1];

const DEFAULT_SECTION = {
  label: "Our Programs",
  title: "Protecting Communities Through",
  highlight: "Humanitarian Mine Action",
  description:
    "Explore the key areas of work through which DAFA helps create safer communities across Afghanistan.",
  categoryLabel: "Humanitarian Mine Action",
  featuredCount: 3,
};

/* =====================================================
   PROGRAM DATA
===================================================== */

export const DEFAULT_ACTIVITIES = [
  {
    slug: "manual-demining-teams",
    title: "Manual Demining Teams",
    shortTitle: "Manual Demining",
    abbreviation: "MDT",
    description:
      "DAFA's manual demining teams conduct systematic clearance operations to identify and remove landmines and other explosive hazards from contaminated areas.",
    images: [],
    overview:
      "Manual demining is an important component of humanitarian mine action. DAFA's trained personnel work systematically to identify hazardous areas and safely clear explosive hazards in accordance with approved procedures and safety standards.",
    activities: [
      "Manual mine clearance",
      "Hazard identification",
      "Systematic search operations",
      "Ground preparation and clearance",
      "Quality assurance and safety procedures",
    ],
  },
  {
    slug: "mechanical-mdu",
    title: "Mechanical MDU",
    shortTitle: "Mechanical MDU",
    abbreviation: "MDU",
    description:
      "Mechanical demining units support the clearance of contaminated land through the use of specialized machinery and trained technical personnel.",
    images: [],
    overview:
      "Mechanical demining provides an important capability for supporting humanitarian mine action operations. Specialized machinery can be used in appropriate environments to assist with the preparation and clearance of contaminated areas.",
    activities: [
      "Mechanical ground preparation",
      "Mechanical clearance support",
      "Contaminated area preparation",
      "Operational safety procedures",
      "Machine-supported mine action operations",
    ],
  },
  {
    slug: "improvised-explosive-devices",
    title: "Improvised Explosive Devices",
    shortTitle: "Improvised Explosive Devices",
    abbreviation: "IED",
    description:
      "DAFA supports humanitarian mine action activities addressing risks associated with improvised explosive devices and other explosive hazards.",
    images: [],
    overview:
      "Improvised explosive devices can create serious risks for communities, humanitarian personnel and infrastructure. DAFA's trained personnel work within approved operational procedures to address explosive hazards safely.",
    activities: [
      "Explosive hazard identification",
      "Risk assessment",
      "Hazard management",
      "Operational safety",
      "Community risk reduction",
    ],
  },
  {
    slug: "explosive-ordnance-disposal",
    title: "Explosive Ordnance Disposal",
    shortTitle: "Explosive Ordnance Disposal",
    abbreviation: "EOD",
    description:
      "DAFA's EOD capability supports the safe identification, assessment and disposal of explosive ordnance and other hazardous items.",
    images: [],
    overview:
      "Explosive ordnance disposal requires specialized knowledge, trained personnel and strict safety procedures. DAFA's EOD activities contribute to reducing risks to communities and operational personnel.",
    activities: [
      "Explosive ordnance identification",
      "Hazard assessment",
      "EOD response",
      "Safe disposal operations",
      "Post-operation safety procedures",
    ],
  },
  {
    slug: "explosive-ordnance-risk-education",
    title: "Explosive Ordnance Risk Education",
    shortTitle: "Risk Education",
    abbreviation: "EORE",
    description:
      "Explosive Ordnance Risk Education helps communities understand explosive hazards and adopt safer behaviours in contaminated and potentially hazardous areas.",
    images: [],
    overview:
      "Risk education is an essential part of humanitarian mine action. DAFA works with communities to increase awareness of explosive hazards and reduce the likelihood of accidents.",
    activities: [
      "Community awareness",
      "Safety education",
      "Risk communication",
      "Community engagement",
      "Explosive hazard awareness",
    ],
  },
  {
    slug: "mine-detection-dog-teams",
    title: "Mine Detection Dog Teams",
    shortTitle: "Mine Detection Dog Teams",
    abbreviation: "MDD",
    description:
      "Mine Detection Dog Teams support mine action operations by using trained dogs and handlers to help identify areas that may contain explosive hazards.",
    images: [],
    overview:
      "Mine detection dogs can provide an important capability in humanitarian mine action. Working with trained handlers, the teams support the investigation and identification of potential explosive contamination.",
    activities: [
      "Mine detection",
      "Area investigation",
      "Dog and handler operations",
      "Operational verification",
      "Safety and quality procedures",
    ],
  },
  {
    slug: "natural-disaster-management",
    title: "Support to Natural Disaster Management",
    shortTitle: "Natural Disaster Management",
    abbreviation: "NDM",
    description:
      "DAFA provides appropriate operational support to humanitarian efforts related to natural disaster management and emergency response.",
    images: [],
    overview:
      "Natural disasters can create significant humanitarian challenges. DAFA's operational experience and field capabilities can support appropriate emergency and humanitarian response activities.",
    activities: [
      "Emergency support",
      "Field coordination",
      "Humanitarian response",
      "Operational assistance",
      "Community support",
    ],
  },
  {
    slug: "battle-area-clearance",
    title: "Battle Area Clearance",
    shortTitle: "Battle Area Clearance",
    abbreviation: "BAC",
    description:
      "Battle Area Clearance focuses on identifying and clearing explosive remnants of war and unexploded ordnance from areas affected by armed conflict.",
    images: [],
    overview:
      "Areas affected by conflict can contain unexploded ordnance and other explosive remnants. Battle Area Clearance helps reduce these hazards and supports the safe use of affected land.",
    activities: [
      "Battlefield investigation",
      "Explosive hazard identification",
      "Unexploded ordnance clearance",
      "Area reduction",
      "Quality and safety management",
    ],
  },
  {
    slug: "area-clearance",
    title: "Area Clearance",
    shortTitle: "Area Clearance",
    abbreviation: "AC",
    description:
      "DAFA conducts area clearance activities to identify and remove explosive hazards and help return contaminated land to safe use.",
    images: [],
    overview:
      "Area clearance involves systematic operations to address confirmed hazardous areas. These activities help communities safely access land for homes, agriculture, infrastructure and other purposes.",
    activities: [
      "Hazardous area clearance",
      "Systematic search",
      "Explosive hazard removal",
      "Land release support",
      "Quality assurance",
    ],
  },
  {
    slug: "non-technical-survey",
    title: "Non-Technical Survey",
    shortTitle: "Non-Technical Survey",
    abbreviation: "NTS",
    description:
      "Non-Technical Survey collects and analyses information to identify, assess and define suspected hazardous areas without physical intervention.",
    images: [],
    overview:
      "Non-Technical Survey is an important land release activity. Survey teams gather information from communities, historical records and other available sources to understand the possible presence of explosive hazards.",
    activities: [
      "Community interviews",
      "Historical information gathering",
      "Hazard assessment",
      "Suspected hazardous area identification",
      "Land release documentation",
    ],
  },
  {
    slug: "technical-survey",
    title: "Technical Survey",
    shortTitle: "Technical Survey",
    abbreviation: "TS",
    description:
      "Technical Survey investigates suspected hazardous areas through systematic field activities to determine the presence and extent of explosive contamination.",
    images: [],
    overview:
      "Technical Survey provides more detailed information about suspected hazardous areas. Survey teams conduct approved field activities to establish the nature and extent of contamination.",
    activities: [
      "Field investigation",
      "Hazard confirmation",
      "Boundary identification",
      "Contamination assessment",
      "Technical documentation",
    ],
  },
  {
    slug: "victim-assistance",
    title: "Victim Assistance",
    shortTitle: "Victim Assistance",
    abbreviation: "VA",
    description:
      "Victim Assistance supports people affected by landmines and explosive remnants of war by helping connect them with appropriate assistance and services.",
    images: [],
    overview:
      "Victim assistance aims to help individuals and communities affected by mine and explosive ordnance incidents access appropriate support, services and opportunities.",
    activities: [
      "Victim support",
      "Community engagement",
      "Referral to appropriate services",
      "Awareness and support activities",
      "Coordination with relevant stakeholders",
    ],
  },
  {
    slug: "integrated-technical-survey-clearance",
    title: "Integrated Technical Survey & Clearance",
    shortTitle: "Integrated Survey & Clearance",
    abbreviation: "ITSC",
    description:
      "Integrated Technical Survey and Clearance combines survey and clearance activities to investigate and address explosive hazards through an integrated operational approach.",
    images: [],
    overview:
      "Integrated survey and clearance allows technical investigation and clearance activities to work together within a coordinated operational process. This approach can support efficient identification and release of contaminated land.",
    activities: [
      "Technical investigation",
      "Hazard confirmation",
      "Clearance operations",
      "Land release support",
      "Quality assurance and documentation",
    ],
  },
];

/* =====================================================
   TRANSLATIONS
===================================================== */

const TRANSLATIONS = {
  en: {
    section: DEFAULT_SECTION,
    explore: "Explore program",
    viewAll: "View all",
    programs: "programs",
    cardLabel: "Key activities",
    programsList: DEFAULT_ACTIVITIES,
  },

  fa: {
    section: {
      label: "برنامه‌های ما",
      title: "حفاظت از جوامع از طریق",
      highlight: "اقدامات بشردوستانه ماین‌پاکی",
      description:
        "با حوزه‌های اصلی فعالیت دافا آشنا شوید که از طریق آن‌ها برای ایجاد جوامع امن‌تر در سراسر افغانستان تلاش می‌کنیم.",
      categoryLabel: "اقدامات بشردوستانه ماین‌پاکی",
      featuredCount: 3,
    },
    explore: "مشاهده برنامه",
    viewAll: "مشاهده همه",
    programs: "برنامه",
    cardLabel: "فعالیت‌های کلیدی",
    programsList: [
      {
        title: "تیم‌های ماین‌پاکی دستی",
        shortTitle: "ماین‌پاکی دستی",
        description:
          "تیم‌های ماین‌پاکی دستی دافا عملیات منظم پاک‌سازی را برای شناسایی و پاک‌سازی ماین‌ها و سایر مواد انفجاری در مناطق آلوده انجام می‌دهند.",
        overview:
          "ماین‌پاکی دستی بخش مهمی از اقدامات بشردوستانه ماین‌پاکی است. کارمندان آموزش‌دیده دافا به‌صورت منظم مناطق خطرناک را شناسایی کرده و مطابق با طرزالعمل‌ها و معیارهای ایمنی، مواد انفجاری را پاک‌سازی می‌کنند.",
        activities: [
          "پاک‌سازی دستی ماین‌ها",
          "شناسایی مناطق خطرناک",
          "عملیات جستجوی منظم",
          "آماده‌سازی و پاک‌سازی زمین",
          "کنترول کیفیت و ایمنی",
        ],
      },
      {
        title: "واحد ماین‌پاکی میخانیکی",
        shortTitle: "ماین‌پاکی میخانیکی",
        description:
          "واحدهای ماین‌پاکی میخانیکی با استفاده از ماشین‌آلات تخصصی و کارمندان تخنیکی آموزش‌دیده، از پاک‌سازی زمین‌های آلوده حمایت می‌کنند.",
        overview:
          "ماین‌پاکی میخانیکی ظرفیت مهمی برای حمایت از عملیات بشردوستانه ماین‌پاکی فراهم می‌سازد. ماشین‌آلات تخصصی در محیط‌های مناسب برای آماده‌سازی و پاک‌سازی مناطق آلوده استفاده می‌شوند.",
        activities: [
          "آماده‌سازی میخانیکی زمین",
          "حمایت از پاک‌سازی میخانیکی",
          "آماده‌سازی مناطق آلوده",
          "طرزالعمل‌های ایمنی عملیاتی",
          "عملیات با استفاده از ماشین‌آلات",
        ],
      },
      {
        title: "مواد انفجاری دست‌ساز",
        shortTitle: "مواد انفجاری دست‌ساز",
        description:
          "دافا از فعالیت‌های بشردوستانه ماین‌پاکی برای رسیدگی به خطرات مواد انفجاری دست‌ساز و سایر تهدیدات انفجاری حمایت می‌کند.",
        overview:
          "مواد انفجاری دست‌ساز می‌توانند برای جوامع، کارمندان بشردوستانه و زیربناها خطرات جدی ایجاد کنند. کارمندان آموزش‌دیده دافا مطابق با طرزالعمل‌های تأییدشده به این خطرات رسیدگی می‌کنند.",
        activities: [
          "شناسایی مواد انفجاری",
          "ارزیابی خطرات",
          "مدیریت مواد خطرناک",
          "ایمنی عملیاتی",
          "کاهش خطرات برای جوامع",
        ],
      },
      {
        title: "خنثی‌سازی مهمات انفجاری",
        shortTitle: "خنثی‌سازی مهمات",
        description:
          "ظرفیت خنثی‌سازی مهمات انفجاری دافا از شناسایی، ارزیابی و خنثی‌سازی مصون مهمات و مواد انفجاری خطرناک حمایت می‌کند.",
        overview:
          "خنثی‌سازی مهمات انفجاری به دانش تخصصی، کارمندان آموزش‌دیده و رعایت جدی طرزالعمل‌های ایمنی نیاز دارد. فعالیت‌های دافا در این بخش به کاهش خطرات برای جوامع و کارمندان کمک می‌کند.",
        activities: [
          "شناسایی مهمات انفجاری",
          "ارزیابی خطرات",
          "رسیدگی به مهمات انفجاری",
          "عملیات خنثی‌سازی مصون",
          "طرزالعمل‌های ایمنی پس از عملیات",
        ],
      },
      {
        title: "آموزش آگاهی از خطرات مواد انفجاری",
        shortTitle: "آموزش آگاهی‌دهی",
        description:
          "آموزش آگاهی از خطرات مواد انفجاری به جوامع کمک می‌کند تا خطرات را بشناسند و در مناطق آلوده رفتارهای مصون‌تری داشته باشند.",
        overview:
          "آموزش آگاهی از خطرات بخش اساسی اقدامات بشردوستانه ماین‌پاکی است. دافا برای افزایش آگاهی جوامع و کاهش احتمال حوادث، فعالیت می‌کند.",
        activities: [
          "آگاهی‌دهی به جوامع",
          "آموزش ایمنی",
          "اطلاع‌رسانی درباره خطرات",
          "مشارکت با جوامع",
          "آگاهی از مواد انفجاری",
        ],
      },
      {
        title: "تیم‌های سگ‌های ماین‌یاب",
        shortTitle: "سگ‌های ماین‌یاب",
        description:
          "تیم‌های سگ‌های ماین‌یاب با استفاده از سگ‌های آموزش‌دیده و مربیان آن‌ها، در شناسایی مناطق احتمالی آلوده به مواد انفجاری کمک می‌کنند.",
        overview:
          "سگ‌های ماین‌یاب می‌توانند ظرفیت مهمی در اقدامات بشردوستانه ماین‌پاکی فراهم کنند. این تیم‌ها با همکاری مربیان آموزش‌دیده، در بررسی و شناسایی آلودگی‌های احتمالی کمک می‌کنند.",
        activities: [
          "شناسایی ماین‌ها",
          "بررسی مناطق",
          "فعالیت سگ و مربی",
          "تأیید عملیات",
          "معیارهای ایمنی و کیفیت",
        ],
      },
      {
        title: "حمایت از مدیریت حوادث طبیعی",
        shortTitle: "مدیریت حوادث طبیعی",
        description:
          "دافا از تلاش‌های بشردوستانه مرتبط با مدیریت حوادث طبیعی و پاسخ‌گویی به وضعیت‌های اضطراری حمایت می‌کند.",
        overview:
          "حوادث طبیعی می‌توانند چالش‌های بشردوستانه قابل توجهی ایجاد کنند. تجربه عملیاتی و ظرفیت‌های ساحوی دافا می‌تواند از فعالیت‌های مناسب پاسخ‌گویی اضطراری حمایت کند.",
        activities: [
          "حمایت اضطراری",
          "هماهنگی ساحوی",
          "پاسخ‌گویی بشردوستانه",
          "کمک‌های عملیاتی",
          "حمایت از جوامع",
        ],
      },
      {
        title: "پاک‌سازی مناطق جنگی",
        shortTitle: "پاک‌سازی مناطق جنگی",
        description:
          "پاک‌سازی مناطق جنگی بر شناسایی و پاک‌سازی بقایای مواد انفجاری جنگ و مهمات منفجرنشده در مناطق متأثر از جنگ تمرکز دارد.",
        overview:
          "مناطق متأثر از جنگ ممکن است دارای مهمات منفجرنشده و بقایای مواد انفجاری باشند. پاک‌سازی این مناطق به کاهش خطرات و استفاده مصون از زمین کمک می‌کند.",
        activities: [
          "بررسی مناطق جنگی",
          "شناسایی مواد انفجاری",
          "پاک‌سازی مهمات منفجرنشده",
          "کاهش محدوده مناطق خطرناک",
          "مدیریت کیفیت و ایمنی",
        ],
      },
      {
        title: "پاک‌سازی ساحات",
        shortTitle: "پاک‌سازی ساحات",
        description:
          "دافا فعالیت‌های پاک‌سازی ساحات را برای شناسایی و از بین بردن خطرات انفجاری و بازگرداندن زمین‌های آلوده به استفاده مصون انجام می‌دهد.",
        overview:
          "پاک‌سازی ساحات شامل عملیات منظم برای رسیدگی به مناطق تأییدشده خطرناک است. این فعالیت‌ها به جوامع کمک می‌کند تا از زمین برای خانه‌ها، زراعت و زیربناها به‌صورت مصون استفاده کنند.",
        activities: [
          "پاک‌سازی مناطق خطرناک",
          "جستجوی منظم",
          "رفع مواد انفجاری",
          "حمایت از آزادسازی زمین",
          "تضمین کیفیت",
        ],
      },
      {
        title: "سروی غیرتخنیکی",
        shortTitle: "سروی غیرتخنیکی",
        description:
          "سروی غیرتخنیکی اطلاعات را برای شناسایی و ارزیابی مناطق مشکوک به خطر، بدون مداخله فزیکی جمع‌آوری و تحلیل می‌کند.",
        overview:
          "سروی غیرتخنیکی بخش مهمی از روند آزادسازی زمین است. تیم‌های سروی اطلاعات را از جوامع، اسناد تاریخی و منابع موجود جمع‌آوری می‌کنند تا احتمال وجود مواد انفجاری را بررسی کنند.",
        activities: [
          "مصاحبه با جوامع",
          "جمع‌آوری اطلاعات تاریخی",
          "ارزیابی خطرات",
          "شناسایی مناطق مشکوک",
          "مستندسازی آزادسازی زمین",
        ],
      },
      {
        title: "سروی تخنیکی",
        shortTitle: "سروی تخنیکی",
        description:
          "سروی تخنیکی مناطق مشکوک را از طریق فعالیت‌های منظم ساحوی بررسی می‌کند تا وجود و محدوده آلودگی‌های انفجاری مشخص شود.",
        overview:
          "سروی تخنیکی اطلاعات دقیق‌تری درباره مناطق مشکوک به خطر فراهم می‌کند. تیم‌های سروی فعالیت‌های ساحوی تأییدشده را برای تعیین ماهیت و محدوده آلودگی انجام می‌دهند.",
        activities: [
          "بررسی ساحوی",
          "تأیید خطرات",
          "تعیین مرز مناطق",
          "ارزیابی آلودگی",
          "مستندسازی تخنیکی",
        ],
      },
      {
        title: "حمایت از قربانیان",
        shortTitle: "حمایت از قربانیان",
        description:
          "حمایت از قربانیان به افراد آسیب‌دیده از ماین‌ها و بقایای مواد انفجاری کمک می‌کند تا به خدمات و حمایت‌های مناسب دسترسی پیدا کنند.",
        overview:
          "هدف حمایت از قربانیان این است که افراد و جوامع آسیب‌دیده از حوادث ماین و مهمات انفجاری به حمایت، خدمات و فرصت‌های مناسب دسترسی داشته باشند.",
        activities: [
          "حمایت از قربانیان",
          "مشارکت با جوامع",
          "ارجاع به خدمات مناسب",
          "فعالیت‌های آگاهی‌دهی و حمایتی",
          "هماهنگی با نهادهای مربوطه",
        ],
      },
      {
        title: "سروی تخنیکی و پاک‌سازی یکپارچه",
        shortTitle: "سروی و پاک‌سازی یکپارچه",
        description:
          "سروی تخنیکی و پاک‌سازی یکپارچه، فعالیت‌های سروی و پاک‌سازی را برای بررسی و رسیدگی به خطرات انفجاری در یک روند هماهنگ ترکیب می‌کند.",
        overview:
          "سروی و پاک‌سازی یکپارچه امکان می‌دهد تا بررسی‌های تخنیکی و فعالیت‌های پاک‌سازی در یک روند هماهنگ انجام شوند. این روش می‌تواند شناسایی و آزادسازی زمین‌های آلوده را مؤثرتر سازد.",
        activities: [
          "بررسی تخنیکی",
          "تأیید خطرات",
          "عملیات پاک‌سازی",
          "حمایت از آزادسازی زمین",
          "تضمین کیفیت و مستندسازی",
        ],
      },
    ],
  },

  ps: {
    section: {
      label: "زموږ پروګرامونه",
      title: "د بشري ماین پاکۍ له لارې",
      highlight: "د ټولنو ساتنه",
      description:
        "د دافا د فعالیتونو له مهمو برخو سره اشنا شئ، چې د افغانستان په بېلابېلو سیمو کې د خوندي ټولنو په جوړولو کې مرسته کوي.",
      categoryLabel: "بشري ماین پاکي",
      featuredCount: 3,
    },
    explore: "پروګرام وګورئ",
    viewAll: "ټول وګورئ",
    programs: "پروګرامونه",
    cardLabel: "مهم فعالیتونه",
    programsList: [
      {
        title: "د لاسي ماین پاکۍ ډلې",
        shortTitle: "لاسي ماین پاکي",
        description:
          "د دافا د لاسي ماین پاکۍ ډلې په منظم ډول د ماینونو او نورو چاودېدونکو توکو د پېژندلو او پاکولو عملیات ترسره کوي.",
        overview:
          "لاسي ماین پاکي د بشري ماین پاکۍ یوه مهمه برخه ده. د دافا روزل شوي کارکوونکي خطرناکې سیمې په منظم ډول پېژني او د منل شویو کړنلارو او خوندیتوب معیارونو له مخې یې پاکوي.",
        activities: [
          "د ماینونو لاسي پاکول",
          "د خطرناکو سیمو پېژندل",
          "منظمې پلټنې",
          "د ځمکې چمتو کول او پاکول",
          "د کیفیت او خوندیتوب ډاډ",
        ],
      },
      {
        title: "میخانیکي ماین پاکي",
        shortTitle: "میخانیکي ماین پاکي",
        description:
          "د میخانیکي ماین پاکۍ واحدونه د ځانګړو ماشینونو او روزل شوو تخنیکي کارکوونکو په مرسته د ککړو ځمکو په پاکولو کې مرسته کوي.",
        overview:
          "میخانیکي ماین پاکي د بشري ماین پاکۍ د عملیاتو لپاره مهم ظرفیت برابروي. ځانګړي ماشینونه په مناسبو سیمو کې د ککړو ځمکو د چمتو کولو او پاکولو لپاره کارول کېږي.",
        activities: [
          "د ځمکې میخانیکي چمتو کول",
          "د میخانیکي پاکولو ملاتړ",
          "د ککړو سیمو چمتو کول",
          "عملیاتي خوندیتوب",
          "د ماشینونو په مرسته عملیات",
        ],
      },
      {
        title: "د لاسي جوړو شویو چاودېدونکو توکو خطرونه",
        shortTitle: "لاسي جوړ شوي چاودېدونکي توکي",
        description:
          "دافا د لاسي جوړو شویو چاودېدونکو توکو او نورو چاودېدونکو خطرونو په اړه د بشري ماین پاکۍ د فعالیتونو ملاتړ کوي.",
        overview:
          "لاسي جوړ شوي چاودېدونکي توکي د ټولنو، بشري کارکوونکو او زیربناوو لپاره جدي خطرونه رامنځته کولای شي. د دافا روزل شوي کارکوونکي د منل شویو کړنلارو له مخې دغو خطرونو ته رسېدنه کوي.",
        activities: [
          "د چاودېدونکو توکو پېژندل",
          "د خطر ارزونه",
          "د خطرونو مدیریت",
          "عملیاتي خوندیتوب",
          "د ټولنو لپاره د خطرونو کمول",
        ],
      },
      {
        title: "د چاودېدونکو مهماتو شنډول",
        shortTitle: "د مهماتو شنډول",
        description:
          "د دافا د چاودېدونکو مهماتو د شنډولو وړتیا د خطرناکو مهماتو په خوندي پېژندنه، ارزونه او شنډولو کې مرسته کوي.",
        overview:
          "د چاودېدونکو مهماتو شنډول ځانګړې پوهې، روزل شوو کارکوونکو او د خوندیتوب د اصولو جدي مراعت ته اړتیا لري. د دافا فعالیتونه د ټولنو او کارکوونکو د خطرونو په کمولو کې مرسته کوي.",
        activities: [
          "د چاودېدونکو مهماتو پېژندل",
          "د خطر ارزونه",
          "د مهماتو په اړه اقدام",
          "د شنډولو خوندي عملیات",
          "له عملیاتو وروسته د خوندیتوب کړنلارې",
        ],
      },
      {
        title: "د چاودېدونکو توکو د خطرونو په اړه پوهاوی",
        shortTitle: "د خطرونو پوهاوی",
        description:
          "د چاودېدونکو توکو په اړه پوهاوی له ټولنو سره مرسته کوي چې خطرونه وپېژني او په ککړو سیمو کې خوندي چلند وکړي.",
        overview:
          "د خطرونو په اړه پوهاوی د بشري ماین پاکۍ یوه مهمه برخه ده. دافا له ټولنو سره د پوهاوي په لوړولو او د پېښو په کمولو کې مرسته کوي.",
        activities: [
          "عامه پوهاوی",
          "د خوندیتوب زده کړه",
          "د خطرونو په اړه معلومات",
          "له ټولنو سره همکاري",
          "د چاودېدونکو توکو پېژندنه",
        ],
      },
      {
        title: "د ماین موندونکو سپیو ډلې",
        shortTitle: "د ماین موندونکي سپي",
        description:
          "د ماین موندونکو سپیو ډلې د روزل شوو سپیو او روزونکو په مرسته د احتمالي چاودېدونکو خطرونو په پېژندلو کې مرسته کوي.",
        overview:
          "د ماین موندونکي سپي د بشري ماین پاکۍ په فعالیتونو کې مهم رول لري. دغه ډلې له روزل شوو روزونکو سره په ګډه د احتمالي ککړتیا په پلټنه او پېژندنه کې مرسته کوي.",
        activities: [
          "د ماینونو موندل",
          "د سیمو پلټنه",
          "د سپي او روزونکي عملیات",
          "د عملیاتو تایید",
          "د خوندیتوب او کیفیت معیارونه",
        ],
      },
      {
        title: "د طبیعي پېښو د مدیریت ملاتړ",
        shortTitle: "د طبیعي پېښو مدیریت",
        description:
          "دافا د طبیعي پېښو مدیریت او بېړنیو حالاتو ته د ځواب ویلو په بشري هڅو کې مناسب عملیاتي ملاتړ برابروي.",
        overview:
          "طبیعي پېښې د بشري مرستو په برخه کې ګڼې ستونزې رامنځته کوي. د دافا عملیاتي تجربه او ساحوي وړتیاوې د بېړنیو او بشري مرستو ملاتړ کولای شي.",
        activities: [
          "بېړنی ملاتړ",
          "ساحوي همغږي",
          "بشري مرستې",
          "عملیاتي همکاري",
          "د ټولنو ملاتړ",
        ],
      },
      {
        title: "د جګړې د سیمو پاکول",
        shortTitle: "د جګړې د سیمو پاکول",
        description:
          "د جګړې د سیمو پاکول د جګړې د چاودېدونکو پاتې شونو او ناچاودو مهماتو پېژندنه او پاکول رانغاړي.",
        overview:
          "د جګړې اغېزمنې سیمې ښايي ناچاودې مهمات او نور چاودېدونکي پاتې شوني ولري. د دغو سیمو پاکول خطرونه کموي او د ځمکې خوندي استعمال ته زمینه برابروي.",
        activities: [
          "د جګړې د سیمو پلټنه",
          "د چاودېدونکو خطرونو پېژندل",
          "د ناچاودو مهماتو پاکول",
          "د خطرناکو سیمو محدودول",
          "د کیفیت او خوندیتوب مدیریت",
        ],
      },
      {
        title: "د سیمو پاکول",
        shortTitle: "د سیمو پاکول",
        description:
          "دافا د چاودېدونکو خطرونو د پېژندلو او لرې کولو لپاره د سیمو د پاکولو فعالیتونه ترسره کوي، څو ځمکه بېرته په خوندي ډول وکارول شي.",
        overview:
          "د سیمو پاکول د تایید شویو خطرناکو سیمو منظم عملیات رانغاړي. دغه فعالیتونه له خلکو سره مرسته کوي چې ځمکه د کورونو، کرنې او زیربناوو لپاره په خوندي ډول وکاروي.",
        activities: [
          "د خطرناکو سیمو پاکول",
          "منظمه پلټنه",
          "د چاودېدونکو توکو لرې کول",
          "د ځمکې د بېرته سپارلو ملاتړ",
          "د کیفیت ډاډ",
        ],
      },
      {
        title: "غیر تخنیکي سروې",
        shortTitle: "غیر تخنیکي سروې",
        description:
          "غیر تخنیکي سروې د فزیکي مداخلې پرته د شکمنو خطرناکو سیمو د پېژندلو او ارزونې لپاره معلومات راټولوي او تحلیلوي.",
        overview:
          "غیر تخنیکي سروې د ځمکې د بېرته سپارلو یوه مهمه برخه ده. د سروې ډلې له ټولنو، تاریخي اسنادو او نورو سرچینو څخه معلومات راټولوي.",
        activities: [
          "له ټولنو سره مرکې",
          "د تاریخي معلوماتو راټولول",
          "د خطر ارزونه",
          "د شکمنو سیمو پېژندل",
          "د ځمکې د سپارلو اسناد",
        ],
      },
      {
        title: "تخنیکي سروې",
        shortTitle: "تخنیکي سروې",
        description:
          "تخنیکي سروې شکمنې سیمې د منظم ساحوي فعالیتونو له لارې څېړي، څو د چاودېدونکو توکو شتون او اندازه معلومه کړي.",
        overview:
          "تخنیکي سروې د شکمنو خطرناکو سیمو په اړه کره معلومات برابروي. د سروې ډلې د ککړتیا د ډول او اندازې معلومولو لپاره تایید شوي ساحوي فعالیتونه ترسره کوي.",
        activities: [
          "ساحوي پلټنه",
          "د خطر تایید",
          "د سیمو د حدودو ټاکل",
          "د ککړتیا ارزونه",
          "تخنیکي اسناد",
        ],
      },
      {
        title: "د قربانیانو ملاتړ",
        shortTitle: "د قربانیانو ملاتړ",
        description:
          "د قربانیانو ملاتړ له هغو کسانو سره مرسته کوي چې د ماینونو او چاودېدونکو پاتې شونو له امله زیانمن شوي وي، څو مناسبو خدمتونو ته لاسرسی ومومي.",
        overview:
          "د قربانیانو د ملاتړ موخه دا ده چې د ماینونو او چاودېدونکو مهماتو له پېښو اغېزمن شوي کسان او ټولنې مناسبو مرستو او خدمتونو ته لاسرسی ومومي.",
        activities: [
          "د قربانیانو ملاتړ",
          "له ټولنو سره همکاري",
          "مناسبو خدمتونو ته راجع کول",
          "د پوهاوي او ملاتړ فعالیتونه",
          "له اړوندو ادارو سره همغږي",
        ],
      },
      {
        title: "مدغم تخنیکي سروې او پاکول",
        shortTitle: "مدغم سروې او پاکول",
        description:
          "مدغم تخنیکي سروې او پاکول د سروې او پاکولو فعالیتونه په یوه همغږي عملیاتي بهیر کې سره یوځای کوي.",
        overview:
          "مدغم سروې او پاکول تخنیکي څېړنې او د پاکولو فعالیتونه په یوه همغږي بهیر کې ترسره کوي. دا طریقه د ککړو ځمکو په اغېزمنه پېژندنه او بېرته سپارلو کې مرسته کوي.",
        activities: [
          "تخنیکي څېړنه",
          "د خطر تایید",
          "د پاکولو عملیات",
          "د ځمکې د سپارلو ملاتړ",
          "د کیفیت ډاډ او اسناد",
        ],
      },
    ],
  },
};

/* =====================================================
   LANGUAGE HOOK
   Follows the existing DAFA navbar language setting.
===================================================== */

function useProgramsLanguage() {
  const [language, setLanguage] = useState(() => {
    try {
      const saved = localStorage.getItem("dafa:language");
      return TRANSLATIONS[saved] ? saved : "en";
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

      setLanguage(TRANSLATIONS[currentLanguage] ? currentLanguage : "en");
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

/* =====================================================
   STATIC ACTIVITIES HOOK
   No API, no fetch, no backend.
===================================================== */

export function useActivities() {
  const language = useProgramsLanguage();
  const translation = TRANSLATIONS[language];

  const activities = DEFAULT_ACTIVITIES.map((program, index) => ({
    ...program,
    ...translation.programsList[index],
    images: program.images,
    slug: program.slug,
    abbreviation: program.abbreviation,
  }));

  return {
    activities,
    section: translation.section,
    isLoading: false,
    error: null,
    language,
    translation,
  };
}

/* =====================================================
   PROGRAM CARD
===================================================== */

function ProgramCard({ program, index, categoryLabel, translation, isRTL }) {
  const [imageFailed, setImageFailed] = useState(false);

  const title = program.title || program.shortTitle || "DAFA program";
  const image = program.images?.[0] || "";
  const showImage = image && !imageFailed;
  const chips = (program.activities || []).slice(0, 3);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.6,
        delay: (index % 3) * 0.1,
        ease: EASE,
      }}
      className="group relative isolate flex min-h-[460px] flex-col justify-end overflow-hidden rounded-2xl border border-[#0B3D2E]/10 bg-[#0B3D2E] shadow-[0_14px_35px_rgba(15,23,42,0.10)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_26px_55px_rgba(15,23,42,0.20)] motion-reduce:transition-none motion-reduce:hover:transform-none sm:min-h-[490px] sm:rounded-3xl md:last:odd:col-span-2 lg:min-h-[540px] lg:last:odd:col-span-1"
    >
      {/* IMAGE */}

      {showImage ? (
        <img
          src={image}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
          className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-br from-[#0B3D2E] via-[#0A5A42] to-[#087B5A]"
        >
          {program.abbreviation && (
            <span
              className={`absolute top-10 select-none text-[7rem] font-extrabold leading-none tracking-tighter text-white/[0.06] sm:text-[9rem] ${
                isRTL ? "-left-3" : "-right-3"
              }`}
            >
              {program.abbreviation}
            </span>
          )}
        </div>
      )}

      {/* OVERLAYS */}

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#031F18] via-[#0B3D2E]/35 to-[#031F18]/25"
      />

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-4/5 bg-gradient-to-t from-[#031F18]/95 via-[#031F18]/55 to-transparent"
      />

      {/* ABBREVIATION */}

      {program.abbreviation && (
        <span
          className={`absolute top-5 rounded-full border border-white/20 bg-[#031F18]/55 px-3 py-1.5 text-xs font-semibold tracking-wide text-white backdrop-blur-md sm:top-6 ${
            isRTL ? "right-5 sm:right-6" : "left-5 sm:left-6"
          }`}
        >
          {program.abbreviation}
        </span>
      )}

      {/* CONTENT */}

      <div className="p-5 sm:p-6 lg:p-7">
        <div
          className={`mb-3 flex items-center gap-2 ${
            isRTL ? "flex-row-reverse" : ""
          }`}
        >
          <span
            aria-hidden="true"
            className="h-[3px] w-7 rounded-full bg-[#F97316] transition-[width] duration-500 group-hover:w-12 motion-reduce:transition-none"
          />

          <span className="text-xs font-medium text-white/75">
            {categoryLabel}
          </span>
        </div>

        <h3 className="max-w-[94%] text-xl font-extrabold leading-[1.3] tracking-[-0.025em] text-white sm:text-2xl">
          {title}
        </h3>

        {program.description && (
          <p className="mt-3 line-clamp-3 max-w-[95%] text-[13px] leading-6 text-white/80 sm:text-sm">
            {program.description}
          </p>
        )}

        {/* KEY ACTIVITIES */}

        {chips.length > 0 && (
          <ul
            aria-label={`${translation.cardLabel}: ${title}`}
            className={`mt-4 flex flex-wrap gap-1.5 ${
              isRTL ? "justify-start" : ""
            }`}
          >
            {chips.map((activity, i) => (
              <li
                key={`${activity}-${i}`}
                className="max-w-full truncate rounded-full border border-white/15 bg-white/[0.08] px-2.5 py-1 text-[11px] font-medium text-white/90 backdrop-blur-sm"
              >
                {activity}
              </li>
            ))}
          </ul>
        )}

        {/* PROGRAM LINK */}

        <Link
          to={`/what-we-do/${encodeURIComponent(program.slug)}`}
          className="relative mt-5 inline-flex min-h-[40px] items-center gap-3 border-b border-white/25 pb-1 text-xs font-bold text-white transition-[gap,color,border-color] duration-300 hover:gap-4 hover:border-[#F97316] hover:text-[#FDBA74] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] motion-reduce:transition-none"
        >
          <span>
            {translation.explore}
            <span className="sr-only">: {title}</span>
          </span>

          <FaArrowRight
            aria-hidden="true"
            className={`text-[10px] transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none ${
              isRTL ? "rotate-180 group-hover:-translate-x-1" : ""
            }`}
          />
        </Link>
      </div>
    </motion.article>
  );
}

/* =====================================================
   PROGRAMS SECTION
===================================================== */

export default function Programs() {
  const { activities, section, translation, language } = useActivities();

  const isRTL = language === "fa" || language === "ps";

  const featured = activities.slice(
    0,
    section.featuredCount || DEFAULT_SECTION.featuredCount,
  );

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="programs"
        aria-labelledby="programs-section-title"
        dir={isRTL ? "rtl" : "ltr"}
        lang={language}
        className="overflow-hidden bg-[#F7FBF8] py-16 sm:py-20 lg:py-24"
        style={{
          fontFamily: isRTL
            ? "'Noto Naskh Arabic', serif"
            : "Poppins, sans-serif",
        }}
      >
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-12">
          {/* SECTION HEADER */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mx-auto mb-10 max-w-3xl text-center sm:mb-12 lg:mb-14"
          >
            <div className="mb-4 flex items-center justify-center gap-3">
              <span
                aria-hidden="true"
                className="h-[2px] w-8 rounded-full bg-[#F97316] sm:w-10"
              />

              <p className="text-sm font-semibold text-[#0B3D2E]">
                {section.label}
              </p>

              <span
                aria-hidden="true"
                className="h-[2px] w-8 rounded-full bg-[#F97316] sm:w-10"
              />
            </div>

            <h2
              id="programs-section-title"
              className="text-[1.75rem] font-extrabold leading-[1.3] tracking-[-0.035em] text-[#0F172A] sm:text-4xl lg:text-[2.9rem]"
            >
              {section.title}

              {section.highlight && (
                <span className="mt-1 block text-[#087B5A]">
                  {section.highlight}
                </span>
              )}
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              {section.description}
            </p>
          </motion.div>

          {/* PROGRAM CARDS */}

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {featured.map((program, index) => (
              <ProgramCard
                key={program.slug}
                program={program}
                index={index}
                categoryLabel={section.categoryLabel}
                translation={translation}
                isRTL={isRTL}
              />
            ))}
          </div>

          {/* VIEW ALL BUTTON */}

          <div className="mt-10 flex justify-center sm:mt-12">
            <Link
              to="/what-we-do"
              className="group inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-xl bg-[#0B3D2E] px-7 text-sm font-bold text-white shadow-[0_8px_22px_rgba(11,61,46,0.18)] transition-[transform,background-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:bg-[#0A5A42] hover:shadow-[0_12px_28px_rgba(11,61,46,0.24)] active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:transform-none sm:w-auto"
            >
              <span>
                {translation.viewAll} {activities.length} {translation.programs}
              </span>

              <FaArrowRight
                aria-hidden="true"
                className={`text-xs transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none ${
                  isRTL ? "rotate-180 group-hover:-translate-x-1" : ""
                }`}
              />
            </Link>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
