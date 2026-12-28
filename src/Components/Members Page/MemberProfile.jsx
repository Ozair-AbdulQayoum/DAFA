import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaArrowLeft,
  FaBriefcase,
  FaCalendarAlt,
  FaCheckCircle,
  FaGraduationCap,
  FaMapMarkerAlt,
  FaUsers,
} from "react-icons/fa";

const members = {
  director: {
    name: "John Anderson",
    position: "Director",
    department: "Executive Leadership",
    experience: "15+ Years Experience",
    location: "Kabul, Afghanistan",
    image: "https://i.pravatar.cc/1000?img=1",
    introduction:
      "The Director provides strategic leadership and overall direction for DAFA, guiding the organization in delivering humanitarian mine action activities and supporting safer communities across Afghanistan.",
    biography:
      "The Director provides overall strategic, operational, and organizational leadership for the Demining Agency for Afghanistan. The role includes guiding departmental coordination, supporting organizational development, maintaining relationships with partners and stakeholders, and ensuring that DAFA's humanitarian objectives are implemented effectively, responsibly, and in accordance with organizational standards.",
    education: [
      "Bachelor's Degree",
      "Professional Leadership and Management Training",
      "Humanitarian Mine Action Training",
      "Strategic Management Training",
    ],
    responsibilities: [
      "Provide overall strategic leadership and organizational direction.",
      "Oversee coordination between DAFA departments and management teams.",
      "Guide organizational planning, policies, and development.",
      "Represent DAFA in meetings with partners, authorities, and stakeholders.",
      "Support effective and accountable humanitarian mine action delivery.",
      "Provide leadership for organizational performance and development.",
    ],
    career: [
      {
        period: "2015 – Present",
        position: "Director",
        organization: "Demining Agency for Afghanistan",
      },
      {
        period: "2010 – 2015",
        position: "Senior Management Position",
        organization: "Humanitarian Organization",
      },
      {
        period: "2005 – 2010",
        position: "Program / Operations Management",
        organization: "Humanitarian Organization",
      },
    ],
  },
  "administration-manager": {
    name: "Sarah Johnson",
    position: "HR / Admin Manager",
    department: "Administration",
    experience: "10+ Years Experience",
    location: "Kabul, Afghanistan",
    image: "https://i.pravatar.cc/800?img=47",
    introduction:
      "An experienced administration professional supporting human resources, organizational coordination, documentation, and effective administrative systems.",
    biography:
      "Supports administrative planning, human resources, documentation, internal coordination, and organizational processes that contribute to effective day-to-day operations and staff support.",
    education: [
      "Bachelor's Degree in Business Administration",
      "Professional Administrative Training",
      "Human Resources Management Training",
    ],
    responsibilities: [
      "Coordinate human resources and administrative activities.",
      "Support organizational documentation and records.",
      "Coordinate office administration and internal services.",
      "Support recruitment and personnel-related processes.",
      "Maintain effective administrative procedures.",
    ],
    career: [
      {
        period: "2022 – Present",
        position: "HR / Admin Manager",
        organization: "Demining Agency for Afghanistan",
      },
      {
        period: "2018 – 2022",
        position: "Administration Officer",
        organization: "Humanitarian Organization",
      },
    ],
  },
  "administration-officer": {
    name: "Michael Smith",
    position: "HR / Admin Officer",
    department: "Administration",
    experience: "7+ Years Experience",
    location: "Kabul, Afghanistan",
    image: "https://i.pravatar.cc/800?img=12",
    introduction:
      "An administration professional supporting HR processes, documentation, coordination, and daily administrative activities.",
    biography:
      "Supports the administration team with personnel documentation, office coordination, internal communication, and day-to-day administrative requirements.",
    education: [
      "Bachelor's Degree",
      "Human Resources Training",
      "Administrative Management Training",
    ],
    responsibilities: [
      "Support HR and administrative activities.",
      "Maintain personnel documentation.",
      "Support recruitment and staff coordination.",
      "Assist with office administration.",
      "Support internal administrative communication.",
    ],
    career: [
      {
        period: "2021 – Present",
        position: "HR / Admin Officer",
        organization: "Demining Agency for Afghanistan",
      },
      {
        period: "2018 – 2021",
        position: "Administration Assistant",
        organization: "Humanitarian Organization",
      },
    ],
  },
  "liaison-officer": {
    name: "Emily Davis",
    position: "Liaison Officer",
    department: "Administration",
    experience: "6+ Years Experience",
    location: "Kabul, Afghanistan",
    image: "https://i.pravatar.cc/800?img=45",
    introduction:
      "A coordination professional supporting communication and relationships between DAFA, partners, authorities, and stakeholders.",
    biography:
      "Supports organizational communication and coordination with relevant partners, authorities, and stakeholders while helping maintain effective working relationships.",
    education: [
      "Bachelor's Degree",
      "Communication and Coordination Training",
      "Stakeholder Engagement Training",
    ],
    responsibilities: [
      "Support communication with external stakeholders.",
      "Coordinate meetings and official communications.",
      "Maintain stakeholder coordination records.",
      "Support organizational representation activities.",
      "Assist management with liaison requirements.",
    ],
    career: [
      {
        period: "2021 – Present",
        position: "Liaison Officer",
        organization: "Demining Agency for Afghanistan",
      },
      {
        period: "2018 – 2021",
        position: "Administrative Officer",
        organization: "Humanitarian Organization",
      },
    ],
  },
  "finance-manager": {
    name: "Daniel Wilson",
    position: "Finance Manager",
    department: "Finance",
    experience: "12+ Years Experience",
    location: "Kabul, Afghanistan",
    image: "https://i.pravatar.cc/800?img=11",
    introduction:
      "An experienced finance professional supporting responsible financial management, planning, reporting, and organizational accountability.",
    biography:
      "Supports financial planning, reporting, monitoring, budgeting, and coordination to help ensure responsible management of organizational resources.",
    education: [
      "Bachelor's Degree in Accounting or Finance",
      "Professional Financial Management Training",
      "Accounting and Reporting Training",
    ],
    responsibilities: [
      "Oversee financial operations.",
      "Support financial planning and budgeting.",
      "Prepare and monitor financial reports.",
      "Monitor financial records and transactions.",
      "Support organizational financial accountability.",
    ],
    career: [
      {
        period: "2020 – Present",
        position: "Finance Manager",
        organization: "Demining Agency for Afghanistan",
      },
      {
        period: "2016 – 2020",
        position: "Finance Officer",
        organization: "Humanitarian Organization",
      },
    ],
  },
  "finance-officer": {
    name: "James Anderson",
    position: "Finance Officer",
    department: "Finance",
    experience: "8+ Years Experience",
    location: "Kabul, Afghanistan",
    image: "https://i.pravatar.cc/800?img=13",
    introduction:
      "A finance professional supporting financial records, reporting, transactions, and day-to-day financial activities.",
    biography:
      "Supports the finance department with financial documentation, transaction processing, reporting, and monitoring of organizational financial activities.",
    education: [
      "Bachelor's Degree in Accounting or Finance",
      "Professional Accounting Training",
    ],
    responsibilities: [
      "Maintain financial records.",
      "Support financial reporting.",
      "Process and monitor financial transactions.",
      "Assist with budget monitoring.",
      "Support financial documentation and compliance.",
    ],
    career: [
      {
        period: "2022 – Present",
        position: "Finance Officer",
        organization: "Demining Agency for Afghanistan",
      },
      {
        period: "2018 – 2022",
        position: "Finance Assistant",
        organization: "Humanitarian Organization",
      },
    ],
  },
  "assistant-finance-officer": {
    name: "Robert Taylor",
    position: "Assistant Finance Officer",
    department: "Finance",
    experience: "6+ Years Experience",
    location: "Kabul, Afghanistan",
    image: "https://i.pravatar.cc/800?img=68",
    introduction:
      "A finance support professional assisting with financial records, documentation, reporting, and daily accounting activities.",
    biography:
      "Provides practical support to the finance team through financial documentation, transaction records, reporting assistance, and routine accounting activities.",
    education: [
      "Bachelor's Degree in Accounting",
      "Financial Reporting Training",
      "Accounting Software Training",
    ],
    responsibilities: [
      "Assist with financial documentation.",
      "Support transaction recording.",
      "Assist with financial reports.",
      "Maintain organized accounting records.",
      "Support routine finance activities.",
    ],
    career: [
      {
        period: "2022 – Present",
        position: "Assistant Finance Officer",
        organization: "Demining Agency for Afghanistan",
      },
    ],
  },
  "finance-grants-officer": {
    name: "Olivia Martin",
    position: "Finance & Grants Officer",
    department: "Finance",
    experience: "7+ Years Experience",
    location: "Kabul, Afghanistan",
    image: "https://i.pravatar.cc/800?img=32",
    introduction:
      "A finance and grants professional supporting financial reporting, grant documentation, compliance, and donor-related requirements.",
    biography:
      "Supports grant financial management, reporting, documentation, and coordination to help maintain accountability and compliance with donor requirements.",
    education: [
      "Bachelor's Degree in Finance",
      "Grants Management Training",
      "Donor Compliance Training",
    ],
    responsibilities: [
      "Support grants financial management.",
      "Prepare financial documentation for grants.",
      "Assist with donor financial reporting.",
      "Monitor grant-related expenditures.",
      "Support financial compliance requirements.",
    ],
    career: [
      {
        period: "2021 – Present",
        position: "Finance & Grants Officer",
        organization: "Demining Agency for Afghanistan",
      },
    ],
  },
  "cashier-finance-assistant": {
    name: "Sophia Moore",
    position: "Cashier / Finance Assistant",
    department: "Finance",
    experience: "5+ Years Experience",
    location: "Kabul, Afghanistan",
    image: "https://i.pravatar.cc/800?img=44",
    introduction:
      "A finance support professional assisting with cash management, financial records, payments, and routine accounting activities.",
    biography:
      "Supports daily finance operations through cash handling, payment documentation, record keeping, and coordination with the finance team.",
    education: [
      "Bachelor's Degree",
      "Accounting Training",
      "Cash Management Training",
    ],
    responsibilities: [
      "Support cash management activities.",
      "Maintain payment and receipt records.",
      "Assist with financial documentation.",
      "Support daily accounting activities.",
      "Maintain organized cash-related records.",
    ],
    career: [
      {
        period: "2022 – Present",
        position: "Cashier / Finance Assistant",
        organization: "Demining Agency for Afghanistan",
      },
    ],
  },
  "logistics-manager": {
    name: "William Thomas",
    position: "Logistics / Support Manager",
    department: "Logistics",
    experience: "12+ Years Experience",
    location: "Kabul, Afghanistan",
    image: "https://i.pravatar.cc/800?img=3",
    introduction:
      "An experienced logistics professional supporting humanitarian operations through effective planning, coordination, resource management, and operational support.",
    biography:
      "Supports the coordination of logistics activities and helps ensure that essential resources, transportation, equipment, and supplies are available to support DAFA programs and field operations.",
    education: [
      "Bachelor's Degree in Business Administration",
      "Professional Training in Logistics Management",
      "Supply Chain and Resource Management Training",
    ],
    responsibilities: [
      "Coordinate logistics activities and operational requirements.",
      "Support transportation and resource planning.",
      "Monitor supplies, equipment, and inventory.",
      "Coordinate with departments and field teams.",
      "Support efficient delivery of operational resources.",
    ],
    career: [
      {
        period: "2021 – Present",
        position: "Logistics / Support Manager",
        organization: "Demining Agency for Afghanistan",
      },
      {
        period: "2017 – 2021",
        position: "Logistics Officer",
        organization: "Humanitarian Organization",
      },
      {
        period: "2014 – 2017",
        position: "Logistics Assistant",
        organization: "Humanitarian Organization",
      },
    ],
  },
  "logistics-officer": {
    name: "Christopher Jackson",
    position: "Logistics Officer",
    department: "Logistics",
    experience: "8+ Years Experience",
    location: "Kabul, Afghanistan",
    image: "https://i.pravatar.cc/800?img=52",
    introduction:
      "A logistics professional supporting transportation, supplies, equipment, inventory, and operational resource coordination.",
    biography:
      "Supports logistics planning and daily resource coordination to ensure field teams and departments receive the resources required for their activities.",
    education: ["Bachelor's Degree", "Logistics Management Training"],
    responsibilities: [
      "Coordinate logistics requirements.",
      "Support transportation planning.",
      "Monitor supplies and equipment.",
      "Maintain logistics records.",
      "Coordinate with field teams.",
    ],
    career: [
      {
        period: "2021 – Present",
        position: "Logistics Officer",
        organization: "Demining Agency for Afghanistan",
      },
      {
        period: "2018 – 2021",
        position: "Logistics Assistant",
        organization: "Humanitarian Organization",
      },
    ],
  },
  "logistics-assistant": {
    name: "Matthew White",
    position: "Logistics Assistant",
    department: "Logistics",
    experience: "5+ Years Experience",
    location: "Kabul, Afghanistan",
    image: "https://i.pravatar.cc/800?img=14",
    introduction:
      "A logistics support professional assisting with supplies, transportation, inventory, and daily operational requirements.",
    biography:
      "Provides practical support to the logistics team and assists with the coordination and availability of operational resources.",
    education: ["Bachelor's Degree", "Logistics and Supply Training"],
    responsibilities: [
      "Assist with logistics activities.",
      "Support inventory management.",
      "Assist with transportation coordination.",
      "Support equipment and supply records.",
      "Assist logistics officers with daily requirements.",
    ],
    career: [
      {
        period: "2022 – Present",
        position: "Logistics Assistant",
        organization: "Demining Agency for Afghanistan",
      },
    ],
  },
  storekeeper: {
    name: "David Harris",
    position: "Storekeeper",
    department: "Logistics",
    experience: "6+ Years Experience",
    location: "Kabul, Afghanistan",
    image: "https://i.pravatar.cc/800?img=8",
    introduction:
      "A logistics support professional responsible for organized storage, inventory monitoring, and equipment management.",
    biography:
      "Supports the logistics department by maintaining organized storage facilities, monitoring stock levels, and keeping accurate inventory records.",
    education: [
      "Bachelor's Degree",
      "Storekeeping and Inventory Management Training",
    ],
    responsibilities: [
      "Maintain store and inventory records.",
      "Monitor stock levels.",
      "Receive and issue supplies.",
      "Maintain organized storage facilities.",
      "Report inventory requirements.",
    ],
    career: [
      {
        period: "2020 – Present",
        position: "Storekeeper",
        organization: "Demining Agency for Afghanistan",
      },
      {
        period: "2017 – 2020",
        position: "Logistics Assistant",
        organization: "Humanitarian Organization",
      },
    ],
  },
  "logistics-coordinator": {
    name: "Jessica Clark",
    position: "Logistics Coordinator",
    department: "Logistics",
    experience: "7+ Years Experience",
    location: "Kabul, Afghanistan",
    image: "https://i.pravatar.cc/800?img=49",
    introduction:
      "A logistics coordination professional supporting resource planning, transportation, supplies, and communication between departments and field teams.",
    biography:
      "Supports logistics coordination by helping organize resources, transportation requirements, supplies, and operational support across DAFA activities.",
    education: [
      "Bachelor's Degree",
      "Logistics Management Training",
      "Supply Chain Coordination Training",
    ],
    responsibilities: [
      "Coordinate logistics requirements.",
      "Support transportation schedules.",
      "Coordinate supply requests.",
      "Maintain logistics documentation.",
      "Support communication between logistics and field teams.",
    ],
    career: [
      {
        period: "2021 – Present",
        position: "Logistics Coordinator",
        organization: "Demining Agency for Afghanistan",
      },
    ],
  },
  "head-of-operations": {
    name: "Andrew Lewis",
    position: "Head of Operations",
    department: "Operations",
    experience: "15+ Years Experience",
    location: "Kabul, Afghanistan",
    image: "https://i.pravatar.cc/800?img=60",
    introduction:
      "An experienced operations leader supporting strategic planning, field coordination, and effective delivery of humanitarian mine action activities.",
    biography:
      "Provides operational leadership and coordination across field activities while supporting effective planning, implementation, monitoring, and resource coordination.",
    education: [
      "Bachelor's Degree",
      "Humanitarian Mine Action Training",
      "Operational Management Training",
      "Leadership Development Training",
    ],
    responsibilities: [
      "Provide leadership for operational activities.",
      "Coordinate operational planning and implementation.",
      "Support field teams and operational managers.",
      "Monitor operational performance.",
      "Coordinate with senior management and technical teams.",
    ],
    career: [
      {
        period: "2016 – Present",
        position: "Head of Operations",
        organization: "Demining Agency for Afghanistan",
      },
      {
        period: "2011 – 2016",
        position: "Operations Manager",
        organization: "Humanitarian Organization",
      },
    ],
  },
  "operations-manager": {
    name: "Daniel Walker",
    position: "Operations Manager",
    department: "Operations",
    experience: "12+ Years Experience",
    location: "Kabul, Afghanistan",
    image: "https://i.pravatar.cc/800?img=56",
    introduction:
      "An experienced operations professional supporting the planning, coordination, and delivery of humanitarian mine action activities.",
    biography:
      "Provides operational leadership and coordination while supporting teams in planning and delivering humanitarian mine action activities effectively and safely.",
    education: [
      "Bachelor's Degree",
      "Humanitarian Mine Action Training",
      "Operational Management Training",
    ],
    responsibilities: [
      "Coordinate operational activities.",
      "Support field planning and implementation.",
      "Coordinate with technical and field teams.",
      "Monitor operational requirements.",
      "Support safe and effective program delivery.",
    ],
    career: [
      {
        period: "2019 – Present",
        position: "Operations Manager",
        organization: "Demining Agency for Afghanistan",
      },
      {
        period: "2014 – 2019",
        position: "Operations Officer",
        organization: "Humanitarian Organization",
      },
    ],
  },
  "operations-officer": {
    name: "Mark Robinson",
    position: "Operations Officer",
    department: "Operations",
    experience: "9+ Years Experience",
    location: "Kabul, Afghanistan",
    image: "https://i.pravatar.cc/800?img=59",
    introduction:
      "An operations professional supporting field planning, coordination, monitoring, and implementation of humanitarian activities.",
    biography:
      "Supports the operations team in coordinating field activities and ensuring that operational plans are implemented effectively.",
    education: ["Bachelor's Degree", "Humanitarian Mine Action Training"],
    responsibilities: [
      "Support operational planning.",
      "Coordinate field activities.",
      "Monitor operational progress.",
      "Coordinate with field teams.",
      "Prepare operational updates and reports.",
    ],
    career: [
      {
        period: "2021 – Present",
        position: "Operations Officer",
        organization: "Demining Agency for Afghanistan",
      },
      {
        period: "2017 – 2021",
        position: "Field Operations Officer",
        organization: "Humanitarian Organization",
      },
    ],
  },
  "common-mobilizer": {
    name: "Ahmed Rahimi",
    position: "Common Mobilizer",
    department: "Operations",
    experience: "5+ Years Experience",
    location: "Kabul, Afghanistan",
    image: "https://i.pravatar.cc/800?img=70",
    introduction:
      "A community-focused professional supporting communication, awareness, coordination, and engagement with communities in operational areas.",
    biography:
      "Supports field teams by communicating with communities, assisting awareness activities, facilitating local coordination, and helping ensure effective engagement with people affected by mine contamination.",
    education: [
      "Bachelor's Degree",
      "Community Engagement Training",
      "Mine Risk Education Training",
    ],
    responsibilities: [
      "Support community engagement activities.",
      "Coordinate communication with local communities.",
      "Support awareness and outreach activities.",
      "Assist field teams with community coordination.",
      "Document community feedback and concerns.",
    ],
    career: [
      {
        period: "2022 – Present",
        position: "Common Mobilizer",
        organization: "Demining Agency for Afghanistan",
      },
    ],
  },
  "qa-manager": {
    name: "Thomas Edwards",
    position: "QA Manager",
    department: "Quality Assurance",
    experience: "11+ Years Experience",
    location: "Kabul, Afghanistan",
    image: "https://i.pravatar.cc/800?img=69",
    introduction:
      "A quality assurance professional supporting monitoring, inspection, compliance, and continuous improvement of humanitarian mine action activities.",
    biography:
      "Supports quality assurance systems and monitoring processes to help ensure that operational activities meet required standards and organizational procedures.",
    education: [
      "Bachelor's Degree",
      "Quality Management Training",
      "Humanitarian Mine Action Training",
      "Quality Assurance Training",
    ],
    responsibilities: [
      "Oversee quality assurance activities.",
      "Monitor operational standards.",
      "Conduct quality reviews and assessments.",
      "Support corrective actions and improvements.",
      "Coordinate with operational teams on quality requirements.",
    ],
    career: [
      {
        period: "2020 – Present",
        position: "QA Manager",
        organization: "Demining Agency for Afghanistan",
      },
      {
        period: "2016 – 2020",
        position: "QA Officer",
        organization: "Humanitarian Organization",
      },
    ],
  },
  "qa-officer": {
    name: "George Adams",
    position: "QA Officer",
    department: "Quality Assurance",
    experience: "7+ Years Experience",
    location: "Kabul, Afghanistan",
    image: "https://i.pravatar.cc/800?img=67",
    introduction:
      "A quality assurance professional supporting monitoring, assessment, documentation, and compliance with operational standards.",
    biography:
      "Supports quality assurance activities by conducting monitoring visits, documenting findings, and coordinating with operational teams to improve implementation quality.",
    education: [
      "Bachelor's Degree",
      "Quality Assurance Training",
      "Humanitarian Mine Action Training",
    ],
    responsibilities: [
      "Conduct quality monitoring activities.",
      "Document quality findings.",
      "Support operational assessments.",
      "Monitor compliance with procedures.",
      "Support corrective and improvement actions.",
    ],
    career: [
      {
        period: "2022 – Present",
        position: "QA Officer",
        organization: "Demining Agency for Afghanistan",
      },
      {
        period: "2019 – 2022",
        position: "Field Officer",
        organization: "Humanitarian Organization",
      },
    ],
  },
  "qa-inspector": {
    name: "Daniel Green",
    position: "QA Inspector",
    department: "Quality Assurance",
    experience: "6+ Years Experience",
    location: "Kabul, Afghanistan",
    image: "https://i.pravatar.cc/800?img=65",
    introduction:
      "A quality assurance professional supporting field inspections, monitoring, documentation, and compliance with operational procedures.",
    biography:
      "Supports field-level quality inspections and monitoring activities while documenting observations and helping operational teams address identified requirements.",
    education: [
      "Bachelor's Degree",
      "Quality Inspection Training",
      "Humanitarian Mine Action Training",
    ],
    responsibilities: [
      "Conduct field quality inspections.",
      "Document inspection findings.",
      "Monitor operational procedures.",
      "Support quality assessment activities.",
      "Report identified quality issues.",
    ],
    career: [
      {
        period: "2022 – Present",
        position: "QA Inspector",
        organization: "Demining Agency for Afghanistan",
      },
      {
        period: "2019 – 2022",
        position: "Field Operations Assistant",
        organization: "Humanitarian Organization",
      },
    ],
  },
  "mis-manager": {
    name: "Alex Johnson",
    position: "MIS Manager",
    department: "MIS",
    experience: "10+ Years Experience",
    location: "Kabul, Afghanistan",
    image: "https://i.pravatar.cc/800?img=53",
    introduction:
      "An information systems professional supporting organizational data management, reporting, information processing, and digital systems.",
    biography:
      "Supports management information systems, organizational reporting, data management, information processing, and the effective use of digital information for operational and management decision-making.",
    education: [
      "Bachelor's Degree in Information Technology",
      "Database Management Training",
      "Management Information Systems Training",
    ],
    responsibilities: [
      "Manage organizational information systems.",
      "Oversee data management and reporting.",
      "Support information processing and analysis.",
      "Maintain data quality and accuracy.",
      "Coordinate MIS requirements with departments.",
    ],
    career: [
      {
        period: "2020 – Present",
        position: "MIS Manager",
        organization: "Demining Agency for Afghanistan",
      },
      {
        period: "2016 – 2020",
        position: "MIS Officer",
        organization: "Humanitarian Organization",
      },
    ],
  },
  "mis-officer": {
    name: "Ryan Williams",
    position: "MIS Officer",
    department: "MIS",
    experience: "7+ Years Experience",
    location: "Kabul, Afghanistan",
    image: "https://i.pravatar.cc/800?img=54",
    introduction:
      "An information systems professional supporting data management, reporting, database activities, and organizational information services.",
    biography:
      "Supports the MIS team through data collection, processing, reporting, database maintenance, and information management activities.",
    education: [
      "Bachelor's Degree in Information Technology",
      "Database Management Training",
      "Data Analysis Training",
    ],
    responsibilities: [
      "Support organizational data management.",
      "Maintain databases and information records.",
      "Prepare reports and data summaries.",
      "Process and validate organizational data.",
      "Support departmental MIS requirements.",
    ],
    career: [
      {
        period: "2022 – Present",
        position: "MIS Officer",
        organization: "Demining Agency for Afghanistan",
      },
      {
        period: "2019 – 2022",
        position: "Data Assistant",
        organization: "Humanitarian Organization",
      },
    ],
  },
  "data-processor": {
    name: "Kevin Martinez",
    position: "Data Processor",
    department: "MIS",
    experience: "5+ Years Experience",
    location: "Kabul, Afghanistan",
    image: "https://i.pravatar.cc/800?img=51",
    introduction:
      "A data management professional supporting accurate data entry, processing, validation, and organizational information management.",
    biography:
      "Supports the MIS team by processing operational data, maintaining accurate records, performing data validation, and assisting with routine reporting requirements.",
    education: [
      "Bachelor's Degree",
      "Data Management Training",
      "Computer Applications Training",
    ],
    responsibilities: [
      "Process and enter organizational data.",
      "Validate data accuracy and completeness.",
      "Maintain digital records.",
      "Support data cleaning and organization.",
      "Assist with routine reports and data requests.",
    ],
    career: [
      {
        period: "2022 – Present",
        position: "Data Processor",
        organization: "Demining Agency for Afghanistan",
      },
    ],
  },
};

