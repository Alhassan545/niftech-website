"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { TrendingUp, Globe, Users, Handshake, ArrowRight, Target, Rocket, Shield } from "lucide-react";

const opportunities = [
  { icon: TrendingUp, title: "Growth Investment", desc: "Invest in Africa's fastest-growing digital infrastructure company. Strong revenue growth with clear path to profitability." },
  { icon: Globe, title: "Strategic Partnership", desc: "Partner with NIFTECH to expand your technology reach across Africa. Joint ventures, co-development, and market access." },
  { icon: Users, title: "Channel Partnership", desc: "Become a NIFTECH reseller or implementation partner. Access our platform, training, and support ecosystem." },
  { icon: Handshake, title: "Technology Alliance", desc: "Integrate your technology with the NIFTECH ecosystem. API access, co-marketing, and shared customer success." },
];

const roadmap = [
  { year: "2024", title: "Foundation", items: ["Launch NIFTECH Cloud & Hosting", "Establish 5 enterprise clients", "Complete security certifications"] },
  { year: "2025", title: "Expansion", items: ["Expand to 3 new African markets", "Launch NIFTECH Style Mart", "100+ active hosting clients"] },
  { year: "2026", title: "Scale", items: ["Own data center infrastructure", "AI product suite launch", "1000+ enterprise clients"] },
  { year: "2027+", title: "Leadership", items: ["Pan-African infrastructure leader", "IPO readiness", "Global technology partnerships"] },
];

const stats = [
  { value: "6+", label: "Countries" },
  { value: "200+", label: "Clients" },
  { value: "50+", label: "Enterprise Systems" },
  { value: "5", label: "Divisions" },
];

export default function InvestorsPage() {
  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-gold-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-green-500 rounded-full blur-[150px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/10 border border-gold-500/20 mb-6">
              <TrendingUp className="w-4 h-4 text-gold-400" />
              <span className="text-sm font-medium text-gold-300">Investors & Partners</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Invest in Africa&apos;s <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-400">Digital Future</span>
            </h1>
            <p className="text-lg text-gray-300 mb-8">
              NIFTECH is building the digital infrastructure backbone for Africa. Join us as an investor, strategic partner, or technology ally.
            </p>
            <Link href="/consultation" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-gold-500 to-amber-500 text-navy-900 font-semibold shadow-lg hover:shadow-xl transition-all">
              Schedule a Meeting <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-navy-900 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-gold-400">{stat.value}</p>
                <p className="text-sm text-gray-400 mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Opportunities */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Partnership Opportunities</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Multiple ways to collaborate with and invest in NIFTECH.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {opportunities.map((o, i) => (
              <motion.div key={o.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="p-6 rounded-2xl border border-gray-100 hover:border-gold-200 hover:shadow-xl transition-all">
                <div className="w-12 h-12 rounded-xl bg-gold-50 flex items-center justify-center mb-4">
                  <o.icon className="w-6 h-6 text-gold-600" />
                </div>
                <h3 className="text-lg font-bold text-navy-900 mb-2">{o.title}</h3>
                <p className="text-sm text-gray-600">{o.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Growth Roadmap</h2>
            <p className="text-gray-600">Our strategic vision for building Africa&apos;s premier digital infrastructure company.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {roadmap.map((phase, i) => (
              <motion.div key={phase.year} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="bg-white rounded-2xl p-6 border border-gray-100">
                <div className="text-2xl font-bold text-gold-500 mb-1">{phase.year}</div>
                <h3 className="font-bold text-navy-900 mb-3">{phase.title}</h3>
                <ul className="space-y-2">
                  {phase.items.map((item) => (
                    <li key={item} className="text-sm text-gray-600 flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold-400 mt-1.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-20 bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {[
              { icon: Target, title: "Our Mission", desc: "To provide world-class digital infrastructure that enables African businesses and institutions to compete globally." },
              { icon: Rocket, title: "Our Vision", desc: "To become Africa's leading digital infrastructure company — powering the continent's digital transformation." },
              { icon: Shield, title: "Our Values", desc: "Security-first approach, African excellence, innovation, integrity, and client-centric service delivery." },
            ].map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="text-center p-8 rounded-2xl border border-white/10">
                <div className="w-14 h-14 rounded-xl bg-gold-500/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-gold-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-gold-600 to-navy-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Partner?</h2>
          <p className="text-gold-100 mb-8">Let&apos;s discuss how we can work together to build Africa&apos;s digital future.</p>
          <Link href="/consultation" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-navy-900 font-bold hover:bg-gray-100 transition-all shadow-xl">
            Schedule Investor Meeting <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
