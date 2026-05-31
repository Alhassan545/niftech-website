"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Cloud, Server, Database, HardDrive, Mail, Shield, ArrowRight, CheckCircle2, Zap } from "lucide-react";

const services = [
  { icon: Server, title: "Shared Hosting", desc: "Affordable, reliable web hosting for small businesses and personal websites with 99.9% uptime guarantee." },
  { icon: HardDrive, title: "VPS Hosting", desc: "Dedicated virtual private servers with full root access, scalable resources, and enterprise-grade performance." },
  { icon: Cloud, title: "Managed Cloud Hosting", desc: "Fully managed cloud infrastructure on AWS, Azure, or Google Cloud. We handle the complexity." },
  { icon: Database, title: "Cloud Deployment", desc: "Application deployment, containerization, CI/CD pipelines, and auto-scaling infrastructure." },
  { icon: Mail, title: "Business Email Hosting", desc: "Professional email solutions with custom domains, encryption, spam protection, and collaboration tools." },
  { icon: Shield, title: "Backup & Disaster Recovery", desc: "Automated backups, geo-redundant storage, and rapid disaster recovery solutions." },
];

const plans = [
  { name: "Starter", price: "$9.99", period: "/month", features: ["5GB SSD Storage", "1 Website", "Free SSL Certificate", "Daily Backups", "99.9% Uptime", "Email Support"], popular: false },
  { name: "Business", price: "$29.99", period: "/month", features: ["50GB SSD Storage", "10 Websites", "Free SSL + CDN", "Real-time Backups", "99.99% Uptime", "Priority Support", "Staging Environment"], popular: true },
  { name: "Enterprise", price: "$99.99", period: "/month", features: ["Unlimited Storage", "Unlimited Websites", "Advanced Security Suite", "Managed Backups", "100% Uptime SLA", "Dedicated Support", "Custom Infrastructure", "Load Balancing"], popular: false },
];

const stats = [
  { value: "99.99%", label: "Uptime Guarantee" },
  { value: "50+", label: "Data Centers" },
  { value: "10Gbps", label: "Network Speed" },
  { value: "24/7", label: "Expert Support" },
];

export default function NiftechCloudPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-navy-950 via-blue-900 to-navy-800 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-cyber-500 rounded-full blur-[150px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
              <Cloud className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-medium text-blue-300">NIFTECH Cloud Division</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Cloud & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyber-400">Hosting</span> Infrastructure
            </h1>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Enterprise-grade hosting, cloud deployment, and managed infrastructure services. From shared hosting to fully managed cloud — we power your digital presence.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="#pricing" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyber-500 text-white font-semibold hover:from-blue-600 hover:to-cyber-600 transition-all shadow-lg">
                View Hosting Plans <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/consultation" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-white font-medium hover:bg-white/5 transition-all">
                Custom Solution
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
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Cloud & Hosting Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Scalable, secure, and reliable cloud infrastructure for businesses of every size.</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div key={service.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group p-6 rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-xl transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
                  <service.icon className="w-6 h-6 text-blue-500" />
                </div>
                <h3 className="text-lg font-bold text-navy-900 mb-2">{service.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Hosting Plans</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Choose the perfect hosting plan for your business needs. All plans include free migration support.</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <motion.div key={plan.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className={`relative rounded-2xl p-8 ${plan.popular ? "bg-gradient-to-b from-navy-900 to-navy-800 text-white shadow-2xl scale-105 border-2 border-gold-400" : "bg-white border border-gray-200"}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-gold-400 to-gold-500 text-navy-900 text-xs font-bold uppercase tracking-wider">
                    Most Popular
                  </div>
                )}
                <h3 className={`text-lg font-bold ${plan.popular ? "text-white" : "text-navy-900"}`}>{plan.name}</h3>
                <div className="mt-4 mb-6">
                  <span className={`text-4xl font-bold ${plan.popular ? "text-white" : "text-navy-900"}`}>{plan.price}</span>
                  <span className={`text-sm ${plan.popular ? "text-gray-300" : "text-gray-500"}`}>{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <CheckCircle2 className={`w-4 h-4 shrink-0 ${plan.popular ? "text-gold-400" : "text-green-500"}`} />
                      <span className={`text-sm ${plan.popular ? "text-gray-200" : "text-gray-600"}`}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/consultation" className={`block text-center py-3 rounded-xl font-semibold transition-all ${plan.popular ? "bg-gold-400 text-navy-900 hover:bg-gold-300 shadow-lg" : "bg-navy-900 text-white hover:bg-navy-800"}`}>
                  Get Started
                </Link>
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
              <h2 className="text-3xl font-bold text-navy-900 mb-6">Why Choose NIFTECH Cloud?</h2>
              <div className="space-y-4">
                {["Enterprise-grade SSD storage with NVMe performance", "Global CDN for blazing fast content delivery", "Free SSL certificates and DDoS protection", "One-click deployments and staging environments", "Auto-scaling to handle traffic spikes", "Africa-optimized routing for low latency"].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <Zap className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8">
              <div className="grid grid-cols-2 gap-4">
                {["AWS", "Google Cloud", "Azure", "DigitalOcean", "Cloudflare", "Docker"].map((tech) => (
                  <div key={tech} className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
                    <span className="text-sm font-bold text-navy-900">{tech}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-navy-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Launch Your Cloud Infrastructure</h2>
          <p className="text-lg text-blue-100 mb-8">Get started with reliable, secure hosting in minutes.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/consultation" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-navy-900 font-bold hover:bg-gray-100 transition-all shadow-xl">
              Get Started Today <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
