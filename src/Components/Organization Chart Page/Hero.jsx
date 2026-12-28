import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaSitemap,
  FaChevronDown,
  FaUserTie,
  FaCheckCircle,
  FaUsersCog,
  FaCalculator,
  FaTruck,
  FaTools,
  FaDatabase,
} from "react-icons/fa";

// =====================================================
// LANGUAGE HANDLING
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
    page: {
      eyebrow: "Organizational Structure",
      title: "How DAFA Is Organized",
      description:
        "DAFA's organizational structure brings together leadership, management, support services, information management, operations, and quality assurance to deliver effective humanitarian mine action across Afghanistan.",
      supporting:
        "Leadership • Management • Support • Operations • Quality Assurance • Information Management",
      chartLabel: "Organizational Chart",
      chartTitle: "DAFA Organizational Structure",
      chartDescription:
        "A structured view of DAFA's leadership, departments, management roles, and supporting positions.",
      leadership: "Leadership",
      director: "Director",
      directorDescription:
        "Provides strategic leadership, organizational oversight, and direction for DAFA's humanitarian mine-action programs and operations.",
      overview: "Department Overview",
      responsibilitiesTitle: "Roles & Responsibilities",
      responsibilitiesDescription:
        "Each department contributes specialized expertise and support to DAFA's humanitarian mine-action mission.",
      department: "Department",
      keyResponsibilities: "Key Responsibilities",
    },
    departments: {
      administration: {
        name: "Administration",
        label: "People & Organizational Support",
        description:
          "Supports human resources, staff administration, coordination, liaison activities, and organizational services.",
        responsibilities: [
          "Human resources management",
          "Staff administration and coordination",
          "Organizational support services",
          "Internal and external liaison",
        ],
        hierarchy: {
          title: "HR / Admin Manager",
          children: [
            { title: "HR / Admin Officer" },
            { title: "Liaison Officer" },
          ],
        },
      },
      finance: {
        name: "Finance",
        label: "Financial Management",
        description:
          "Manages financial planning, accounting, budgeting, grants, reporting, cash management, and financial compliance.",
        responsibilities: [
          "Financial planning and budgeting",
          "Accounting and financial reporting",
          "Financial monitoring and compliance",
          "Grants and financial management",
        ],
        hierarchy: {
          title: "Finance Manager",
          children: [
            { title: "Finance Officer" },
            { title: "Assistant Finance Officer" },
            { title: "Finance & Grants Officer" },
            { title: "Cashier / Finance Assistant" },
          ],
        },
      },
      logistics: {
        name: "Logistics",
        label: "Operational Support",
        description:
          "Provides procurement, transportation, fleet, warehousing, inventory, and operational logistics support.",
        responsibilities: [
          "Procurement and supplies",
          "Transportation and fleet support",
          "Warehousing and inventory management",
          "Operational logistics support",
        ],
        hierarchy: {
          title: "Logistics / Support Manager",
          children: [
            { title: "Logistics Officer" },
            { title: "Logistics Assistant" },
            { title: "Storekeeper" },
          ],
        },
      },
      operations: {
        name: "Operations & Quality Assurance",
        label: "Field Operations & Quality Management",
        description:
          "Leads humanitarian field operations while ensuring activities meet operational, technical, safety, and quality requirements through effective supervision, monitoring, and inspection.",
        responsibilities: [
          "Operational planning and field coordination",
          "Field team supervision and implementation",
          "Quality assurance and monitoring",
          "Field inspections and operational compliance",
          "Quality control and reporting",
        ],
        hierarchy: {
          title: "Head of Operations",
          children: [
            {
              title: "Operations Manager",
              children: [{ title: "Operations Officer" }],
            },
            {
              title: "QA Manager",
              children: [
                { title: "QA Officer" },
                { title: "QA Inspector" },
                { title: "QA Assistant" },
              ],
            },
          ],
        },
      },
      mis: {
        name: "MIS",
        label: "Information Management",
        description:
          "Manages organizational information, data processing, reporting, information systems, data quality, and digital records.",
        responsibilities: [
          "Information management",
          "Data collection and processing",
          "Data quality and verification",
          "Reporting and information systems support",
        ],
        hierarchy: {
          title: "MIS Manager",
          children: [{ title: "MIS Officer" }, { title: "Data Processor" }],
        },
      },
    },
  },

  fa: {
    page: {
      eyebrow: "ساختار تشکیلاتی",
      title: "ساختار تشکیلاتی دافا",
      description:
        "ساختار تشکیلاتی دافا شامل رهبری، مدیریت، خدمات حمایوی، مدیریت اطلاعات، عملیات و تضمین کیفیت است تا فعالیت‌های مؤثر بشردوستانه ماین‌پاکی در سراسر افغانستان انجام شود.",
      supporting:
        "رهبری • مدیریت • حمایت • عملیات • تضمین کیفیت • مدیریت اطلاعات",
      chartLabel: "نمودار تشکیلاتی",
      chartTitle: "ساختار تشکیلاتی دافا",
      chartDescription:
        "نمایی منظم از رهبری، بخش‌ها، مسئولیت‌های مدیریتی و بست‌های حمایوی دافا.",
      leadership: "رهبری",
      director: "رئیس",
      directorDescription:
        "رهبری راهبردی، نظارت تشکیلاتی و هدایت برنامه‌ها و فعالیت‌های بشردوستانه ماین‌پاکی دافا را بر عهده دارد.",
      overview: "معرفی بخش‌ها",
      responsibilitiesTitle: "وظایف و مسئولیت‌ها",
      responsibilitiesDescription:
        "هر بخش با ارائه تخصص و حمایت لازم، در تحقق مأموریت بشردوستانه ماین‌پاکی دافا سهم می‌گیرد.",
      department: "بخش",
      keyResponsibilities: "مسئولیت‌های اصلی",
    },
    departments: {
      administration: {
        name: "اداری",
        label: "مدیریت منابع بشری و امور تشکیلاتی",
        description:
          "از منابع بشری، امور اداری کارمندان، هماهنگی، ارتباطات و خدمات تشکیلاتی حمایت می‌کند.",
        responsibilities: [
          "مدیریت منابع بشری",
          "امور اداری و هماهنگی کارمندان",
          "خدمات حمایوی تشکیلاتی",
          "ارتباطات داخلی و خارجی",
        ],
        hierarchy: {
          title: "مدیر منابع بشری و اداری",
          children: [
            { title: "آمر منابع بشری و اداری" },
            { title: "مسئول ارتباطات" },
          ],
        },
      },
      finance: {
        name: "مالی",
        label: "مدیریت امور مالی",
        description:
          "برنامه‌ریزی مالی، حسابداری، بودجه، کمک‌های مالی، گزارش‌دهی، مدیریت نقدینه و رعایت مقررات مالی را مدیریت می‌کند.",
        responsibilities: [
          "برنامه‌ریزی مالی و بودجه‌سازی",
          "حسابداری و گزارش‌دهی مالی",
          "نظارت مالی و رعایت مقررات",
          "مدیریت کمک‌های مالی و امور مالی",
        ],
        hierarchy: {
          title: "مدیر مالی",
          children: [
            { title: "آمر مالی" },
            { title: "معاون آمر مالی" },
            { title: "مسئول مالی و کمک‌های مالی" },
            { title: "خزانه‌دار / دستیار مالی" },
          ],
        },
      },
      logistics: {
        name: "لوژستیک",
        label: "حمایت از عملیات",
        description:
          "خریداری، ترانسپورت، مدیریت وسایط، گدام‌داری، موجودی اجناس و حمایت لوژستیکی از عملیات را فراهم می‌کند.",
        responsibilities: [
          "خریداری و تهیه مواد مورد نیاز",
          "ترانسپورت و حمایت از وسایط",
          "مدیریت گدام و موجودی اجناس",
          "حمایت لوژستیکی از عملیات",
        ],
        hierarchy: {
          title: "مدیر لوژستیک و حمایت",
          children: [
            { title: "آمر لوژستیک" },
            { title: "دستیار لوژستیک" },
            { title: "گدامدار" },
          ],
        },
      },
      operations: {
        name: "عملیات و تضمین کیفیت",
        label: "عملیات ساحوی و مدیریت کیفیت",
        description:
          "عملیات بشردوستانه ساحوی را رهبری می‌کند و از طریق نظارت، بررسی و بازرسی مؤثر، رعایت معیارهای عملیاتی، تخنیکی، ایمنی و کیفیت را تضمین می‌نماید.",
        responsibilities: [
          "برنامه‌ریزی عملیاتی و هماهنگی ساحوی",
          "نظارت بر تیم‌های ساحوی و تطبیق فعالیت‌ها",
          "تضمین کیفیت و نظارت",
          "بازرسی ساحوی و رعایت معیارهای عملیاتی",
          "کنترول کیفیت و گزارش‌دهی",
        ],
        hierarchy: {
          title: "رئیس عملیات",
          children: [
            {
              title: "مدیر عملیات",
              children: [{ title: "آمر عملیات" }],
            },
            {
              title: "مدیر تضمین کیفیت",
              children: [
                { title: "آمر تضمین کیفیت" },
                { title: "مفتش تضمین کیفیت" },
                { title: "دستیار تضمین کیفیت" },
              ],
            },
          ],
        },
      },
      mis: {
        name: "سیستم مدیریت معلومات (MIS)",
        label: "مدیریت اطلاعات",
        description:
          "مدیریت اطلاعات تشکیلاتی، پروسس داده‌ها، گزارش‌دهی، سیستم‌های معلوماتی، کیفیت داده‌ها و اسناد دیجیتلی را بر عهده دارد.",
        responsibilities: [
          "مدیریت اطلاعات",
          "جمع‌آوری و پروسس داده‌ها",
          "بررسی و تأیید کیفیت داده‌ها",
          "گزارش‌دهی و حمایت از سیستم‌های معلوماتی",
        ],
        hierarchy: {
          title: "مدیر سیستم مدیریت معلومات",
          children: [
            { title: "آمر سیستم مدیریت معلومات" },
            { title: "پروسس‌کننده داده‌ها" },
          ],
        },
      },
    },
  },

  ps: {
    page: {
      eyebrow: "اداري جوړښت",
      title: "د دافا اداري جوړښت",
      description:
        "د دافا اداري جوړښت مشرتابه، مدیریت، ملاتړیز خدمتونه، د معلوماتو مدیریت، عملیات او د کیفیت تضمین سره یوځای کوي، څو په ټول افغانستان کې اغېزمن بشري ماین‌پاکي فعالیتونه ترسره شي.",
      supporting:
        "مشرتابه • مدیریت • ملاتړ • عملیات • د کیفیت تضمین • د معلوماتو مدیریت",
      chartLabel: "اداري تشکیلاتي چارټ",
      chartTitle: "د دافا اداري جوړښت",
      chartDescription:
        "د دافا د مشرتابه، څانګو، مدیریتي دندو او ملاتړیزو بستونو منظم انځور.",
      leadership: "مشرتابه",
      director: "رئیس",
      directorDescription:
        "د دافا د بشري ماین‌پاکۍ پروګرامونو او فعالیتونو ستراتیژیک مشرتابه، اداري څارنه او لارښوونه کوي.",
      overview: "د څانګو پېژندنه",
      responsibilitiesTitle: "دندې او مسؤلیتونه",
      responsibilitiesDescription:
        "هره څانګه د خپلې ځانګړې پوهې او ملاتړ له لارې د دافا د بشري ماین‌پاکۍ د رسالت په ترسره کولو کې ونډه لري.",
      department: "څانګه",
      keyResponsibilities: "مهم مسؤلیتونه",
    },
    departments: {
      administration: {
        name: "اداري څانګه",
        label: "د کارکوونکو او ادارې ملاتړ",
        description:
          "د بشري سرچینو، د کارکوونکو اداري چارو، همغږۍ، اړیکو او اداري خدمتونو ملاتړ کوي.",
        responsibilities: [
          "د بشري سرچینو مدیریت",
          "د کارکوونکو اداري چارې او همغږي",
          "اداري ملاتړیز خدمتونه",
          "داخلي او بهرنۍ اړیکې",
        ],
        hierarchy: {
          title: "د بشري سرچینو او ادارې مدیر",
          children: [
            { title: "د بشري سرچینو او ادارې مسؤل" },
            { title: "د اړیکو مسؤل" },
          ],
        },
      },
      finance: {
        name: "مالي څانګه",
        label: "مالي مدیریت",
        description:
          "مالي پلان جوړونه، محاسبه، بودیجه، مالي مرستې، راپور ورکول، د نغدو پیسو مدیریت او د مالي مقرراتو رعایت اداره کوي.",
        responsibilities: [
          "مالي پلان جوړونه او بودیجه",
          "محاسبه او مالي راپور ورکول",
          "مالي څارنه او د مقرراتو رعایت",
          "د مالي مرستو او مالي چارو مدیریت",
        ],
        hierarchy: {
          title: "مالي مدیر",
          children: [
            { title: "مالي مسؤل" },
            { title: "د مالي مسؤل مرستیال" },
            { title: "د مالي او مرستو مسؤل" },
            { title: "خزانه‌دار / مالي مرستیال" },
          ],
        },
      },
      logistics: {
        name: "لوژستیک څانګه",
        label: "د عملیاتو ملاتړ",
        description:
          "د تدارکاتو، ترانسپورټ، وسایطو، ګودام، شتمنیو او عملیاتي لوژستیکي ملاتړ چارې ترسره کوي.",
        responsibilities: [
          "تدارکات او د اړتیا وړ توکو برابرول",
          "ترانسپورټ او د وسایطو ملاتړ",
          "د ګودام او توکو مدیریت",
          "د عملیاتو لوژستیکي ملاتړ",
        ],
        hierarchy: {
          title: "د لوژستیک او ملاتړ مدیر",
          children: [
            { title: "د لوژستیک مسؤل" },
            { title: "د لوژستیک مرستیال" },
            { title: "ګودام‌دار" },
          ],
        },
      },
      operations: {
        name: "عملیات او د کیفیت تضمین",
        label: "ساحوي عملیات او د کیفیت مدیریت",
        description:
          "بشري ساحوي عملیات رهبري کوي او د اغېزمنې څارنې، ارزونې او تفتیش له لارې د عملیاتي، تخنیکي، خوندیتوب او کیفیت معیارونو رعایت تضمینوي.",
        responsibilities: [
          "عملیاتي پلان جوړونه او ساحوي همغږي",
          "د ساحوي ټیمونو څارنه او د فعالیتونو پلي کول",
          "د کیفیت تضمین او څارنه",
          "ساحوي تفتیش او د عملیاتي معیارونو رعایت",
          "د کیفیت کنټرول او راپور ورکول",
        ],
        hierarchy: {
          title: "د عملیاتو رئیس",
          children: [
            {
              title: "د عملیاتو مدیر",
              children: [{ title: "د عملیاتو مسؤل" }],
            },
            {
              title: "د کیفیت تضمین مدیر",
              children: [
                { title: "د کیفیت تضمین مسؤل" },
                { title: "د کیفیت تضمین مفتش" },
                { title: "د کیفیت تضمین مرستیال" },
              ],
            },
          ],
        },
      },
      mis: {
        name: "د معلوماتو مدیریت سیستم (MIS)",
        label: "د معلوماتو مدیریت",
        description:
          "د ادارې معلومات، د معلوماتو پروسس، راپور ورکول، معلوماتي سیستمونه، د معلوماتو کیفیت او ډیجیټلي اسناد اداره کوي.",
        responsibilities: [
          "د معلوماتو مدیریت",
          "د معلوماتو راټولول او پروسس",
          "د معلوماتو د کیفیت ارزونه او تایید",
          "راپور ورکول او د معلوماتي سیستمونو ملاتړ",
        ],
        hierarchy: {
          title: "د معلوماتو مدیریت سیستم مدیر",
          children: [
            { title: "د معلوماتو مدیریت سیستم مسؤل" },
            { title: "د معلوماتو پروسس کوونکی" },
          ],
        },
      },
    },
  },
};

