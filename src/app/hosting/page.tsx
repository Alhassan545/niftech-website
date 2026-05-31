"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Server, Shield, Zap, Globe, Clock, Headphones, ArrowRight, CheckCircle2 } from "lucide-react";

const plans = [
  { name: "Starter", price: "$9.99", period: "/mo", desc: "Perfect for personal sites & small projects", features: ["5GB NVMe Storage", "1 Website", "Free SSL Certificate", "Daily Backups", "10GB Bandwidth", "Email Support"], cta: "Get Started" },
  { name: "Business", price: "$29.99", period: "/mo", desc: "Ideal for growing businesses", features: ["50GB NVMe Storage", "10 Websites", "Free SSL + CDN", "Real-time Backups", "Unlimited Bandwidth", "Priority Support", "Staging Environment", "Free Domain"], cta: "Most Popular", popular: true },
  { name: "Enterprise", price: "$99.99", period: "/mo", desc: "For large organizations & high-traffic sites", features: ["Unlimited NVMe Storage", "Unlimited Websites", "Advanced Security Suite", "Geo-redundant Backups", "Dedicated Resources", "24/7 Phone Support", "Load Balancing", "Custom Infrastructure", "SLA Guarantee"], cta: "Contact Sales" },
  { name: "Managed", price: "Custom", period: "", desc: "Fully managed hosting with dedicated team", features: ["Custom Architecture", "Dedicated Server(s)", "Full Management", "Security Monitoring", "Performance Tuning", "Migration Support", "Monthly Reports", "Dedicated Account Manager"], cta: "Get Quote" },
];

const features = [
  { icon: Zap, title: "Blazing Fast", desc: "NVMe SSD storage with LiteSpeed servers for 10x faster loading speeds." },
  { icon: Shield, title: "Secure by Default", desc: "Free SSL, DDoS protection, WAF, and malware scanning included." },
  { icon: Globe, title: "Global CDN", desc: "Content delivered from 50+ edge locations worldwide for low latency." },
  { icon: Clock, title: "99.99% Uptime", desc: "Enterprise-grade infrastructure with guaranteed uptime SLA." },
  { icon: Server, title: "Auto-Scaling", desc: "Resources scale automatically to handle traffic spikes smoothly." },
  { icon: Headphones, title: "Expert Support", desc: "24/7 technical support from certified infrastructure engineers." },
];

export default function HostingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-navy-950 via-navy-900 to-blue-900 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-10 right-20 w-80 h-80 bg-cyber-500 rounded-full blur-[150px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
              <Server className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-medium text-blue-300">NIFTECH Hosting Solutions</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Web Hosting That <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-400 to-blue-400">Scales</span>
            </h1>
            <p className="text-lg text-gray-300 mb-8">
              From personal blogs to enterprise applications — reliable, fast, and secure hosting powered by NIFTECH Cloud.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="#plans" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyber-500 to-blue-500 text-white font-semibold shadow-lg hover:shadow-xl transition-all">
                View Plans <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/consultation" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-white font-medium hover:bg-white/5 transition-all">
                Talk to an Expert
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Why NIFTECH Hosting?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Enterprise-grade infrastructure at affordable prices.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-all">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
                  <f.icon className="w-6 h-6 text-blue-500" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-600">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Plans */}
      <section id="plans" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Hosting Plans</h2>
            <p className="text-gray-600">All plans include free migration, SSL, and 30-day money-back guarantee.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((plan, i) => (
              <motion.div key={plan.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className={`relative rounded-2xl p-6 ${plan.popular ? "bg-gradient-to-b from-navy-900 to-navy-800 text-white shadow-2xl border-2 border-gold-400 scale-105" : "bg-white border border-gray-200"}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gold-400 text-navy-900 text-xs font-bold">POPULAR</div>
                )}
                <h3 className={`text-lg font-bold ${plan.popular ? "text-white" : "text-navy-900"}`}>{plan.name}</h3>
                <p className={`text-xs mt-1 ${plan.popular ? "text-gray-300" : "text-gray-500"}`}>{plan.desc}</p>
                <div className="mt-4 mb-6">
                  <span className={`text-3xl font-bold ${plan.popular ? "text-white" : "text-navy-900"}`}>{plan.price}</span>
                  <span className={`text-sm ${plan.popular ? "text-gray-300" : "text-gray-500"}`}>{plan.period}</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <CheckCircle2 className={`w-4 h-4 shrink-0 ${plan.popular ? "text-gold-400" : "text-green-500"}`} />
                      <span className={`text-xs ${plan.popular ? "text-gray-200" : "text-gray-600"}`}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/consultation" className={`block text-center py-2.5 rounded-xl text-sm font-semibold transition-all ${plan.popular ? "bg-gold-400 text-navy-900 hover:bg-gold-300" : "bg-navy-900 text-white hover:bg-navy-800"}`}>
                  {plan.cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-navy-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Get Online?</h2>
          <p className="text-blue-100 mb-8">Free migration, 24/7 support, and 30-day money-back guarantee.</p>
          <Link href="/consultation" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-navy-900 font-bold hover:bg-gray-100 transition-all shadow-xl">
            Start Your Hosting <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
