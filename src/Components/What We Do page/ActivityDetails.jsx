import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowLeft, FaArrowRight, FaCheckCircle } from "react-icons/fa";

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
// TRANSLATIONS
// ============================================================

const translations = {
  en: {
    notFound: "Activity Not Found",
    notFoundDescription: "The requested activity could not be found.",
    back: "Back to What We Do",
    about: "About This Activity",
    overview: "Overview",
    ourWork: "Our Work",
    keyActivities: "Key Activities",
    activitiesDescription:
      "Our teams carry out a range of activities based on operational requirements, approved procedures, and humanitarian mine action standards.",
    fieldWork: "Field Work",
    activityInAction: "Activity in Action",
    exploreAll: "Explore All Activities",
    activities: {
      "manual-demining-teams": {
        title: "Manual Demining Teams",
        description:
          "DAFA's manual demining teams conduct systematic clearance operations to identify and remove landmines and other explosive hazards from contaminated areas.",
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
      "mechanical-mdu": {
        title: "Mechanical MDU",
        description:
          "Mechanical demining units support the clearance of contaminated land through the use of specialized machinery and trained technical personnel.",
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
      "improvised-explosive-devices": {
        title: "Improvised Explosive Devices",
        description:
          "DAFA supports humanitarian mine action activities addressing risks associated with improvised explosive devices and other explosive hazards.",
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
      "explosive-ordnance-disposal": {
        title: "Explosive Ordnance Disposal",
        description:
          "DAFA's EOD capability supports the safe identification, assessment and disposal of explosive ordnance and other hazardous items.",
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
      "explosive-ordnance-risk-education": {
        title: "Explosive Ordnance Risk Education",
        description:
          "Explosive Ordnance Risk Education helps communities understand explosive hazards and adopt safer behaviours in contaminated and potentially hazardous areas.",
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
      "mine-detection-dog-teams": {
        title: "Mine Detection Dog Teams",
        description:
          "Mine Detection Dog Teams support mine action operations by using trained dogs and handlers to help identify areas that may contain explosive hazards.",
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
      "natural-disaster-management": {
        title: "Support to Natural Disaster Management",
        description:
          "DAFA provides appropriate operational support to humanitarian efforts related to natural disaster management and emergency response.",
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
      "battle-area-clearance": {
        title: "Battle Area Clearance",
        description:
          "Battle Area Clearance focuses on identifying and clearing explosive remnants of war and unexploded ordnance from areas affected by armed conflict.",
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
      "area-clearance": {
        title: "Area Clearance",
        description:
          "DAFA conducts area clearance activities to identify and remove explosive hazards and help return contaminated land to safe use.",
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
      "non-technical-survey": {
        title: "Non-Technical Survey",
        description:
          "Non-Technical Survey collects and analyses information to identify, assess and define suspected hazardous areas without physical intervention.",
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
      "technical-survey": {
        title: "Technical Survey",
        description:
          "Technical Survey investigates suspected hazardous areas through systematic field activities to determine the presence and extent of explosive contamination.",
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
      "victim-assistance": {
        title: "Victim Assistance",
        description:
          "Victim Assistance supports people affected by landmines and explosive remnants of war by helping connect them with appropriate assistance and services.",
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
      "integrated-technical-survey-clearance": {
        title: "Integrated Technical Survey & Clearance",
        description:
          "Integrated Technical Survey and Clearance combines survey and clearance activities to investigate and address explosive hazards through an integrated operational approach.",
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
    },
  },

  fa: {
    notFound: "فعالیت یافت نشد",
    notFoundDescription: "فعالیت مورد نظر پیدا نشد.",
    back: "بازگشت به فعالیت‌های ما",
    about: "درباره این فعالیت",
    overview: "معرفی",
    ourWork: "فعالیت‌های ما",
    keyActivities: "فعالیت‌های اصلی",
    activitiesDescription:
      "تیم‌های ما بر اساس نیازهای عملیاتی، طرزالعمل‌های تأییدشده و معیارهای اقدامات بشردوستانه ماین‌پاکی فعالیت می‌کنند.",
    fieldWork: "فعالیت‌های ساحوی",
    activityInAction: "فعالیت در عمل",
    exploreAll: "مشاهده تمام فعالیت‌ها",
    activities: {
      "manual-demining-teams": {
        title: "تیم‌های ماین‌پاکی دستی",
        description:
          "تیم‌های ماین‌پاکی دستی DAFA عملیات منظم پاک‌سازی را برای شناسایی و برداشتن ماین‌ها و سایر مواد انفجاری از مناطق آلوده انجام می‌دهند.",
        overview:
          "ماین‌پاکی دستی بخش مهمی از اقدامات بشردوستانه ماین‌پاکی است. کارمندان آموزش‌دیده DAFA به‌صورت منظم مناطق مشکوک را شناسایی کرده و مطابق طرزالعمل‌ها و معیارهای ایمنی، مواد انفجاری را به‌گونه مصون پاک‌سازی می‌کنند.",
        activities: [
          "پاک‌سازی دستی ماین‌ها",
          "شناسایی خطرات",
          "عملیات جستجوی منظم",
          "آماده‌سازی و پاک‌سازی زمین",
          "تضمین کیفیت و طرزالعمل‌های ایمنی",
        ],
      },
      "mechanical-mdu": {
        title: "واحد ماین‌پاکی میخانیکی",
        description:
          "واحدهای ماین‌پاکی میخانیکی با استفاده از ماشین‌آلات تخصصی و کارمندان فنی آموزش‌دیده، در پاک‌سازی زمین‌های آلوده همکاری می‌کنند.",
        overview:
          "ماین‌پاکی میخانیکی توانایی مهمی برای پشتیبانی از عملیات بشردوستانه ماین‌پاکی فراهم می‌کند. ماشین‌آلات تخصصی در محیط‌های مناسب برای آماده‌سازی و پاک‌سازی مناطق آلوده استفاده می‌شوند.",
        activities: [
          "آماده‌سازی میخانیکی زمین",
          "پشتیبانی از پاک‌سازی میخانیکی",
          "آماده‌سازی مناطق آلوده",
          "طرزالعمل‌های ایمنی عملیاتی",
          "عملیات ماین‌پاکی با استفاده از ماشین‌آلات",
        ],
      },
      "improvised-explosive-devices": {
        title: "وسایل انفجاری دست‌ساز",
        description:
          "DAFA از فعالیت‌های بشردوستانه ماین‌پاکی برای رسیدگی به خطرات ناشی از وسایل انفجاری دست‌ساز و سایر مواد انفجاری حمایت می‌کند.",
        overview:
          "وسایل انفجاری دست‌ساز می‌توانند خطرات جدی برای جوامع، کارمندان بشردوستانه و زیربناها ایجاد کنند. کارمندان آموزش‌دیده DAFA مطابق طرزالعمل‌های تأییدشده برای رسیدگی مصون به این خطرات فعالیت می‌کنند.",
        activities: [
          "شناسایی خطرات انفجاری",
          "ارزیابی خطرات",
          "مدیریت خطرات",
          "ایمنی عملیاتی",
          "کاهش خطرات برای جوامع",
        ],
      },
      "explosive-ordnance-disposal": {
        title: "خنثی‌سازی مواد انفجاری",
        description:
          "توانایی EOD در DAFA از شناسایی، ارزیابی و خنثی‌سازی مصون مهمات انفجاری و سایر مواد خطرناک حمایت می‌کند.",
        overview:
          "خنثی‌سازی مهمات انفجاری به دانش تخصصی، کارمندان آموزش‌دیده و طرزالعمل‌های سخت‌گیرانه ایمنی نیاز دارد. فعالیت‌های EOD در DAFA به کاهش خطرات برای جوامع و کارمندان عملیاتی کمک می‌کند.",
        activities: [
          "شناسایی مهمات انفجاری",
          "ارزیابی خطرات",
          "رسیدگی به موارد EOD",
          "عملیات مصون خنثی‌سازی",
          "طرزالعمل‌های ایمنی پس از عملیات",
        ],
      },
      "explosive-ordnance-risk-education": {
        title: "آموزش آگاهی از خطرات مواد انفجاری",
        description:
          "آموزش آگاهی از خطرات مواد انفجاری به جوامع کمک می‌کند تا خطرات را بشناسند و در مناطق آلوده یا مشکوک رفتارهای مصون‌تری داشته باشند.",
        overview:
          "آموزش آگاهی از خطرات بخش اساسی اقدامات بشردوستانه ماین‌پاکی است. DAFA با جوامع همکاری می‌کند تا آگاهی از خطرات مواد انفجاری افزایش یافته و احتمال حوادث کاهش یابد.",
        activities: [
          "آگاهی‌دهی به جوامع",
          "آموزش ایمنی",
          "اطلاع‌رسانی درباره خطرات",
          "مشارکت با جوامع",
          "آگاهی از خطرات مواد انفجاری",
        ],
      },
      "mine-detection-dog-teams": {
        title: "تیم‌های سگ‌های ماین‌یاب",
        description:
          "تیم‌های سگ‌های ماین‌یاب با استفاده از سگ‌های آموزش‌دیده و مربیان آن‌ها، در شناسایی مناطق احتمالی آلوده به مواد انفجاری همکاری می‌کنند.",
        overview:
          "سگ‌های ماین‌یاب توانایی مهمی در اقدامات بشردوستانه ماین‌پاکی فراهم می‌کنند. این تیم‌ها با همکاری مربیان آموزش‌دیده، در بررسی و شناسایی آلودگی احتمالی مواد انفجاری نقش دارند.",
        activities: [
          "تشخیص ماین",
          "بررسی مناطق",
          "فعالیت سگ و مربی",
          "تأیید عملیاتی",
          "طرزالعمل‌های ایمنی و کیفیت",
        ],
      },
      "natural-disaster-management": {
        title: "حمایت از مدیریت حوادث طبیعی",
        description:
          "DAFA حمایت‌های عملیاتی مناسب را از تلاش‌های بشردوستانه مرتبط با مدیریت حوادث طبیعی و پاسخ‌دهی اضطراری فراهم می‌کند.",
        overview:
          "حوادث طبیعی می‌توانند چالش‌های جدی بشردوستانه ایجاد کنند. تجربه عملیاتی و توانایی‌های ساحوی DAFA می‌تواند از فعالیت‌های مناسب پاسخ‌دهی اضطراری و بشردوستانه حمایت کند.",
        activities: [
          "حمایت اضطراری",
          "هماهنگی ساحوی",
          "پاسخ‌دهی بشردوستانه",
          "کمک‌های عملیاتی",
          "حمایت از جوامع",
        ],
      },
      "battle-area-clearance": {
        title: "پاک‌سازی مناطق جنگی",
        description:
          "پاک‌سازی مناطق جنگی بر شناسایی و پاک‌سازی بقایای انفجاری جنگ و مهمات منفجرنشده از مناطق آسیب‌دیده از درگیری تمرکز دارد.",
        overview:
          "مناطق آسیب‌دیده از جنگ ممکن است حاوی مهمات منفجرنشده و سایر بقایای انفجاری باشند. پاک‌سازی مناطق جنگی به کاهش این خطرات و استفاده مصون از زمین‌های آسیب‌دیده کمک می‌کند.",
        activities: [
          "بررسی مناطق جنگی",
          "شناسایی خطرات انفجاری",
          "پاک‌سازی مهمات منفجرنشده",
          "کاهش محدوده مناطق آلوده",
          "مدیریت کیفیت و ایمنی",
        ],
      },
      "area-clearance": {
        title: "پاک‌سازی ساحات",
        description:
          "DAFA فعالیت‌های پاک‌سازی ساحات را برای شناسایی و برداشتن خطرات انفجاری و بازگرداندن زمین‌های آلوده به استفاده مصون انجام می‌دهد.",
        overview:
          "پاک‌سازی ساحات شامل عملیات منظم برای رسیدگی به مناطق آلوده تأییدشده است. این فعالیت‌ها به جوامع کمک می‌کنند تا از زمین‌ها برای خانه‌سازی، زراعت، زیربناها و سایر اهداف به‌گونه مصون استفاده کنند.",
        activities: [
          "پاک‌سازی مناطق آلوده",
          "جستجوی منظم",
          "برداشتن مواد انفجاری",
          "حمایت از آزادسازی زمین",
          "تضمین کیفیت",
        ],
      },
      "non-technical-survey": {
        title: "سروی غیرتخنیکی",
        description:
          "سروی غیرتخنیکی اطلاعات را برای شناسایی، ارزیابی و تعیین مناطق مشکوک به آلودگی، بدون مداخله فزیکی جمع‌آوری و تحلیل می‌کند.",
        overview:
          "سروی غیرتخنیکی بخش مهمی از روند آزادسازی زمین است. تیم‌های سروی از طریق گفتگو با جوامع، سوابق تاریخی و منابع موجود، اطلاعات مربوط به احتمال وجود مواد انفجاری را جمع‌آوری می‌کنند.",
        activities: [
          "مصاحبه با جوامع",
          "جمع‌آوری اطلاعات تاریخی",
          "ارزیابی خطرات",
          "شناسایی مناطق مشکوک به آلودگی",
          "مستندسازی آزادسازی زمین",
        ],
      },
      "technical-survey": {
        title: "سروی تخنیکی",
        description:
          "سروی تخنیکی از طریق فعالیت‌های منظم ساحوی، مناطق مشکوک را بررسی می‌کند تا وجود و میزان آلودگی مواد انفجاری مشخص شود.",
        overview:
          "سروی تخنیکی اطلاعات دقیق‌تری درباره مناطق مشکوک به آلودگی فراهم می‌کند. تیم‌های سروی فعالیت‌های ساحوی تأییدشده را برای تعیین نوع و میزان آلودگی انجام می‌دهند.",
        activities: [
          "بررسی ساحوی",
          "تأیید خطرات",
          "شناسایی حدود مناطق",
          "ارزیابی آلودگی",
          "مستندسازی تخنیکی",
        ],
      },
      "victim-assistance": {
        title: "حمایت از قربانیان",
        description:
          "حمایت از قربانیان به افرادی که از ماین‌ها و بقایای انفجاری جنگ آسیب دیده‌اند کمک می‌کند تا به خدمات و حمایت‌های مناسب دسترسی پیدا کنند.",
        overview:
          "هدف حمایت از قربانیان این است که افراد و جوامع آسیب‌دیده از رویدادهای مرتبط با ماین و مهمات انفجاری به حمایت‌ها، خدمات و فرصت‌های مناسب دسترسی پیدا کنند.",
        activities: [
          "حمایت از قربانیان",
          "مشارکت با جوامع",
          "معرفی به خدمات مناسب",
          "فعالیت‌های آگاهی‌دهی و حمایتی",
          "هماهنگی با نهادهای مرتبط",
        ],
      },
      "integrated-technical-survey-clearance": {
        title: "سروی تخنیکی و پاک‌سازی یکپارچه",
        description:
          "سروی تخنیکی و پاک‌سازی یکپارچه، فعالیت‌های سروی و پاک‌سازی را برای بررسی و رسیدگی به خطرات انفجاری در یک روش عملیاتی هماهنگ ترکیب می‌کند.",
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
    },
  },

  ps: {
    notFound: "فعالیت ونه موندل شوه",
    notFoundDescription: "غوښتل شوې فعالیت ونه موندل شو.",
    back: "زموږ فعالیتونو ته بېرته ستنېدل",
    about: "د دې فعالیت په اړه",
    overview: "لنډه پېژندنه",
    ourWork: "زموږ کار",
    keyActivities: "مهم فعالیتونه",
    activitiesDescription:
      "زموږ ټیمونه د عملیاتي اړتیاوو، تایید شویو کړنلارو او د بشري ماین پاکۍ د معیارونو له مخې بېلابېل فعالیتونه ترسره کوي.",
    fieldWork: "ساحوي کارونه",
    activityInAction: "فعالیت په عمل کې",
    exploreAll: "ټول فعالیتونه وګورئ",
    activities: {
      "manual-demining-teams": {
        title: "د لاسي ماین پاکۍ ټیمونه",
        description:
          "د DAFA د لاسي ماین پاکۍ ټیمونه په منظم ډول عملیات ترسره کوي، څو ماینونه او نور چاودېدونکي توکي په ککړو سیمو کې وپېژني او پاک یې کړي.",
        overview:
          "لاسي ماین پاکي د بشري ماین پاکۍ یوه مهمه برخه ده. د DAFA روزل شوي کارکوونکي په منظم ډول خطرناکې سیمې پېژني او د تایید شویو کړنلارو او خوندیتوب معیارونو سره سم چاودېدونکي توکي پاکوي.",
        activities: [
          "د ماینونو لاسي پاکول",
          "د خطرونو پېژندنه",
          "منظمې پلټنې",
          "د ځمکې چمتو کول او پاکول",
          "د کیفیت ډاډ او د خوندیتوب کړنلارې",
        ],
      },
      "mechanical-mdu": {
        title: "میخانیکي ماین پاکۍ واحد",
        description:
          "د میخانیکي ماین پاکۍ واحدونه د ځانګړو ماشینونو او روزل شوو تخنیکي کارکوونکو په مرسته د ککړو ځمکو په پاکولو کې مرسته کوي.",
        overview:
          "میخانیکي ماین پاکي د بشري ماین پاکۍ د عملیاتو لپاره مهم ظرفیت برابروي. ځانګړي ماشینونه په مناسبو سیمو کې د ککړو ځمکو د چمتو کولو او پاکولو لپاره کارول کېږي.",
        activities: [
          "د ځمکې میخانیکي چمتو کول",
          "د میخانیکي پاکولو ملاتړ",
          "د ککړو سیمو چمتو کول",
          "د عملیاتي خوندیتوب کړنلارې",
          "د ماشینونو په مرسته د ماین پاکۍ عملیات",
        ],
      },
      "improvised-explosive-devices": {
        title: "جوړ شوي چاودېدونکي وسایل",
        description:
          "DAFA د بشري ماین پاکۍ د هغو فعالیتونو ملاتړ کوي چې د جوړ شوو چاودېدونکو وسایلو او نورو چاودېدونکو خطرونو د مخنیوي لپاره ترسره کېږي.",
        overview:
          "جوړ شوي چاودېدونکي وسایل د خلکو، بشري کارکوونکو او زیربناوو لپاره جدي خطرونه رامنځته کولای شي. د DAFA روزل شوي کارکوونکي د تایید شویو عملیاتي کړنلارو له مخې له دغو خطرونو سره په خوندي ډول چلند کوي.",
        activities: [
          "د چاودېدونکو خطرونو پېژندنه",
          "د خطر ارزونه",
          "د خطرونو مدیریت",
          "عملیاتي خوندیتوب",
          "د ټولنې لپاره د خطرونو کمول",
        ],
      },
      "explosive-ordnance-disposal": {
        title: "د چاودېدونکو توکو شنډول",
        description:
          "د DAFA د EOD وړتیا د چاودېدونکو مهماتو او نورو خطرناکو توکو په خوندي پېژندنه، ارزونه او شنډولو کې مرسته کوي.",
        overview:
          "د چاودېدونکو مهماتو شنډول ځانګړې پوهې، روزل شوو کارکوونکو او د خوندیتوب سختو کړنلارو ته اړتیا لري. د DAFA د EOD فعالیتونه د خلکو او عملیاتي کارکوونکو لپاره د خطرونو په کمولو کې مرسته کوي.",
        activities: [
          "د چاودېدونکو مهماتو پېژندنه",
          "د خطر ارزونه",
          "د EOD ځوابي فعالیتونه",
          "د شنډولو خوندي عملیات",
          "له عملیاتو وروسته د خوندیتوب کړنلارې",
        ],
      },
      "explosive-ordnance-risk-education": {
        title: "د چاودېدونکو توکو د خطرونو په اړه پوهاوی",
        description:
          "د چاودېدونکو توکو د خطرونو په اړه زده کړه له خلکو سره مرسته کوي چې خطرونه وپېژني او په ککړو یا مشکوکو سیمو کې خوندي چلند وکړي.",
        overview:
          "د خطرونو په اړه پوهاوی د بشري ماین پاکۍ یوه اړینه برخه ده. DAFA له ټولنو سره کار کوي، څو د چاودېدونکو توکو په اړه پوهاوی زیات او د پېښو احتمال کم کړي.",
        activities: [
          "د ټولنې پوهاوی",
          "د خوندیتوب زده کړه",
          "د خطرونو په اړه معلومات ورکول",
          "له ټولنې سره اړیکې",
          "د چاودېدونکو خطرونو په اړه پوهاوی",
        ],
      },
      "mine-detection-dog-teams": {
        title: "د ماین موندونکو سپیو ټیمونه",
        description:
          "د ماین موندونکو سپیو ټیمونه د روزل شوو سپیو او روزونکو په مرسته د هغو سیمو په پېژندلو کې مرسته کوي چې ښايي چاودېدونکي توکي ولري.",
        overview:
          "د ماین موندونکي سپي د بشري ماین پاکۍ په برخه کې مهم رول لري. دا ټیمونه له روزل شوو روزونکو سره په ګډه د احتمالي چاودېدونکو ککړتیاوو په پلټنه او پېژندنه کې مرسته کوي.",
        activities: [
          "د ماینونو موندل",
          "د سیمو پلټنه",
          "د سپي او روزونکي عملیات",
          "عملیاتي تایید",
          "د خوندیتوب او کیفیت کړنلارې",
        ],
      },
      "natural-disaster-management": {
        title: "د طبیعي پېښو د مدیریت ملاتړ",
        description:
          "DAFA د طبیعي پېښو د مدیریت او بېړنیو حالاتو د ځواب ویلو اړوندو بشري هڅو لپاره مناسب عملیاتي ملاتړ برابروي.",
        overview:
          "طبیعي پېښې ستر بشري ستونزې رامنځته کولای شي. د DAFA عملیاتي تجربه او ساحوي وړتیاوې د بېړنیو او بشري مرستو په مناسبو فعالیتونو کې مرسته کولای شي.",
        activities: [
          "بېړنی ملاتړ",
          "ساحوي همغږي",
          "بشري مرستې",
          "عملیاتي مرسته",
          "د ټولنې ملاتړ",
        ],
      },
      "battle-area-clearance": {
        title: "د جګړې د سیمو پاکول",
        description:
          "د جګړې د سیمو پاکول د جګړو له امله په زیانمنو سیمو کې د جګړې د پاتې چاودېدونکو توکو او نه چاودېدلو مهماتو پېژندنه او پاکول رانغاړي.",
        overview:
          "د جګړو له امله اغېزمنې شوې سیمې کېدای شي ناچاودېدلي مهمات او نور چاودېدونکي پاتې شوني ولري. د جګړې د سیمو پاکول دغه خطرونه کموي او د ځمکې خوندي کارونې ته لاره هواروي.",
        activities: [
          "د جګړې د سیمو پلټنه",
          "د چاودېدونکو خطرونو پېژندنه",
          "د ناچاودېدلو مهماتو پاکول",
          "د ککړې سیمې محدودول",
          "د کیفیت او خوندیتوب مدیریت",
        ],
      },
      "area-clearance": {
        title: "د سیمو پاکول",
        description:
          "DAFA د چاودېدونکو خطرونو د پېژندلو او لرې کولو لپاره د سیمو د پاکولو فعالیتونه ترسره کوي، څو ککړې ځمکې بېرته خوندي کارونې ته چمتو شي.",
        overview:
          "د سیمو پاکول د تایید شویو خطرناکو سیمو د پاکولو لپاره منظم عملیات دي. دغه فعالیتونه خلکو ته زمینه برابروي چې ځمکې د کورونو، کرنې، زیربناوو او نورو موخو لپاره په خوندي ډول وکاروي.",
        activities: [
          "د خطرناکو سیمو پاکول",
          "منظمې پلټنې",
          "د چاودېدونکو خطرونو لرې کول",
          "د ځمکې د بېرته کارونې ملاتړ",
          "د کیفیت ډاډ",
        ],
      },
      "non-technical-survey": {
        title: "غیرتخنیکي سروې",
        description:
          "غیرتخنیکي سروې د فزیکي مداخلې پرته معلومات راټولوي او ارزوي، څو مشکوکې خطرناکې سیمې وپېژني او مشخصې کړي.",
        overview:
          "غیرتخنیکي سروې د ځمکې د بېرته کارونې یوه مهمه برخه ده. د سروې ټیمونه له خلکو سره د خبرو، تاریخي اسنادو او نورو شته سرچینو له لارې معلومات راټولوي، څو د چاودېدونکو خطرونو احتمالي شتون معلوم کړي.",
        activities: [
          "له خلکو سره مرکې",
          "د تاریخي معلوماتو راټولول",
          "د خطر ارزونه",
          "د مشکوکو خطرناکو سیمو پېژندنه",
          "د ځمکې د بېرته کارونې اسناد",
        ],
      },
      "technical-survey": {
        title: "تخنیکي سروې",
        description:
          "تخنیکي سروې د منظمو ساحوي فعالیتونو له لارې مشکوکې خطرناکې سیمې څېړي، څو د چاودېدونکو توکو شتون او اندازه معلومه کړي.",
        overview:
          "تخنیکي سروې د مشکوکو خطرناکو سیمو په اړه لا ډېر دقیق معلومات برابروي. د سروې ټیمونه د ککړتیا د ډول او اندازې د معلومولو لپاره تایید شوي ساحوي فعالیتونه ترسره کوي.",
        activities: [
          "ساحوي پلټنه",
          "د خطر تایید",
          "د سیمې د حدودو پېژندنه",
          "د ککړتیا ارزونه",
          "تخنیکي اسناد",
        ],
      },
      "victim-assistance": {
        title: "د قربانیانو ملاتړ",
        description:
          "د قربانیانو ملاتړ له هغو خلکو سره مرسته کوي چې د ماینونو او د جګړې د چاودېدونکو پاتې شونو له امله زیانمن شوي وي، څو مناسبو مرستو او خدمتونو ته لاسرسی ومومي.",
        overview:
          "د قربانیانو د ملاتړ موخه دا ده چې د ماینونو او چاودېدونکو مهماتو د پېښو له امله زیانمن شوي کسان او ټولنې مناسبو مرستو، خدمتونو او فرصتونو ته لاسرسی ومومي.",
        activities: [
          "د قربانیانو ملاتړ",
          "له ټولنې سره اړیکې",
          "مناسبو خدمتونو ته راجع کول",
          "د پوهاوي او ملاتړ فعالیتونه",
          "له اړوندو ادارو سره همغږي",
        ],
      },
      "integrated-technical-survey-clearance": {
        title: "مدغم تخنیکي سروې او پاکول",
        description:
          "مدغم تخنیکي سروې او پاکول د سروې او پاکولو فعالیتونه سره یوځای کوي، څو د چاودېدونکو خطرونو پلټنه او له منځه وړل په همغږۍ ترسره شي.",
        overview:
          "مدغم سروې او پاکول تخنیکي پلټنې او د پاکولو فعالیتونه په یوه همغږي عملیاتي بهیر کې سره یوځای کوي. دا طریقه د ککړې ځمکې په اغېزمنه پېژندنه او بېرته کارونې کې مرسته کوي.",
        activities: [
          "تخنیکي پلټنه",
          "د خطر تایید",
          "د پاکولو عملیات",
          "د ځمکې د بېرته کارونې ملاتړ",
          "د کیفیت ډاډ او اسناد",
        ],
      },
    },
  },
};

// ============================================================
// ACTIVITY DATA
// ============================================================

const whatWeDoData = [
  {
    slug: "manual-demining-teams",
    abbreviation: "MDT",
    images: [
      "/images/what-we-do/manual-demining-1.jpg",
      "/images/what-we-do/manual-demining-2.jpg",
      "/images/what-we-do/manual-demining-3.jpg",
    ],
  },
  {
    slug: "mechanical-mdu",
    abbreviation: "MDU",
    images: [
      "/images/what-we-do/mechanical-mdu-1.jpg",
      "/images/what-we-do/mechanical-mdu-2.jpg",
      "/images/what-we-do/mechanical-mdu-3.jpg",
    ],
  },
  {
    slug: "improvised-explosive-devices",
    abbreviation: "IED",
    images: [
      "/images/what-we-do/ied-1.jpg",
      "/images/what-we-do/ied-2.jpg",
      "/images/what-we-do/ied-3.jpg",
    ],
  },
  {
    slug: "explosive-ordnance-disposal",
    abbreviation: "EOD",
    images: [
      "/images/what-we-do/eod-1.jpg",
      "/images/what-we-do/eod-2.jpg",
      "/images/what-we-do/eod-3.jpg",
    ],
  },
  {
    slug: "explosive-ordnance-risk-education",
    abbreviation: "EORE",
    images: [
      "/images/what-we-do/eore-1.jpg",
      "/images/what-we-do/eore-2.jpg",
      "/images/what-we-do/eore-3.jpg",
    ],
  },
  {
    slug: "mine-detection-dog-teams",
    abbreviation: "MDD",
    images: [
      "/images/what-we-do/mdd-1.jpg",
      "/images/what-we-do/mdd-2.jpg",
      "/images/what-we-do/mdd-3.jpg",
    ],
  },
  {
    slug: "natural-disaster-management",
    abbreviation: "NDM",
    images: [
      "/images/what-we-do/natural-disaster-1.jpg",
      "/images/what-we-do/natural-disaster-2.jpg",
      "/images/what-we-do/natural-disaster-3.jpg",
    ],
  },
  {
    slug: "battle-area-clearance",
    abbreviation: "BAC",
    images: [
      "/images/what-we-do/bac-1.jpg",
      "/images/what-we-do/bac-2.jpg",
      "/images/what-we-do/bac-3.jpg",
    ],
  },
  {
    slug: "area-clearance",
    abbreviation: "AC",
    images: [
      "/images/what-we-do/area-clearance-1.jpg",
      "/images/what-we-do/area-clearance-2.jpg",
      "/images/what-we-do/area-clearance-3.jpg",
    ],
  },
  {
    slug: "non-technical-survey",
    abbreviation: "NTS",
    images: [
      "/images/what-we-do/nts-1.jpg",
      "/images/what-we-do/nts-2.jpg",
      "/images/what-we-do/nts-3.jpg",
    ],
  },
  {
    slug: "technical-survey",
    abbreviation: "TS",
    images: [
      "/images/what-we-do/ts-1.jpg",
      "/images/what-we-do/ts-2.jpg",
      "/images/what-we-do/ts-3.jpg",
    ],
  },
  {
    slug: "victim-assistance",
    abbreviation: "VA",
    images: [
      "/images/what-we-do/victim-assistance-1.jpg",
      "/images/what-we-do/victim-assistance-2.jpg",
      "/images/what-we-do/victim-assistance-3.jpg",
    ],
  },
  {
    slug: "integrated-technical-survey-clearance",
    abbreviation: "ITSC",
    images: [
      "/images/what-we-do/integrated-1.jpg",
      "/images/what-we-do/integrated-2.jpg",
      "/images/what-we-do/integrated-3.jpg",
    ],
  },
];

// ============================================================
// ACTIVITY NOT FOUND
// ============================================================

function ActivityNotFound({ t, isRTL }) {
  return (
    <main
      lang={isRTL ? "fa" : "en"}
      dir={isRTL ? "rtl" : "ltr"}
      className="min-h-screen bg-white"
    >
      <section className="flex min-h-[60vh] items-center justify-center px-5">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#0F172A]">{t.notFound}</h1>

          <p className="mt-4 text-slate-500">{t.notFoundDescription}</p>

          <Link
            to="/what-we-do"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#087B5A] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#0B3D2E]"
          >
            {isRTL ? <FaArrowRight size={12} /> : <FaArrowLeft size={12} />}
            {t.back}
          </Link>
        </div>
      </section>
    </main>
  );
}

// ============================================================
// ACTIVITY DETAILS PAGE
// ============================================================

export default function ActivityDetails() {
  const { slug } = useParams();

  const [language, setLanguage] = useState(getLanguage);

  const t = translations[language] || translations.en;
  const isRTL = language !== "en";

  // Listen for language changes from the navbar.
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

  const activity = whatWeDoData.find((item) => item.slug === slug);
  const content = t.activities[slug];

  if (!activity || !content) {
    return <ActivityNotFound t={t} isRTL={isRTL} />;
  }

  return (
    <main lang={language} dir={isRTL ? "rtl" : "ltr"} className="bg-white">
      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative overflow-hidden bg-[#06281E]">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#A7F3D0]/10 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#0284C7]/10 blur-3xl" />

        <div className="pointer-events-none absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:60px_60px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24 lg:px-10 lg:py-28">
          {/* BACK BUTTON */}

          <motion.div
            initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              to="/what-we-do"
              className="inline-flex items-center gap-2 text-sm font-semibold text-green-50/70 transition hover:text-white"
            >
              {isRTL ? <FaArrowRight size={12} /> : <FaArrowLeft size={12} />}
              {t.back}
            </Link>
          </motion.div>

          {/* HERO CONTENT */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mt-10 max-w-4xl"
          >
            <span className="inline-flex rounded-lg bg-[#A7F3D0]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#A7F3D0]">
              {activity.abbreviation}
            </span>

            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
              {content.title}
            </h1>

            <p className="mt-6 max-w-3xl text-base leading-8 text-green-50/70 sm:text-lg">
              {content.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <section className="py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* OVERVIEW */}

          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="overflow-hidden rounded-3xl"
            >
              <img
                src={activity.images[0]}
                alt={content.title}
                loading="lazy"
                className="h-[420px] w-full object-cover transition duration-700 hover:scale-105"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: isRTL ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#087B5A]">
                {t.about}
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
                {t.overview}
              </h2>

              <p className="mt-6 text-base leading-8 text-slate-600">
                {content.overview}
              </p>
            </motion.div>
          </div>

          {/* KEY ACTIVITIES */}

          <motion.section
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-24"
          >
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#087B5A]">
                {t.ourWork}
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
                {t.keyActivities}
              </h2>

              <p className="mt-4 text-base leading-7 text-slate-500">
                {t.activitiesDescription}
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {content.activities.map((item, index) => (
                <motion.div
                  key={`${activity.slug}-${index}`}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.05,
                  }}
                  className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 transition hover:border-[#087B5A]/30 hover:bg-white hover:shadow-md"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#087B5A]/10 text-[#087B5A]">
                    <FaCheckCircle size={15} />
                  </span>

                  <span className="text-sm font-semibold leading-6 text-[#0F172A]">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* =================================================
              IMAGE GALLERY
          ================================================= */}

          <motion.section
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-24"
          >
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#087B5A]">
                {t.fieldWork}
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
                {t.activityInAction}
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {activity.images.map((image, index) => (
                <motion.div
                  key={image}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{
                    once: true,
                    amount: 0.2,
                  }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                  className="group overflow-hidden rounded-2xl bg-[#E8F3EF]"
                >
                  <img
                    src={image}
                    alt={`${content.title} ${index + 1}`}
                    loading="lazy"
                    className="h-72 w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* =================================================
              BACK CTA
          ================================================= */}

          <div className="mt-20 flex justify-center">
            <Link
              to="/what-we-do"
              className="group inline-flex items-center gap-3 rounded-xl bg-[#087B5A] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#0B3D2E]"
            >
              {t.exploreAll}

              {isRTL ? (
                <FaArrowLeft
                  size={12}
                  className="transition-transform group-hover:-translate-x-1"
                />
              ) : (
                <FaArrowRight
                  size={12}
                  className="transition-transform group-hover:translate-x-1"
                />
              )}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
