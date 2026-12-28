import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { FaArrowRight, FaChevronDown, FaChevronUp } from "react-icons/fa";

// ============================================================
// LANGUAGE
// ============================================================

const getLanguage = () => {
  try {
    const saved = localStorage.getItem("dafa:language");
    const htmlLang = document.documentElement.lang;
    const lang = (saved || htmlLang || "en").toLowerCase();

    if (lang.startsWith("fa")) return "fa";
    if (lang.startsWith("ps")) return "ps";
    return "en";
  } catch {
    return "en";
  }
};

// ============================================================
// ACTIVITIES DATA
// ============================================================

const whatWeDoData = [
  {
    slug: "manual-demining-teams",
    title: "Manual Demining Teams",
    shortTitle: "Manual Demining",
    abbreviation: "MDT",
    description:
      "DAFA's manual demining teams conduct systematic clearance operations to identify and remove landmines and other explosive hazards from contaminated areas.",
    images: [
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1578496781985-452d4a934d50?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=1200&q=85",
    ],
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
    images: [
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1590274853856-f22d5ee3d228?auto=format&fit=crop&w=1200&q=85",
    ],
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
    images: [
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=85",
    ],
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
    images: [
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1581091870622-3e6e9c7b9f2b?auto=format&fit=crop&w=1200&q=85",
    ],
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
    images: [
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1494386346843-e12284507169?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=1200&q=85",
    ],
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
    images: [
      "https://images.unsplash.com/photo-1558788353-f76d92427f16?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1200&q=85",
    ],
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
    images: [
      "https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=1200&q=85",
    ],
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
    images: [
      "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=85",
    ],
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
    images: [
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=85",
    ],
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
    images: [
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85",
    ],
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
    images: [
      "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85",
    ],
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
    images: [
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=85",
    ],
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
    images: [
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=85",
    ],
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

// ============================================================
// TRANSLATIONS
// ============================================================

const translations = {
  en: {
    capabilities: "Our Capabilities",
    heading: "Humanitarian Mine Action",
    description:
      "Explore the activities and technical capabilities through which DAFA supports communities affected by mines and explosive hazards.",
    activity: "Activity",
    category: "Humanitarian Mine Action",
    organization: "DAFA",
    explore: "Explore Activity",
    showMore: "See More Activities",
    showLess: "Show Less",
    fallback: "DAFA Humanitarian Mine Action",

    activities: {
      "manual-demining-teams": {
        title: "Manual Demining Teams",
        description:
          "DAFA's manual demining teams conduct systematic clearance operations to identify and remove landmines and other explosive hazards from contaminated areas.",
      },
      "mechanical-mdu": {
        title: "Mechanical MDU",
        description:
          "Mechanical demining units support the clearance of contaminated land through the use of specialized machinery and trained technical personnel.",
      },
      "improvised-explosive-devices": {
        title: "Improvised Explosive Devices",
        description:
          "DAFA supports humanitarian mine action activities addressing risks associated with improvised explosive devices and other explosive hazards.",
      },
      "explosive-ordnance-disposal": {
        title: "Explosive Ordnance Disposal",
        description:
          "DAFA's EOD capability supports the safe identification, assessment and disposal of explosive ordnance and other hazardous items.",
      },
      "explosive-ordnance-risk-education": {
        title: "Explosive Ordnance Risk Education",
        description:
          "Explosive Ordnance Risk Education helps communities understand explosive hazards and adopt safer behaviours in contaminated and potentially hazardous areas.",
      },
      "mine-detection-dog-teams": {
        title: "Mine Detection Dog Teams",
        description:
          "Mine Detection Dog Teams support mine action operations by using trained dogs and handlers to help identify areas that may contain explosive hazards.",
      },
      "natural-disaster-management": {
        title: "Support to Natural Disaster Management",
        description:
          "DAFA provides appropriate operational support to humanitarian efforts related to natural disaster management and emergency response.",
      },
      "battle-area-clearance": {
        title: "Battle Area Clearance",
        description:
          "Battle Area Clearance focuses on identifying and clearing explosive remnants of war and unexploded ordnance from areas affected by armed conflict.",
      },
      "area-clearance": {
        title: "Area Clearance",
        description:
          "DAFA conducts area clearance activities to identify and remove explosive hazards and help return contaminated land to safe use.",
      },
      "non-technical-survey": {
        title: "Non-Technical Survey",
        description:
          "Non-Technical Survey collects and analyses information to identify, assess and define suspected hazardous areas without physical intervention.",
      },
      "technical-survey": {
        title: "Technical Survey",
        description:
          "Technical Survey investigates suspected hazardous areas through systematic field activities to determine the presence and extent of explosive contamination.",
      },
      "victim-assistance": {
        title: "Victim Assistance",
        description:
          "Victim Assistance supports people affected by landmines and explosive remnants of war by helping connect them with appropriate assistance and services.",
      },
      "integrated-technical-survey-clearance": {
        title: "Integrated Technical Survey & Clearance",
        description:
          "Integrated Technical Survey and Clearance combines survey and clearance activities to investigate and address explosive hazards through an integrated operational approach.",
      },
    },
  },

  fa: {
    capabilities: "توانمندی‌های ما",
    heading: "فعالیت‌های بشردوستانه ماین‌پاکی",
    description:
      "با فعالیت‌ها و توانمندی‌های تخنیکی دافا آشنا شوید که از طریق آن‌ها از جوامع آسیب‌دیده از ماین‌ها و مواد انفجاری حمایت می‌کند.",
    activity: "فعالیت",
    category: "فعالیت‌های بشردوستانه ماین‌پاکی",
    organization: "دافا",
    explore: "مشاهده فعالیت",
    showMore: "مشاهده فعالیت‌های بیشتر",
    showLess: "نمایش کمتر",
    fallback: "فعالیت‌های بشردوستانه ماین‌پاکی دافا",

    activities: {
      "manual-demining-teams": {
        title: "تیم‌های ماین‌پاکی دستی",
        description:
          "تیم‌های ماین‌پاکی دستی دافا عملیات منظم پاک‌سازی را برای شناسایی و برداشتن ماین‌ها و سایر مواد انفجاری خطرناک از مناطق آلوده انجام می‌دهند.",
      },
      "mechanical-mdu": {
        title: "واحد ماین‌پاکی میخانیکی",
        description:
          "واحدهای ماین‌پاکی میخانیکی با استفاده از ماشین‌آلات تخصصی و کارمندان تخنیکی آموزش‌دیده، از پاک‌سازی زمین‌های آلوده حمایت می‌کنند.",
      },
      "improvised-explosive-devices": {
        title: "وسایل انفجاری دست‌ساز",
        description:
          "دافا از فعالیت‌های بشردوستانه ماین‌پاکی برای رسیدگی به خطرات ناشی از وسایل انفجاری دست‌ساز و سایر مواد انفجاری حمایت می‌کند.",
      },
      "explosive-ordnance-disposal": {
        title: "خنثی‌سازی مواد انفجاری",
        description:
          "توانمندی خنثی‌سازی مواد انفجاری دافا از شناسایی، ارزیابی و خنثی‌سازی مصئون مواد انفجاری و سایر اقلام خطرناک حمایت می‌کند.",
      },
      "explosive-ordnance-risk-education": {
        title: "آموزش آگاهی از خطرات مواد انفجاری",
        description:
          "آموزش آگاهی از خطرات مواد انفجاری به جوامع کمک می‌کند تا خطرات را بشناسند و در مناطق آلوده و احتمالاً خطرناک رفتارهای مصئون‌تری داشته باشند.",
      },
      "mine-detection-dog-teams": {
        title: "تیم‌های سگ‌های ماین‌یاب",
        description:
          "تیم‌های سگ‌های ماین‌یاب با استفاده از سگ‌های آموزش‌دیده و مربیان آن‌ها، در شناسایی مناطقی که ممکن است دارای مواد انفجاری باشند، از عملیات ماین‌پاکی حمایت می‌کنند.",
      },
      "natural-disaster-management": {
        title: "حمایت از مدیریت حوادث طبیعی",
        description:
          "دافا حمایت‌های عملیاتی مناسب را از تلاش‌های بشردوستانه مرتبط با مدیریت حوادث طبیعی و پاسخ‌گویی اضطراری فراهم می‌کند.",
      },
      "battle-area-clearance": {
        title: "پاک‌سازی مناطق جنگی",
        description:
          "پاک‌سازی مناطق جنگی بر شناسایی و پاک‌سازی بقایای مواد انفجاری جنگ و مهمات منفجرنشده از مناطق آسیب‌دیده از درگیری‌های مسلحانه تمرکز دارد.",
      },
      "area-clearance": {
        title: "پاک‌سازی ساحات",
        description:
          "دافا فعالیت‌های پاک‌سازی ساحات را برای شناسایی و برداشتن مواد انفجاری خطرناک و بازگرداندن زمین‌های آلوده به استفاده مصئون انجام می‌دهد.",
      },
      "non-technical-survey": {
        title: "سروی غیرتخنیکی",
        description:
          "سروی غیرتخنیکی با جمع‌آوری و تحلیل معلومات، مناطق مشکوک به آلودگی را بدون مداخله فزیکی شناسایی و ارزیابی می‌کند.",
      },
      "technical-survey": {
        title: "سروی تخنیکی",
        description:
          "سروی تخنیکی با انجام فعالیت‌های منظم ساحوی، مناطق مشکوک را بررسی می‌کند تا موجودیت و میزان آلودگی به مواد انفجاری مشخص شود.",
      },
      "victim-assistance": {
        title: "حمایت از قربانیان",
        description:
          "حمایت از قربانیان به افرادی که از ماین‌ها و بقایای مواد انفجاری جنگ آسیب دیده‌اند کمک می‌کند تا به خدمات و حمایت‌های مناسب دسترسی پیدا کنند.",
      },
      "integrated-technical-survey-clearance": {
        title: "سروی تخنیکی و پاک‌سازی یکپارچه",
        description:
          "سروی تخنیکی و پاک‌سازی یکپارچه، فعالیت‌های سروی و پاک‌سازی را برای بررسی و رسیدگی به خطرات مواد انفجاری در یک روند هماهنگ با هم ترکیب می‌کند.",
      },
    },
  },

  ps: {
    capabilities: "زموږ وړتیاوې",
    heading: "بشري ماین پاکي",
    description:
      "د دافا له هغو فعالیتونو او تخنیکي وړتیاوو سره بلد شئ چې د ماینونو او چاودېدونکو توکو له ګواښونو اغېزمنو شویو ټولنو ملاتړ کوي.",
    activity: "فعالیت",
    category: "بشري ماین پاکي",
    organization: "دافا",
    explore: "فعالیت وګورئ",
    showMore: "نور فعالیتونه وګورئ",
    showLess: "لږ وښایئ",
    fallback: "د دافا بشري ماین پاکي",

    activities: {
      "manual-demining-teams": {
        title: "د لاسي ماین پاکۍ ټیمونه",
        description:
          "د دافا د لاسي ماین پاکۍ ټیمونه منظم عملیات ترسره کوي، څو ماینونه او نور چاودېدونکي توکي په ککړو سیمو کې وپېژني او لرې یې کړي.",
      },
      "mechanical-mdu": {
        title: "میخانیکي ماین پاکۍ واحد",
        description:
          "میخانیکي ماین پاکۍ واحدونه د ځانګړو ماشینونو او روزل شوو تخنیکي کارکوونکو په مرسته د ککړو ځمکو په پاکولو کې مرسته کوي.",
      },
      "improvised-explosive-devices": {
        title: "د لاسي جوړو شویو چاودېدونکو توکو ګواښونه",
        description:
          "دافا د لاسي جوړو شویو چاودېدونکو توکو او نورو چاودېدونکو ګواښونو په اړه د بشري ماین پاکۍ د فعالیتونو ملاتړ کوي.",
      },
      "explosive-ordnance-disposal": {
        title: "د چاودېدونکو توکو شنډول",
        description:
          "د دافا د چاودېدونکو توکو د شنډولو وړتیا د چاودېدونکو توکو او نورو خطرناکو شیانو په خوندي پېژندنه، ارزونه او شنډولو کې مرسته کوي.",
      },
      "explosive-ordnance-risk-education": {
        title: "د چاودېدونکو توکو د خطرونو په اړه پوهاوی",
        description:
          "د چاودېدونکو توکو د خطرونو په اړه پوهاوی له ټولنو سره مرسته کوي چې خطرونه وپېژني او په ککړو او احتمالي خطرناکو سیمو کې خوندي چلند وکړي.",
      },
      "mine-detection-dog-teams": {
        title: "د ماین موندونکو سپو ټیمونه",
        description:
          "د ماین موندونکو سپو ټیمونه د روزل شوو سپو او روزونکو په مرسته د هغو سیمو په پېژندلو کې مرسته کوي چې د چاودېدونکو توکو د شتون احتمال پکې وي.",
      },
      "natural-disaster-management": {
        title: "د طبیعي پېښو د مدیریت ملاتړ",
        description:
          "دافا د طبیعي پېښو د مدیریت او بېړنیو مرستو اړوندو بشري هڅو لپاره مناسب عملیاتي ملاتړ برابروي.",
      },
      "battle-area-clearance": {
        title: "د جګړې د سیمو پاکول",
        description:
          "د جګړې د سیمو پاکول د جګړو له امله په اغېزمنو شویو سیمو کې د جګړې د چاودېدونکو پاتې شونو او نه چاودېدلو مهماتو پېژندنه او پاکول رانغاړي.",
      },
      "area-clearance": {
        title: "د سیمو پاکول",
        description:
          "دافا د چاودېدونکو ګواښونو د پېژندلو او لرې کولو لپاره د سیمو د پاکولو فعالیتونه ترسره کوي، څو ککړې ځمکې بېرته خوندي استعمال ته چمتو شي.",
      },
      "non-technical-survey": {
        title: "غیرتخنیکي سروې",
        description:
          "غیرتخنیکي سروې د معلوماتو په راټولولو او تحلیل سره، پرته له فزیکي مداخلې، شکمنې خطرناکې سیمې پېژني او ارزوي.",
      },
      "technical-survey": {
        title: "تخنیکي سروې",
        description:
          "تخنیکي سروې د منظم ساحوي فعالیتونو له لارې شکمنې سیمې څېړي، څو د چاودېدونکو توکو شتون او د ککړتیا کچه معلومه کړي.",
      },
      "victim-assistance": {
        title: "د قربانیانو ملاتړ",
        description:
          "د قربانیانو ملاتړ له هغو کسانو سره مرسته کوي چې د ماینونو او د جګړې د چاودېدونکو پاتې شونو له امله زیانمن شوي، څو مناسبو مرستو او خدمتونو ته لاسرسی ومومي.",
      },
      "integrated-technical-survey-clearance": {
        title: "مدغم تخنیکي سروې او پاکول",
        description:
          "مدغم تخنیکي سروې او پاکول د سروې او پاکولو فعالیتونه په یوه همغږي عملیاتي بهیر کې سره یوځای کوي، څو چاودېدونکي ګواښونه وڅېړي او له منځه یې یوسي.",
      },
    },
  },
};

// ============================================================
// ACTIVITIES COMPONENT
// ============================================================

export default function Activities() {
  const [showAll, setShowAll] = useState(false);
  const [language, setLanguage] = useState(getLanguage);

  const shouldReduceMotion = useReducedMotion();
  const t = translations[language] || translations.en;

  useEffect(() => {
    const updateLanguage = () => {
      setLanguage(getLanguage());
    };

    window.addEventListener("languageChanged", updateLanguage);
    window.addEventListener("storage", updateLanguage);

    const interval = window.setInterval(updateLanguage, 300);

    return () => {
      window.removeEventListener("languageChanged", updateLanguage);
      window.removeEventListener("storage", updateLanguage);
      window.clearInterval(interval);
    };
  }, []);

  const isRTL = language !== "en";

  const visibleActivities = showAll ? whatWeDoData : whatWeDoData.slice(0, 4);

  return (
    <main lang={language} dir={isRTL ? "rtl" : "ltr"} className="bg-[#F7FBF8]">
      <section className="py-10 sm:py-12 lg:py-14">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-12">
          {/* HEADER */}

          <motion.div
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
            }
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
                {t.capabilities}
              </span>

              <span
                aria-hidden="true"
                className="h-[2px] w-8 rounded-full bg-[#F97316] sm:w-10"
              />
            </div>

            <h1 className="text-2xl font-extrabold leading-[1.3] tracking-[-0.04em] text-[#0F172A] sm:text-3xl lg:text-[2.7rem]">
              {t.heading}
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
              {t.description}
            </p>
          </motion.div>

          {/* ACTIVITIES GRID */}

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {visibleActivities.map((activity, index) => {
              const image = activity?.images?.[0] || "";
              const translatedActivity = t.activities[activity.slug] || {};

              const title =
                translatedActivity.title || activity.title || "DAFA Activity";

              const description =
                translatedActivity.description || activity.description || "";

              const slug = activity?.slug || "";

              return (
                <motion.article
                  key={slug || `activity-${index}`}
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 25 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.55,
                    delay: shouldReduceMotion ? 0 : (index % 3) * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group"
                >
                  <Link
                    to={`/what-we-do/${slug}`}
                    aria-label={`${t.explore}: ${title}`}
                    className="
                      relative block h-[450px] overflow-hidden rounded-2xl
                      border border-[#0B3D2E]/10 bg-[#0B3D2E]
                      shadow-[0_14px_35px_rgba(15,23,42,0.09)]
                      transition-all duration-500
                      hover:-translate-y-1
                      hover:shadow-[0_22px_50px_rgba(15,23,42,0.15)]
                      focus:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-[#F97316]
                      focus-visible:ring-offset-2
                      sm:h-[480px] sm:rounded-3xl lg:h-[500px]
                    "
                  >
                    {/* IMAGE */}

                    {image ? (
                      <img
                        src={image}
                        alt={title}
                        loading={index === 0 ? "eager" : "lazy"}
                        decoding="async"
                        className="
                          absolute inset-0 h-full w-full object-cover
                          transition-transform duration-[900ms] ease-out
                          group-hover:scale-[1.045]
                        "
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-[#0B3D2E]">
                        <span className="max-w-xs px-6 text-center text-sm font-semibold leading-6 text-white/70">
                          {t.fallback}
                        </span>
                      </div>
                    )}

                    {/* IMAGE OVERLAY */}

                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#031F18]/95 via-[#0B3D2E]/25 to-black/5"
                    />

                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[68%] bg-gradient-to-t from-[#031F18] via-[#031F18]/75 to-transparent"
                    />

                    {/* TOP META */}

                    <div className="absolute left-5 right-5 top-5 flex items-start justify-between sm:left-6 sm:right-6 sm:top-6">
                      <span className="text-3xl font-light leading-none tracking-[-0.05em] text-white/90 sm:text-4xl">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="rounded-full border border-white/20 bg-[#031F18]/40 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.16em] text-white/95 backdrop-blur-md">
                        {t.activity}
                      </span>
                    </div>

                    {/* CONTENT */}

                    <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 lg:p-7">
                      <div
                        aria-hidden="true"
                        className="mb-4 h-[3px] w-8 rounded-full bg-[#F97316] transition-all duration-500 group-hover:w-14"
                      />

                      <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white/60">
                        <span>{t.category}</span>

                        <span aria-hidden="true" className="text-white/25">
                          /
                        </span>

                        <span>{t.organization}</span>
                      </div>

                      <h2 className="max-w-[94%] text-xl font-extrabold leading-[1.3] tracking-[-0.025em] text-white sm:text-2xl">
                        {title}
                      </h2>

                      {description && (
                        <p className="mt-3 line-clamp-3 max-w-[95%] text-xs leading-6 text-white/70 sm:text-sm sm:leading-7">
                          {description}
                        </p>
                      )}

                      <span className="mt-5 inline-flex min-h-10 items-center gap-3 border-b border-white/30 pb-1 text-xs font-bold text-white transition-all duration-300 group-hover:gap-4 group-hover:border-[#F97316] group-hover:text-[#F97316]">
                        <span>{t.explore}</span>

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
                      className="pointer-events-none absolute inset-0 rounded-2xl border border-white/0 transition-colors duration-500 group-hover:border-white/20 sm:rounded-3xl"
                    />
                  </Link>
                </motion.article>
              );
            })}
          </div>

          {/* SHOW MORE / SHOW LESS */}

          {whatWeDoData.length > 4 && (
            <motion.div
              initial={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 15 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.5,
                delay: shouldReduceMotion ? 0 : 0.15,
              }}
              className="mt-8 flex justify-center sm:mt-10"
            >
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                aria-expanded={showAll}
                className="
                  group inline-flex min-h-[50px] items-center justify-center
                  gap-3 rounded-xl bg-[#0B3D2E] px-6 text-sm font-bold
                  text-white shadow-[0_8px_22px_rgba(11,61,46,0.13)]
                  transition-all duration-300
                  hover:-translate-y-0.5 hover:bg-[#0A5A42]
                  hover:shadow-[0_12px_28px_rgba(11,61,46,0.18)]
                  focus:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#F97316]
                  focus-visible:ring-offset-2
                "
              >
                <span>{showAll ? t.showLess : t.showMore}</span>

                {showAll ? (
                  <FaChevronUp
                    aria-hidden="true"
                    size={11}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5"
                  />
                ) : (
                  <FaChevronDown
                    aria-hidden="true"
                    size={11}
                    className="transition-transform duration-300 group-hover:translate-y-0.5"
                  />
                )}
              </button>
            </motion.div>
          )}
        </div>
      </section>
    </main>
  );
}
