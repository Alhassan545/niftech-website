"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Building2, School, Users, Package, Briefcase, Code, ArrowRight, CheckCircle2, Monitor, ChevronDown, Settings, Zap } from "lucide-react";

interface EnterpriseSystem {
  icon: React.ElementType;
  title: string;
  desc: string;
  color: string;
  details: { overview: string; features: string[]; benefits: string[]; modules: string[] };
}

const systems: EnterpriseSystem[] = [
  {
    icon: Building2, title: "Prison Management Systems", desc: "Complete corrections facility management — inmate tracking, visitor management, cell allocation, and compliance reporting.", color: "purple",
    details: {
      overview: "NIFTECH's Prison Management System (PrisonOps) is a comprehensive digital platform designed specifically for correctional facilities, detention centers, and remand homes. The system digitizes every aspect of prison operations — from inmate intake and cell allocation to visitor management, court scheduling, and release processing. Built with security at its core, PrisonOps features role-based access control, audit trails, and encrypted data storage to protect sensitive information. The system has been deployed in correctional facilities across West Africa, helping administrators improve operational efficiency, reduce errors, and maintain compliance with international detention standards.",
      features: ["Inmate registration with biometric capture (fingerprint, photo, demographics)", "Cell allocation engine with capacity tracking and conflict avoidance", "Visitor management — scheduling, ID verification, and visit logs", "Court date tracking with automatic reminders and transport scheduling", "Medical records management with sick bay tracking and medication dispensing", "Incident reporting and disciplinary action tracking", "Release management with sentence calculation and parole tracking", "Comprehensive reporting — occupancy, demographics, incidents, and compliance"],
      benefits: ["Eliminate paper-based records and reduce administrative errors by 80%", "Real-time visibility into facility occupancy and inmate status", "Improve safety with automated conflict detection and incident tracking", "Meet international standards for detention record-keeping", "Enable data-driven decisions with comprehensive analytics dashboards"],
      modules: ["Inmate Management", "Cell Allocation", "Visitor Management", "Court Scheduling", "Medical Records", "Incident Reporting", "Release Processing", "Analytics Dashboard"],
    },
  },
  {
    icon: School, title: "School Management Systems", desc: "Student enrollment, attendance, grading, timetable generation, parent portals, and academic reporting.", color: "blue",
    details: {
      overview: "NIFTECH's School Management System (SchoolFlow) is an all-in-one platform for schools, colleges, and educational institutions. SchoolFlow handles the entire academic lifecycle — from student enrollment and class assignments through attendance tracking, grading, examination management, and result publication. The system includes dedicated portals for administrators, teachers, students, and parents, ensuring every stakeholder has access to the information they need. SchoolFlow supports both single-campus and multi-campus institutions and has been implemented in primary schools, secondary schools, and universities across Africa.",
      features: ["Student enrollment and registration with document management", "Automated timetable generation with teacher and room conflict detection", "Digital attendance tracking — daily, per-subject, with absence notifications to parents", "Gradebook with customizable grading scales, GPA calculation, and report cards", "Examination management — scheduling, seating plans, and result processing", "Fee management with invoicing, payment tracking, and receipt generation", "Parent portal — real-time access to grades, attendance, and school announcements", "Library management — catalog, lending, returns, and overdue tracking"],
      benefits: ["Reduce administrative workload by 60% with automated processes", "Improve parent engagement with real-time access to student information", "Eliminate manual grade calculation errors with automated report cards", "Enable data-driven academic improvement with performance analytics", "Scale from a single school to a network of institutions on one platform"],
      modules: ["Student Registry", "Timetable Engine", "Attendance Tracker", "Gradebook", "Exam Management", "Fee & Finance", "Parent Portal", "Library System"],
    },
  },
  {
    icon: Users, title: "HR Management Systems", desc: "Employee lifecycle management — recruitment, payroll, leave tracking, performance reviews, and compliance.", color: "green",
    details: {
      overview: "NIFTECH's HR Management System (HR Command) digitizes your entire human resources operation — from recruitment and onboarding through payroll, leave management, performance reviews, and offboarding. HR Command is designed for organizations of all sizes, whether you have 10 employees or 10,000. The system automates time-consuming HR tasks, ensures labor law compliance, and provides managers with real-time workforce analytics. Built with African labor regulations in mind, HR Command supports multi-country payroll, multiple currencies, and country-specific statutory deductions.",
      features: ["Recruitment pipeline — job posting, application tracking, interview scheduling", "Employee onboarding with document collection and training assignment", "Payroll processing with automatic tax calculation and statutory deductions", "Leave management — request, approval, balance tracking, and calendar view", "Performance review cycles with 360-degree feedback and goal tracking", "Time and attendance tracking with biometric integration support", "Employee self-service portal for payslips, leave requests, and profile updates", "Compliance management — labor law adherence, contract management, and audit trails"],
      benefits: ["Automate payroll processing and eliminate manual calculation errors", "Reduce HR administrative tasks by 50% with self-service portals", "Ensure compliance with local labor laws and tax regulations", "Make informed decisions with real-time workforce analytics", "Improve employee satisfaction with transparent, accessible HR processes"],
      modules: ["Recruitment", "Onboarding", "Payroll Engine", "Leave Management", "Performance Reviews", "Time & Attendance", "Employee Portal", "Compliance"],
    },
  },
  {
    icon: Package, title: "Inventory Management", desc: "Stock tracking, purchase orders, warehouse management, barcode scanning, and real-time analytics.", color: "amber",
    details: {
      overview: "NIFTECH's Inventory Management System (StockPulse) gives businesses complete visibility and control over their stock, warehouses, and supply chain. StockPulse tracks every item from procurement to sale — managing purchase orders, receiving, storage, picking, packing, and shipping. The system supports barcode and QR code scanning for rapid stock operations, automatic reorder points to prevent stockouts, and real-time analytics to optimize inventory levels. Whether you run a retail store, a warehouse, a manufacturing facility, or a multi-location distribution network, StockPulse scales to fit your needs.",
      features: ["Real-time stock tracking across multiple warehouses and locations", "Barcode and QR code scanning for receiving, picking, and stock counts", "Purchase order management — create, approve, track, and receive orders", "Automatic reorder points with supplier notification when stock runs low", "Batch and serial number tracking for quality control and recalls", "Stock valuation — FIFO, LIFO, weighted average costing methods", "Warehouse zone management — bin locations, picking routes, and optimization", "Real-time dashboards showing stock levels, turnover rates, and dead stock"],
      benefits: ["Reduce stockouts by 90% with automatic reorder notifications", "Save time with barcode scanning — 5x faster than manual counting", "Optimize working capital by identifying slow-moving and dead stock", "Multi-location visibility — see all inventory across all locations in real time", "Make data-driven purchasing decisions with demand forecasting"],
      modules: ["Stock Tracking", "Purchase Orders", "Warehouse Management", "Barcode Scanning", "Supplier Management", "Stock Valuation", "Demand Forecasting", "Reports & Analytics"],
    },
  },
  {
    icon: Briefcase, title: "ERP Systems", desc: "Enterprise resource planning integrating finance, operations, supply chain, and business intelligence.", color: "red",
    details: {
      overview: "NIFTECH's Enterprise Resource Planning (ERP) systems unify all your business operations into a single, integrated platform. Instead of using separate software for finance, HR, inventory, sales, and operations — each creating data silos — our ERP brings everything together. This gives leadership a single source of truth for decision-making, eliminates duplicate data entry, and automates workflows that span multiple departments. We build both custom ERP solutions tailored to your specific industry and implement established platforms (Odoo, ERPNext) with expert customization and support.",
      features: ["Financial management — general ledger, accounts payable/receivable, budgeting", "Procurement — vendor management, purchase orders, and approval workflows", "Sales and CRM — pipeline tracking, quotations, invoicing, and customer management", "Inventory and supply chain — integrated with procurement and sales modules", "HR and payroll — employee management integrated with finance", "Project management — task tracking, resource allocation, and billing", "Business intelligence — custom dashboards, reports, and KPI tracking", "Multi-company and multi-currency support for international operations"],
      benefits: ["Eliminate data silos with a single integrated business platform", "Reduce operational costs by automating cross-department workflows", "Make faster, better decisions with real-time business intelligence", "Scale your operations without scaling your back-office team", "Ensure data consistency and accuracy across all departments"],
      modules: ["Finance & Accounting", "Procurement", "Sales & CRM", "Inventory", "HR & Payroll", "Project Management", "Business Intelligence", "Multi-Company"],
    },
  },
  {
    icon: Code, title: "Custom Enterprise Software", desc: "Bespoke software solutions built to your exact specifications. From concept to deployment and beyond.", color: "cyan",
    details: {
      overview: "When off-the-shelf software doesn't fit your unique business processes, NIFTECH builds custom enterprise solutions from the ground up. Our custom software development team works with you through every stage — from requirements gathering and system design through development, testing, deployment, and ongoing maintenance. We specialize in complex, mission-critical systems for governments, NGOs, healthcare, education, and enterprise clients. Every solution we build is scalable, secure, and designed for long-term maintainability with comprehensive documentation and knowledge transfer.",
      features: ["Requirements analysis and system architecture design", "UI/UX design with interactive prototypes for stakeholder approval", "Agile development with sprint demos and iterative feedback cycles", "API development and third-party system integration", "Mobile application development (iOS, Android, cross-platform)", "Database design with migration from legacy systems", "Quality assurance with automated and manual testing", "Deployment, training, and ongoing maintenance and support"],
      benefits: ["Get software that fits your processes — not the other way around", "Own your software — no recurring license fees or vendor lock-in", "Integrate with any existing system through custom APIs", "Scale and modify the system as your business evolves", "Dedicated support team that understands your system inside and out"],
      modules: ["Web Applications", "Mobile Apps", "API Services", "Database Systems", "Admin Dashboards", "Reporting Engines", "Integration Layers", "DevOps & Hosting"],
    },
  },
];

