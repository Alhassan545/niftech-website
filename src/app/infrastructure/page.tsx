"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Server, Cloud, Shield, Database, Network, Cpu, ArrowRight, Building2 } from "lucide-react";

const pillars = [
  { icon: Cloud, title: "Cloud Infrastructure", desc: "Public, private, and hybrid cloud deployments with auto-scaling and global availability.", link: "/cloud-services" },
  { icon: Server, title: "Hosting Solutions", desc: "Enterprise hosting from shared to dedicated servers with guaranteed uptime.", link: "/hosting" },
  { icon: Shield, title: "Security Infrastructure", desc: "Zero-trust architecture, firewalls, intrusion detection, and compliance frameworks.", link: "/divisions/niftech-secure" },
  { icon: Database, title: "Data Infrastructure", desc: "Databases, data warehouses, analytics pipelines, and intelligent storage solutions.", link: "/cloud-services" },
  { icon: Network, title: "Network Architecture", desc: "Enterprise networking, SD-WAN, VPN, load balancing, and traffic management.", link: "/managed-it" },
  { icon: Cpu, title: "Compute Resources", desc: "Virtual machines, containers, serverless functions, and GPU compute for AI workloads.", link: "/cloud-services" },
];

const transformSteps = [
  { step: "01", title: "Assessment", desc: "We audit your current infrastructure, identify gaps, and define your digital transformation roadmap." },
  { step: "02", title: "Architecture", desc: "Our architects design a modern, scalable infrastructure tailored to your business needs." },
  { step: "03", title: "Migration", desc: "Systematic migration of workloads with zero downtime, full data integrity, and testing at every stage." },
  { step: "04", title: "Optimization", desc: "Continuous performance monitoring, cost optimization, and security hardening post-migration." },
];

export default function InfrastructurePage() {
  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-gold-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyber-500 rounded-full blur-[150px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/10 border border-gold-500/20 mb-6">
              <Building2 className="w-4 h-4 text-gold-400" />
              <span className="text-sm font-medium text-gold-300">Digital Infrastructure</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-cyber-400">Infrastructure</span> That Powers Growth
            </h1>
            <p className="text-lg text-gray-300 mb-8">
              End-to-end digital infrastructure services — from cloud and hosting to security and networking. We build the technology foundation that enables African businesses to scale globally.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/consultation" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-gold-500 to-amber-500 text-navy-900 font-semibold shadow-lg hover:shadow-xl transition-all">
                Start Transformation <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/hosting" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-white font-medium hover:bg-white/5 transition-all">
                View Hosting Plans
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Infrastructure Pillars */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Infrastructure Pillars</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Six foundational pillars that form a complete digital infrastructure ecosystem.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pillars.map((p, i) => (
              <motion.div key={p.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Link href={p.link} className="block p-6 rounded-2xl border border-gray-100 hover:border-gold-200 hover:shadow-xl transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-50 to-amber-50 flex items-center justify-center mb-4 group-hover:from-gold-100 group-hover:to-amber-100 transition-colors">
                    <p.icon className="w-6 h-6 text-gold-600" />
                  </div>
                  <h3 className="font-bold text-navy-900 mb-2 group-hover:text-gold-700 transition-colors">{p.title}</h3>
                  <p className="text-sm text-gray-600">{p.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Digital Transformation */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Digital Transformation Process</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">A proven methodology to modernize your technology infrastructure.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {transformSteps.map((item, i) => (
              <motion.div key={item.step} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="relative text-center">
                <div className="text-5xl font-bold text-gold-200 mb-4">{item.step}</div>
                <h3 className="text-lg font-bold text-navy-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-20 bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Global Infrastructure Vision</h2>
              <p className="text-gray-300 mb-6">
                NIFTECH is building the digital infrastructure backbone for Africa. Our vision is to provide world-class technology infrastructure that enables businesses, governments, and institutions to operate at global standards.
              </p>
              <div className="space-y-3">
                {["Data centers optimized for African markets", "Low-latency connectivity across the continent", "Locally compliant with global standards", "Enabling the next billion users online"].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-gold-400" />
                    <span className="text-gray-300 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Countries", value: "6+" },
                { label: "Clients Served", value: "200+" },
                { label: "Uptime", value: "99.99%" },
                { label: "Support", value: "24/7" },
              ].map((stat) => (
                <div key={stat.label} className="bg-white/5 rounded-xl p-6 text-center border border-white/10">
                  <p className="text-3xl font-bold text-gold-400">{stat.value}</p>
                  <p className="text-xs text-gray-400 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-gold-600 to-navy-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Modernize Your Infrastructure?</h2>
          <p className="text-gold-100 mb-8">Get a free infrastructure assessment and transformation roadmap.</p>
          <Link href="/consultation" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-navy-900 font-bold hover:bg-gray-100 transition-all shadow-xl">
            Book Infrastructure Assessment <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
