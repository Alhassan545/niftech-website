"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ShieldCheck, ArrowRight, FileText, Rocket, Users, Heart, Globe,
  Lock, CheckCircle2, Star, Target, Handshake, Award
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";

const pillars = [
  {
    icon: Lock,
    title: "Security-First Thinking",
    description: "Every solution we build, every system we deploy, and every service we deliver begins with security. It's not an add-on — it's foundational to everything we do.",
  },
  {
    icon: FileText,
    title: "Corporate-Grade Documentation",
    description: "Professional reports, structured assessments, clear proposals, and documented deliverables. Our work is traceable, auditable, and accountable.",
  },
  {
    icon: Target,
    title: "Structured Delivery",
    description: "We follow proven project management methodologies with clear milestones, timelines, and communication — so you always know where your project stands.",
  },
  {
    icon: Rocket,
    title: "Scalable Digital Solutions",
    description: "From a single landing page to enterprise management systems, our solutions are built to grow with your organization without requiring costly rebuilds.",
  },
  {
    icon: Users,
    title: "Industry-Focused Approach",
    description: "We don't offer one-size-fits-all. Our solutions are tailored for SMEs, schools, NGOs, clinics, government offices, and correctional institutions.",
  },
  {
    icon: Globe,
    title: "Local Understanding, Global Quality",
    description: "Headquartered in Sierra Leone with a global-standard approach. We understand the local landscape while delivering international-quality solutions.",
  },
];

const commitments = [
  "Confidential handling of all client data and systems",
  "Transparent pricing with no hidden fees",
  "Professional communication at every stage",
  "Responsive support with clear SLAs",
  "Quality assurance on every deliverable",
  "Long-term partnership mindset, not transactional relationships",
  "Continuous improvement and innovation",
  "Compliance-minded operations and advice",
];

const processSteps = [
  { step: "01", title: "Discovery", desc: "We listen, understand your challenges, and assess your current state." },
  { step: "02", title: "Strategy", desc: "We design a tailored plan with clear objectives, timelines, and deliverables." },
  { step: "03", title: "Implementation", desc: "We build, deploy, and configure with precision and professional standards." },
  { step: "04", title: "Support", desc: "We provide ongoing support, training, and optimization to ensure lasting success." },
];

export default function WhyNiftechPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-cyber-300 mb-6">
              <Award className="w-4 h-4" /> Why Choose Us
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              Why Organizations{" "}
              <span className="gradient-text">Trust NIFTECH</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300 max-w-2xl">
              In a world where digital threats are constant and technology decisions matter, organizations choose NIFTECH because we deliver security, quality, and innovation they can depend on.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link href="/consultation">
                <Button variant="primary" size="lg">Book Consultation <ArrowRight className="ml-2 w-5 h-5" /></Button>
              </Link>
              <Link href="/services">
                <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10">Explore Services</Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeading label="Our Pillars" title="What Sets NIFTECH Apart" centered />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {pillars.map((pillar, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="bg-gray-50 rounded-xl p-6 hover:bg-white hover:shadow-lg hover:border-gray-200 border border-transparent transition-all">
                <pillar.icon className="w-10 h-10 text-cyber-600 mb-4" />
                <h3 className="text-lg font-bold text-navy-900 mb-2">{pillar.title}</h3>
                <p className="text-sm text-gray-600">{pillar.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-5xl mx-auto container-padding">
          <SectionHeading label="Our Process" title="How We Work" centered />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
            {processSteps.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyber-500 to-blue-600 text-white font-bold text-lg flex items-center justify-center mx-auto mb-4">{item.step}</div>
                <h3 className="text-base font-bold text-navy-900 mb-1">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitments */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto container-padding">
          <SectionHeading label="Our Commitments" title="What You Can Expect" centered />
          <div className="grid sm:grid-cols-2 gap-3 mt-10">
            {commitments.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50">
                <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                <p className="text-sm text-gray-700">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 gradient-bg-navy relative overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-4xl mx-auto container-padding text-center">
          <Handshake className="w-10 h-10 text-cyber-400 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Partner With NIFTECH?</h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Join the growing number of organizations that trust NIFTECH for their cybersecurity, IT, and digital transformation needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/consultation"><Button variant="primary" size="xl">Book Consultation <ArrowRight className="ml-2 w-5 h-5" /></Button></Link>
            <Link href="/demo-center"><Button variant="outlineLight" size="xl">Explore Demos</Button></Link>
          </div>
        </div>
      </section>
    </>
  );
}