// Anything missing here falls back to the English text in members
const ui = {
  en: {
    members: "Members",
    notFound: "Profile Not Found",
    notFoundText:
      "The requested member profile could not be found or may no longer be available.",
    back: "Back to Members",
    profile: "Professional Profile",
    about: "About",
    overview: "Overview",
    info: "Professional Information",
    position: "Position",
    department: "Department",
    experience: "Experience",
    location: "Location",
    roles: "Role & Responsibilities",
    areas: "Areas of Responsibility",
    areasText:
      "Key responsibilities and areas of professional contribution within the organization.",
    edu: "Education & Training",
    eduTitle: "Education & Professional Development",
    career: "Career",
    careerTitle: "Professional Experience",
    careerText: "A summary of the professional journey and previous roles.",
    people: "DAFA People",
    explore: "Explore our leadership and professional team.",
    all: "View All Members",
  },
  fa: {
    members: "اعضا",
    notFound: "پروفایل یافت نشد",
    notFoundText: "پروفایل عضو مورد نظر یافت نشد یا دیگر در دسترس نیست.",
    back: "بازگشت به اعضا",
    profile: "پروفایل مسلکی",
    about: "دربارهٔ",
    overview: "نمای کلی",
    info: "معلومات مسلکی",
    position: "وظیفه",
    department: "بخش",
    experience: "تجربه",
    location: "موقعیت",
    roles: "نقش و مسئولیت‌ها",
    areas: "ساحات مسئولیت",
    areasText: "مسئولیت‌های کلیدی و ساحات همکاری مسلکی در اداره.",
    edu: "تحصیلات و آموزش",
    eduTitle: "تحصیلات و انکشاف مسلکی",
    career: "سابقهٔ کاری",
    careerTitle: "تجربهٔ مسلکی",
    careerText: "خلاصه‌ای از مسیر مسلکی و وظایف قبلی.",
    people: "کارمندان DAFA",
    explore: "با رهبری و تیم مسلکی ما آشنا شوید.",
    all: "مشاهدهٔ همهٔ اعضا",
  },
  ps: {
    members: "غړي",
    notFound: "پروفایل ونه موندل شو",
    notFoundText: "غوښتل شوی پروفایل ونه موندل شو یا نور شتون نه لري.",
    back: "غړو ته ستنېدل",
    profile: "مسلکي پروفایل",
    about: "په اړه:",
    overview: "لنډه کتنه",
    info: "مسلکي معلومات",
    position: "دنده",
    department: "څانګه",
    experience: "تجربه",
    location: "موقعیت",
    roles: "رول او مسؤلیتونه",
    areas: "د مسؤلیت ساحې",
    areasText: "په اداره کې اصلي مسؤلیتونه او د مسلکي ونډې ساحې.",
    edu: "زده کړې او روزنې",
    eduTitle: "زده کړې او مسلکي پرمختګ",
    career: "کاري مخینه",
    careerTitle: "مسلکي تجربه",
    careerText: "د مسلکي سفر او پخوانیو دندو لنډیز.",
    people: "د DAFA کارکوونکي",
    explore: "زموږ له مشرتابه او مسلکي ټیم سره اشنا شئ.",
    all: "ټول غړي وګورئ",
  },
};

