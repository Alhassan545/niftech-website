"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Building2, School, Users, Package, Briefcase, Code, ArrowRight, CheckCircle2, Monitor } from "lucide-react";

const systems = [
  { icon: Building2, title: "Prison Management Systems", desc: "Complete corrections facility management — inmate tracking, visitor management, cell allocation, and compliance reporting.", color: "purple" },
  { icon: School, title: "School Management Systems", desc: "Student enrollment, attendance, grading, timetable generation, parent portals, and academic reporting.", color: "blue" },
  { icon: Users, title: "HR Management Systems", desc: "Employee lifecycle management — recruitment, payroll, leave tracking, performance reviews, and compliance.", color: "green" },
  { icon: Package, title: "Inventory Management", desc: "Stock tracking, purchase orders, warehouse management, barcode scanning, and real-time analytics.", color: "amber" },
  { icon: Briefcase, title: "ERP Systems", desc: "Enterprise resource planning integrating finance, operations, supply chain, and business intelligence.", color: "red" },
  { icon: Code, title: "Custom Enterprise Software", desc: "Bespoke software solutions built to your exact specifications. From concept to deployment and beyond.", color: "cyan" },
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
  return (
    <div className="min-h-screen">
      {/* Hero */}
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
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Purpose-built enterprise systems for governments, schools, hospitals, and businesses. From prison management to ERP — we build systems that transform operations.
            </p>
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

      {/* Stats */}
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

      {/* Systems */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Enterprise Systems</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Purpose-built platforms for complex organizational needs. Each system is scalable, secure, and designed for African institutions.</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {systems.map((system, i) => {
              const colors = colorMap[system.color];
              return (
                <motion.div key={system.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className={`group p-6 rounded-2xl border border-gray-100 ${colors.hover} hover:shadow-xl transition-all duration-300`}>
                  <div className={`w-12 h-12 rounded-xl ${colors.bg} flex items-center justify-center mb-4`}>
                    <system.icon className={`w-6 h-6 ${colors.icon}`} />
                  </div>
                  <h3 className="text-lg font-bold text-navy-900 mb-2">{system.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{system.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-navy-900 text-center mb-16">Our Development Process</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discovery", desc: "We analyze your operations, requirements, and challenges to define the perfect solution." },
              { step: "02", title: "Design", desc: "UI/UX design, architecture planning, and prototype creation for your approval." },
              { step: "03", title: "Development", desc: "Agile development with regular demos, testing, and iterative improvements." },
              { step: "04", title: "Deployment", desc: "Production deployment, training, data migration, and ongoing support." },
            ].map((item, i) => (
              <motion.div key={item.step} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="relative">
                <div className="text-5xl font-bold text-navy-100 mb-4">{item.step}</div>
                <h3 className="text-lg font-bold text-navy-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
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
              <Link href="/demo-center" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-navy-900 font-semibold hover:bg-gray-100 transition-all">
                Explore Demo Center <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-navy-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Need a Custom Enterprise System?</h2>
          <p className="text-lg text-purple-100 mb-8">Tell us your requirements and we&apos;ll build the perfect solution for your organization.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/consultation" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-navy-900 font-bold hover:bg-gray-100 transition-all shadow-xl">
              Request Custom System <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
