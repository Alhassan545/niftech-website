"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Rocket,
  Globe,
  BarChart3,
  Users,
  Settings,
  Sparkles,
  Code2,
  Layers,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getIcon } from "@/components/ui/icon-map";
import type { ServiceCategory } from "@/data/service-categories";
import { getSubgroups, getServicesBySubgroup } from "@/data/service-categories";

const subgroupMeta: Record<string, { icon: React.ElementType; accent: string; description: string }> = {
  "Websites & Web Presence": {
    icon: Globe,
    accent: "from-cyan-500 to-blue-600",
    description: "High-performance websites that establish credibility, attract customers, and drive revenue.",
  },
  "Portals & Web Applications": {
    icon: Layers,
    accent: "from-violet-500 to-purple-600",
    description: "Interactive portals, dashboards, and web applications with enterprise-grade capabilities.",
  },
  "Management Systems": {
    icon: BarChart3,
    accent: "from-emerald-500 to-teal-600",
    description: "Purpose-built platforms that centralize operations and automate business processes.",
  },
  "Custom Software & Integration": {
    icon: Code2,
    accent: "from-orange-500 to-red-500",
    description: "Bespoke software, API integrations, and automation tools engineered to your specifications.",
  },
  "Design, Support & Maintenance": {
    icon: Wrench,
    accent: "from-slate-500 to-gray-700",
    description: "UI/UX design, ongoing maintenance, technical support, and deployment services.",
  },
};

const showcaseStats = [
  { value: "30+", label: "Digital Projects Delivered" },
  { value: "5", label: "Service Subgroups" },
  { value: "29", label: "Professional Services" },
  { value: "100%", label: "Custom-Built Solutions" },
];

interface DigitalSolutionsShowcaseProps {
  category: ServiceCategory;
}