// English value -> [Dari, Pashto]
const terms = {
  "Bachelor's Degree": ["لیسانس", "لیسانس"],
  "Bachelor's Degree in Business Administration": [
    "لیسانس اداره و تجارت",
    "د سوداګرۍ ادارې لیسانس",
  ],
  "Bachelor's Degree in Accounting or Finance": [
    "لیسانس محاسبه یا امور مالی",
    "د محاسبې یا مالي چارو لیسانس",
  ],
  "Bachelor's Degree in Accounting": ["لیسانس محاسبه", "د محاسبې لیسانس"],
  "Bachelor's Degree in Finance": ["لیسانس امور مالی", "د مالي چارو لیسانس"],
  "Bachelor's Degree in Information Technology": [
    "لیسانس تکنالوژی معلوماتی",
    "د معلوماتي ټکنالوژۍ لیسانس",
  ],
  "Professional Administrative Training": [
    "آموزش مسلکی اداری",
    "مسلکي اداري روزنه",
  ],
  "Human Resources Management Training": [
    "آموزش مدیریت منابع بشری",
    "د بشري منابعو د مدیریت روزنه",
  ],
  "Human Resources Training": ["آموزش منابع بشری", "د بشري منابعو روزنه"],
  "Administrative Management Training": [
    "آموزش مدیریت اداری",
    "د اداري مدیریت روزنه",
  ],
  "Communication and Coordination Training": [
    "آموزش ارتباطات و هماهنگی",
    "د اړیکو او همغږۍ روزنه",
  ],
  "Stakeholder Engagement Training": [
    "آموزش تعامل با جوانب ذیدخل",
    "له ښکېلو خواوو سره د تعامل روزنه",
  ],
  "Professional Financial Management Training": [
    "آموزش مسلکی مدیریت مالی",
    "د مالي مدیریت مسلکي روزنه",
  ],
  "Accounting and Reporting Training": [
    "آموزش محاسبه و گزارش‌دهی",
    "د محاسبې او راپور ورکولو روزنه",
  ],
  "Professional Accounting Training": [
    "آموزش مسلکی محاسبه",
    "د محاسبې مسلکي روزنه",
  ],
  "Financial Reporting Training": [
    "آموزش گزارش‌دهی مالی",
    "د مالي راپور ورکولو روزنه",
  ],
  "Accounting Software Training": [
    "آموزش نرم‌افزار محاسبه",
    "د محاسبې د سافټویر روزنه",
  ],
  "Grants Management Training": [
    "آموزش مدیریت کمک‌های مالی",
    "د مرستو د مدیریت روزنه",
  ],
  "Donor Compliance Training": [
    "آموزش رعایت شرایط تمویل‌کنندگان",
    "د تمویلوونکو د شرایطو د مراعاتولو روزنه",
  ],
  "Accounting Training": ["آموزش محاسبه", "د محاسبې روزنه"],
  "Cash Management Training": [
    "آموزش مدیریت پول نقد",
    "د نغدو پیسو د مدیریت روزنه",
  ],
  "Professional Training in Logistics Management": [
    "آموزش مسلکی مدیریت لوژستیک",
    "د لوژستیک د مدیریت مسلکي روزنه",
  ],
  "Supply Chain and Resource Management Training": [
    "آموزش زنجیرهٔ تأمین و مدیریت منابع",
    "د اکمالاتو ځنځیر او منابعو د مدیریت روزنه",
  ],
  "Logistics Management Training": [
    "آموزش مدیریت لوژستیک",
    "د لوژستیک د مدیریت روزنه",
  ],
  "Logistics and Supply Training": [
    "آموزش لوژستیک و اکمالات",
    "د لوژستیک او اکمالاتو روزنه",
  ],
  "Storekeeping and Inventory Management Training": [
    "آموزش گدامداری و مدیریت موجودی",
    "د ګدام ساتنې او موجودۍ د مدیریت روزنه",
  ],
  "Supply Chain Coordination Training": [
    "آموزش هماهنگی زنجیرهٔ تأمین",
    "د اکمالاتو ځنځیر د همغږۍ روزنه",
  ],
  "Humanitarian Mine Action Training": [
    "آموزش ماین‌پاکی بشردوستانه",
    "د بشري ماین پاکۍ روزنه",
  ],
  "Operational Management Training": [
    "آموزش مدیریت عملیاتی",
    "د عملیاتي مدیریت روزنه",
  ],
  "Leadership Development Training": [
    "آموزش انکشاف رهبری",
    "د مشرتابه د پرمختګ روزنه",
  ],
  "Community Engagement Training": [
    "آموزش تعامل با جامعه",
    "له ټولنې سره د تعامل روزنه",
  ],
  "Mine Risk Education Training": [
    "آموزش آگاهی از خطر ماین",
    "د ماین د خطر د پوهاوي روزنه",
  ],
  "Quality Management Training": [
    "آموزش مدیریت کیفیت",
    "د کیفیت د مدیریت روزنه",
  ],
  "Quality Assurance Training": ["آموزش تضمین کیفیت", "د کیفیت د تضمین روزنه"],
  "Quality Inspection Training": ["آموزش بازرسی کیفیت", "د کیفیت د کتنې روزنه"],
  "Database Management Training": [
    "آموزش مدیریت دیتابیس",
    "د ډیټابیس د مدیریت روزنه",
  ],
  "Management Information Systems Training": [
    "آموزش سیستم‌های معلومات مدیریت",
    "د مدیریت د معلوماتي سیستمونو روزنه",
  ],
  "Data Analysis Training": ["آموزش تحلیل معلومات", "د معلوماتو د تحلیل روزنه"],
  "Data Management Training": [
    "آموزش مدیریت معلومات",
    "د معلوماتو د مدیریت روزنه",
  ],
  "Computer Applications Training": [
    "آموزش برنامه‌های کمپیوتر",
    "د کمپیوټر د پروګرامونو روزنه",
  ],
  "Administration Officer": ["مسئول اداری", "اداري مامور"],
  "Administrative Officer": ["مسئول اداری", "اداري مامور"],
  "Administration Assistant": ["دستیار اداری", "اداري مرستیال"],
  "Finance Assistant": ["دستیار مالی", "مالي مرستیال"],
  "Field Operations Officer": ["مسئول عملیات ساحوی", "د ساحوي عملیاتو مامور"],
  "Field Officer": ["مسئول ساحوی", "ساحوي مامور"],
  "Field Operations Assistant": [
    "دستیار عملیات ساحوی",
    "د ساحوي عملیاتو مرستیال",
  ],
  "Data Assistant": ["دستیار معلومات", "د معلوماتو مرستیال"],
  "Executive Leadership": ["رهبری اجرائیوی", "اجرائیوي مشرتابه"],
  Administration: ["اداری", "اداري"],
  Finance: ["مالی", "مالي"],
  Logistics: ["لوژستیک", "لوژستیک"],
  Operations: ["عملیات", "عملیات"],
  "Quality Assurance": ["تضمین کیفیت", "د کیفیت تضمین"],
  MIS: ["سیستم معلومات مدیریت", "د مدیریت معلوماتي سیستم"],
  Director: ["رئیس", "رئیس"],
  "HR / Admin Manager": [
    "مدیر منابع بشری و اداری",
    "د بشري منابعو او ادارې مدیر",
  ],
  "HR / Admin Officer": [
    "آمر منابع بشری و اداری",
    "د بشري منابعو او ادارې مامور",
  ],
  "Liaison Officer": ["مسئول ارتباط", "د اړیکو مسؤل"],
  "Finance Manager": ["مدیر مالی", "مالي مدیر"],
  "Finance Officer": ["مسئول مالی", "مالي مامور"],
  "Assistant Finance Officer": ["معاون مسئول مالی", "د مالي مامور مرستیال"],
  "Finance & Grants Officer": [
    "مسئول مالی و کمک‌های مالی",
    "د مالي چارو او مرستو مامور",
  ],
  "Cashier / Finance Assistant": [
    "صندوقدار / دستیار مالی",
    "خزانه‌دار / مالي مرستیال",
  ],
  "Logistics / Support Manager": [
    "مدیر لوژستیک و پشتیبانی",
    "د لوژستیک او ملاتړ مدیر",
  ],
  "Logistics Officer": ["مسئول لوژستیک", "د لوژستیک مامور"],
  "Logistics Assistant": ["دستیار لوژستیک", "د لوژستیک مرستیال"],
  Storekeeper: ["تحویلدار", "تحویلدار"],
  "Logistics Coordinator": ["هماهنگ‌کنندهٔ لوژستیک", "د لوژستیک همغږی کوونکی"],
  "Head of Operations": ["آمر عمومی عملیات", "د عملیاتو عمومي مشر"],
  "Operations Manager": ["مدیر عملیات", "د عملیاتو مدیر"],
  "Operations Officer": ["مسئول عملیات", "د عملیاتو مامور"],
  "Common Mobilizer": ["بسیج‌کنندهٔ اجتماعی", "ټولنیز هڅوونکی"],
  "QA Manager": ["مدیر تضمین کیفیت", "د کیفیت تضمین مدیر"],
  "QA Officer": ["مسئول تضمین کیفیت", "د کیفیت تضمین مامور"],
  "QA Inspector": ["بازرس کیفیت", "د کیفیت کتونکی"],
  "MIS Manager": ["مدیر سیستم معلومات", "د معلوماتي سیستم مدیر"],
  "MIS Officer": ["مسئول سیستم معلومات", "د معلوماتي سیستم مامور"],
  "Data Processor": ["پردازشگر معلومات", "د معلوماتو پروسس کوونکی"],
  "Kabul, Afghanistan": ["کابل، افغانستان", "کابل، افغانستان"],
  "Demining Agency for Afghanistan": [
    "ادارهٔ ماین‌پاکی برای افغانستان",
    "د افغانستان لپاره د ماین پاکۍ اداره",
  ],
  "Humanitarian Organization": ["سازمان بشردوستانه", "بشري سازمان"],
  "Senior Management Position": ["سمت ارشد مدیریتی", "لوړ مدیریتي پوست"],
  "Program / Operations Management": [
    "مدیریت برنامه / عملیات",
    "د پروګرام / عملیاتو مدیریت",
  ],
};

