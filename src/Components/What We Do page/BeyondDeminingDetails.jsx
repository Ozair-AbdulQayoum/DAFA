import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowLeft, FaArrowRight, FaCheckCircle } from "react-icons/fa";

// =====================================================
// LANGUAGE
// =====================================================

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

// =====================================================
// TRANSLATIONS
// =====================================================

const translations = {
  en: {
    notFound: "Activity Not Found",
    notFoundDescription:
      "The humanitarian activity you are looking for could not be found.",
    back: "Back to Humanitarian Support",
    support: "Humanitarian Support",
    overview: "Overview",
    ourFocus: "Our Focus",
    keyAreas: "Key Areas",
    fieldActivities: "Field Activities",
    workInAction: "Our Work in Action",
    galleryDescription:
      "Explore DAFA's humanitarian activities and community-focused work through the field.",
    whatWeDo: "What We Do",
    keyActivities: "Key Activities",
    activitiesDescription:
      "Our humanitarian interventions are designed around community needs and delivered through coordinated activities.",
    ourImpact: "Our Impact",
    supportingCommunities: "Supporting Communities",
    exploreMineAction: "Explore Mine Action Activities",
    activities: {
      "vocational-training": {
        title: "Vocational Training",
        shortTitle: "Vocational Training",
        description:
          "DAFA supports vulnerable and affected communities through vocational training opportunities that help people develop practical skills, strengthen livelihoods, and improve economic resilience.",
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

      "cash-for-work-intervention": {
        title: "Cash for Work Intervention",
        shortTitle: "Cash for Work",
        description:
          "DAFA's Cash for Work interventions provide temporary employment opportunities while supporting useful community activities and helping vulnerable households meet immediate needs.",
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

      "emergency-relief": {
        title: "Emergency Relief",
        shortTitle: "Emergency Relief",
        description:
          "DAFA provides humanitarian emergency support to communities affected by crises, helping address immediate needs and contributing to coordinated emergency response efforts.",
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

      "other-humanitarian-support": {
        title: "Other Humanitarian Support",
        shortTitle: "Humanitarian Support",
        description:
          "DAFA's humanitarian support extends beyond demining through community-focused initiatives that respond to emerging needs and support vulnerable populations.",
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
    },
  },

  fa: {
    notFound: "فعالیت یافت نشد",
    notFoundDescription: "فعالیت بشردوستانه مورد نظر شما پیدا نشد.",
    back: "بازگشت به حمایت‌های بشردوستانه",
    support: "حمایت‌های بشردوستانه",
    overview: "معرفی",
    ourFocus: "تمرکز ما",
    keyAreas: "بخش‌های اصلی",
    fieldActivities: "فعالیت‌های ساحوی",
    workInAction: "فعالیت‌های ما در عمل",
    galleryDescription:
      "با فعالیت‌های بشردوستانه DAFA و کارهای آن در حمایت از جوامع آشنا شوید.",
    whatWeDo: "فعالیت‌های ما",
    keyActivities: "فعالیت‌های اصلی",
    activitiesDescription:
      "فعالیت‌های بشردوستانه ما بر اساس نیازهای جوامع طراحی شده و از طریق برنامه‌های هماهنگ اجرا می‌شوند.",
    ourImpact: "تأثیر فعالیت‌های ما",
    supportingCommunities: "حمایت از جوامع",
    exploreMineAction: "مشاهده فعالیت‌های ماین‌پاکی",

    activities: {
      "vocational-training": {
        title: "آموزش‌های حرفه‌ای",
        shortTitle: "آموزش‌های حرفه‌ای",
        description:
          "DAFA از طریق فراهم‌سازی فرصت‌های آموزش حرفه‌ای، از جوامع آسیب‌پذیر و آسیب‌دیده حمایت می‌کند تا افراد مهارت‌های عملی بیاموزند، معیشت خود را تقویت کنند و توانایی اقتصادی‌شان را بهبود بخشند.",
        overview:
          "آموزش حرفه‌ای بخش مهمی از حمایت‌های بشردوستانه DAFA فراتر از فعالیت‌های ماین‌پاکی است. DAFA از طریق آموزش مهارت‌ها و فرصت‌های یادگیری عملی، به اعضای آسیب‌پذیر جوامع کمک می‌کند تا دانش و توانایی‌هایی کسب کنند که زمینه اشتغال، درآمدزایی و معیشت پایدار را فراهم می‌سازد.",
        focus:
          "این برنامه بر مهارت‌های عملی تمرکز دارد که با نیازهای جوامع مطابقت داشته و می‌توانند فرصت‌هایی برای بهبود وضعیت اقتصادی اشتراک‌کنندگان فراهم کنند.",
        activities: [
          "شناسایی نیازهای آموزشی جوامع",
          "انتخاب اشتراک‌کنندگان واجد شرایط",
          "آموزش مهارت‌های حرفه‌ای و عملی",
          "آموزش‌های تخنیکی و عملی",
          "توسعه مهارت‌های معیشتی",
          "آموزش‌های مبتنی بر جامعه",
          "حمایت از فرصت‌های کاریابی",
          "حمایت از درآمدزایی",
          "نظارت و پیگیری",
        ],
        impact:
          "آموزش حرفه‌ای با فراهم‌سازی مهارت‌های عملی و فرصت‌های یادگیری می‌تواند به افراد کمک کند تا معیشت خود را تقویت کرده و مشارکت بیشتری در فعالیت‌های اقتصادی محلی داشته باشند.",
      },

      "cash-for-work-intervention": {
        title: "برنامه کار در برابر پول نقد",
        shortTitle: "کار در برابر پول نقد",
        description:
          "برنامه‌های کار در برابر پول نقد DAFA فرصت‌های کاری موقت فراهم می‌کنند، از فعالیت‌های مفید اجتماعی حمایت می‌نمایند و به خانواده‌های آسیب‌پذیر در تأمین نیازهای فوری کمک می‌کنند.",
        overview:
          "برنامه کار در برابر پول نقد برای اعضای آسیب‌پذیر جوامع فرصت‌های کاری کوتاه‌مدت فراهم می‌کند و هم‌زمان از فعالیت‌های عملی و مفید اجتماعی حمایت می‌نماید. این روش حمایت فوری معیشتی را با فعالیت‌هایی ترکیب می‌کند که به بازسازی و تقویت جوامع کمک می‌کنند.",
        focus:
          "این برنامه بر ایجاد فرصت‌های موقت درآمدزایی تمرکز دارد و جوامع محلی را در فعالیت‌هایی شامل می‌سازد که به نیازهای بشردوستانه و اجتماعی شناسایی‌شده پاسخ می‌دهند.",
        activities: [
          "ارزیابی نیازهای جوامع",
          "شناسایی فعالیت‌های دارای اولویت",
          "انتخاب اشتراک‌کنندگان واجد شرایط",
          "فراهم‌سازی فرصت‌های کاری کوتاه‌مدت",
          "فعالیت‌های کاری مبتنی بر جامعه",
          "کمک نقدی از طریق اشتغال",
          "مشارکت جوامع محلی",
          "نظارت بر فعالیت‌ها",
          "گزارش‌دهی و پیگیری",
        ],
        impact:
          "برنامه کار در برابر پول نقد می‌تواند حمایت مالی موقت برای خانواده‌های آسیب‌پذیر فراهم کند و در عین حال مشارکت اجتماعی و اجرای اولویت‌های محلی را تقویت نماید.",
      },

      "emergency-relief": {
        title: "کمک‌های اضطراری",
        shortTitle: "کمک‌های اضطراری",
        description:
          "DAFA برای جوامع آسیب‌دیده از بحران‌ها حمایت‌های بشردوستانه اضطراری فراهم می‌کند تا نیازهای فوری آنان برطرف شده و تلاش‌های هماهنگ پاسخ‌دهی اضطراری تقویت گردد.",
        overview:
          "حمایت‌های بشردوستانه DAFA فراتر از فعالیت‌های ماین‌پاکی بوده و شامل کمک به جوامعی می‌شود که با چالش‌های فوری بشردوستانه روبه‌رو هستند. فعالیت‌های کمک اضطراری برای پاسخ‌گویی به نیازهای فوری و حمایت مناسب از افراد و خانواده‌های آسیب‌دیده طراحی شده‌اند.",
        focus:
          "حمایت اضطراری بر شناخت نیازهای فوری جوامع، هماهنگی کمک‌ها و فراهم‌سازی حمایت‌های بشردوستانه مناسب با همکاری نهادهای مربوط تمرکز دارد.",
        activities: [
          "ارزیابی نیازهای اضطراری",
          "شناسایی خانواده‌های آسیب‌دیده",
          "کمک‌های بشردوستانه",
          "توزیع مواد و لوازم ضروری",
          "حمایت اضطراری از افراد آسیب‌پذیر",
          "پاسخ‌دهی در سطح جامعه",
          "هماهنگی با شرکای بشردوستانه",
          "نظارت بر پاسخ‌دهی اضطراری",
          "پیگیری پس از پاسخ‌دهی",
        ],
        impact:
          "فعالیت‌های کمک اضطراری به جوامع آسیب‌دیده کمک می‌کنند تا با چالش‌های فوری مقابله کرده و در شرایط دشوار از حمایت‌های ضروری برخوردار شوند.",
      },

      "other-humanitarian-support": {
        title: "سایر حمایت‌های بشردوستانه",
        shortTitle: "حمایت‌های بشردوستانه",
        description:
          "حمایت‌های بشردوستانه DAFA فراتر از ماین‌پاکی بوده و از طریق ابتکارات اجتماعی به نیازهای جدید پاسخ داده و از افراد و جوامع آسیب‌پذیر حمایت می‌کند.",
        overview:
          "DAFA علاوه بر فعالیت‌های اصلی ماین‌پاکی، در تلاش‌های گسترده‌تر بشردوستانه برای حمایت از جوامع آسیب‌پذیر نیز سهم می‌گیرد. این ابتکارات بر اساس شرایط محلی و نیازهای جوامع تنظیم شده و ممکن است با هماهنگی شرکا و سایر نهادهای بشردوستانه اجرا شوند.",
        focus:
          "فعالیت‌های حمایت بشردوستانه برای تکمیل کارهای ماین‌پاکی DAFA طراحی شده‌اند تا به نیازهای مناسب جوامع پاسخ داده و از افراد آسیب‌دیده حمایت کنند.",
        activities: [
          "ابتکارات حمایتی برای جوامع",
          "کمک‌های بشردوستانه",
          "حمایت از جوامع آسیب‌پذیر",
          "ارزیابی نیازهای جوامع",
          "حمایت اضطراری و بازسازی",
          "مشارکت با جوامع",
          "هماهنگی با شرکای بشردوستانه",
          "معرفی به خدمات و فعالیت‌های حمایتی",
          "نظارت و پیگیری",
        ],
        impact:
          "این ابتکارات به DAFA فرصت می‌دهند تا در تلاش‌های گسترده‌تر بشردوستانه سهم گرفته و در کنار فعالیت‌های اصلی ماین‌پاکی، حمایت‌های جامعه‌محور فراهم کند.",
      },
    },
  },

  ps: {
    notFound: "فعالیت ونه موندل شوه",
    notFoundDescription: "هغه بشري فعالیت چې تاسو یې لټوئ، ونه موندل شو.",
    back: "بشري مرستو ته بېرته ستنېدل",
    support: "بشري مرستې",
    overview: "لنډه پېژندنه",
    ourFocus: "زموږ تمرکز",
    keyAreas: "مهمې برخې",
    fieldActivities: "ساحوي فعالیتونه",
    workInAction: "زموږ فعالیتونه په عمل کې",
    galleryDescription:
      "د DAFA بشري فعالیتونه او د ټولنو د ملاتړ ساحوي کارونه وګورئ.",
    whatWeDo: "زموږ فعالیتونه",
    keyActivities: "مهم فعالیتونه",
    activitiesDescription:
      "زموږ بشري مرستې د ټولنو د اړتیاوو پر بنسټ طرحه کېږي او د همغږو فعالیتونو له لارې پلي کېږي.",
    ourImpact: "زموږ اغېز",
    supportingCommunities: "د ټولنو ملاتړ",
    exploreMineAction: "د ماین پاکۍ فعالیتونه وګورئ",

    activities: {
      "vocational-training": {
        title: "مسلکي زده کړې",
        shortTitle: "مسلکي زده کړې",
        description:
          "DAFA د مسلکي زده کړو د فرصتونو له لارې له زیانمنو او اغېزمنو ټولنو ملاتړ کوي، څو خلک عملي مهارتونه زده کړي، خپل ژوند ښه کړي او اقتصادي پیاوړتیا ترلاسه کړي.",
        overview:
          "مسلکي زده کړې د ماین پاکۍ تر فعالیتونو هاخوا د DAFA د بشري مرستو یوه مهمه برخه ده. DAFA د مهارتونو د پراختیا او عملي زده کړو له لارې له زیانمنو خلکو سره مرسته کوي، څو داسې پوهه او وړتیاوې ترلاسه کړي چې د کارموندنې، عاید ترلاسه کولو او دوامدار ژوند زمینه برابروي.",
        focus:
          "دا پروګرام پر هغو عملي مهارتونو تمرکز کوي چې د ټولنې اړتیاوو ته ځواب وایي او ګډونوالو ته د خپل اقتصادي وضعیت د ښه کولو فرصتونه برابروي.",
        activities: [
          "د ټولنې د روزنیزو اړتیاوو پېژندنه",
          "د وړ ګډونوالو ټاکنه",
          "د مسلکي او عملي مهارتونو پراختیا",
          "تخنیکي او عملي روزنه",
          "د ژوند د چارو اړوندو مهارتونو پراختیا",
          "د ټولنې پر بنسټ روزنه",
          "د کارموندنې د فرصتونو ملاتړ",
          "د عاید ترلاسه کولو ملاتړ",
          "څارنه او تعقیب",
        ],
        impact:
          "د عملي مهارتونو او زده کړو د فرصتونو په برابرولو سره، مسلکي زده کړې له خلکو سره مرسته کوي چې خپل ژوند ښه کړي او په سیمه ییزو اقتصادي فعالیتونو کې زیاته ونډه واخلي.",
      },

      "cash-for-work-intervention": {
        title: "د کار په بدل کې د نغدو پیسو پروګرام",
        shortTitle: "کار د نغدو پیسو په بدل کې",
        description:
          "د DAFA د کار په بدل کې د نغدو پیسو پروګرامونه لنډمهاله کاري فرصتونه برابروي، د ټولنې د ګټورو فعالیتونو ملاتړ کوي او له زیانمنو کورنیو سره د هغوی د فوري اړتیاوو په پوره کولو کې مرسته کوي.",
        overview:
          "د کار په بدل کې د نغدو پیسو پروګرام د ټولنې زیانمنو غړو ته لنډمهاله کاري فرصتونه برابروي او په ورته وخت کې د ټولنې د ګټورو فعالیتونو ملاتړ کوي. دا طریقه د ژوند د اړتیاوو لنډمهاله ملاتړ له هغو فعالیتونو سره یوځای کوي چې د ټولنې په بیا رغونه او پیاوړتیا کې مرسته کوي.",
        focus:
          "دا پروګرام د لنډمهاله عاید فرصتونو پر برابرولو تمرکز کوي او سیمه ییز خلک په هغو فعالیتونو کې شاملوي چې د بشري او ټولنیزو اړتیاوو ځواب وي.",
        activities: [
          "د ټولنې د اړتیاوو ارزونه",
          "د لومړیتوب لرونکو فعالیتونو پېژندنه",
          "د وړ ګډونوالو ټاکنه",
          "لنډمهاله کاري فرصتونه",
          "د ټولنې پر بنسټ کاري فعالیتونه",
          "د کار له لارې نغدي مرسته",
          "د سیمه ییزې ټولنې ګډون",
          "د فعالیتونو څارنه",
          "راپور ورکول او تعقیب",
        ],
        impact:
          "د کار په بدل کې د نغدو پیسو پروګرام له زیانمنو کورنیو سره لنډمهاله مالي مرسته کوي، د ټولنې ګډون زیاتوي او د سیمه ییزو لومړیتوبونو په پلي کولو کې مرسته کوي.",
      },

      "emergency-relief": {
        title: "بېړنۍ مرستې",
        shortTitle: "بېړنۍ مرستې",
        description:
          "DAFA له هغو ټولنو سره بشري بېړنۍ مرستې کوي چې له بحرانونو سره مخ دي، څو د هغوی فوري اړتیاوې پوره او د بېړنیو مرستو همغږي پیاوړې شي.",
        overview:
          "د DAFA بشري مرستې د ماین پاکۍ تر فعالیتونو هاخوا هغو ټولنو ته هم رسېږي چې له بېړنیو بشري ستونزو سره مخ دي. د بېړنیو مرستو فعالیتونه د فوري اړتیاوو د پوره کولو او له زیانمنو کسانو او کورنیو سره د مناسب ملاتړ لپاره طرحه شوي دي.",
        focus:
          "بېړنۍ مرستې د ټولنې د عاجلو اړتیاوو پر پېژندلو، د مرستو پر همغږۍ او د اړوندو ادارو په همکارۍ د مناسبو بشري مرستو پر برابرولو تمرکز کوي.",
        activities: [
          "د بېړنیو اړتیاوو ارزونه",
          "د زیانمنو کورنیو پېژندنه",
          "بشري مرستې",
          "د اړینو توکو وېش",
          "له زیانمنو خلکو سره بېړنۍ مرسته",
          "د ټولنې په کچه ځواب ویل",
          "له بشري مرستندویه شریکانو سره همغږي",
          "د بېړنیو مرستو څارنه",
          "له مرستو وروسته تعقیب",
        ],
        impact:
          "بېړنۍ مرستې له اغېزمنو ټولنو سره مرسته کوي چې له عاجلو ستونزو سره مقابله وکړي او په سختو شرایطو کې اړین ملاتړ ترلاسه کړي.",
      },

      "other-humanitarian-support": {
        title: "نورې بشري مرستې",
        shortTitle: "بشري مرستې",
        description:
          "د DAFA بشري مرستې د ماین پاکۍ تر فعالیتونو هاخوا د ټولنې پر بنسټ نوښتونه رانغاړي چې د نویو اړتیاوو ځواب وایي او له زیانمنو خلکو ملاتړ کوي.",
        overview:
          "DAFA د ماین پاکۍ د خپلو اصلي فعالیتونو ترڅنګ د زیانمنو ټولنو د ملاتړ لپاره په پراخو بشري هڅو کې هم ونډه اخلي. دا نوښتونه د سیمه ییزو شرایطو او د ټولنې د اړتیاوو له مخې تنظیمېږي او کېدای شي له شریکانو او نورو بشري ادارو سره په همغږۍ پلي شي.",
        focus:
          "د بشري ملاتړ فعالیتونه د DAFA د ماین پاکۍ د کارونو د بشپړولو لپاره طرحه شوي، څو د ټولنې مناسبو اړتیاوو ته ځواب ووایي او له زیانمنو خلکو ملاتړ وکړي.",
        activities: [
          "د ټولنې د ملاتړ نوښتونه",
          "بشري مرستې",
          "له زیانمنو ټولنو ملاتړ",
          "د ټولنې د اړتیاوو ارزونه",
          "بېړنی ملاتړ او بیا رغونه",
          "له ټولنې سره اړیکې",
          "له بشري مرستندویه شریکانو سره همغږي",
          "اړوندو مرستو او خدمتونو ته راجع کول",
          "څارنه او تعقیب",
        ],
        impact:
          "دا نوښتونه DAFA ته فرصت برابروي چې په پراخو بشري هڅو کې ونډه واخلي او د ماین پاکۍ د اصلي فعالیتونو ترڅنګ له ټولنو سره مرسته وکړي.",
      },
    },
  },
};

// =====================================================
// BEYOND DEMINING DATA
// =====================================================

const beyondDeminingData = [
  {
    slug: "vocational-training",
    abbreviation: "VT",
    images: [
      "/images/beyond-demining/vocational-training-1.jpg",
      "/images/beyond-demining/vocational-training-2.jpg",
      "/images/beyond-demining/vocational-training-3.jpg",
      "/images/beyond-demining/vocational-training-4.jpg",
      "/images/beyond-demining/vocational-training-5.jpg",
    ],
  },
  {
    slug: "cash-for-work-intervention",
    abbreviation: "CFW",
    images: [
      "/images/beyond-demining/cash-for-work-1.jpg",
      "/images/beyond-demining/cash-for-work-2.jpg",
      "/images/beyond-demining/cash-for-work-3.jpg",
      "/images/beyond-demining/cash-for-work-4.jpg",
      "/images/beyond-demining/cash-for-work-5.jpg",
    ],
  },
  {
    slug: "emergency-relief",
    abbreviation: "ER",
    images: [
      "/images/beyond-demining/emergency-relief-1.jpg",
      "/images/beyond-demining/emergency-relief-2.jpg",
      "/images/beyond-demining/emergency-relief-3.jpg",
      "/images/beyond-demining/emergency-relief-4.jpg",
      "/images/beyond-demining/emergency-relief-5.jpg",
    ],
  },
  {
    slug: "other-humanitarian-support",
    abbreviation: "OHS",
    images: [
      "/images/beyond-demining/humanitarian-support-1.jpg",
      "/images/beyond-demining/humanitarian-support-2.jpg",
      "/images/beyond-demining/humanitarian-support-3.jpg",
      "/images/beyond-demining/humanitarian-support-4.jpg",
      "/images/beyond-demining/humanitarian-support-5.jpg",
    ],
  },
];

// =====================================================
// BEYOND DEMINING DETAILS COMPONENT
// =====================================================

export default function BeyondDeminingDetails() {
  const { slug } = useParams();

  const [language, setLanguage] = useState(getLanguage);

  const t = translations[language] || translations.en;
  const isRTL = language !== "en";

  // =====================================================
  // LANGUAGE CHANGE LISTENERS
  // =====================================================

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

  // =====================================================
  // ACTIVITY CONTENT
  // =====================================================

  const activity = beyondDeminingData.find((item) => item.slug === slug);

  const content = t.activities[slug];

  // =====================================================
  // NOT FOUND
  // =====================================================

  if (!activity || !content) {
    return (
      <main
        lang={language}
        dir={isRTL ? "rtl" : "ltr"}
        className="min-h-[60vh] bg-white"
      >
        <div className="mx-auto flex max-w-4xl flex-col items-center px-5 py-32 text-center">
          <h1 className="text-3xl font-bold text-[#0F172A]">{t.notFound}</h1>

          <p className="mt-4 text-slate-500">{t.notFoundDescription}</p>

          <Link
            to="/beyond-demining"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#087B5A] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#0B3D2E]"
          >
            {isRTL ? <FaArrowRight size={12} /> : <FaArrowLeft size={12} />}
            {t.back}
          </Link>
        </div>
      </main>
    );
  }

  const images = activity.images || [];
  const activities = content.activities || [];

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
          {/* BACK */}

          <motion.div
            initial={{ opacity: 0, x: isRTL ? 15 : -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              to="/beyond-demining"
              className="inline-flex items-center gap-2 text-sm font-semibold text-green-50/70 transition hover:text-white"
            >
              {isRTL ? <FaArrowRight size={11} /> : <FaArrowLeft size={11} />}

              {t.support}
            </Link>
          </motion.div>

          {/* HERO CONTENT */}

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
              {content.title}
            </h1>

            <p className="mt-6 max-w-3xl text-base leading-8 text-green-50/70 sm:text-lg">
              {content.description}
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
            {/* OVERVIEW */}

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#087B5A]">
                {t.overview}
              </p>

              <h2 className="mt-3 text-3xl font-bold text-[#0F172A] sm:text-4xl">
                {content.shortTitle}
              </h2>

              <p className="mt-6 text-base leading-8 text-slate-600">
                {content.overview}
              </p>

              {content.focus && (
                <div
                  className={`mt-8 rounded-2xl border-[#087B5A] bg-[#F8FAFC] p-6 ${
                    isRTL ? "border-r-4" : "border-l-4"
                  }`}
                >
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#087B5A]">
                    {t.ourFocus}
                  </p>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {content.focus}
                  </p>
                </div>
              )}
            </motion.div>

            {/* KEY AREAS */}

            <motion.div
              initial={{ opacity: 0, x: isRTL ? -25 : 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7"
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#087B5A]">
                {t.support}
              </p>

              <h3 className="mt-3 text-xl font-bold text-[#0F172A]">
                {t.keyAreas}
              </h3>

              <div className="mt-6 space-y-4">
                {activities.slice(0, 5).map((item, index) => (
                  <div
                    key={`${activity.slug}-key-${index}`}
                    className="flex items-start gap-3"
                  >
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
                {t.fieldActivities}
              </p>

              <h2 className="mt-3 text-3xl font-bold text-[#0F172A] sm:text-4xl">
                {t.workInAction}
              </h2>

              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-500">
                {t.galleryDescription}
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
                      alt={`${content.title} ${index + 1}`}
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
                {t.whatWeDo}
              </p>

              <h2 className="mt-3 text-3xl font-bold text-[#0F172A] sm:text-4xl">
                {t.keyActivities}
              </h2>

              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-500">
                {t.activitiesDescription}
              </p>
            </motion.div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {activities.map((item, index) => (
                <motion.div
                  key={`${activity.slug}-activity-${index}`}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.04,
                  }}
                  className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#087B5B]/10 text-[#087B5A]">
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

      {content.impact && (
        <section className="bg-[#06281E] py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A7F3D0]">
                {t.ourImpact}
              </p>

              <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                {t.supportingCommunities}
              </h2>

              <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-green-50/70">
                {content.impact}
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
            {isRTL ? <FaArrowRight size={11} /> : <FaArrowLeft size={11} />}

            {t.back}
          </Link>

          <Link
            to="/what-we-do"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#087B5A] transition hover:text-[#0B3D2E]"
          >
            {t.exploreMineAction}

            {isRTL ? <FaArrowLeft size={11} /> : <FaArrowRight size={11} />}
          </Link>
        </div>
      </section>
    </main>
  );
}
