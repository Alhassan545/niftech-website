"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Building2, GraduationCap, Heart, Globe, Truck, Briefcase, Landmark, ArrowRight, CheckCircle2, ChevronDown, Settings, Zap } from "lucide-react";

interface Sector {
  icon: React.ElementType;
  title: string;
  desc: string;
  details: { overview: string; solutions: string[]; benefits: string[]; technologies: string[] };
}

const sectors: Sector[] = [
  {
    icon: Landmark, title: "Government & Public Sector", desc: "Digital government platforms, citizen services, data management, and secure infrastructure for ministries and agencies.",
    details: {
      overview: "NIFTECH partners with government ministries, agencies, and local authorities to design and deploy secure, scalable digital platforms that improve public service delivery. Our e-governance solutions digitize citizen-facing services (license applications, permit renewals, tax filings), implement robust public records management systems, connect government agencies through secure inter-agency data exchange, and provide real-time dashboards for decision-makers. All solutions comply with data sovereignty requirements, include comprehensive audit trails, and are built with accessibility standards to ensure every citizen can access digital services.",
      solutions: ["E-governance portals — citizen-facing platforms for license, permit, and tax services", "Digital identity systems with biometric enrollment and verification", "Public records management — birth, death, marriage, and land registries", "Inter-agency data exchange platforms with secure API gateways", "Revenue management systems — tax collection, billing, and reconciliation", "Legislative tracking and parliamentary management systems", "Public complaint and feedback management portals", "Government procurement and tendering platforms"],
      benefits: ["Reduce citizen wait times from days to minutes with digital services", "Eliminate paper-based processes and reduce administrative costs by 60%", "Improve transparency and accountability with complete audit trails", "Enable data-driven policy decisions with real-time analytics dashboards", "Comply with data sovereignty and protection regulations"],
      technologies: ["React", "Node.js", "PostgreSQL", "Redis", "Docker", "Keycloak SSO", "REST APIs", "AES-256 Encryption"],
    },
  },
  {
    icon: GraduationCap, title: "Education & Schools", desc: "Complete school management systems, e-learning platforms, student portals, and administrative automation.",
    details: {
      overview: "NIFTECH's education solutions serve schools, universities, and training institutions with comprehensive digital platforms that manage every aspect of academic operations. Our SchoolFlow system handles student enrollment and records, class scheduling, attendance tracking, exam management and grading, fee collection and financial reporting, parent communication, and staff management. For higher education, we offer learning management systems (LMS) with video lectures, assignments, discussion forums, and plagiarism detection. All systems support offline-first operation for schools with limited internet connectivity.",
      solutions: ["Student Information System (SIS) — enrollment, records, and transcript management", "Learning Management System (LMS) with video lectures and interactive content", "Exam management — question banks, online testing, and automated grading", "Attendance tracking with biometric or QR-code check-in", "Fee management — invoicing, payment tracking, and financial reports", "Parent portal — real-time access to grades, attendance, and school communications", "Staff and HR management — payroll, leave, and performance evaluation", "Library management with digital catalog and resource tracking"],
      benefits: ["Eliminate manual record-keeping errors with digital student management", "Enable remote and hybrid learning with integrated LMS", "Improve parent engagement with real-time visibility into student progress", "Automate fee collection and reduce revenue leakage", "Generate compliance reports for education ministry requirements"],
      technologies: ["Next.js", "React Native", "PostgreSQL", "WebSocket", "PWA", "Moodle", "WhatsApp API", "MPESA/Mobile Money"],
    },
  },
  {
    icon: Heart, title: "Healthcare & Hospitals", desc: "Hospital management, patient records, telemedicine, appointment scheduling, and health data analytics.",
    details: {
      overview: "NIFTECH builds digital health solutions for clinics, hospitals, and health systems that improve patient care, streamline operations, and enable data-driven health management. Our ClinicSecure platform provides electronic medical records (EMR), appointment scheduling, pharmacy and dispensary management, lab results tracking, billing and insurance claims, and telemedicine capabilities. All systems comply with health data privacy regulations (HIPAA-equivalent standards) and include role-based access control to protect sensitive patient information.",
      solutions: ["Electronic Medical Records (EMR/EHR) with clinical decision support", "Appointment scheduling with SMS/WhatsApp reminders and online booking", "Pharmacy management — inventory, dispensing, and prescription tracking", "Laboratory Information System (LIS) — sample tracking and results management", "Billing and insurance claims processing with automated coding", "Telemedicine platform with video consultations and e-prescriptions", "Public health surveillance and disease outbreak monitoring dashboards", "Supply chain management for medical supplies and equipment"],
      benefits: ["Improve patient outcomes with complete medical history at the point of care", "Reduce wait times with online appointment booking and queue management", "Prevent medication errors with digital prescription verification", "Enable rural healthcare access through telemedicine consultations", "Generate public health analytics for disease surveillance and resource planning"],
      technologies: ["React", "Node.js", "PostgreSQL", "HL7 FHIR", "WebRTC", "HIPAA Compliance", "REST APIs", "Mobile Apps"],
    },
  },
  {
    icon: Globe, title: "NGOs & International Organizations", desc: "Project management, M&E systems, beneficiary tracking, donor reporting, and field data collection.",
    details: {
      overview: "International organizations and NGOs operating in Africa face unique challenges — remote field operations, unreliable connectivity, complex donor reporting requirements, and the need to track impact across multiple programs and geographies. NIFTECH builds purpose-designed platforms for monitoring and evaluation (M&E), beneficiary tracking, field data collection, grant management, and automated donor reporting. Our solutions work offline-first, syncing data when connectivity is available, and generate reports in the formats required by major donors (USAID, EU, UN, World Bank).",
      solutions: ["Monitoring & Evaluation (M&E) platforms with custom indicator frameworks", "Beneficiary registration and tracking with biometric identification", "Field data collection — mobile forms with offline capability and GPS tagging", "Grant and budget management with multi-donor fund tracking", "Automated donor reporting — generate reports in USAID, EU, and UN formats", "Impact measurement dashboards with real-time project analytics", "Volunteer and staff management across multiple country offices", "Supply distribution tracking for humanitarian aid programs"],
      benefits: ["Collect field data without internet — sync automatically when connected", "Generate donor reports in minutes instead of weeks", "Track beneficiaries across programs to avoid duplication and measure long-term impact", "Improve accountability with GPS-tagged, timestamped field data", "Reduce administrative overhead by 50% through automation"],
      technologies: ["React", "Node.js", "MongoDB", "ODK/KoBoToolbox", "Power BI", "Offline-First PWA", "REST APIs", "AWS"],
    },
  },
  {
    icon: Truck, title: "Logistics & Supply Chain", desc: "Fleet management, warehouse operations, delivery tracking, route optimization, and supply chain visibility.",
    details: {
      overview: "Efficient logistics is the backbone of commerce in Africa, where supply chain challenges — poor road infrastructure, border delays, and limited visibility — can make or break a business. NIFTECH builds logistics technology solutions that provide end-to-end supply chain visibility, from warehouse to last-mile delivery. Our platforms include GPS fleet tracking, warehouse management with barcode/RFID integration, route optimization algorithms that account for African road conditions, proof-of-delivery with photo and signature capture, and comprehensive analytics showing delivery performance, fuel consumption, and driver behavior.",
      solutions: ["GPS fleet tracking with real-time vehicle location and movement history", "Warehouse Management System (WMS) with barcode and RFID integration", "Route optimization — AI-powered routing accounting for traffic and road conditions", "Last-mile delivery tracking with customer notifications and live tracking links", "Proof of delivery — photo capture, electronic signature, and timestamp verification", "Fuel management — monitoring consumption, detecting theft, and optimizing routes", "Driver behavior monitoring — speeding, harsh braking, and idle time alerts", "Cross-border shipment tracking with customs documentation management"],
      benefits: ["Real-time visibility into every vehicle, shipment, and warehouse operation", "Reduce fuel costs by 20% through route optimization and idle monitoring", "Improve delivery accuracy with proof-of-delivery and live tracking", "Prevent cargo theft with geofencing alerts and unauthorized route detection", "Data-driven fleet management reducing maintenance costs and downtime"],
      technologies: ["React", "Node.js", "PostgreSQL", "Google Maps API", "MQTT", "IoT Sensors", "React Native", "Redis"],
    },
  },
  {
    icon: Briefcase, title: "SMEs & Enterprises", desc: "Business management tools, CRM, ERP, e-commerce, and digital transformation for growing businesses.",
    details: {
      overview: "Small and medium enterprises (SMEs) are the engine of African economies, but most lack access to the enterprise-grade technology tools their larger competitors use. NIFTECH bridges this gap by delivering affordable, tailored business management solutions — from CRM systems that help you manage customer relationships, to ERP platforms that integrate your operations, to e-commerce stores that open new sales channels, to business intelligence dashboards that turn your data into actionable insights. We focus on solutions that deliver immediate ROI and can grow with your business.",
      solutions: ["Customer Relationship Management (CRM) — contact management, pipeline, and sales tracking", "Enterprise Resource Planning (ERP) — finance, inventory, HR, and procurement integration", "E-commerce platforms — online stores with mobile money and card payment integration", "Business intelligence dashboards — revenue, expenses, and KPI visualization", "Process automation — digitize paper-based workflows and approval processes", "Invoice and accounting management with tax compliance reporting", "Employee management — time tracking, payroll, and performance reviews", "Custom business applications tailored to your specific industry and workflows"],
      benefits: ["Affordable enterprise-grade tools designed for African SME budgets", "Integrate all business operations into a single platform", "Accept payments via mobile money, cards, and bank transfers", "Make data-driven decisions with real-time business analytics", "Scale your technology as your business grows — no rip-and-replace"],
      technologies: ["Next.js", "React", "PostgreSQL", "Stripe", "Mobile Money APIs", "QuickBooks API", "Docker", "Vercel"],
    },
  },
  {
    icon: Landmark, title: "Financial Institutions", desc: "Core banking systems, mobile money platforms, regulatory compliance, and secure transaction processing.",
    details: {
      overview: "Financial institutions in Africa operate in one of the world's most dynamic fintech markets, where mobile money, digital banking, and regulatory compliance are constantly evolving. NIFTECH builds secure, compliant technology solutions for banks, microfinance institutions, insurance companies, and fintech startups. Our solutions include core banking system integration, mobile banking app development, KYC/AML compliance platforms, payment gateway integration, and risk management dashboards. Every solution is built with PCI-DSS compliance, end-to-end encryption, and comprehensive audit trails.",
      solutions: ["Core banking system integration and modernization", "Mobile banking applications with biometric authentication", "KYC/AML compliance platforms with automated document verification", "Payment gateway integration — cards, mobile money, and bank transfers", "Loan management systems with credit scoring and automated disbursement", "Insurance claims processing and policy management platforms", "Risk management dashboards with real-time transaction monitoring", "Regulatory reporting — automated generation of Central Bank reports"],
      benefits: ["Enable digital banking for customers across rural and urban areas", "Automate KYC/AML compliance reducing manual verification by 80%", "Process loan applications in hours instead of weeks with automated scoring", "Meet Central Bank regulatory requirements with automated reporting", "Reduce fraud with real-time transaction monitoring and anomaly detection"],
      technologies: ["Java", "Node.js", "PostgreSQL", "Redis", "RabbitMQ", "PCI-DSS", "AES-256", "ISO 8583"],
    },
  },
  {
    icon: Building2, title: "Real Estate & Construction", desc: "Property management, project tracking, tenant portals, and construction progress monitoring.",
    details: {
      overview: "The African real estate and construction sectors are booming, but many companies still rely on spreadsheets and paper documents to manage properties, track projects, and communicate with tenants. NIFTECH builds digital platforms that modernize real estate operations — from property management systems that automate rent collection and maintenance requests, to construction project tracking platforms that monitor progress, budgets, and safety compliance, to tenant portals that improve communication and satisfaction. Our solutions handle the unique aspects of African real estate including multi-currency rent, mobile money payments, and community management.",
      solutions: ["Property Management System — unit tracking, lease management, and rent collection", "Tenant portal — online payments, maintenance requests, and communication", "Construction project tracking — milestones, budgets, and progress photos", "Facility management — preventive maintenance scheduling and vendor coordination", "Real estate CRM — lead management, viewings, and sales pipeline", "Document management — leases, contracts, permits, and compliance certificates", "Financial reporting — income statements, expense tracking, and occupancy analytics", "Community management — common area bookings, visitor management, and notices"],
      benefits: ["Automate rent collection and reduce late payments by 60%", "Track construction projects in real-time with photo and milestone updates", "Improve tenant satisfaction with self-service portal and faster maintenance response", "Comprehensive financial visibility across your entire property portfolio", "Reduce administrative workload with automated lease renewals and notifications"],
      technologies: ["React", "Node.js", "PostgreSQL", "React Native", "Stripe", "Mobile Money APIs", "Google Maps", "AWS S3"],
    },
  },
];

