"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Globe, Mail, Shield, Server, ArrowRight, CheckCircle2 } from "lucide-react";

const services = [
  { icon: Globe, title: "Domain Registration", desc: "Register .com, .org, .net, .io, .africa, and country-specific domains with privacy protection." },
  { icon: Mail, title: "Business Email Hosting", desc: "Professional email with custom domains — @yourcompany.com with unlimited storage and encryption." },
  { icon: Server, title: "DNS Management", desc: "Advanced DNS management with CDN integration, failover routing, and DNSSEC security." },
  { icon: Shield, title: "Email Security", desc: "Anti-spam, anti-phishing, malware scanning, and email encryption for business communications." },
];

const emailPlans = [
  { name: "Basic Email", price: "$4.99", period: "/user/mo", features: ["Custom domain email", "15GB storage", "Web & mobile access", "Spam protection", "Calendar"] },
  { name: "Business Email", price: "$9.99", period: "/user/mo", features: ["Custom domain email", "50GB storage", "Advanced security", "Video conferencing", "Shared calendars", "Admin console"], popular: true },
  { name: "Enterprise Email", price: "$19.99", period: "/user/mo", features: ["Custom domain email", "Unlimited storage", "eDiscovery & retention", "DLP policies", "Advanced compliance", "Phone support", "SSO integration"] },
];

export default function DomainEmailPage() {
  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-navy-950 via-navy-900 to-indigo-900 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-10 w-72 h-72 bg-indigo-500 rounded-full blur-[120px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-6">
              <Mail className="w-4 h-4 text-indigo-400" />
              <span className="text-sm font-medium text-indigo-300">Domain & Email Services</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Domain & <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Email</span> Solutions
            </h1>
            <p className="text-lg text-gray-300 mb-8">
              Professional domains and business email that establish credibility. Secure, reliable, and fully managed by NIFTECH.
            </p>
            <Link href="/consultation" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold shadow-lg hover:shadow-xl transition-all">
              Get Started <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((s, i) => (
              <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-all text-center">
                <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center mb-4 mx-auto">
                  <s.icon className="w-6 h-6 text-indigo-500" />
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
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Business Email Plans</h2>
            <p className="text-gray-600">Professional email hosting with your custom domain.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {emailPlans.map((plan, i) => (
              <motion.div key={plan.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className={`rounded-2xl p-6 ${plan.popular ? "bg-navy-900 text-white shadow-2xl scale-105 border-2 border-gold-400" : "bg-white border border-gray-200"}`}>
                {plan.popular && <div className="text-xs font-bold text-gold-400 uppercase mb-2">Recommended</div>}
                <h3 className={`text-lg font-bold ${plan.popular ? "text-white" : "text-navy-900"}`}>{plan.name}</h3>
                <div className="mt-3 mb-6">
                  <span className={`text-3xl font-bold ${plan.popular ? "text-white" : "text-navy-900"}`}>{plan.price}</span>
                  <span className={`text-sm ${plan.popular ? "text-gray-300" : "text-gray-500"}`}>{plan.period}</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <CheckCircle2 className={`w-4 h-4 shrink-0 ${plan.popular ? "text-gold-400" : "text-green-500"}`} />
                      <span className={`text-sm ${plan.popular ? "text-gray-200" : "text-gray-600"}`}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/consultation" className={`block text-center py-2.5 rounded-xl text-sm font-semibold transition-all ${plan.popular ? "bg-gold-400 text-navy-900 hover:bg-gold-300" : "bg-navy-900 text-white hover:bg-navy-800"}`}>
                  Get Started
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-indigo-600 to-navy-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Get Your Professional Email Today</h2>
          <p className="text-indigo-100 mb-8">Look professional from day one with @yourcompany.com email.</p>
          <Link href="/consultation" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-navy-900 font-bold hover:bg-gray-100 transition-all shadow-xl">
            Set Up Business Email <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
