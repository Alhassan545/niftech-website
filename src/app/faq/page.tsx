"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, ChevronDown, ArrowRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { faqs } from "@/data/faqs";

function FAQItem({ faq, isOpen, index, onToggle }: { faq: typeof faqs[0]; isOpen: boolean; index: number; onToggle: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.03 }}
      className={`rounded-xl border overflow-hidden transition-colors duration-200 ${isOpen ? "border-cyber-200 bg-cyber-50/30" : "border-gray-100 bg-white hover:border-gray-200"}`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-5 text-left transition-colors"
      >
        <span className={`font-semibold pr-4 transition-colors ${isOpen ? "text-cyber-700" : "text-navy-900"}`}>{faq.question}</span>
        <ChevronDown className={`w-5 h-5 shrink-0 transition-all duration-300 ${isOpen ? "rotate-180 text-cyber-500" : "text-gray-400"}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 text-gray-600 leading-relaxed border-t border-gray-100/80 pt-3">{faq.answer}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [search, setSearch] = useState("");

  const categories = Array.from(new Set(faqs.map((f) => f.category)));
  const filtered = search.trim()
    ? faqs.filter((f) => f.question.toLowerCase().includes(search.toLowerCase()) || f.answer.toLowerCase().includes(search.toLowerCase()))
    : null;

  return (
    <>
      <section className="relative pt-32 pb-20 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-cyber-300 mb-6">
              <HelpCircle className="w-4 h-4" /> FAQ
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300 max-w-2xl">
              Find answers to common questions about our cybersecurity services, IT solutions, training programs, and how we can help protect your organization.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto container-padding">
          {/* Search */}
          <div className="relative mb-10">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search questions..."
              className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 text-sm text-navy-900 placeholder:text-gray-400 outline-none focus:border-cyber-500 focus:ring-4 focus:ring-cyber-500/10 focus:bg-white transition-all"
            />
          </div>

          {/* Search results or categorized */}
          {filtered ? (
            <div className="space-y-3">
              {filtered.length === 0 && (
                <p className="text-center text-gray-500 py-8">No questions match your search. Try different keywords.</p>
              )}
              {filtered.map((faq, i) => {
                const globalIndex = faqs.indexOf(faq);
                const isOpen = openIndex === globalIndex;
                return (
                  <FAQItem key={globalIndex} faq={faq} isOpen={isOpen} index={i} onToggle={() => setOpenIndex(isOpen ? null : globalIndex)} />
                );
              })}
            </div>
          ) : (
            categories.map((category) => (
              <div key={category} className="mb-12">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-1 h-6 rounded-full bg-gradient-to-b from-cyber-500 to-navy-600" />
                  <h2 className="text-lg font-bold text-navy-900 capitalize">{category}</h2>
                </div>
                <div className="space-y-3">
                  {faqs
                    .filter((f) => f.category === category)
                    .map((faq, i) => {
                      const globalIndex = faqs.indexOf(faq);
                      const isOpen = openIndex === globalIndex;
                      return (
                        <FAQItem key={globalIndex} faq={faq} isOpen={isOpen} index={i} onToggle={() => setOpenIndex(isOpen ? null : globalIndex)} />
                      );
                    })}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      <section className="py-20 gradient-bg-navy relative overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-4xl mx-auto container-padding text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Still Have Questions?</h2>
          <p className="text-lg text-gray-300 mb-8">Our team is ready to help. Contact us for personalized answers or to schedule a free consultation.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/consultation">
              <Button variant="primary" size="xl">Book Consultation <ArrowRight className="ml-2 w-5 h-5" /></Button>
            </Link>
            <Link href="/contact">
              <Button variant="outlineLight" size="xl">Contact Us</Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
