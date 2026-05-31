"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Briefcase, ArrowRight, TrendingUp, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { caseStudies } from "@/data/case-studies";
import { CTAStrip } from "@/components/sections/cta-strip";

export default function CaseStudiesPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-cyber-300 mb-6">
              <Briefcase className="w-4 h-4" /> Case Studies
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              Real Results, <span className="gradient-text">Proven Impact</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300 max-w-2xl">
              Discover how NIFTECH has helped organizations across Africa strengthen their security posture, optimize IT infrastructure, and achieve digital transformation goals.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="space-y-12">
            {caseStudies.map((study, i) => (
              <motion.div key={study.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <Link href={`/case-studies/${study.slug}`}>
                  <div className="group grid lg:grid-cols-3 gap-8 p-8 rounded-2xl border border-gray-100 hover:border-cyber-200 hover:shadow-xl transition-all duration-300">
                    <div className="lg:col-span-2">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-cyber-50 text-cyber-700">{study.industry}</span>
                        <span className="text-xs text-gray-400">{study.client}</span>
                      </div>
                      <h3 className="text-xl font-bold text-navy-900 mb-3 group-hover:text-cyber-600 transition-colors">{study.title}</h3>
                      <p className="text-gray-600 leading-relaxed mb-4">{study.challenge}</p>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-cyber-600">Read Full Case Study <ArrowRight className="w-4 h-4" /></span>
                    </div>
                    <div className="bg-gradient-to-br from-navy-50 to-cyber-50 rounded-xl p-6">
                      <h4 className="text-sm font-semibold text-navy-700 mb-4 uppercase tracking-wider flex items-center gap-2"><TrendingUp className="w-4 h-4" /> Key Metrics</h4>
                      <ul className="space-y-3">
                        {study.metrics.slice(0, 3).map((metric) => (
                          <li key={metric.label} className="text-sm text-gray-600 flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-400 mt-2 shrink-0" />
                            <span><strong className="text-navy-900">{metric.value}</strong> {metric.label}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Health Check CTA */}
      <CTAStrip variant="health-check" />

      {/* Final CTA */}
      <section className="py-20 gradient-bg-navy relative overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-4xl mx-auto container-padding text-center">
          <Shield className="w-12 h-12 text-cyber-400 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Be Our Next Success Story?</h2>
          <p className="text-lg text-gray-300 mb-8">Let NIFTECH help you achieve measurable results in cybersecurity, IT optimization, and digital resilience.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/consultation"><Button variant="primary" size="xl">Book Free Consultation <ArrowRight className="ml-2 w-5 h-5" /></Button></Link>
            <Link href="/solutions"><Button variant="outlineLight" size="xl">Explore Solutions</Button></Link>
          </div>
        </div>
      </section>
    </>
  );
}
