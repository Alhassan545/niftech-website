"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, Shield, CheckCircle2, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { serviceCategories, getTotalServiceCount } from "@/data/service-categories";
import { getIcon } from "@/components/ui/icon-map";
import { CTAStrip } from "@/components/sections/cta-strip";

export default function ServicesPage() {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const filteredCategories =
    activeFilter === "all"
      ? serviceCategories
      : serviceCategories.filter((c) => c.id === activeFilter);

  const totalServices = getTotalServiceCount();

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-cyber-300 mb-6">
              <Layers className="w-4 h-4" /> Our Services
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              Cybersecurity, IT Solutions &{" "}
              <span className="gradient-text">Digital Innovation</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300 max-w-2xl">
              {serviceCategories.length} service categories. {totalServices}+ professional services.
              From cybersecurity and managed IT to web development, systems development, cloud services,
              and digital innovation — NIFTECH delivers everything your organization needs.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-gray-400">
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-400" />{serviceCategories.length} Service Categories</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-400" />{totalServices}+ Services</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-400" />All Industries</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Quick Nav */}
      <section className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 py-3 overflow-x-auto scrollbar-hide">
            <button
              onClick={() => setActiveFilter("all")}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                activeFilter === "all"
                  ? "bg-navy-900 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              All Categories
            </button>
            {serviceCategories.map((cat) => {
              const Icon = getIcon(cat.icon);
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveFilter(cat.id)}
                  className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all inline-flex items-center gap-1.5 ${
                    activeFilter === cat.id
                      ? "bg-navy-900 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {cat.shortTitle}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Category Cards */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          {activeFilter === "all" && (
            <SectionHeading
              label="Service Categories"
              title="Complete Technology Services"
              description="Browse our full range of service categories. Click any category to explore the services within."
            />
          )}

          <div className="space-y-16">
            {filteredCategories.map((category, catIndex) => {
              const CatIcon = getIcon(category.icon);
              const featuredServices = category.services.filter((s) => s.featured);
              const displayServices = activeFilter !== "all" ? category.services : featuredServices.length > 0 ? featuredServices : category.services.slice(0, 4);

              return (
                <motion.div
                  key={category.id}
                  id={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: catIndex * 0.03 }}
                >
                  {/* Category Header */}
                  <div className="flex flex-col md:flex-row md:items-start gap-6 mb-8">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center shrink-0`}>
                      <CatIcon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <Link href={`/services/category/${category.slug}`}>
                        <h2 className="text-2xl font-bold text-navy-900 hover:text-cyber-600 transition-colors">
                          {category.title}
                        </h2>
                      </Link>
                      <p className="mt-1 text-gray-600 max-w-2xl">{category.overview}</p>
                      <div className="mt-3 flex flex-wrap items-center gap-3">
                        <span className="text-xs font-semibold text-navy-600 bg-navy-50 px-3 py-1 rounded-full">
                          {category.services.length} services
                        </span>
                        <Link
                          href={`/services/category/${category.slug}`}
                          className="text-xs font-semibold text-cyber-600 hover:text-cyber-700 inline-flex items-center gap-1"
                        >
                          View All <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Service Cards */}
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {displayServices.map((service, i) => {
                      const SvcIcon = getIcon(service.icon);
                      return (
                        <motion.div
                          key={service.slug}
                          initial={{ opacity: 0, y: 15 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.03 }}
                        >
                          <Link href={`/services/${service.slug}`}>
                            <div className="group h-full p-5 rounded-xl border border-gray-100 bg-white hover:border-cyber-200 hover:shadow-lg transition-all duration-300">
                              <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center mb-3 group-hover:bg-cyber-50 transition-colors">
                                <SvcIcon className="w-5 h-5 text-navy-600 group-hover:text-cyber-600 transition-colors" />
                              </div>
                              <h3 className="text-sm font-bold text-navy-900 mb-1.5 group-hover:text-cyber-600 transition-colors leading-tight">
                                {service.title}
                              </h3>
                              <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{service.description}</p>
                              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-cyber-600 opacity-0 group-hover:opacity-100 transition-opacity">
                                Learn More <ChevronRight className="w-3 h-3" />
                              </span>
                            </div>
                          </Link>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Show more link when filtered to "all" and category has more services */}
                  {activeFilter === "all" && displayServices.length < category.services.length && (
                    <div className="mt-4 text-center">
                      <Link
                        href={`/services/category/${category.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-navy-600 hover:text-cyber-600 transition-colors"
                      >
                        View all {category.services.length} {category.shortTitle} services <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  )}

                  {catIndex < filteredCategories.length - 1 && activeFilter === "all" && (
                    <div className="mt-12 border-b border-gray-100" />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTAStrip variant="consultation" />

      <section className="py-20 gradient-bg-navy relative overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-4xl mx-auto container-padding text-center">
          <Shield className="w-12 h-12 text-cyber-400 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Need a Custom Solution?</h2>
          <p className="text-lg text-gray-300 mb-8">
            Every organization is unique. Contact us to discuss a tailored technology strategy that addresses your specific needs, budget, and growth plans.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/consultation"><Button variant="primary" size="xl">Book Free Consultation <ArrowRight className="ml-2 w-5 h-5" /></Button></Link>
            <Link href="/request-demo"><Button variant="outlineLight" size="xl">Request a Demo</Button></Link>
          </div>
        </div>
      </section>
    </>
  );
}