export default function EnterpriseSolutionsPage() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-10 w-72 h-72 bg-gold-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-10 left-20 w-80 h-80 bg-blue-500 rounded-full blur-[150px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/10 border border-gold-500/20 mb-6">
              <Building2 className="w-4 h-4 text-gold-400" />
              <span className="text-sm font-medium text-gold-300">Enterprise Solutions</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Solutions for Every <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-400">Industry</span>
            </h1>
            <p className="text-lg text-gray-300 mb-4">
              Tailored technology solutions for governments, schools, hospitals, NGOs, logistics companies, SMEs, and financial institutions across Africa.
            </p>
            <p className="text-sm text-gold-200/60 mb-8">Click any industry below for comprehensive details.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/consultation" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-gold-500 to-amber-500 text-navy-900 font-semibold shadow-lg hover:shadow-xl transition-all">
                Discuss Your Needs <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/demo-center" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-white font-medium hover:bg-white/5 transition-all">
                View Demos
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Industry Solutions</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Purpose-built solutions for each sector. Click any industry for full details.</p>
          </div>
          <div className="space-y-4">
            {sectors.map((s, i) => {
              const isOpen = expanded === s.title;
              return (
                <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className={`rounded-2xl border transition-all duration-300 ${isOpen ? "border-gold-300 shadow-xl shadow-gold-100/50" : "border-gray-100 hover:border-gold-200 hover:shadow-lg"}`}>
                  <button onClick={() => setExpanded(isOpen ? null : s.title)} className="w-full flex items-center gap-4 p-6 text-left cursor-pointer">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${isOpen ? "bg-gold-500" : "bg-gold-50"}`}>
                      <s.icon className={`w-6 h-6 ${isOpen ? "text-white" : "text-gold-600"}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-navy-900 text-lg">{s.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{s.desc}</p>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-gold-500" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }} className="overflow-hidden">
                        <div className="px-6 pb-8 border-t border-gray-100">
                          <div className="mt-6 mb-8">
                            <h4 className="text-sm font-bold uppercase tracking-wider text-gold-600 mb-3">Overview</h4>
                            <p className="text-gray-700 leading-relaxed">{s.details.overview}</p>
                          </div>
                          <div className="grid md:grid-cols-2 gap-8">
                            <div>
                              <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-4 flex items-center gap-2"><Settings className="w-4 h-4 text-gold-500" /> Solutions We Build</h4>
                              <ul className="space-y-2.5">{s.details.solutions.map((item) => (<li key={item} className="flex items-start gap-2.5 text-sm text-gray-700"><CheckCircle2 className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />{item}</li>))}</ul>
                            </div>
                            <div>
                              <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-4 flex items-center gap-2"><Zap className="w-4 h-4 text-amber-500" /> Key Benefits</h4>
                              <ul className="space-y-2.5">{s.details.benefits.map((b) => (<li key={b} className="flex items-start gap-2.5 text-sm text-gray-700"><CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />{b}</li>))}</ul>
                            </div>
                          </div>
                          <div className="mt-8 bg-gold-50 rounded-xl p-5">
                            <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-3">Technologies</h4>
                            <div className="flex flex-wrap gap-2">{s.details.technologies.map((t) => (<span key={t} className="px-3 py-1.5 bg-white rounded-lg text-xs font-medium text-navy-700 border border-gold-100">{t}</span>))}</div>
                          </div>
                          <div className="mt-6 flex flex-wrap gap-3">
                            <Link href="/consultation" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold-500 text-navy-900 text-sm font-semibold hover:bg-gold-600 transition-all">Discuss {s.title} <ArrowRight className="w-4 h-4" /></Link>
                            <Link href="/demo-center" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-all">View Demos</Link>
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

      <section className="py-20 bg-gradient-to-r from-navy-900 to-gold-900/30">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Need a Custom Enterprise Solution?</h2>
          <p className="text-gray-300 mb-8">Our team has built solutions for governments, schools, hospitals, and enterprises across 6+ countries. Let&apos;s discuss your requirements.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/consultation" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gold-400 text-navy-900 font-bold hover:bg-gold-300 transition-all shadow-xl">Book Strategy Call <ArrowRight className="w-5 h-5" /></Link>
            <Link href="/case-studies" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-white/20 text-white font-semibold hover:bg-white/5 transition-all">View Case Studies</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
