"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Brain, Shield, Cloud, Server, ShoppingBag, Cpu, ArrowRight, Lightbulb, Rocket, Microscope } from "lucide-react";

const researchAreas = [
  { icon: Brain, title: "Artificial Intelligence", desc: "Machine learning, NLP, computer vision, and AI-driven automation for enterprise applications.", color: "from-purple-500 to-blue-500" },
  { icon: Shield, title: "Cybersecurity Research", desc: "Threat intelligence, zero-day research, cryptography, and next-gen security protocols.", color: "from-red-500 to-pink-500" },
  { icon: Cloud, title: "Cloud Systems", desc: "Distributed computing, edge infrastructure, serverless architectures, and multi-cloud optimization.", color: "from-blue-500 to-cyan-500" },
  { icon: Server, title: "Digital Infrastructure", desc: "Network optimization, data center design, IoT infrastructure, and connectivity solutions for Africa.", color: "from-green-500 to-emerald-500" },
  { icon: ShoppingBag, title: "Smart Commerce", desc: "AI-powered commerce, supply chain optimization, predictive analytics, and digital payments.", color: "from-gold-500 to-amber-500" },
  { icon: Cpu, title: "Enterprise Automation", desc: "Workflow automation, RPA, intelligent document processing, and business process optimization.", color: "from-indigo-500 to-violet-500" },
];

const pipeline = [
  { status: "Research", title: "AI-Powered Threat Detection Engine", desc: "ML-based system that detects and responds to cyber threats in real-time." },
  { status: "Development", title: "Africa Cloud Connect", desc: "Low-latency cloud network optimized for Sub-Saharan African markets." },
  { status: "Beta", title: "SmartCommerce AI", desc: "AI product recommendations and demand forecasting for African retailers." },
  { status: "Launching", title: "NIFTECH SecureID", desc: "Biometric identity verification system for financial and government services." },
];

export default function NiftechLabsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-navy-950 via-indigo-900 to-navy-800 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-20 w-80 h-80 bg-indigo-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-purple-500 rounded-full blur-[150px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-6">
              <Microscope className="w-4 h-4 text-indigo-400" />
              <span className="text-sm font-medium text-indigo-300">NIFTECH Labs — R&D Division</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Research & <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Innovation</span>
            </h1>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Pioneering the future of technology in Africa. NIFTECH Labs drives R&D in AI, cybersecurity, cloud systems, and digital infrastructure — turning research into real-world solutions.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/consultation" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold hover:from-indigo-600 hover:to-purple-600 transition-all shadow-lg">
                Partner With Us <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/careers" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-white font-medium hover:bg-white/5 transition-all">
                Join Our Research Team
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Research Areas */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Research Areas</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Six core research pillars driving innovation across the NIFTECH ecosystem.</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {researchAreas.map((area, i) => (
              <motion.div key={area.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group p-6 rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${area.color} flex items-center justify-center mb-4 shadow-lg`}>
                  <area.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-navy-900 mb-2">{area.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{area.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Pipeline */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Product Pipeline</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">What we&apos;re building next — from research to production.</p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {pipeline.map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase ${item.status === "Research" ? "bg-purple-100 text-purple-700" : item.status === "Development" ? "bg-blue-100 text-blue-700" : item.status === "Beta" ? "bg-amber-100 text-amber-700" : "bg-green-100 text-green-700"}`}>{item.status}</span>
                </div>
                <h3 className="text-lg font-bold text-navy-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Innovation pillars */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {[
              { icon: Lightbulb, title: "Ideation", desc: "Continuous research into emerging technologies and their applications for African markets." },
              { icon: Rocket, title: "Incubation", desc: "Rapid prototyping and testing of new solutions with real-world partners and clients." },
              { icon: Microscope, title: "Publication", desc: "Contributing to global tech knowledge through papers, open-source tools, and partnerships." },
            ].map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="text-center p-8">
                <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8 text-indigo-500" />
                </div>
                <h3 className="text-lg font-bold text-navy-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-navy-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Collaborate With NIFTECH Labs</h2>
          <p className="text-lg text-indigo-100 mb-8">Partner with us on research, invest in innovation, or join our world-class team.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/investors" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-navy-900 font-bold hover:bg-gray-100 transition-all shadow-xl">
              Partnership Opportunities <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/careers" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-white/20 text-white font-semibold hover:bg-white/5 transition-all">
              View Open Positions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
