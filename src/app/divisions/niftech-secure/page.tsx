"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Shield, Search, Eye, AlertTriangle, GraduationCap, Lock, Server, ArrowRight, CheckCircle2 } from "lucide-react";

const services = [
  { icon: Search, title: "Penetration Testing", desc: "Simulated attacks to identify vulnerabilities before hackers do. Web, network, and application testing." },
  { icon: Eye, title: "Security Audits", desc: "Comprehensive reviews of your security posture, policies, and infrastructure compliance." },
  { icon: Server, title: "SOC Services", desc: "24/7 Security Operations Center monitoring, threat detection, and incident alerting." },
  { icon: AlertTriangle, title: "Vulnerability Assessments", desc: "Systematic scanning and analysis to identify weaknesses across your digital assets." },
  { icon: Shield, title: "Incident Response", desc: "Rapid response team for cyber attacks, data breaches, and security emergencies." },
  { icon: GraduationCap, title: "Security Awareness Training", desc: "Employee training programs to build a human firewall against social engineering." },
];

const stats = [
  { value: "500+", label: "Security Assessments" },
  { value: "99.9%", label: "Threat Detection Rate" },
  { value: "24/7", label: "Monitoring Coverage" },
  { value: "<15min", label: "Incident Response" },
];

export default function NiftechSecurePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyber-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-red-500 rounded-full blur-[150px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 mb-6">
              <Shield className="w-4 h-4 text-red-400" />
              <span className="text-sm font-medium text-red-300">NIFTECH Secure Division</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Enterprise <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-cyber-400">Cybersecurity</span> Solutions
            </h1>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Protecting organizations with advanced threat detection, penetration testing, security audits, and 24/7 SOC monitoring. Your digital fortress starts here.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/consultation" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold hover:from-red-600 hover:to-red-700 transition-all shadow-lg">
                Get Security Assessment <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/emergency" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-white font-medium hover:bg-white/5 transition-all">
                Emergency Response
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

      {/* Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Security Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Comprehensive cybersecurity services to protect, detect, and respond to threats across your entire digital ecosystem.</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div key={service.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group p-6 rounded-2xl border border-gray-100 hover:border-red-200 hover:shadow-xl transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center mb-4 group-hover:bg-red-100 transition-colors">
                  <service.icon className="w-6 h-6 text-red-500" />
                </div>
                <h3 className="text-lg font-bold text-navy-900 mb-2">{service.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-6">Why NIFTECH Secure?</h2>
              <div className="space-y-4">
                {["Certified security professionals with global expertise", "24/7 real-time threat monitoring and response", "Compliance with ISO 27001, GDPR, and industry standards", "Tailored security solutions for African enterprises", "Proactive threat intelligence and vulnerability management", "Rapid incident response with guaranteed SLAs"].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-navy-900 to-navy-800 rounded-2xl p-8 text-white">
                <Lock className="w-12 h-12 text-red-400 mb-4" />
                <h3 className="text-xl font-bold mb-3">Security Assessment</h3>
                <p className="text-gray-300 text-sm mb-6">Get a comprehensive security assessment of your organization&apos;s digital infrastructure. Identify vulnerabilities before attackers do.</p>
                <Link href="/cyber-health-check" className="inline-flex items-center gap-2 text-sm font-semibold text-cyber-400 hover:text-cyber-300">
                  Start Free Health Check <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-red-600 to-navy-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Protect Your Organization Today</h2>
          <p className="text-lg text-red-100 mb-8">Don&apos;t wait for a breach. Get proactive security from NIFTECH Secure.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/consultation" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-navy-900 font-bold hover:bg-gray-100 transition-all shadow-xl">
              Book Security Consultation <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
