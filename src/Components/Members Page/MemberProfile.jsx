import React from "react";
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
  FaChevronRight,
} from "react-icons/fa";

// ============================================================
// DAFA MEMBERS / PERSONNEL PROFILE DATA
// ============================================================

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

// ============================================================
// MEMBER PROFILE PAGE
// ============================================================

export default function MemberProfile() {
  const { slug } = useParams();

  const member = members[slug];

  // ==========================================================
  // PROFILE NOT FOUND
  // ==========================================================

  if (!member) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-[#E8F5EF] via-[#F7FBF9] to-[#EAF4F8]">
        <section className="flex min-h-screen items-center justify-center px-5 py-24">
          <div className="w-full max-w-xl text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[24px] bg-[#087B5A]/10 text-[#087B5A]">
              <FaUsers size={30} />
            </div>

            <p className="mt-7 text-xs font-black uppercase tracking-[0.2em] text-[#087B5A]">
              Members
            </p>

            <h1 className="mt-3 text-4xl font-black tracking-tight text-[#0F172A] sm:text-5xl">
              Profile Not Found
            </h1>

            <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-slate-500 sm:text-base">
              The requested member profile could not be found or may no longer
              be available.
            </p>

            <Link
              to="/members"
              className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-[#087B5A] px-6 py-3.5 text-sm font-black text-white shadow-lg shadow-[#087B5A]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#0B3D2E] hover:shadow-xl"
            >
              <FaArrowLeft
                size={12}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
              Back to Members
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#F4FAF7]">
      {/* ========================================================
          HERO / PROFILE HEADER
      ======================================================== */}

      <section className="relative overflow-hidden bg-gradient-to-br from-[#E8F5EF] via-[#F7FBF9] to-[#EAF4F8]">
        <div className="pointer-events-none absolute -left-48 top-20 h-[450px] w-[450px] rounded-full bg-[#087B5A]/10 blur-3xl" />

        <div className="pointer-events-none absolute -right-48 bottom-0 h-[450px] w-[450px] rounded-full bg-[#2563EB]/10 blur-3xl" />

        <div className="pointer-events-none absolute right-[10%] top-20 hidden h-32 w-32 rounded-full border border-[#087B5A]/10 lg:block" />

        <div className="pointer-events-none absolute right-[13%] top-28 hidden h-16 w-16 rounded-full bg-[#087B5A]/5 lg:block" />

        <div className="relative mx-auto max-w-[1500px] px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
          {/* Back Link */}

          <motion.div
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              to="/members"
              className="group inline-flex items-center gap-2 rounded-full border border-[#087B5A]/10 bg-white/70 px-4 py-2.5 text-xs font-black text-slate-500 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-[#087B5A]/20 hover:bg-white hover:text-[#087B5A]"
            >
              <FaArrowLeft
                size={10}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
              Back to Our People
            </Link>
          </motion.div>

          {/* Profile Content */}

          <div className="mt-10 grid items-center gap-10 lg:grid-cols-[390px_1fr] xl:gap-16">
            {/* Profile Image */}

            <motion.div
              initial={{ opacity: 0, x: -35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.75,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mx-auto w-full max-w-[390px] lg:mx-0"
            >
              <div className="relative">
                <div className="absolute -inset-4 rounded-[40px] bg-[#087B5A]/10 blur-2xl" />

                <div className="relative rounded-[34px] bg-gradient-to-br from-[#087B5A] via-[#0B3D2E] to-[#2563EB] p-[2px] shadow-[0_30px_80px_rgba(11,61,46,0.18)]">
                  <div className="overflow-hidden rounded-[32px] bg-[#06281E] p-2">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-[26px]">
                      <img
                        src={member.image}
                        alt={`${member.name} - ${member.position}`}
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#031C14]/80 via-transparent to-transparent" />

                      <div className="absolute bottom-5 left-5 right-5">
                        <div className="rounded-2xl border border-white/10 bg-[#06281E]/70 p-4 backdrop-blur-xl">
                          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#A7F3D0]">
                            {member.department}
                          </p>

                          <p className="mt-1 text-sm font-bold text-white">
                            {member.position}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Profile Information */}

            <motion.div
              initial={{ opacity: 0, x: 35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#087B5A]/10 bg-white/70 px-4 py-2 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#087B5A] shadow-[0_0_12px_rgba(8,123,90,0.6)]" />

                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#087B5A]">
                  {member.department}
                </span>
              </div>

              <h1 className="mt-6 text-4xl font-black leading-[1.05] tracking-tight text-[#0F172A] sm:text-5xl lg:text-6xl xl:text-7xl">
                {member.name}
              </h1>

              <div className="mt-5 flex items-center gap-3">
                <div className="h-8 w-1 rounded-full bg-gradient-to-b from-[#087B5A] to-[#2563EB]" />

                <p className="text-lg font-black text-[#087B5A] sm:text-xl">
                  {member.position}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <MetaBadge icon={FaBriefcase} value={member.experience} />
                <MetaBadge icon={FaMapMarkerAlt} value={member.location} />
              </div>

              <div className="my-8 h-px w-full max-w-3xl bg-gradient-to-r from-[#087B5A]/20 via-slate-200 to-transparent" />

              <p className="max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
                {member.introduction}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========================================================
          PROFESSIONAL PROFILE
      ======================================================== */}

      <section className="relative bg-[#F4FAF7] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-20">
            {/* Biography */}

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
            >
              <SectionLabel>Professional Profile</SectionLabel>

              <h2 className="mt-4 text-3xl font-black tracking-tight text-[#0F172A] sm:text-4xl lg:text-5xl">
                About {member.name}
              </h2>

              <div className="mt-8 max-w-4xl">
                <p className="text-base leading-8 text-slate-600 sm:text-lg">
                  {member.biography}
                </p>
              </div>

              <div className="mt-10 flex items-center gap-3">
                <div className="h-1 w-12 rounded-full bg-[#087B5A]" />
                <div className="h-1 w-4 rounded-full bg-[#2563EB]" />
                <div className="h-1 w-2 rounded-full bg-[#F97316]" />
              </div>
            </motion.div>

            {/* Professional Information */}

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="relative"
            >
              <div className="absolute -inset-3 rounded-[30px] bg-[#087B5A]/5 blur-xl" />

              <div className="relative overflow-hidden rounded-[28px] border border-white bg-white/80 p-7 shadow-[0_20px_60px_rgba(15,23,42,0.07)] backdrop-blur-xl sm:p-8">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#087B5A]/10 text-[#087B5A]">
                    <FaBriefcase size={18} />
                  </div>

                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#087B5A]">
                      Overview
                    </p>

                    <h3 className="mt-1 text-lg font-black text-[#0F172A]">
                      Professional Information
                    </h3>
                  </div>
                </div>

                <div className="mt-8 space-y-6">
                  <InfoItem
                    icon={FaBriefcase}
                    label="Position"
                    value={member.position}
                  />

                  <InfoItem
                    icon={FaUsers}
                    label="Department"
                    value={member.department}
                  />

                  <InfoItem
                    icon={FaCalendarAlt}
                    label="Experience"
                    value={member.experience}
                  />

                  <InfoItem
                    icon={FaMapMarkerAlt}
                    label="Location"
                    value={member.location}
                  />
                </div>

                <div className="mt-8 h-1 rounded-full bg-gradient-to-r from-[#087B5A] via-[#2563EB] to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========================================================
          RESPONSIBILITIES
      ======================================================== */}

      <section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
        <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#087B5A]/5 blur-3xl" />

        <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-10">
          <SectionLabel>Role & Responsibilities</SectionLabel>

          <h2 className="mt-4 text-3xl font-black tracking-tight text-[#0F172A] sm:text-4xl lg:text-5xl">
            Areas of Responsibility
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            Key responsibilities and areas of professional contribution within
            the organization.
          </p>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {member.responsibilities.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06,
                }}
                className="group relative overflow-hidden rounded-[22px] border border-slate-200 bg-[#F8FBF9] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#087B5A]/20 hover:bg-white hover:shadow-[0_18px_45px_rgba(11,61,46,0.08)]"
              >
                <span className="absolute right-5 top-4 text-4xl font-black text-[#087B5A]/5">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-[#087B5A]/10 text-[#087B5A] transition-all duration-300 group-hover:bg-[#087B5A] group-hover:text-white">
                  <FaCheckCircle size={17} />
                </div>

                <p className="relative mt-5 text-sm font-medium leading-7 text-slate-600">
                  {item}
                </p>

                <div className="mt-5 h-0.5 w-8 rounded-full bg-[#087B5A]/30 transition-all duration-300 group-hover:w-14 group-hover:bg-[#087B5A]" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          EDUCATION & TRAINING
      ======================================================== */}

      <section className="relative overflow-hidden bg-gradient-to-br from-[#E8F5EF] via-[#F7FBF9] to-[#EAF4F8] py-20 sm:py-24 lg:py-28">
        <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#087B5A]/8 blur-3xl" />

        <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-10">
          <SectionLabel>Education & Training</SectionLabel>

          <h2 className="mt-4 text-3xl font-black tracking-tight text-[#0F172A] sm:text-4xl lg:text-5xl">
            Education & Professional Development
          </h2>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {member.education.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                }}
                className="group flex items-center gap-5 rounded-[22px] border border-white bg-white/70 p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_45px_rgba(11,61,46,0.08)]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#087B5A]/10 text-[#087B5A] transition-all duration-300 group-hover:bg-[#087B5A] group-hover:text-white">
                  <FaGraduationCap size={19} />
                </div>

                <p className="text-sm font-bold leading-6 text-slate-700">
                  {item}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          CAREER TIMELINE
      ======================================================== */}

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-10">
          <SectionLabel>Career</SectionLabel>

          <h2 className="mt-4 text-3xl font-black tracking-tight text-[#0F172A] sm:text-4xl lg:text-5xl">
            Professional Experience
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            A summary of the professional journey and previous roles.
          </p>

          <div className="relative mt-14 max-w-5xl">
            <div className="absolute bottom-5 left-[8px] top-5 w-px bg-gradient-to-b from-[#087B5A] via-[#087B5A]/30 to-transparent" />

            <div className="space-y-10">
              {member.career.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.1,
                  }}
                  className="relative pl-10"
                >
                  <div className="absolute left-0 top-1 flex h-[17px] w-[17px] items-center justify-center rounded-full border-4 border-white bg-[#087B5A] shadow-[0_0_0_3px_rgba(8,123,90,0.12)]" />

                  <div className="group rounded-[22px] border border-slate-200 bg-[#F8FBF9] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#087B5A]/20 hover:bg-white hover:shadow-[0_18px_45px_rgba(11,61,46,0.08)] sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="text-xs font-black uppercase tracking-[0.16em] text-[#087B5A]">
                        {item.period}
                      </p>

                      <div className="flex items-center gap-1 text-[#087B5A]/50">
                        <span className="h-1 w-1 rounded-full bg-current" />
                        <span className="h-1 w-1 rounded-full bg-current" />
                        <span className="h-1 w-1 rounded-full bg-current" />
                      </div>
                    </div>

                    <h3 className="mt-3 text-xl font-black text-[#0F172A]">
                      {item.position}
                    </h3>

                    <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                      <FaBriefcase size={12} className="text-[#087B5A]" />

                      <span>{item.organization}</span>

                      <FaChevronRight
                        size={8}
                        className="ml-auto text-slate-300 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#087B5A]"
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          BACK TO MEMBERS
      ======================================================== */}

      <section className="bg-[#06281E] py-12">
        <div className="mx-auto flex max-w-[1500px] flex-col items-center justify-between gap-5 px-5 sm:flex-row sm:px-8 lg:px-10">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#A7F3D0]">
              DAFA People
            </p>

            <p className="mt-1 text-sm font-medium text-white/70">
              Explore our leadership and professional team.
            </p>
          </div>

          <Link
            to="/members"
            className="group inline-flex items-center gap-3 rounded-xl border border-[#A7F3D0]/20 bg-[#087B5A]/20 px-5 py-3 text-xs font-black text-[#A7F3D0] transition-all duration-300 hover:border-[#A7F3D0]/40 hover:bg-[#087B5A] hover:text-white"
          >
            <FaArrowLeft
              size={10}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
            View All Members
          </Link>
        </div>
      </section>
    </main>
  );
}

// ============================================================
// SECTION LABEL
// ============================================================

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-2 w-2 rounded-full bg-[#087B5A] shadow-[0_0_12px_rgba(8,123,90,0.5)]" />

      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#087B5A] sm:text-xs">
        {children}
      </p>
    </div>
  );
}

// ============================================================
// META BADGE
// ============================================================

function MetaBadge({ icon: Icon, value }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white bg-white/75 px-4 py-2.5 text-xs font-bold text-slate-600 shadow-sm backdrop-blur-md">
      <Icon size={12} className="text-[#087B5A]" />
      {value}
    </span>
  );
}

// ============================================================
// INFORMATION ITEM
// ============================================================

function InfoItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#087B5A]/10 text-[#087B5A]">
        <Icon size={15} />
      </div>

      <div className="min-w-0">
        <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">
          {label}
        </p>

        <p className="mt-1 text-sm font-bold leading-6 text-slate-700">
          {value}
        </p>
      </div>
    </div>
  );
}
