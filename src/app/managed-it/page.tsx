"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Monitor, Headphones, Shield, BarChart3, Wrench, Clock, ArrowRight, CheckCircle2 } from "lucide-react";

const services = [
  { icon: Monitor, title: "Remote Monitoring", desc: "24/7 monitoring of your entire IT infrastructure — servers, networks, endpoints, and applications." },
  { icon: Headphones, title: "IT Help Desk", desc: "Dedicated support team handling user issues, tickets, and troubleshooting across your organization." },
  { icon: Shield, title: "Security Management", desc: "Endpoint protection, patch management, vulnerability scanning, and security policy enforcement." },
  { icon: Wrench, title: "Maintenance & Updates", desc: "Proactive maintenance, software updates, hardware lifecycle management, and capacity planning." },
  { icon: BarChart3, title: "Performance Optimization", desc: "Network optimization, application tuning, and infrastructure performance monitoring." },
  { icon: Clock, title: "Business Continuity", desc: "Backup strategies, disaster recovery planning, and high-availability architecture implementation." },
];

const plans = [
  { name: "Essential", price: "$499", period: "/mo", desc: "For small businesses up to 25 users", features: ["Remote monitoring", "Helpdesk (business hours)", "Monthly reports", "Patch management", "Email support"], color: "border-gray-200" },
  { name: "Professional", price: "$999", period: "/mo", desc: "For growing businesses up to 100 users", features: ["24/7 monitoring", "Helpdesk (extended hours)", "Security management", "Weekly reports", "Priority support", "Quarterly reviews"], color: "border-gold-400", popular: true },
  { name: "Enterprise", price: "Custom", period: "", desc: "For large organizations", features: ["24/7 monitoring + SOC", "Dedicated account manager", "Full security suite", "Real-time dashboards", "On-site support", "SLA guarantees", "Custom integrations"], color: "border-gray-200" },
];

export default function ManagedITPage() {
  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-navy-950 via-navy-900 to-green-900/20 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-green-500 rounded-full blur-[120px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 mb-6">
              <Monitor className="w-4 h-4 text-green-400" />
              <span className="text-sm font-medium text-green-300">Managed IT Services</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Managed IT <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyber-400">Support</span>
            </h1>
            <p className="text-lg text-gray-300 mb-8">
              Let NIFTECH manage your IT infrastructure so you can focus on your business. 24/7 monitoring, support, and maintenance.
            </p>
            <Link href="/consultation" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold shadow-lg hover:shadow-xl transition-all">
              Get IT Support Plan <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-navy-900 mb-4">What We Manage</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s, i) => (
              <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-all">
                <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center mb-4">
                  <s.icon className="w-6 h-6 text-green-600" />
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
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Support Plans</h2>
            <p className="text-gray-600">Choose the level of IT management your business needs.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <motion.div key={plan.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className={`rounded-2xl p-6 bg-white border-2 ${plan.popular ? "border-gold-400 shadow-xl scale-105" : "border-gray-200"}`}>
                {plan.popular && <div className="text-xs font-bold text-gold-600 uppercase mb-2">Most Popular</div>}
                <h3 className="text-lg font-bold text-navy-900">{plan.name}</h3>
                <p className="text-xs text-gray-500 mt-1">{plan.desc}</p>
                <div className="mt-3 mb-6">
                  <span className="text-3xl font-bold text-navy-900">{plan.price}</span>
                  <span className="text-sm text-gray-500">{plan.period}</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                      <span className="text-sm text-gray-600">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/consultation" className="block text-center py-2.5 rounded-xl text-sm font-semibold bg-navy-900 text-white hover:bg-navy-800 transition-all">
                  Get Started
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-green-600 to-navy-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Let Us Handle Your IT</h2>
          <p className="text-green-100 mb-8">Focus on business growth while we keep your technology running perfectly.</p>
          <Link href="/consultation" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-navy-900 font-bold hover:bg-gray-100 transition-all shadow-xl">
            Book Free Consultation <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