const director = {
  fa: {
    name: "جان اندرسن",
    introduction:
      "رئیس رهبری استراتیژیک و مسیر کلی DAFA را فراهم می‌کند و اداره را در اجرای فعالیت‌های بشردوستانهٔ ماین‌پاکی و حمایت از جوامع امن‌تر در سراسر افغانستان رهنمایی می‌کند.",
    biography:
      "رئیس رهبری کلی استراتیژیک، عملیاتی و سازمانی ادارهٔ ماین‌پاکی برای افغانستان را بر عهده دارد. این نقش شامل هماهنگی بخش‌ها، حمایت از انکشاف اداره، حفظ روابط با شرکا و جوانب ذیدخل، و اطمینان از تطبیق مؤثر و مسئولانهٔ اهداف بشردوستانهٔ DAFA مطابق معیارهای سازمانی است.",
    education: [
      "لیسانس",
      "آموزش مسلکی رهبری و مدیریت",
      "آموزش ماین‌پاکی بشردوستانه",
      "آموزش مدیریت استراتیژیک",
    ],
    responsibilities: [
      "فراهم‌کردن رهبری استراتیژیک و مسیر کلی اداره.",
      "نظارت بر هماهنگی میان بخش‌ها و تیم‌های مدیریتی DAFA.",
      "رهنمایی پلان‌گذاری، پالیسی‌ها و انکشاف اداره.",
      "نمایندگی از DAFA در جلسات با شرکا، مقامات و جوانب ذیدخل.",
      "حمایت از اجرای مؤثر و حسابده ماین‌پاکی بشردوستانه.",
      "رهبری بهبود عملکرد و انکشاف اداره.",
    ],
  },
  ps: {
    name: "جان انډرسن",
    introduction:
      "رئیس د DAFA ستراتیژیک مشرتابه او عمومي لارښوونه برابروي، او اداره په ټول افغانستان کې د بشري ماین پاکۍ د فعالیتونو او خوندي ټولنو د ملاتړ په برخه کې رهبري کوي.",
    biography:
      "رئیس د افغانستان لپاره د ماین پاکۍ ادارې عمومي ستراتیژیک، عملیاتي او سازماني مشرتابه پر غاړه لري. په دې دنده کې د څانګو همغږي، د ادارې د پرمختګ ملاتړ، له شریکانو او ښکېلو خواوو سره د اړیکو ساتل، او د سازماني معیارونو سره سم د DAFA د بشري موخو اغېزمن او مسؤلانه پلي کول شامل دي.",
    education: [
      "لیسانس",
      "د مشرتابه او مدیریت مسلکي روزنه",
      "د بشري ماین پاکۍ روزنه",
      "د ستراتیژیک مدیریت روزنه",
    ],
    responsibilities: [
      "ستراتیژیک مشرتابه او سازماني لارښوونه برابرول.",
      "د DAFA د څانګو او مدیریتي ټیمونو ترمنځ د همغږۍ څارنه.",
      "د سازماني پلان جوړونې، پالیسیو او پرمختګ لارښوونه.",
      "له شریکانو، چارواکو او ښکېلو خواوو سره په غونډو کې د DAFA استازیتوب.",
      "د اغېزمنې او حساب ورکوونکې بشري ماین پاکۍ ملاتړ.",
      "د ادارې د فعالیت او پرمختګ رهبري.",
    ],
  },
};

