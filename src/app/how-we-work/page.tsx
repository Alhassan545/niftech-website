"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  MessageSquare,
  Search,
  BarChart3,
  FileText,
  Handshake,
  Wrench,
  TestTube2,
  Gift,
  Headphones,
  TrendingUp,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { CTAStrip } from "@/components/sections/cta-strip";

const fullProcess = [
  {
    step: 1,
    title: "Consultation",
    description: "We start with a free, no-obligation conversation to understand your organization, your challenges, and your goals. This is where we listen carefully.",
    icon: MessageSquare,
    color: "from-cyan-500 to-blue-600",
  },
  {
    step: 2,
    title: "Discovery",
    description: "We conduct a thorough discovery of your technology environment, business processes, team structure, and existing infrastructure to build a complete picture.",
    icon: Search,
    color: "from-blue-500 to-indigo-600",
  },
  {
    step: 3,
    title: "Analysis",
    description: "Our team performs detailed analysis — vulnerability assessments, gap analysis, risk scoring, and technology landscape mapping — to identify opportunities and risks.",
    icon: BarChart3,
    color: "from-indigo-500 to-violet-600",
  },
  {
    step: 4,
    title: "Proposal",
    description: "We present a clear, transparent proposal with detailed scope, timeline, pricing, and expected outcomes. No hidden costs, no surprises.",
    icon: FileText,
    color: "from-violet-500 to-purple-600",
  },
  {
    step: 5,
    title: "Agreement",
    description: "Once you approve the proposal, we formalize the engagement with clear terms, milestones, and communication protocols to ensure alignment throughout.",
    icon: Handshake,
    color: "from-purple-500 to-fuchsia-600",
  },
  {
    step: 6,
    title: "Design, Build & Implementation",
    description: "Our engineers design and build your solution — whether it's security controls, infrastructure, a web application, or a management system. Quality at every step.",
    icon: Wrench,
    color: "from-fuchsia-500 to-pink-600",
  },
  {
    step: 7,
    title: "Testing & Review",
    description: "Rigorous testing, quality assurance, and client review cycles ensure everything works perfectly before going live. We don't cut corners.",
    icon: TestTube2,
    color: "from-pink-500 to-rose-600",
  },
  {
    step: 8,
    title: "Handover",
    description: "We deliver the final product with comprehensive documentation, training for your team, and knowledge transfer to ensure you're fully equipped to operate confidently.",
    icon: Gift,
    color: "from-rose-500 to-red-600",
  },
  {
    step: 9,
    title: "Support & Maintenance",
    description: "Post-delivery, we provide ongoing technical support, monitoring, maintenance, and updates to keep your systems secure, stable, and performing at their best.",
    icon: Headphones,
    color: "from-orange-500 to-amber-600",
  },
  {
    step: 10,
    title: "Continuous Improvement",
    description: "We continuously review, refine, and improve based on emerging threats, changing needs, and new opportunities. Your security posture grows with your business.",
    icon: TrendingUp,
    color: "from-emerald-500 to-teal-600",
  },
];

export default function HowWeWorkPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-cyber-300 mb-6">
              <Users className="w-4 h-4" /> Our Process
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              How We <span className="gradient-text">Work</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300 max-w-2xl">
              A proven 10-step process that ensures every engagement is delivered with professionalism, transparency, and technical excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Full Timeline */}
      <section className="section-padding bg-white">
        <div className="max-w-5xl mx-auto container-padding">
          <SectionHeading
            label="10-Step Process"
            title="From Consultation to Continuous Improvement"
            description="Every NIFTECH engagement follows this structured workflow, ensuring quality, clarity, and results at every stage."
          />

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 via-violet-500 to-emerald-400 md:-translate-x-px" />

            {fullProcess.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`relative flex items-start gap-8 mb-12 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="hidden md:block flex-1" />

                {/* Timeline node */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg`}>
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                </div>

                {/* Card */}
                <div className="flex-1 ml-20 md:ml-0 p-6 md:p-8 rounded-2xl bg-white border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-navy-100 text-navy-700 text-xs font-bold">
                      {String(item.step).padStart(2, "0")}
                    </span>
                    <h3 className="text-xl font-bold text-navy-900">{item.title}</h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 gradient-bg-navy relative overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-4xl mx-auto container-padding text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Start the Process?
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Your first consultation is free. Let&apos;s discuss how NIFTECH can help your organization.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/consultation">
                <Button variant="primary" size="xl">
                  Book Free Consultation <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/request-demo">
                <Button variant="outlineLight" size="xl">
                  Request a Demo
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <CTAStrip variant="emergency" />
    </>
  );
}
