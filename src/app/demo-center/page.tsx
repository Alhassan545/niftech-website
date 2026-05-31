"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Monitor, ArrowRight, Play, Shield, Sparkles, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { demos } from "@/data/demos";
import { getIcon } from "@/components/ui/icon-map";

export default function DemoCenterPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-cyber-300 mb-6">
              <Monitor className="w-4 h-4" /> Interactive Demo Center
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              See What We Build{" "}
              <span className="gradient-text">Before You Commit</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300 max-w-2xl">
              Explore live interactive demos of the systems NIFTECH builds for organizations. From school management to business dashboards — experience the quality first-hand.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link href="#demos">
                <Button variant="primary" size="lg">
                  <Play className="mr-2 w-5 h-5" /> Browse Demos
                </Button>
              </Link>
              <Link href="/request-demo">
                <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10">
                  Request Custom Demo
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Notice Strip */}
      <section className="bg-navy-950 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-start sm:items-center gap-3 text-sm">
            <Info className="w-5 h-5 text-cyber-400 shrink-0 mt-0.5 sm:mt-0" />
            <p className="text-gray-300">
              <strong className="text-white">These are interactive preview demos.</strong>{" "}
              Each system is fully customizable for your organization. All data shown is sample data for demonstration purposes only.
            </p>
          </div>
        </div>
      </section>

      {/* Demo Grid */}
      <section id="demos" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeading
            label="Available Demos"
            title="Explore Our System Demos"
            description="Click on any demo to explore its interface, features, and capabilities. Each system represents a real solution NIFTECH delivers to organizations."
            centered
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-12">
            {demos.map((demo, i) => {
              const DIcon = getIcon(demo.icon);
              return (
                <motion.div
                  key={demo.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link href={`/demo-center/${demo.slug}`}>
                    <div className="enterprise-card group h-full overflow-hidden">
                      <div className={`h-40 bg-gradient-to-br ${demo.color} relative flex flex-col items-center justify-center overflow-hidden`}>
                        <div className="absolute inset-0 grid-bg opacity-15" />
                        <DIcon className="w-10 h-10 text-white/90 relative z-10 mb-2" />
                        <span className="relative z-10 text-sm font-bold text-white">NIFTECH {demo.name}</span>
                        <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                          <span className="text-[10px] font-medium text-white">Live Demo</span>
                        </div>
                      </div>
                      <div className="p-5">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-gray-50 text-gray-500 border border-gray-100">{demo.category}</span>
                        </div>
                        <p className="text-xs text-gray-500 leading-relaxed line-clamp-2 mb-4">{demo.description}</p>
                        <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                          <span className="text-[11px] text-gray-400">{demo.features?.length || 6}+ modules</span>
                          <span className="flex items-center gap-1 text-xs font-semibold text-cyber-600 group-hover:gap-1.5 transition-all">
                            <Play className="w-3.5 h-3.5" /> Launch
                            <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-5xl mx-auto container-padding">
          <SectionHeading label="How It Works" title="From Demo to Delivery" centered />
          <div className="grid sm:grid-cols-3 gap-8 mt-10">
            {[
              { step: "01", title: "Explore Demos", desc: "Browse our interactive system demos to understand what we build and how it works." },
              { step: "02", title: "Request Customization", desc: "Tell us your requirements. We customize the system to match your organization's needs." },
              { step: "03", title: "Get Your System", desc: "We deliver a fully customized, production-ready system deployed and supported for you." },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyber-500 to-blue-600 text-white font-bold text-lg flex items-center justify-center mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold text-navy-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 gradient-bg-navy relative overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-4xl mx-auto container-padding text-center">
          <Sparkles className="w-10 h-10 text-cyber-400 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white mb-4">Need a Custom System?</h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Every demo you see can be customized, extended, and deployed specifically for your organization. We build systems that work for you.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/consultation">
              <Button variant="primary" size="xl">Book Consultation <ArrowRight className="ml-2 w-5 h-5" /></Button>
            </Link>
            <Link href="/request-demo">
              <Button variant="outlineLight" size="xl">Request a Demo</Button>
            </Link>
            <Link href="/solutions">
              <Button variant="outlineLight" size="xl">View Solution Packages</Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