const names = {
  "Sarah Johnson": ["سارا جانسن", "ساره جانسن"],
  "Michael Smith": ["مایکل اسمیت", "مایکل سمیت"],
  "Emily Davis": ["امیلی دیویس", "ایمیلي ډیویس"],
  "Daniel Wilson": ["دانیل ویلسن", "ډانیل ولسن"],
  "James Anderson": ["جیمز اندرسن", "جیمز انډرسن"],
  "Robert Taylor": ["رابرت تیلور", "رابرټ ټیلر"],
  "Olivia Martin": ["اولیویا مارتین", "اولیویا مارټین"],
  "Sophia Moore": ["سوفیا مور", "صوفیا مور"],
  "William Thomas": ["ویلیام توماس", "ولیم ټامس"],
  "Christopher Jackson": ["کریستوفر جکسن", "کرسټوفر جکسن"],
  "Matthew White": ["متیو وایت", "میتیو وایټ"],
  "David Harris": ["دیوید هریس", "ډیویډ هاریس"],
  "Jessica Clark": ["جسیکا کلارک", "جیسیکا کلارک"],
  "Andrew Lewis": ["اندرو لوئیس", "انډریو لوېس"],
  "Daniel Walker": ["دانیل واکر", "ډانیل واکر"],
  "Mark Robinson": ["مارک رابینسن", "مارک رابنسن"],
  "Ahmed Rahimi": ["احمد رحیمی", "احمد رحیمي"],
  "Thomas Edwards": ["توماس ادواردز", "ټامس اډورډز"],
  "George Adams": ["جورج آدمز", "جورج اډمز"],
  "Daniel Green": ["دانیل گرین", "ډانیل ګرین"],
  "Alex Johnson": ["الکس جانسن", "الیکس جانسن"],
  "Ryan Williams": ["رایان ویلیامز", "ریان ولیمز"],
  "Kevin Martinez": ["کوین مارتینز", "کیوین مارټینیز"],
};

