"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Brain,
  Cpu,
  Globe,
  Lightbulb,
  Rocket,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const highlights = [
  { icon: Brain, label: "AI-Driven Security", desc: "Machine learning for real-time threat detection" },
  { icon: Globe, label: "Offline-First Systems", desc: "Resilient tech for low-connectivity environments" },
  { icon: Cpu, label: "Automated Assessments", desc: "Vulnerability scanning built for Africa" },
  { icon: Rocket, label: "Product Pipeline", desc: "ThreatRadar, SecureMail, and more" },
];

export function LabsPreview() {
  return (
    <section className="section-padding bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-500/8 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyber-500/8 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto container-padding">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/15 border border-violet-500/30 text-sm text-violet-300 mb-6">
              <Lightbulb className="w-4 h-4" /> Innovation Hub
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              NIFTECH{" "}
              <span className="bg-gradient-to-r from-violet-400 to-cyber-400 bg-clip-text text-transparent">
                Labs
              </span>
            </h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              Our research and development arm is building the next generation of cybersecurity tools,
              digital platforms, and technology solutions designed specifically for the African context.
              From AI-driven threat detection to offline-first systems for rural institutions — we&apos;re
              innovating where it matters most.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/innovation-lab">
                <Button variant="primary" size="lg">
                  Explore NIFTECH Labs <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link href="/request-demo">
                <Button variant="outlineLight" size="lg">
                  Request a Demo
                </Button>
              </Link>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-5 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all"
              >
                <item.icon className="w-7 h-7 text-violet-400 mb-3" />
                <h3 className="text-sm font-bold text-white mb-1">{item.label}</h3>
                <p className="text-xs text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
