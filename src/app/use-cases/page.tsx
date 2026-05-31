"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Target,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { CTAStrip } from "@/components/sections/cta-strip";
import { useCases } from "@/data/use-cases";
import { getIcon } from "@/components/ui/icon-map";

export default function UseCasesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-cyber-300 mb-6">
              <Target className="w-4 h-4" /> Use Cases
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              Real-World <span className="gradient-text">Results</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300 max-w-2xl">
              See how NIFTECH helps organizations across different industries solve their most pressing cybersecurity, IT, and digital transformation challenges.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeading
            label="Client Scenarios"
            title="How We Deliver Impact"
            description="Each engagement is tailored to the client's unique challenges, industry context, and organizational goals."
          />

          <div className="space-y-12">
            {useCases.map((uc, i) => {
              const Icon = getIcon(uc.icon);
              const isReversed = i % 2 !== 0;

              return (
                <motion.div
                  key={uc.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className={`grid lg:grid-cols-5 gap-8 items-start p-6 md:p-10 rounded-2xl border border-gray-100 hover:shadow-xl transition-shadow duration-300 ${
                    isReversed ? "bg-gray-50" : "bg-white"
                  }`}
                >
                  {/* Left: Icon + Title */}
                  <div className={`lg:col-span-2 ${isReversed ? "lg:order-2" : ""}`}>
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${uc.color} flex items-center justify-center mb-4`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-navy-900 mb-1">{uc.title}</h3>
                    <p className="text-sm text-gray-500 mb-2">{uc.client}</p>
                    <span className="inline-block px-3 py-1 rounded-full bg-navy-50 text-[11px] font-semibold text-navy-600 uppercase tracking-wider">
                      {uc.industry}
                    </span>
                  </div>

                  {/* Right: Challenge → Solution → Outcome */}
                  <div className={`lg:col-span-3 space-y-5 ${isReversed ? "lg:order-1" : ""}`}>
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center shrink-0 mt-0.5">
                        <AlertTriangle className="w-4 h-4 text-red-500" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-red-600 uppercase tracking-wider mb-1">Challenge</p>
                        <p className="text-sm text-gray-700 leading-relaxed">{uc.challenge}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0 mt-0.5">
                        <Lightbulb className="w-4 h-4 text-blue-500" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">Solution</p>
                        <p className="text-sm text-gray-700 leading-relaxed">{uc.solution}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center shrink-0 mt-0.5">
                        <TrendingUp className="w-4 h-4 text-green-500" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-green-600 uppercase tracking-wider mb-1">Outcome</p>
                        <p className="text-sm text-gray-700 leading-relaxed">{uc.outcome}</p>
                      </div>
                    </div>
                  </div>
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
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <CheckCircle2 className="w-12 h-12 text-cyber-400 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Your Organization Could Be Next
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Whether you&apos;re a startup, government agency, school, or enterprise — we have the expertise to solve your challenges.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/consultation">
                <Button variant="primary" size="xl">
                  Book Free Consultation <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/case-studies">
                <Button variant="outlineLight" size="xl">
                  View Case Studies
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <CTAStrip variant="consultation" />
    </>
  );
}