const profiles = {
  "administration-manager": {
    fa: {
      introduction:
        "مسلکی باتجربهٔ اداری که از منابع بشری، هماهنگی سازمانی، اسناد و سیستم‌های مؤثر اداری پشتیبانی می‌کند.",
      biography:
        "از پلان‌گذاری اداری، منابع بشری، اسناد، هماهنگی داخلی و پروسه‌های سازمانی که به پیشبرد مؤثر کارهای روزمره و حمایت از کارمندان کمک می‌کنند، پشتیبانی می‌کند.",
      responsibilities: [
        "هماهنگی فعالیت‌های منابع بشری و اداری.",
        "حمایت از اسناد و سوابق اداره.",
        "هماهنگی امور دفتر و خدمات داخلی.",
        "حمایت از استخدام و پروسه‌های مربوط به کارمندان.",
        "حفظ طرزالعمل‌های مؤثر اداری.",
      ],
    },
    ps: {
      introduction:
        "تجربه لرونکی اداري مسلکي کس چې د بشري منابعو، سازماني همغږۍ، اسنادو او اغېزمنو اداري سیستمونو ملاتړ کوي.",
      biography:
        "د اداري پلان جوړونې، بشري منابعو، اسنادو، داخلي همغږۍ او هغو سازماني بهیرونو ملاتړ کوي چې په ورځنیو چارو او د کارکوونکو په ملاتړ کې مرسته کوي.",
      responsibilities: [
        "د بشري منابعو او اداري فعالیتونو همغږي کول.",
        "د ادارې د اسنادو او سوابقو ملاتړ.",
        "د دفتر د چارو او داخلي خدمتونو همغږي کول.",
        "د استخدام او کارکوونکو اړوند بهیرونو ملاتړ.",
        "د اغېزمنو اداري کړنلارو ساتل.",
      ],
    },
  },
  "administration-officer": {
    fa: {
      introduction:
        "مسلکی اداری که از پروسه‌های منابع بشری، اسناد، هماهنگی و فعالیت‌های روزمرهٔ اداری پشتیبانی می‌کند.",
      biography:
        "تیم اداری را در اسناد کارمندان، هماهنگی دفتر، ارتباطات داخلی و نیازمندی‌های روزمرهٔ اداری یاری می‌رساند.",
      responsibilities: [
        "حمایت از فعالیت‌های منابع بشری و اداری.",
        "حفظ اسناد کارمندان.",
        "حمایت از استخدام و هماهنگی کارمندان.",
        "همکاری در امور دفتر.",
        "حمایت از ارتباطات داخلی اداری.",
      ],
    },
    ps: {
      introduction:
        "اداري مسلکي کس چې د بشري منابعو د بهیرونو، اسنادو، همغږۍ او ورځنیو اداري فعالیتونو ملاتړ کوي.",
      biography:
        "د کارکوونکو په اسنادو، د دفتر په همغږۍ، داخلي اړیکو او ورځنیو اداري اړتیاوو کې له اداري ټیم سره مرسته کوي.",
      responsibilities: [
        "د بشري منابعو او اداري فعالیتونو ملاتړ.",
        "د کارکوونکو د اسنادو ساتل.",
        "د استخدام او کارکوونکو د همغږۍ ملاتړ.",
        "د دفتر په چارو کې مرسته.",
        "د داخلي اداري اړیکو ملاتړ.",
      ],
    },
  },
  "liaison-officer": {
    fa: {
      introduction:
        "مسلکی هماهنگی که از ارتباطات و روابط میان DAFA، شرکا، مقامات و جوانب ذیدخل پشتیبانی می‌کند.",
      biography:
        "از ارتباطات و هماهنگی سازمانی با شرکا، مقامات و جوانب ذیدخل پشتیبانی نموده و در حفظ روابط کاری مؤثر کمک می‌کند.",
      responsibilities: [
        "حمایت از ارتباط با جوانب ذیدخل بیرونی.",
        "هماهنگی جلسات و مکاتبات رسمی.",
        "حفظ سوابق هماهنگی با جوانب ذیدخل.",
        "حمایت از فعالیت‌های نمایندگی اداره.",
        "همکاری با مدیریت در امور ارتباطی.",
      ],
    },
    ps: {
      introduction:
        "د همغږۍ مسلکي کس چې د DAFA، شریکانو، چارواکو او ښکېلو خواوو ترمنځ د اړیکو ملاتړ کوي.",
      biography:
        "له اړوندو شریکانو، چارواکو او ښکېلو خواوو سره د سازماني اړیکو او همغږۍ ملاتړ کوي او د اغېزمنو کاري اړیکو په ساتلو کې مرسته کوي.",
      responsibilities: [
        "له بهرنیو ښکېلو خواوو سره د اړیکو ملاتړ.",
        "د غونډو او رسمي لیکونو همغږي کول.",
        "د ښکېلو خواوو سره د همغږۍ د سوابقو ساتل.",
        "د ادارې د استازیتوب فعالیتونو ملاتړ.",
        "د اړیکو په چارو کې له مدیریت سره مرسته.",
      ],
    },
  },
};

