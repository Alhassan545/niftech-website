"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, ArrowRight, Download, CheckCircle2, Lightbulb, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { resources } from "@/data/resources";
import { getIcon } from "@/components/ui/icon-map";

export default function ResourcesPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-cyber-300 mb-6">
              <BookOpen className="w-4 h-4" /> Knowledge & Tools
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              Security{" "}
              <span className="gradient-text">Resources</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300 max-w-2xl">
              Free tools, checklists, and guides to help your organization strengthen its cybersecurity posture. Built by professionals, designed for practical use.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeading
            label="Free Downloads"
            title="Checklists, Guides & Toolkits"
            description="Practical cybersecurity resources you can use immediately to evaluate and improve your organization's security practices."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {resources.map((resource, i) => {
              const RIcon = getIcon(resource.icon);
              return (
                <motion.div
                  key={resource.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="group rounded-2xl border border-gray-200 bg-white hover:border-cyber-200 hover:shadow-lg transition-all p-6"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-navy-50 flex items-center justify-center shrink-0">
                      <RIcon className="w-6 h-6 text-navy-600" />
                    </div>
                    <div>
                      <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                        resource.category === "checklist" ? "bg-blue-100 text-blue-700" :
                        resource.category === "guide" ? "bg-green-100 text-green-700" :
                        "bg-purple-100 text-purple-700"
                      }`}>
                        {resource.category}
                      </span>
                      <h3 className="text-lg font-bold text-navy-900 mt-1.5">{resource.title}</h3>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">{resource.description}</p>
                  {resource.items && (
                    <ul className="space-y-1.5 mb-6">
                      {resource.items.slice(0, 5).map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-gray-500">
                          <CheckCircle2 className="w-3.5 h-3.5 text-green-500 mt-0.5 shrink-0" />
                          {item}
                        </li>
                      ))}
                      {resource.items.length > 5 && (
                        <li className="text-xs text-gray-400">+{resource.items.length - 5} more items</li>
                      )}
                    </ul>
                  )}
                  <button className="inline-flex items-center gap-2 text-sm font-semibold text-cyber-600 hover:text-cyber-700 transition-colors">
                    <Download className="w-4 h-4" /> Download Resource
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Insights */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeading
            label="Insights"
            title="Featured Security Insights"
            description="Expert perspectives on the cybersecurity challenges facing organizations today."
          />
          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {[
              {
                title: "Why Every SME Needs a Cybersecurity Plan",
                excerpt: "Small businesses are targeted by 43% of cyberattacks, yet most lack basic security measures. Here is what every SME should prioritize.",
                icon: "Building2",
              },
              {
                title: "The Real Cost of a Data Breach for NGOs",
                excerpt: "When an NGO suffers a data breach, the impact extends beyond financial loss to the vulnerable communities they serve.",
                icon: "Heart",
              },
              {
                title: "Building a Security-First Culture in Schools",
                excerpt: "Digital safety in education starts with culture, not technology. How institutions can build awareness from the ground up.",
                icon: "GraduationCap",
              },
            ].map((insight, i) => {
              const IIcon = getIcon(insight.icon);
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-2xl border border-gray-200 bg-white p-6 hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 rounded-lg bg-cyber-50 flex items-center justify-center mb-4">
                    <IIcon className="w-5 h-5 text-cyber-600" />
                  </div>
                  <h3 className="text-base font-bold text-navy-900 mb-2">{insight.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{insight.excerpt}</p>
                  <Link href="/blog" className="text-sm font-semibold text-cyber-600 hover:text-cyber-700 inline-flex items-center gap-1">
                    Read More <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 gradient-bg-navy relative overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-4xl mx-auto container-padding text-center">
          <Lightbulb className="w-12 h-12 text-cyber-400 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">Need Tailored Security Guidance?</h2>
          <p className="text-lg text-gray-300 mb-8">
            Our resources give you a starting point. For a comprehensive security assessment and tailored recommendations, speak with our team.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/cyber-health-check">
              <Button variant="primary" size="xl">Take Free Cyber Health Check <ArrowRight className="ml-2 w-5 h-5" /></Button>
            </Link>
            <Link href="/consultation">
              <Button variant="outline" size="xl" className="border-white/30 text-white hover:bg-white/10">
                <FileText className="mr-2 w-5 h-5" /> Book Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
