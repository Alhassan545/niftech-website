"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Cloud, Server, Database, Lock, Cpu, Globe, ArrowRight, CheckCircle2 } from "lucide-react";

const services = [
  { icon: Cloud, title: "Public Cloud", desc: "Deploy on AWS, Azure, or Google Cloud with managed infrastructure and cost optimization." },
  { icon: Server, title: "Private Cloud", desc: "Dedicated cloud environments with enhanced security, compliance, and full control." },
  { icon: Database, title: "Cloud Storage", desc: "Scalable object storage, file systems, and database hosting with geo-redundancy." },
  { icon: Lock, title: "Cloud Security", desc: "Zero-trust architecture, encryption, IAM, and compliance monitoring for cloud workloads." },
  { icon: Cpu, title: "Cloud Migration", desc: "Seamless migration of on-premise applications and data to the cloud with minimal downtime." },
  { icon: Globe, title: "Multi-Cloud Strategy", desc: "Avoid vendor lock-in with multi-cloud architecture spanning multiple providers." },
];

export default function CloudServicesPage() {
  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-navy-950 via-blue-900 to-navy-800 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-10 right-20 w-80 h-80 bg-blue-500 rounded-full blur-[150px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-6">
              <Cloud className="w-4 h-4 text-cyan-400" />
              <span className="text-sm font-medium text-cyan-300">Cloud Services</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Enterprise <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">Cloud</span> Solutions
            </h1>
            <p className="text-lg text-gray-300 mb-8">
              Scalable, secure, and cost-optimized cloud infrastructure. From migration to management — we handle the complexity so you can focus on growth.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/consultation" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold shadow-lg hover:shadow-xl transition-all">
                Get Cloud Assessment <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Cloud Infrastructure Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Complete cloud lifecycle management from architecture to ongoing optimization.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s, i) => (
              <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="p-6 rounded-2xl border border-gray-100 hover:border-cyan-200 hover:shadow-xl transition-all">
                <div className="w-12 h-12 rounded-xl bg-cyan-50 flex items-center justify-center mb-4">
                  <s.icon className="w-6 h-6 text-cyan-600" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">{s.title}</h3>
                <p className="text-sm text-gray-600">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-6">Cloud Benefits</h2>
              <div className="space-y-4">
                {["Reduce infrastructure costs by up to 60%", "Scale instantly to meet demand", "99.99% uptime with global redundancy", "Enterprise-grade security and compliance", "Pay only for what you use", "24/7 monitoring and expert support", "Automatic disaster recovery", "Africa-optimized network routing"].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-cyan-500 shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-navy-900 mb-4">Supported Platforms</h3>
              <div className="grid grid-cols-2 gap-3">
                {["Amazon AWS", "Microsoft Azure", "Google Cloud", "DigitalOcean", "Cloudflare", "Hetzner", "Linode", "Vultr"].map((p) => (
                  <div key={p} className="bg-white rounded-xl px-4 py-3 text-center shadow-sm border border-gray-100">
                    <span className="text-sm font-semibold text-navy-900">{p}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-cyan-600 to-navy-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Move to the Cloud Today</h2>
          <p className="text-cyan-100 mb-8">Get a free cloud assessment and migration plan from our certified engineers.</p>
          <Link href="/consultation" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-navy-900 font-bold hover:bg-gray-100 transition-all shadow-xl">
            Get Free Assessment <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
