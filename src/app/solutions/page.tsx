"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Zap, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { solutions } from "@/data/solutions";
import { getIcon } from "@/components/ui/icon-map";

export default function SolutionsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-cyber-300 mb-6">
              <Zap className="w-4 h-4" /> Branded Solution Packages
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              Strategic Solutions,{" "}
              <span className="gradient-text">Real Results</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300 max-w-2xl">
              Purpose-built cybersecurity and IT solution packages designed for the specific challenges of your organization. Not generic services — strategic solutions that deliver measurable protection and business value.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link href="/consultation">
                <Button variant="primary" size="lg">
                  Book a Consultation <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/packages">
                <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10">
                  View Packages
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeading
            label="Our Solutions"
            title="Tailored Packages for Every Organization"
            description="Each solution is engineered to address the specific security and technology challenges of its target audience — delivering real protection, not just products."
          />

          <div className="space-y-16 mt-12">
            {solutions.map((solution, i) => {
              const Icon = getIcon(solution.icon);
              return (
                <motion.div
                  key={solution.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  id={solution.slug}
                  className="scroll-mt-24"
                >
                  <div className={`grid lg:grid-cols-2 gap-10 items-start ${i % 2 === 1 ? "" : ""}`}>
                    {/* Info Side */}
                    <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-[10px] font-bold text-gray-300 tracking-wider">{String(i + 1).padStart(2, "0")}</span>
                        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r ${solution.color} text-white text-xs font-semibold`}>
                          <Icon className="w-3.5 h-3.5" />
                          {solution.name}
                        </div>
                      </div>
                      <h3 className="text-2xl lg:text-3xl font-bold text-navy-900 mb-2">
                        {solution.tagline}
                      </h3>
                      <p className="text-sm text-gray-400 mb-4">
                        <strong className="text-gray-500">For:</strong> {solution.target}
                      </p>
                      <p className="text-gray-600 leading-relaxed mb-6">
                        {solution.description}
                      </p>

                      <div className="mb-6">
                        <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.15em] mb-3">
                          What&apos;s Included
                        </h4>
                        <ul className="grid sm:grid-cols-2 gap-2">
                          {solution.services.map((s) => (
                            <li key={s} className="flex items-start gap-2 text-sm text-gray-600">
                              <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                              {s}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap gap-3">
                        <Link href="/consultation">
                          <Button variant="primary" size="lg">
                            Inquire About {solution.name.replace("NIFTECH ", "")} <ArrowRight className="ml-2 w-4 h-4" />
                          </Button>
                        </Link>
                        <Link href="/request-demo">
                          <Button variant="outline" size="lg">
                            Request Demo
                          </Button>
                        </Link>
                      </div>
                    </div>

                    {/* Benefits Side */}
                    <div className={`${i % 2 === 1 ? "lg:order-1" : ""}`}>
                      <div className="rounded-2xl border border-gray-100 bg-white p-7 lg:p-8 shadow-sm">
                        <div className="mb-6">
                          <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.15em] mb-4">
                            Key Benefits
                          </h4>
                          <ul className="space-y-3">
                            {solution.benefits.map((b) => (
                              <li key={b} className="flex items-start gap-3 text-sm text-gray-700">
                                <div className={`w-5 h-5 rounded-full bg-gradient-to-r ${solution.color} flex items-center justify-center shrink-0 mt-0.5`}>
                                  <CheckCircle2 className="w-3 h-3 text-white" />
                                </div>
                                {b}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-5 border-t border-gray-100">
                          <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.15em] mb-2">
                            Why It Matters
                          </h4>
                          <p className="text-sm text-gray-500 leading-relaxed">
                            &ldquo;{solution.whyItMatters}&rdquo;
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {i < solutions.length - 1 && (
                    <div className="mt-16 border-b border-gray-50" />
                  )}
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
          <Shield className="w-12 h-12 text-cyber-400 mx-auto mb-6" />
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Not Sure Which Solution Fits Your Organization?
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Book a free consultation and our team will assess your needs and recommend the right solution package for your organization.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/consultation">
              <Button variant="primary" size="xl">
                Book Free Consultation <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/cyber-health-check">
              <Button variant="outline" size="xl" className="border-white/30 text-white hover:bg-white/10">
                Take Free Cyber Health Check
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
