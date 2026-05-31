"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Search, Book, MessageCircle, Phone, FileText, HelpCircle, ArrowRight, ExternalLink } from "lucide-react";
import { useState } from "react";

const categories = [
  { icon: Book, title: "Getting Started", desc: "Setup guides, onboarding, and first steps", articles: 12, link: "/faq" },
  { icon: FileText, title: "Hosting & Cloud", desc: "DNS, hosting setup, cloud deployment guides", articles: 18, link: "/hosting" },
  { icon: HelpCircle, title: "Billing & Accounts", desc: "Payments, invoices, and account management", articles: 8, link: "/contact" },
  { icon: MessageCircle, title: "Technical Support", desc: "Troubleshooting, bug reports, and fixes", articles: 24, link: "/contact" },
  { icon: Phone, title: "Contact Support", desc: "Reach our team directly", articles: 0, link: "/contact" },
  { icon: ExternalLink, title: "API Documentation", desc: "Developer guides and API references", articles: 15, link: "/resources" },
];

const popularArticles = [
  "How to set up your hosting account",
  "Configuring DNS for your domain",
  "Setting up business email",
  "Understanding our cloud services",
  "How to submit a support ticket",
  "Security best practices guide",
  "Managing your NIFTECH subscription",
  "Requesting a custom enterprise solution",
];

export default function HelpCenterPage() {
  const [query, setQuery] = useState("");

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-cyber-500 rounded-full blur-[120px]" />
        </div>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">How can we help?</h1>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for help articles, guides, or FAQs..."
                className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyber-500 focus:border-transparent backdrop-blur-sm"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-navy-900">Browse by Category</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, i) => (
              <motion.div key={cat.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Link href={cat.link} className="block p-6 rounded-2xl border border-gray-100 hover:border-cyber-200 hover:shadow-lg transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-cyber-50 flex items-center justify-center mb-4 group-hover:bg-cyber-100 transition-colors">
                    <cat.icon className="w-6 h-6 text-cyber-600" />
                  </div>
                  <h3 className="font-bold text-navy-900 mb-1">{cat.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">{cat.desc}</p>
                  {cat.articles > 0 && <span className="text-xs text-cyber-600 font-medium">{cat.articles} articles</span>}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-navy-900 mb-8 text-center">Popular Articles</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {popularArticles.map((article) => (
              <Link key={article} href="/faq" className="flex items-center gap-3 p-4 rounded-xl bg-white border border-gray-100 hover:border-cyber-200 hover:shadow transition-all group">
                <FileText className="w-5 h-5 text-gray-400 group-hover:text-cyber-500 shrink-0" />
                <span className="text-sm text-gray-700 group-hover:text-navy-900">{article}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-navy-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Still Need Help?</h2>
          <p className="text-gray-300 mb-8">Our support team is available 24/7 to assist you.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cyber-500 text-white font-semibold hover:bg-cyber-600 transition-all">
              Contact Support <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="https://wa.me/23276646665?text=Hello%20NIFTECH%20Support" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-green-500 text-white font-semibold hover:bg-green-600 transition-all">
              WhatsApp Support
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
