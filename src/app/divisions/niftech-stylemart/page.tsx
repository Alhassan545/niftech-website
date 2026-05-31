"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ShoppingBag, Truck, Store, Globe, CreditCard, BarChart3, ArrowRight, CheckCircle2, Package } from "lucide-react";

const services = [
  { icon: ShoppingBag, title: "Ecommerce Platform", desc: "Full-featured online stores with payment integration, inventory management, and customer analytics." },
  { icon: Globe, title: "Sourcing Platform", desc: "Connect buyers with verified suppliers globally. Product sourcing, quality control, and trade facilitation." },
  { icon: Truck, title: "Logistics Ecosystem", desc: "End-to-end logistics management — shipping, tracking, warehousing, and last-mile delivery integration." },
  { icon: Store, title: "Vendor Marketplace", desc: "Multi-vendor marketplace platform where sellers list products and buyers purchase securely." },
  { icon: CreditCard, title: "Payment Solutions", desc: "Integrated payment gateways supporting mobile money, cards, bank transfers, and crypto payments." },
  { icon: BarChart3, title: "Commerce Analytics", desc: "Real-time sales analytics, customer insights, inventory forecasting, and revenue optimization." },
];

const stats = [
  { value: "$2M+", label: "Transactions Processed" },
  { value: "500+", label: "Vendors Onboarded" },
  { value: "15+", label: "Payment Methods" },
  { value: "3", label: "Countries Active" },
];

export default function NiftechStyleMartPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-navy-950 via-amber-900/20 to-navy-800 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-gold-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-500 rounded-full blur-[150px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/10 border border-gold-500/20 mb-6">
              <Package className="w-4 h-4 text-gold-400" />
              <span className="text-sm font-medium text-gold-300">NIFTECH Style Mart Division</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-400">Commerce</span> Ecosystem
            </h1>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Powering African commerce with ecommerce platforms, product sourcing, logistics management, and vendor marketplaces. Building the digital trade infrastructure of tomorrow.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/consultation" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-gold-500 to-amber-500 text-navy-900 font-semibold hover:from-gold-600 hover:to-amber-600 transition-all shadow-lg">
                Launch Your Store <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/request-demo" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-white font-medium hover:bg-white/5 transition-all">
                Request Demo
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
                <p className="text-3xl md:text-4xl font-bold text-gold-400">{stat.value}</p>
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
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Commerce Solutions</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">End-to-end digital commerce infrastructure — from storefront to delivery.</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div key={service.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group p-6 rounded-2xl border border-gray-100 hover:border-gold-200 hover:shadow-xl transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-gold-50 flex items-center justify-center mb-4 group-hover:bg-gold-100 transition-colors">
                  <service.icon className="w-6 h-6 text-gold-600" />
                </div>
                <h3 className="text-lg font-bold text-navy-900 mb-2">{service.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-6">Platform Features</h2>
              <div className="space-y-4">
                {["Multi-vendor marketplace with individual seller dashboards", "Mobile money integration (Orange Money, Africell Money)", "Real-time inventory and order management", "AI-powered product recommendations", "Cross-border shipping and logistics tracking", "Secure escrow payment system", "Multi-language and multi-currency support", "Vendor verification and trust scoring"].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-navy-900 to-navy-800 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-white mb-4">Ready to Go Digital?</h3>
              <p className="text-gray-300 text-sm mb-6">Whether you&apos;re a small retailer or an enterprise distributor, Style Mart gives you the tools to sell online — fast.</p>
              <div className="grid grid-cols-2 gap-3">
                {["Fashion", "Electronics", "Food & Agri", "Services", "Health", "Construction"].map((cat) => (
                  <div key={cat} className="bg-white/10 rounded-lg px-3 py-2 text-center">
                    <span className="text-xs font-medium text-gold-300">{cat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-gold-600 to-navy-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Start Selling Online Today</h2>
          <p className="text-lg text-gold-100 mb-8">Join the NIFTECH Style Mart ecosystem and reach customers across Africa.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/consultation" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-navy-900 font-bold hover:bg-gray-100 transition-all shadow-xl">
              Get Started <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