// =====================================================
// STATIC DEPARTMENT CONFIGURATION
// =====================================================

const departmentConfig = [
  {
    id: "administration",
    icon: FaUsersCog,
    accent: "green",
  },
  {
    id: "finance",
    icon: FaCalculator,
    accent: "blue",
  },
  {
    id: "logistics",
    icon: FaTruck,
    accent: "orange",
  },
  {
    id: "operations",
    icon: FaTools,
    accent: "green",
  },
  {
    id: "mis",
    icon: FaDatabase,
    accent: "blue",
  },
];

// =====================================================
// ANIMATIONS
// =====================================================

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// =====================================================
// ACCENT STYLES
// =====================================================

const accentStyles = {
  green: {
    icon: "bg-[#087B5A]/10 text-[#087B5A]",
    border: "border-[#087B5A]/20",
  },
  blue: {
    icon: "bg-[#2563EB]/10 text-[#2563EB]",
    border: "border-[#2563EB]/20",
  },
  orange: {
    icon: "bg-[#F97316]/10 text-[#F97316]",
    border: "border-[#F97316]/20",
  },
};

// =====================================================
// POSITION NODE
// =====================================================

function PositionNode({ title, accent = "green", primary = false }) {
  const styles = accentStyles[accent] || accentStyles.green;

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25 }}
      className={`
        relative z-10 w-full rounded-2xl border px-4 py-4
        text-center backdrop-blur-xl transition-all duration-300
        ${styles.border}
        ${
          primary
            ? "bg-[#0B3D2E] text-white shadow-[0_12px_30px_rgba(11,61,46,0.15)]"
            : "bg-white/90 text-[#0F172A] shadow-sm"
        }
      `}
    >
      {primary && (
        <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-[#A7F3D0]" />
      )}

      <p
        className={`
          text-[11px] font-black leading-5
          ${primary ? "text-white" : "text-[#0F172A]"}
        `}
      >
        {title}
      </p>
    </motion.div>
  );
}