const colorMap: Record<string, { bg: string; icon: string; hover: string }> = {
  purple: { bg: "bg-purple-50", icon: "text-purple-500", hover: "hover:border-purple-200" },
  blue: { bg: "bg-blue-50", icon: "text-blue-500", hover: "hover:border-blue-200" },
  green: { bg: "bg-green-50", icon: "text-green-500", hover: "hover:border-green-200" },
  amber: { bg: "bg-amber-50", icon: "text-amber-500", hover: "hover:border-amber-200" },
  red: { bg: "bg-red-50", icon: "text-red-500", hover: "hover:border-red-200" },
  cyan: { bg: "bg-cyan-50", icon: "text-cyan-500", hover: "hover:border-cyan-200" },
};

const stats = [
  { value: "50+", label: "Systems Deployed" },
  { value: "10K+", label: "Active Users" },
  { value: "99.9%", label: "System Uptime" },
  { value: "6+", label: "Countries Served" },
];

export default function NiftechSystemsPage() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-navy-950 via-purple-900 to-navy-800 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-10 w-72 h-72 bg-purple-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-blue-500 rounded-full blur-[150px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6">
              <Monitor className="w-4 h-4 text-purple-400" />
              <span className="text-sm font-medium text-purple-300">NIFTECH Systems Division</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Enterprise <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Software</span> Solutions
            </h1>
            <p className="text-lg text-gray-300 mb-4 leading-relaxed">
              Purpose-built enterprise systems for governments, schools, hospitals, and businesses. From prison management to ERP — we build systems that transform operations.
            </p>
            <p className="text-sm text-purple-200/60 mb-8">Click any system below to read the full details.</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/demo-center" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold hover:from-purple-600 hover:to-blue-600 transition-all shadow-lg">
                View Live Demos <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/consultation" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-white font-medium hover:bg-white/5 transition-all">
                Request Custom System
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-navy-900 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-gray-400 mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Enterprise Systems</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Purpose-built platforms for complex organizational needs. Click any system for comprehensive details.</p>
          </div>
          <div className="space-y-4">
            {systems.map((s, i) => {
              const isOpen = expanded === s.title;
              const colors = colorMap[s.color];
              return (
                <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className={`rounded-2xl border transition-all duration-300 ${isOpen ? "border-purple-300 shadow-xl shadow-purple-100/50" : "border-gray-100 hover:border-purple-200 hover:shadow-lg"}`}>
                  <button onClick={() => setExpanded(isOpen ? null : s.title)} className="w-full flex items-center gap-4 p-6 text-left cursor-pointer">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${isOpen ? "bg-purple-500" : colors.bg}`}>
                      <s.icon className={`w-6 h-6 ${isOpen ? "text-white" : colors.icon}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-navy-900 text-lg">{s.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{s.desc}</p>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-purple-500" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }} className="overflow-hidden">
                        <div className="px-6 pb-8 border-t border-gray-100">
                          <div className="mt-6 mb-8">
                            <h4 className="text-sm font-bold uppercase tracking-wider text-purple-600 mb-3">Overview</h4>
                            <p className="text-gray-700 leading-relaxed">{s.details.overview}</p>
                          </div>
                          <div className="grid md:grid-cols-2 gap-8">
                            <div>
                              <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-4 flex items-center gap-2"><Settings className="w-4 h-4 text-purple-500" /> Key Features</h4>
                              <ul className="space-y-2.5">{s.details.features.map((f) => (<li key={f} className="flex items-start gap-2.5 text-sm text-gray-700"><CheckCircle2 className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />{f}</li>))}</ul>
                            </div>
                            <div>
                              <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-4 flex items-center gap-2"><Zap className="w-4 h-4 text-gold-500" /> Benefits</h4>
                              <ul className="space-y-2.5">{s.details.benefits.map((b) => (<li key={b} className="flex items-start gap-2.5 text-sm text-gray-700"><CheckCircle2 className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />{b}</li>))}</ul>
                            </div>
                          </div>
                          <div className="mt-8 bg-purple-50 rounded-xl p-5">
                            <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-3">System Modules</h4>
                            <div className="flex flex-wrap gap-2">{s.details.modules.map((m) => (<span key={m} className="px-3 py-1.5 bg-white rounded-lg text-xs font-medium text-navy-700 border border-purple-100">{m}</span>))}</div>
                          </div>
                          <div className="mt-6 flex flex-wrap gap-3">
                            <Link href="/consultation" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-500 text-white text-sm font-semibold hover:bg-purple-600 transition-all">Discuss {s.title} <ArrowRight className="w-4 h-4" /></Link>
                            <Link href="/demo-center" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-all">Try Live Demo</Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-6">Every System Includes</h2>
              <div className="space-y-4">
                {["Role-based access control and audit trails", "Real-time dashboards and analytics", "Mobile-responsive design", "API integrations and data export", "Automated backups and disaster recovery", "Dedicated support and maintenance", "Custom reporting engine", "Multi-language support"].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-purple-500 shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-purple-900 to-navy-900 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-white mb-4">Try Our Live Demos</h3>
              <p className="text-gray-300 text-sm mb-6">Experience our enterprise systems firsthand with interactive demos — no signup required.</p>
              <Link href="/demo-center" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-navy-900 font-semibold hover:bg-gray-100 transition-all">Explore Demo Center <ArrowRight className="w-4 h-4" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-purple-600 to-navy-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Need a Custom Enterprise System?</h2>
          <p className="text-lg text-purple-100 mb-8">Tell us your requirements and we&apos;ll build the perfect solution for your organization.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/consultation" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-navy-900 font-bold hover:bg-gray-100 transition-all shadow-xl">Request Custom System <ArrowRight className="w-5 h-5" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