const digits = (v) => String(v).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);

function localize(member, slug, lang) {
  if (lang === "en") return member;
  const i = lang === "fa" ? 0 : 1;
  const tr = (v) => terms[v]?.[i] ?? v;
  return {
    ...member,
    name: names[member.name]?.[i] ?? member.name,
    education: member.education.map(tr),
    position: tr(member.position),
    department: tr(member.department),
    location: tr(member.location),
    experience: `${digits(parseInt(member.experience, 10))}+ ${i ? "کاله تجربه" : "سال تجربه"}`,
    career: member.career.map((c) => ({
      period: digits(c.period).replace("Present", i ? "تر اوسه" : "تاکنون"),
      position: tr(c.position),
      organization: tr(c.organization),
    })),
    ...profiles[slug]?.[lang],
    ...(slug === "director" ? director[lang] : {}),
  };
}

const wrap = "relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-10";
const h2 = "mt-4 text-3xl font-black text-[#0F172A] sm:text-4xl lg:text-5xl";
const card =
  "rounded-[22px] border border-slate-200 bg-[#F8FBF9] p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-lg";
const rise = (i = 0) => ({
  initial: { opacity: 0, y: 25 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay: i * 0.06 },
});

// Follows the language your navbar sets on <html lang="...">
function readLang() {
  const code = document.documentElement.lang.toLowerCase();
  if (code.startsWith("ps")) return "ps";
  return /^(fa|prs|dr)/.test(code) ? "fa" : "en";
}