// =====================================================
// RECURSIVE POSITION TREE
// =====================================================

function PositionTree({ node, accent, level = 0 }) {
  if (!node) return null;

  const hasChildren = node.children?.length > 0;

  return (
    <div className="relative flex flex-col items-center">
      {level > 0 && (
        <div className="absolute -top-6 left-1/2 h-6 w-px bg-slate-300" />
      )}

      <PositionNode title={node.title} accent={accent} primary={level === 0} />

      {hasChildren && (
        <>
          <div className="h-7 w-px bg-slate-300" />

          <div className="relative w-full">
            {node.children.length > 1 && (
              <div className="absolute left-[12%] right-[12%] top-0 hidden h-px bg-slate-300 md:block" />
            )}

            <div
              className={`
                grid pt-6
                ${
                  node.children.length === 1
                    ? "grid-cols-1 gap-6"
                    : node.children.length === 2
                      ? "grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-16 lg:gap-x-24"
                      : "grid-cols-1 gap-6"
                }
              `}
            >
              {node.children.map((child, index) => (
                <div
                  key={`${child.title}-${index}`}
                  className="relative flex justify-center"
                >
                  <div className="absolute -top-6 left-1/2 hidden h-6 w-px bg-slate-300 md:block" />

                  <div className="w-full">
                    <PositionTree
                      node={child}
                      accent={accent}
                      level={level + 1}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// =====================================================
// DEPARTMENT TREE
// =====================================================

function DepartmentTree({ department, index, labels }) {
  const Icon = department.icon;

  return (
    <motion.article
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      transition={{ delay: index * 0.08 }}
      className="relative"
    >
      <div className="relative mx-auto w-full max-w-[390px]">
        <div className="absolute -inset-1 rounded-[24px] bg-gradient-to-r from-[#087B5A]/10 via-[#2563EB]/10 to-[#F97316]/10 blur-lg" />

        <div className="relative rounded-[22px] bg-gradient-to-br from-[#0B3D2E] to-[#087B5A] p-[1px] shadow-[0_18px_40px_rgba(11,61,46,0.15)]">
          <div className="rounded-[21px] bg-[#0B3D2E] px-5 py-5 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-[#A7F3D0]">
              <Icon size={20} />
            </div>

            <p className="mt-3 text-[9px] font-black uppercase tracking-[0.18em] text-[#A7DCC9]/65">
              {labels.department}
            </p>

            <h3 className="mt-1 text-xl font-black text-white">
              {department.name}
            </h3>

            <p className="mt-2 text-[11px] leading-5 text-green-50/70">
              {department.label}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-7">
        <div className="mx-auto h-7 w-px bg-slate-300" />
        <PositionTree node={department.hierarchy} accent={department.accent} />
      </div>
    </motion.article>
  );
}

// =====================================================
// DEPARTMENT DETAIL CARD
// =====================================================

function DepartmentDetail({ department, index, labels, isRTL }) {
  const Icon = department.icon;
  const styles = accentStyles[department.accent] || accentStyles.green;

  return (
    <motion.article
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      transition={{ delay: index * 0.06 }}
      whileHover={{ y: -5 }}
      className="relative overflow-hidden rounded-[26px] bg-[#F7FBF9] p-[1px] shadow-sm"
    >
      <div className="relative h-full rounded-[25px] bg-white/80 p-6 backdrop-blur-xl sm:p-7">
        <div className="absolute inset-x-7 top-0 h-[3px] rounded-full bg-gradient-to-r from-[#087B5A] via-[#2563EB] to-[#F97316]" />

        <div
          className={`flex items-center gap-4 ${
            isRTL ? "flex-row-reverse text-right" : "text-left"
          }`}
        >
          <div
            className={`
              flex h-12 w-12 shrink-0 items-center justify-center
              rounded-xl ${styles.icon}
            `}
          >
            <Icon size={20} />
          </div>

          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[#087B5A]">
              {labels.department}
            </p>

            <h3 className="text-xl font-black text-[#0F172A]">
              {department.name}
            </h3>
          </div>
        </div>

        <p
          className={`mt-5 text-sm leading-7 text-slate-600 ${
            isRTL ? "text-right" : "text-left"
          }`}
        >
          {department.description}
        </p>

        <div className={`mt-6 ${isRTL ? "text-right" : "text-left"}`}>
          <p className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400">
            {labels.keyResponsibilities}
          </p>

          <div className="mt-3 space-y-2.5">
            {department.responsibilities.map((responsibility) => (
              <div
                key={responsibility}
                className={`flex items-start gap-2.5 ${
                  isRTL ? "flex-row-reverse" : ""
                }`}
              >
                <FaCheckCircle
                  className="mt-1 shrink-0 text-[#087B5A]"
                  size={12}
                />

                <span className="text-xs leading-5 text-slate-600">
                  {responsibility}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

// =====================================================
// MAIN COMPONENT
// =====================================================

export default function OrganizationChart() {
  const [language, setLanguage] = useState(getLanguage);

  useEffect(() => {
    const updateLanguage = () => {
      setLanguage(getLanguage());
    };

    window.addEventListener("languageChanged", updateLanguage);
    window.addEventListener("storage", updateLanguage);

    // Fallback for language changes made by other components
    const interval = window.setInterval(updateLanguage, 300);

    return () => {
      window.removeEventListener("languageChanged", updateLanguage);
      window.removeEventListener("storage", updateLanguage);
      window.clearInterval(interval);
    };
  }, []);

  const isRTL = language === "fa" || language === "ps";
  const t = translations[language] || translations.en;
  const departments = departmentConfig.map((config) => ({
    ...config,
    ...t.departments[config.id],
  }));

  return (
    <main
      dir={isRTL ? "rtl" : "ltr"}
      lang={language}
      className="overflow-hidden bg-[#F4FAF7]"
    >
      {/* HERO */}

      <section className="relative w-full overflow-hidden bg-[#06281E]">
        <motion.div
          className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#087B5A]/20 blur-3xl"
          animate={{
            scale: [1, 1.12, 1],
            opacity: [0.3, 0.55, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="pointer-events-none absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#2563EB]/15 blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <div className="pointer-events-none absolute left-1/2 top-1/3 h-48 w-48 -translate-x-1/2 rounded-full bg-[#F97316]/10 blur-3xl" />

        <div className="pointer-events-none absolute inset-0 opacity-[0.035]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
              backgroundSize: "50px 50px",
            }}
          />
        </div>

        <div className="relative z-10 w-full px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28 xl:px-16 2xl:px-20">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mx-auto w-full max-w-5xl text-center"
          >
            <div className="mb-6 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-[#F97316] sm:w-10" />

              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#A7F3D0] sm:text-sm">
                {t.page.eyebrow}
              </span>

              <span className="h-px w-8 bg-[#F97316] sm:w-10" />
            </div>

            <h1 className="text-4xl font-black leading-[1.2] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              {t.page.title}
            </h1>

            <p className="mx-auto mt-7 max-w-3xl text-sm leading-7 text-green-50/75 sm:text-base sm:leading-8 lg:text-lg">
              {t.page.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 text-xs font-semibold tracking-[0.12em] text-[#A7F3D0]/80 sm:text-sm">
              {t.page.supporting.split("•").map((item, index) => (
                <React.Fragment key={`${item}-${index}`}>
                  {index > 0 && <span className="text-[#F97316]">•</span>}
                  <span>{item.trim()}</span>
                </React.Fragment>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ORGANIZATION CHART */}

      <section className="relative overflow-hidden bg-gradient-to-br from-[#E8F5EF] via-[#F7FBF9] to-[#EAF4F8] py-20 sm:py-24 lg:py-28">
        <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#087B5A]/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-[#2563EB]/10 blur-3xl" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#F97316]/5 blur-3xl" />

        <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#087B5A]/10 text-[#087B5A]">
              <FaSitemap size={22} />
            </div>

            <p className="mt-5 text-xs font-black uppercase tracking-[0.2em] text-[#087B5A]">
              {t.page.chartLabel}
            </p>

            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#0F172A] sm:text-4xl lg:text-5xl">
              {t.page.chartTitle}
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              {t.page.chartDescription}
            </p>
          </motion.div>

          {/* DIRECTOR */}

          <div className="mt-16 flex flex-col items-center">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-5 rounded-full bg-[#087B5A]/15 blur-xl" />

              <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#06281E] to-[#087B5A] text-[#A7F3D0] shadow-[0_20px_50px_rgba(8,123,90,0.25)] ring-8 ring-white/70">
                <FaUserTie size={30} />
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-6 w-full max-w-sm"
            >
              <div className="rounded-[23px] bg-gradient-to-r from-[#087B5A] via-[#2563EB] to-[#F97316] p-[1px] shadow-[0_18px_40px_rgba(11,61,46,0.16)]">
                <div className="rounded-[22px] bg-[#0B3D2E] px-7 py-6 text-center">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#A7F3D0]/70">
                    {t.page.leadership}
                  </p>

                  <h3 className="mt-2 text-2xl font-black text-white">
                    {t.page.director}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-green-50/75">
                    {t.page.directorDescription}
                  </p>
                </div>
              </div>
            </motion.div>

            <div className="relative mt-8 h-16 w-px bg-[#087B5A]/35">
              <div className="absolute bottom-0 left-1/2 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full bg-white text-[#087B5A] shadow-md">
                <FaChevronDown size={9} />
              </div>
            </div>
          </div>

          {/* DEPARTMENT CONNECTION LINE */}

          <div className="relative hidden lg:block">
            <div className="absolute left-[8%] right-[8%] top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#087B5A]/35 to-transparent" />

            {departments.map((department, index) => {
              const left =
                departments.length === 1
                  ? 50
                  : 8 + (index * 84) / (departments.length - 1);

              return (
                <div
                  key={department.id}
                  className="absolute top-0 h-8 w-px bg-[#087B5A]/30"
                  style={{ left: `${left}%` }}
                />
              );
            })}
          </div>

          {/* DEPARTMENT TREES */}

          <div className="mt-8 grid gap-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-20">
            {departments.map((department, index) => (
              <DepartmentTree
                key={department.id}
                department={department}
                index={index}
                labels={t.page}
              />
            ))}
          </div>
        </div>
      </section>

      {/* DEPARTMENT DETAILS */}

      <section className="relative bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#087B5A]">
              {t.page.overview}
            </p>

            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#0F172A] sm:text-4xl">
              {t.page.responsibilitiesTitle}
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
              {t.page.responsibilitiesDescription}
            </p>
          </motion.div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {departments.map((department, index) => (
              <DepartmentDetail
                key={department.id}
                department={department}
                index={index}
                labels={t.page}
                isRTL={isRTL}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
