"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Layers, ArrowRight, CheckCircle2, X, Shield, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { packages } from "@/data/packages";

export default function PackagesPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-cyber-300 mb-6">
              <Layers className="w-4 h-4" /> Transparent Packages
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              Flexible <span className="gradient-text">Security Packages</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300 max-w-2xl">
              Structured cybersecurity and managed IT support packages designed for organizations of every size. Choose the level of protection that fits your needs and budget.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeading
            label="Choose Your Package"
            title="Protection That Scales With You"
            description="Every package includes professional service delivery, documented reporting, and dedicated communication. All packages are customizable to your specific requirements."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {packages.map((pkg, i) => (
              <motion.div
                key={pkg.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative rounded-2xl border p-6 flex flex-col ${
                  pkg.recommended
                    ? "border-cyber-400 bg-gradient-to-b from-cyber-50/50 to-white ring-2 ring-cyber-200 shadow-xl"
                    : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-md transition-all"
                }`}
              >
                {pkg.recommended && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-cyber-500 to-blue-600 text-white text-xs font-bold rounded-full">
                      <Star className="w-3 h-3" /> Most Popular
                    </span>
                  </div>
                )}

                <div className="mb-5">
                  <h3 className="text-xl font-bold text-navy-900">{pkg.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{pkg.tagline}</p>
                </div>

                <div className="mb-4">
                  <p className="text-xs font-medium text-navy-700 uppercase tracking-wider mb-1">Ideal For</p>
                  <p className="text-sm text-gray-600">{pkg.target}</p>
                </div>

                <div className="flex-1 mb-6">
                  <p className="text-xs font-medium text-navy-700 uppercase tracking-wider mb-3">Includes</p>
                  <ul className="space-y-2.5">
                    {pkg.features.map((f) => (
                      <li key={f.text} className="flex items-start gap-2 text-sm">
                        {f.included ? (
                          <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                        ) : (
                          <X className="w-4 h-4 text-gray-300 mt-0.5 shrink-0" />
                        )}
                        <span className={f.included ? "text-gray-700" : "text-gray-400"}>
                          {f.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-4 p-3 rounded-lg bg-gray-50 text-xs text-gray-600">
                  <strong className="text-navy-800">Support:</strong> {pkg.support}
                </div>

                <Link href="/consultation" className="mt-auto">
                  <Button
                    variant={pkg.recommended ? "primary" : "outline"}
                    className="w-full"
                  >
                    {pkg.cta} <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-sm text-gray-500 max-w-lg mx-auto">
              All packages are customizable. Need a combination of services or have specific requirements? Contact us for a tailored proposal.
            </p>
          </div>
        </div>
      </section>

      {/* Custom Solutions CTA */}
      <section className="py-20 gradient-bg-navy relative overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-4xl mx-auto container-padding text-center">
          <Shield className="w-12 h-12 text-cyber-400 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">Need a Custom Solution?</h2>
          <p className="text-lg text-gray-300 mb-8">
            Our branded solution packages offer industry-specific protection. Explore NIFTECH SME Shield, NGO Guard, EduSecure, and more.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/solutions">
              <Button variant="primary" size="xl">
                Explore Solutions <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/consultation">
              <Button variant="outline" size="xl" className="border-white/30 text-white hover:bg-white/10">
                Request Custom Quote
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
