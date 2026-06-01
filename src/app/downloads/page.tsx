"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Download, ArrowRight, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { downloads } from "@/data/downloads";
import { getIcon } from "@/components/ui/icon-map";

const categories = [
  { id: "company" as const, label: "Company Documents" },
  { id: "service" as const, label: "Service Materials" },
  { id: "checklist" as const, label: "Checklists & Guides" },
];

const fileTypeColors: Record<string, string> = {
  PDF: "bg-red-50 text-red-600 border-red-100",
  DOCX: "bg-blue-50 text-blue-600 border-blue-100",
  XLSX: "bg-green-50 text-green-600 border-green-100",
  HTML: "bg-orange-50 text-orange-600 border-orange-100",
};

export default function DownloadsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-cyber-300 mb-6">
              <Download className="w-4 h-4" /> Resources
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              Company <span className="gradient-text">Downloads</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300 max-w-2xl">
              Access our company profile, service brochure, capability statement, and practical checklists to help your organization.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Downloads by Category */}
      {categories.map((cat) => {
        const items = downloads.filter((d) => d.category === cat.id);
        return (
          <section key={cat.id} className={`section-padding ${cat.id === "service" ? "bg-gray-50" : "bg-white"}`}>
            <div className="max-w-7xl mx-auto container-padding">
              <SectionHeading label={cat.label} title={cat.label} />

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((item, i) => {
                  const Icon = getIcon(item.icon);
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      className="group rounded-2xl border border-gray-100 bg-white p-6 hover:shadow-xl transition-all duration-300"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-navy-50 flex items-center justify-center">
                          <Icon className="w-6 h-6 text-navy-600" />
                        </div>
                        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase border ${fileTypeColors[item.fileType] || "bg-gray-50 text-gray-600 border-gray-100"}`}>
                          {item.fileType}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-navy-900 mb-2">{item.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed mb-4">{item.description}</p>
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <span className="text-xs text-gray-400">{item.fileSize}</span>
                        <a
                          href={item.href}
                          download
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyber-600 hover:text-cyber-700 transition-colors"
                        >
                          <Download className="w-4 h-4" /> Download
                        </a>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}

      {/* CTA */}
      <section className="py-20 gradient-bg-navy relative overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-4xl mx-auto container-padding text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <FileText className="w-12 h-12 text-cyber-400 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Need a Custom Proposal?</h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Download our resources or book a consultation to receive a tailored proposal for your organization.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/consultation">
                <Button variant="primary" size="xl">
                  Book Consultation <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outlineLight" size="xl">Contact Us</Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
