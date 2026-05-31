"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Rocket, ArrowRight, Shield, Monitor, Cloud, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const projectTypes = [
  { icon: Shield, label: "Cybersecurity Audit", href: "/consultation" },
  { icon: Monitor, label: "Website / Web App", href: "/request-demo" },
  { icon: Cloud, label: "Cloud Migration", href: "/consultation" },
  { icon: Users, label: "IT Support Setup", href: "/consultation" },
];

export function StartYourProject() {
  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950">
      <div className="absolute inset-0 grid-bg opacity-40" />
      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-cyber-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — messaging */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyber-500/10 border border-cyber-500/20 text-sm text-cyber-300 mb-6">
              <Rocket className="w-4 h-4" /> Start Today
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              Ready to Start{" "}
              <span className="gradient-text">Your Project?</span>
            </h2>
            <p className="text-lg text-gray-300 leading-relaxed mb-8 max-w-lg">
              Whether you need a security assessment, custom software, cloud migration, or full IT support — we&apos;re here to deliver results. Book a free consultation and let&apos;s build something extraordinary.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/consultation">
                <Button variant="primary" size="xl">
                  Book Free Consultation
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/request-demo">
                <Button variant="outlineLight" size="xl">
                  Request a Demo
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Right — project type cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {projectTypes.map((type, i) => (
              <motion.div
                key={type.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.08 }}
              >
                <Link
                  href={type.href}
                  className="block p-6 rounded-2xl bg-white/[0.04] backdrop-blur-sm border border-white/[0.08] hover:bg-white/[0.08] hover:border-cyber-500/30 transition-all duration-300 group"
                >
                  <type.icon className="w-8 h-8 text-cyber-400 mb-3 group-hover:text-cyber-300 transition-colors" />
                  <p className="text-sm font-semibold text-white group-hover:text-cyber-100 transition-colors">{type.label}</p>
                  <p className="text-xs text-gray-400 mt-1">Get started →</p>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