export default function MemberProfile() {
  const { slug } = useParams();
  const [lang, setLang] = useState(readLang);

  useEffect(() => {
    const watcher = new MutationObserver(() => setLang(readLang()));
    watcher.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });
    setLang(readLang());
    return () => watcher.disconnect();
  }, []);
  const t = ui[lang];
  const rtl = lang !== "en";

  const page = {
    dir: rtl ? "rtl" : "ltr",
    lang,
    // letter-spacing breaks joined Arabic-script letters
    className: `min-h-screen overflow-hidden bg-[#F4FAF7] ${rtl ? "[&_*]:!tracking-normal" : ""}`,
  };

  const back = (label) => (
    <Link
      to="/members"
      className="inline-flex items-center gap-2 rounded-xl bg-[#087B5A] px-5 py-3 text-xs font-black text-white hover:bg-[#0B3D2E]"
    >
      <FaArrowLeft className="rtl:rotate-180" /> {label}
    </Link>
  );

  if (!members[slug]) {
    return (
      <main {...page}>
        <section className="flex min-h-screen flex-col items-center justify-center gap-6 px-5 text-center">
          <p className="font-black text-[#087B5A]">{t.members}</p>
          <h1 className="text-4xl font-black text-[#0F172A]">{t.notFound}</h1>
          <p className="max-w-md text-slate-500">{t.notFoundText}</p>
          {back(t.back)}
        </section>
      </main>
    );
  }

  const member = localize(members[slug], slug, lang);
  const info = [
    [FaBriefcase, t.position, member.position],
    [FaUsers, t.department, member.department],
    [FaCalendarAlt, t.experience, member.experience],
    [FaMapMarkerAlt, t.location, member.location],
  ];

  return (
    <main {...page}>
      <section className="bg-gradient-to-br from-[#E8F5EF] via-[#F7FBF9] to-[#EAF4F8] py-10 lg:py-16">
        <div className={wrap}>
          <div className="grid items-center gap-10 lg:grid-cols-[390px_1fr] xl:gap-16">
            <div className="mx-auto w-full max-w-[390px] rounded-[34px] bg-gradient-to-br from-[#087B5A] via-[#0B3D2E] to-[#2563EB] p-2 shadow-2xl">
              <img
                src={member.image}
                alt={`${member.name} - ${member.position}`}
                className="aspect-[4/5] w-full rounded-[28px] object-cover"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#087B5A]">
                {member.department}
              </p>
              <h1 className="mt-4 text-4xl font-black leading-tight text-[#0F172A] sm:text-5xl lg:text-6xl">
                {member.name}
              </h1>
              <p className="mt-4 border-s-4 border-[#087B5A] ps-3 text-xl font-black text-[#087B5A]">
                {member.position}
              </p>
              <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-600">
                {member.introduction}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[1.35fr_0.65fr]`}>
          <motion.div {...rise()}>
            <Label>{t.profile}</Label>
            <h2 className={h2}>
              {t.about} {member.name}
            </h2>
            <p className="mt-8 text-lg leading-8 text-slate-600">
              {member.biography}
            </p>
          </motion.div>
          <motion.div
            {...rise(1)}
            className="rounded-[28px] bg-white p-8 shadow-xl"
          >
            <Label>{t.overview}</Label>
            <h3 className="mt-2 text-lg font-black text-[#0F172A]">{t.info}</h3>
            {info.map(([Icon, label, value]) => (
              <div key={label} className="mt-6 flex items-start gap-4">
                <span className="rounded-xl bg-[#087B5A]/10 p-3 text-[#087B5A]">
                  <Icon />
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-400">{label}</p>
                  <p className="text-sm font-bold leading-6 text-slate-700">
                    {value}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className={wrap}>
          <Label>{t.roles}</Label>
          <h2 className={h2}>{t.areas}</h2>
          <p className="mt-4 max-w-2xl text-slate-500">{t.areasText}</p>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {member.responsibilities.map((item, i) => (
              <motion.div key={item} {...rise(i)} className={card}>
                <FaCheckCircle className="text-xl text-[#087B5A]" />
                <p className="mt-4 text-sm leading-7 text-slate-600">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#E8F5EF] py-20">
        <div className={wrap}>
          <Label>{t.edu}</Label>
          <h2 className={h2}>{t.eduTitle}</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {member.education.map((item, i) => (
              <motion.div
                key={item}
                {...rise(i)}
                className={`${card} flex items-center gap-5`}
              >
                <FaGraduationCap className="shrink-0 text-2xl text-[#087B5A]" />
                <p className="text-sm font-bold text-slate-700">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className={wrap}>
          <Label>{t.career}</Label>
          <h2 className={h2}>{t.careerTitle}</h2>
          <p className="mt-4 text-slate-500">{t.careerText}</p>
          <div className="mt-12 max-w-5xl space-y-8 border-s-2 border-[#087B5A]/30 ps-8">
            {member.career.map((item, i) => (
              <motion.div
                key={item.period}
                {...rise(i)}
                className={`${card} relative`}
              >
                <span className="absolute -start-[42px] top-6 h-[18px] w-[18px] rounded-full border-4 border-white bg-[#087B5A]" />
                <p className="text-xs font-black text-[#087B5A]">
                  {item.period}
                </p>
                <h3 className="mt-3 text-xl font-black text-[#0F172A]">
                  {item.position}
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  {item.organization}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#06281E] py-12">
        <div
          className={`${wrap} flex flex-col items-center justify-between gap-5 sm:flex-row`}
        >
          <div>
            <p className="text-xs font-black text-[#A7F3D0]">{t.people}</p>
            <p className="mt-1 text-sm text-white/70">{t.explore}</p>
          </div>
          {back(t.all)}
        </div>
      </section>
    </main>
  );
}

function Label({ children }) {
  return (
    <p className="text-xs font-black uppercase tracking-[0.2em] text-[#087B5A]">
      {children}
    </p>
  );
}
