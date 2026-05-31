"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowRight, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { faqs } from "@/data/faqs";

export function FAQPreview() {
  const [openId, setOpenId] = useState<string | null>(null);
  const preview = faqs.slice(0, 5);

  return (
    <section className="section-padding bg-gray-50">
      <div className="max-w-4xl mx-auto container-padding">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block mb-3 text-[11px] font-bold uppercase tracking-[0.15em] text-cyber-600">
            FAQ
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-base md:text-lg text-gray-500 max-w-2xl mx-auto">
            Quick answers to the questions we hear most often.
          </p>
        </motion.div>

        <div className="space-y-3">
          {preview.map((faq, i) => (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`rounded-xl border overflow-hidden transition-colors duration-200 ${openId === faq.id ? "border-cyber-200 bg-cyber-50/30" : "border-gray-200 bg-white hover:border-gray-300"}`}
            >
              <button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
              >
                <span className={`text-sm font-semibold pr-4 transition-colors ${openId === faq.id ? "text-cyber-700" : "text-navy-900"}`}>{faq.question}</span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 transition-all duration-300 ${
                    openId === faq.id ? "rotate-180 text-cyber-500" : "text-gray-400"
                  }`}
                />
              </button>
              <AnimatePresence>
                {openId === faq.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-100/80 pt-3">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link href="/faq">
            <Button variant="outline" size="lg">
              View All FAQs <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