export function DigitalSolutionsShowcase({ category }: DigitalSolutionsShowcaseProps) {
  const subgroups = getSubgroups(category);
  const [activeTab, setActiveTab] = useState(subgroups[0] || "");

  const activeServices = getServicesBySubgroup(category, activeTab);
  const meta = subgroupMeta[activeTab];

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800" />
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-cyber-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/8 rounded-full blur-[100px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-8 transition-colors"
          >
            <ChevronRight className="w-4 h-4 rotate-180" /> All Services
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyber-500/15 border border-cyber-500/30 text-sm text-cyber-300 mb-6">
                <Sparkles className="w-4 h-4" /> Flagship Service Category
              </span>

              <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-white leading-[1.1] tracking-tight">
                Web Development, Custom Systems &{" "}
                <span className="bg-gradient-to-r from-cyber-400 to-blue-400 bg-clip-text text-transparent">
                  Digital Solutions
                </span>
              </h1>

              <p className="mt-6 text-lg text-gray-300 max-w-xl leading-relaxed">
                {category.description}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link href="/consultation">
                  <Button variant="primary" size="xl">
                    Start Your Project <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="#services">
                  <Button variant="outlineLight" size="xl">
                    Browse {category.services.length} Services
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Visual Stats Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="hidden lg:block"
            >
              <div className="relative p-8 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10">
                <div className="absolute -top-3 -right-3 w-16 h-16 rounded-2xl bg-gradient-to-br from-cyber-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyber-500/30">
                  <Rocket className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-lg font-bold text-white mb-6">What We Build</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Corporate Websites", icon: Globe },
                    { label: "Management Systems", icon: BarChart3 },
                    { label: "Web Applications", icon: Layers },
                    { label: "Customer Portals", icon: Users },
                    { label: "Process Automation", icon: Settings },
                    { label: "Custom Software", icon: Code2 },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
                      <item.icon className="w-5 h-5 text-cyber-400 shrink-0" />
                      <span className="text-sm text-gray-300">{item.label}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {showcaseStats.map((stat) => (
                    <div key={stat.label} className="text-center p-3 rounded-xl bg-white/5">
                      <span className="block text-xl font-bold text-cyber-400">{stat.value}</span>
                      <span className="block text-[11px] text-gray-400 mt-0.5">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Mobile Stats Row */}
          <div className="lg:hidden mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {showcaseStats.map((stat) => (
              <div key={stat.label} className="text-center p-4 rounded-xl bg-white/5 border border-white/10">
                <span className="block text-2xl font-bold text-cyber-400">{stat.value}</span>
                <span className="block text-xs text-gray-400 mt-1">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA INLINE ===== */}
      <section className="bg-gradient-to-r from-cyber-600 to-blue-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white font-semibold text-sm sm:text-base text-center sm:text-left">
            Have a project in mind? Let&apos;s discuss your requirements — free consultation, no obligation.
          </p>
          <Link href="/consultation" className="shrink-0">
            <Button variant="outlineLight" size="sm">
              Get a Free Quote <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* ===== TABBED SERVICES ===== */}
      <section id="services" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-10">
            <span className="inline-block mb-3 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyber-500/10 text-cyber-600 border border-cyber-500/20">
              {category.services.length} Professional Services
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900">
              Browse by Solution Type
            </h2>
            <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
              Our services are organized into {subgroups.length} focused groups so you can quickly find exactly what your organization needs.
            </p>
          </div>

          {/* Tab Nav */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {subgroups.map((group) => {
              const gMeta = subgroupMeta[group];
              const GIcon = gMeta?.icon || Rocket;
              const count = getServicesBySubgroup(category, group).length;
              return (
                <button
                  key={group}
                  onClick={() => setActiveTab(group)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === group
                      ? "bg-navy-900 text-white shadow-lg shadow-navy-900/20"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  <GIcon className="w-4 h-4" />
                  <span className="hidden sm:inline">{group}</span>
                  <span className="sm:hidden">{group.split("&")[0].trim()}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${activeTab === group ? "bg-white/20 text-white" : "bg-gray-200 text-gray-500"}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Subgroup Header */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {meta && (
                <div className={`mb-8 p-6 rounded-2xl bg-gradient-to-r ${meta.accent} text-white`}>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                      <meta.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{activeTab}</h3>
                      <p className="text-white/80 text-sm mt-1">{meta.description}</p>
                    </div>
                    <div className="sm:ml-auto shrink-0">
                      <span className="text-sm font-semibold bg-white/20 px-3 py-1.5 rounded-full">
                        {activeServices.length} services
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Service Cards Grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {activeServices.map((service, i) => {
                  const SvcIcon = getIcon(service.icon);
                  return (
                    <motion.div
                      key={service.slug}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04 }}
                    >
                      <Link href={`/services/${service.slug}`}>
                        <div className="group h-full p-6 rounded-2xl border border-gray-100 bg-white hover:border-cyber-200 hover:shadow-xl transition-all duration-300">
                          <div className="flex items-start justify-between mb-4">
                            <div className="w-11 h-11 rounded-xl bg-gray-50 flex items-center justify-center group-hover:bg-cyber-50 transition-colors">
                              <SvcIcon className="w-5 h-5 text-navy-600 group-hover:text-cyber-600 transition-colors" />
                            </div>
                            {service.featured && (
                              <span className="text-[10px] font-bold uppercase tracking-wider text-cyber-600 bg-cyber-50 px-2 py-1 rounded-md">
                                Popular
                              </span>
                            )}
                          </div>
                          <h3 className="text-base font-bold text-navy-900 mb-2 group-hover:text-cyber-600 transition-colors leading-tight">
                            {service.title}
                          </h3>
                          <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2">
                            {service.description}
                          </p>
                          <ul className="space-y-1.5 mb-4">
                            {service.benefits.slice(0, 3).map((b) => (
                              <li key={b} className="flex items-center gap-2 text-xs text-gray-600">
                                <CheckCircle2 className="w-3.5 h-3.5 text-green-500 shrink-0" />
                                {b}
                              </li>
                            ))}
                          </ul>
                          <div className="flex items-center justify-between">
                            <div className="flex flex-wrap gap-1">
                              {service.idealFor.slice(0, 2).map((item) => (
                                <span key={item} className="text-[10px] px-2 py-0.5 rounded-full bg-navy-50 text-navy-600 font-medium">
                                  {item}
                                </span>
                              ))}
                            </div>
                            <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-cyber-500 transition-colors" />
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ===== WHY CUSTOM SOLUTIONS ===== */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block mb-3 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyber-500/10 text-cyber-600 border border-cyber-500/20">
                Why Custom Solutions
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                Off-the-Shelf Can&apos;t Match{" "}
                <span className="bg-gradient-to-r from-cyber-600 to-blue-600 bg-clip-text text-transparent">
                  Purpose-Built
                </span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">{category.whyNeeded}</p>
              <Link href="/consultation">
                <Button variant="primary" size="lg">
                  Discuss Your Requirements <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "Faster Operations", desc: "Automate manual processes and reduce turnaround times" },
                { value: "Revenue Growth", desc: "Convert visitors to customers with professional digital presence" },
                { value: "Cost Reduction", desc: "Eliminate redundant tools and manual data entry" },
                { value: "Scalable Growth", desc: "Systems that grow with your organization without rebuilds" },
              ].map((item) => (
                <div key={item.value} className="p-5 rounded-xl bg-white border border-gray-100 shadow-sm">
                  <h4 className="text-sm font-bold text-navy-900 mb-2">{item.value}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== PROCESS ===== */}
      <section className="section-padding bg-white">
        <div className="max-w-5xl mx-auto container-padding text-center">
          <span className="inline-block mb-3 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyber-500/10 text-cyber-600 border border-cyber-500/20">
            Our Process
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-10">
            From Concept to Production
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Discovery", desc: "We analyze your requirements, workflows, and objectives to define the project scope." },
              { step: "02", title: "Design & Architecture", desc: "UI/UX design, database architecture, and technical planning before a single line of code." },
              { step: "03", title: "Development & Testing", desc: "Agile development with regular demos, quality assurance, and iterative refinement." },
              { step: "04", title: "Launch & Support", desc: "Production deployment, training, documentation, and ongoing maintenance support." },
            ].map((item) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative p-6 rounded-2xl bg-gray-50 border border-gray-100"
              >
                <span className="text-4xl font-black text-gray-100">{item.step}</span>
                <h4 className="text-base font-bold text-navy-900 mt-2 mb-2">{item.title}</h4>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BOTTOM CTA ===== */}
      <section className="py-20 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute top-10 right-10 w-72 h-72 bg-cyber-500/10 rounded-full blur-[100px]" />
        <div className="relative max-w-4xl mx-auto container-padding text-center">
          <Rocket className="w-14 h-14 text-cyber-400 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Build Something Remarkable?
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Whether you need a website, a management system, a customer portal, or a custom application —
            NIFTECH delivers production-ready digital products that drive real business value.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/consultation">
              <Button variant="primary" size="xl">
                Start Your Project <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/services">
              <Button variant="outlineLight" size="xl">
                Browse All Services
              </Button>
            </Link>
          </div>
          <p className="mt-6 text-sm text-gray-400">
            Free consultation · No obligation · Custom proposal within 48 hours
          </p>
        </div>
      </section>
    </>
  );
}
