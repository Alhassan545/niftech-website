"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Shield, Cloud, Monitor, ShoppingBag, Brain, ArrowRight, ArrowDown } from "lucide-react";

const divisions = [
  { icon: Shield, name: "NIFTECH Secure", desc: "Cybersecurity division protecting digital assets", color: "from-red-500 to-red-600", link: "/divisions/niftech-secure" },
  { icon: Cloud, name: "NIFTECH Cloud", desc: "Hosting & cloud infrastructure services", color: "from-blue-500 to-cyan-500", link: "/divisions/niftech-cloud" },
  { icon: Monitor, name: "NIFTECH Systems", desc: "Enterprise software & digital solutions", color: "from-purple-500 to-indigo-500", link: "/divisions/niftech-systems" },
  { icon: ShoppingBag, name: "NIFTECH Style Mart", desc: "Ecommerce & digital commerce ecosystem", color: "from-gold-500 to-amber-500", link: "/divisions/niftech-stylemart" },
  { icon: Brain, name: "NIFTECH Labs", desc: "Research, AI & innovation division", color: "from-indigo-500 to-purple-500", link: "/divisions/niftech-labs" },
];

const connections = [
  { from: "NIFTECH Secure", to: "NIFTECH Cloud", desc: "Security protects all cloud infrastructure" },
  { from: "NIFTECH Cloud", to: "NIFTECH Systems", desc: "Cloud hosts all enterprise systems" },
  { from: "NIFTECH Systems", to: "NIFTECH Style Mart", desc: "Systems power the commerce platform" },
  { from: "NIFTECH Labs", to: "All Divisions", desc: "R&D innovation feeds every division" },
];

export default function EcosystemPage() {
  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-gold-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyber-500 rounded-full blur-[150px]" />
          <div className="absolute top-40 right-40 w-64 h-64 bg-purple-500 rounded-full blur-[100px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              The NIFTECH <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-cyber-400">Ecosystem</span>
            </h1>
            <p className="text-lg text-gray-300 mb-8">
              Five interconnected divisions working together to deliver complete digital infrastructure solutions — from security to commerce, cloud to AI.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Ecosystem Diagram */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Connected Divisions</h2>
            <p className="text-gray-600">Each division strengthens the others, creating an integrated technology ecosystem.</p>
          </div>
          <div className="space-y-4">
            {divisions.map((div, i) => (
              <motion.div key={div.name} initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}>
                <Link href={div.link} className="group block">
                  <div className="flex items-center gap-6 p-6 rounded-2xl border border-gray-100 hover:shadow-xl hover:border-gold-200 transition-all">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${div.color} flex items-center justify-center shadow-lg shrink-0`}>
                      <div.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-navy-900 group-hover:text-gold-700 transition-colors">{div.name}</h3>
                      <p className="text-sm text-gray-600">{div.desc}</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-gold-500 transition-colors" />
                  </div>
                </Link>
                {i < divisions.length - 1 && (
                  <div className="flex justify-center py-2">
                    <ArrowDown className="w-5 h-5 text-gray-300" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Connections */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-navy-900 mb-4">How Divisions Connect</h2>
            <p className="text-gray-600">Synergies that multiply impact across the ecosystem.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {connections.map((c, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-white rounded-2xl p-6 border border-gray-100">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-full bg-navy-100 text-xs font-bold text-navy-700">{c.from}</span>
                  <ArrowRight className="w-4 h-4 text-gold-500" />
                  <span className="px-2.5 py-1 rounded-full bg-gold-100 text-xs font-bold text-gold-700">{c.to}</span>
                </div>
                <p className="text-sm text-gray-600">{c.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-20 bg-navy-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-bold text-white mb-6">One Ecosystem, Infinite Possibilities</h2>
            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              NIFTECH provides cybersecurity, cloud infrastructure, hosting, enterprise systems, digital commerce platforms, and technology solutions that power businesses and institutions across Africa.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/consultation" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gold-400 text-navy-900 font-bold hover:bg-gold-300 transition-all shadow-xl">
                Explore Partnerships <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/investors" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-white/20 text-white font-semibold hover:bg-white/5 transition-all">
                Investor Relations
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
