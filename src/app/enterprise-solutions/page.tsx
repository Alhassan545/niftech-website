"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Building2, GraduationCap, Heart, Globe, Truck, Briefcase, Landmark, ArrowRight } from "lucide-react";

const sectors = [
  { icon: Landmark, title: "Government & Public Sector", desc: "Digital government platforms, citizen services, data management, and secure infrastructure for ministries and agencies.", solutions: ["E-governance platforms", "Digital ID systems", "Public records management", "Inter-agency connectivity"] },
  { icon: GraduationCap, title: "Education & Schools", desc: "Complete school management systems, e-learning platforms, student portals, and administrative automation.", solutions: ["Student information systems", "Learning management", "Exam & grading portals", "Parent communication"] },
  { icon: Heart, title: "Healthcare & Hospitals", desc: "Hospital management, patient records, telemedicine, appointment scheduling, and health data analytics.", solutions: ["EMR/EHR systems", "Telemedicine platforms", "Lab management", "Pharmacy systems"] },
  { icon: Globe, title: "NGOs & International Orgs", desc: "Project management, M&E systems, beneficiary tracking, donor reporting, and field data collection.", solutions: ["M&E platforms", "Beneficiary databases", "Grant management", "Impact reporting"] },
  { icon: Truck, title: "Logistics & Supply Chain", desc: "Fleet management, warehouse operations, delivery tracking, route optimization, and supply chain visibility.", solutions: ["Fleet tracking", "Warehouse management", "Last-mile delivery", "Supply chain analytics"] },
  { icon: Briefcase, title: "SMEs & Enterprises", desc: "Business management tools, CRM, ERP, e-commerce, and digital transformation for growing businesses.", solutions: ["CRM systems", "ERP integration", "Business intelligence", "Process automation"] },
  { icon: Landmark, title: "Financial Institutions", desc: "Core banking systems, mobile money platforms, regulatory compliance, and secure transaction processing.", solutions: ["Mobile banking", "KYC/AML systems", "Payment gateways", "Risk management"] },
  { icon: Building2, title: "Real Estate & Construction", desc: "Property management, project tracking, tenant portals, and construction progress monitoring.", solutions: ["Property management", "Tenant portals", "Project tracking", "Document management"] },
];

export default function EnterpriseSolutionsPage() {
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
            <p className="text-lg text-gray-300 mb-8">
              Tailored technology solutions for governments, schools, hospitals, NGOs, logistics companies, SMEs, and financial institutions across Africa.
            </p>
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
            <p className="text-gray-600 max-w-2xl mx-auto">Purpose-built solutions designed for the unique challenges of each sector.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {sectors.map((sector, i) => (
              <motion.div key={sector.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="p-6 rounded-2xl border border-gray-100 hover:border-gold-200 hover:shadow-xl transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gold-50 flex items-center justify-center shrink-0">
                    <sector.icon className="w-6 h-6 text-gold-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-navy-900 mb-2">{sector.title}</h3>
                    <p className="text-sm text-gray-600 mb-4">{sector.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {sector.solutions.map((s) => (
                        <span key={s} className="px-2.5 py-1 rounded-full bg-gray-100 text-xs font-medium text-gray-600">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-navy-900 to-gold-900/30">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Need a Custom Enterprise Solution?</h2>
          <p className="text-gray-300 mb-8">Our team has built solutions for governments, schools, hospitals, and enterprises across 6+ countries. Let&apos;s discuss your requirements.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/consultation" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gold-400 text-navy-900 font-bold hover:bg-gold-300 transition-all shadow-xl">
              Book Strategy Call <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/case-studies" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-white/20 text-white font-semibold hover:bg-white/5 transition-all">
              View Case Studies
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
