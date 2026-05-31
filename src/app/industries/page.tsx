"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Building2, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { industries } from "@/data/industries";
import { getIcon } from "@/components/ui/icon-map";

export default function IndustriesPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-cyber-300 mb-6">
              <Building2 className="w-4 h-4" /> Industries We Serve
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              Protecting <span className="gradient-text">Every Sector</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300 max-w-2xl">
              From government agencies to startups, we deliver tailored cybersecurity and IT solutions designed for the unique challenges of your industry.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="space-y-16">
            {industries.map((industry, i) => {
              const Icon = getIcon(industry.icon);
              return (
                <motion.div
                  key={industry.slug}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className={`grid lg:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
                >
                  <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="w-14 h-14 rounded-2xl bg-navy-50 flex items-center justify-center mb-4">
                      <Icon className="w-7 h-7 text-navy-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-navy-900 mb-3">{industry.title}</h3>
                    <p className="text-gray-600 leading-relaxed mb-6">{industry.description}</p>
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-semibold text-navy-700 mb-2 uppercase tracking-wider">Key Challenges</h4>
                        <ul className="space-y-2">
                          {industry.challenges.map((c) => (
                            <li key={c} className="flex items-start gap-2 text-sm text-gray-600">
                              <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0" />
                              {c}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-navy-700 mb-2 uppercase tracking-wider">Our Solutions</h4>
                        <ul className="space-y-2">
                          {industry.solutions.map((s) => (
                            <li key={s} className="flex items-start gap-2 text-sm text-gray-600">
                              <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                              {s}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className={`relative rounded-2xl overflow-hidden min-h-[300px] shadow-lg ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                    {industry.image ? (
                      <Image
                        src={industry.image}
                        alt={`${industry.title} cybersecurity`}
                        width={600}
                        height={400}
                        className="w-full h-full object-cover min-h-[300px]"
                      />
                    ) : (
                      <div className="w-full h-full min-h-[300px] bg-gradient-to-br from-navy-50 to-cyber-50 flex items-center justify-center">
                        <Icon className="w-24 h-24 text-navy-200" />
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 gradient-bg-navy relative overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-4xl mx-auto container-padding text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Secure Your Industry</h2>
          <p className="text-lg text-gray-300 mb-8">No matter your sector, NIFTECH has the expertise and solutions to protect your digital assets and drive growth.</p>
          <Link href="/consultation"><Button variant="primary" size="xl">Book Consultation <ArrowRight className="ml-2 w-5 h-5" /></Button></Link>
        </div>
      </section>
    </>
  );
}
