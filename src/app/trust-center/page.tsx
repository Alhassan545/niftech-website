"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Shield,
  Lock,
  Eye,
  Server,
  Users,
  FileCheck,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  KeyRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";

const commitments = [
  {
    icon: Lock,
    title: "Confidentiality Commitment",
    description: "All client data, project details, and business information are treated with the utmost confidentiality. We operate under strict non-disclosure principles and will never share your information without explicit authorization.",
    principles: [
      "Strict NDA enforcement on all engagements",
      "Information classified and handled based on sensitivity",
      "Zero tolerance for unauthorized data sharing",
      "Client data never used for marketing or third-party purposes",
    ],
  },
  {
    icon: Shield,
    title: "Secure Development Approach",
    description: "Every system, application, and solution we build follows security-first development principles. Security is integrated from the design phase, not added as an afterthought.",
    principles: [
      "OWASP Top 10 awareness in all development",
      "Input validation and output encoding by default",
      "Secure authentication and session management",
      "Regular code review and security testing",
    ],
  },
  {
    icon: Eye,
    title: "Security-First Mindset",
    description: "Security is not a feature — it's a foundation. Our team operates with a security-first mindset across all operations, from infrastructure management to client communications.",
    principles: [
      "Encrypted communications for all client interactions",
      "Multi-factor authentication on all systems",
      "Regular security awareness training for our team",
      "Continuous monitoring of our own infrastructure",
    ],
  },
  {
    icon: KeyRound,
    title: "Responsible Data Handling",
    description: "We handle client data responsibly and in compliance with applicable data protection regulations. Data minimization, purpose limitation, and secure storage are standard practice.",
    principles: [
      "Data collected only for stated purposes",
      "Secure storage with encryption at rest",
      "Clear data retention and deletion policies",
      "Regular audits of data handling practices",
    ],
  },
  {
    icon: Server,
    title: "Access Control & Continuity",
    description: "We implement robust access controls and business continuity measures. Only authorized personnel access client systems, and we maintain backup and recovery protocols.",
    principles: [
      "Role-based access control (RBAC) for all projects",
      "Principle of least privilege enforced",
      "Regular backup and disaster recovery planning",
      "Documented incident response procedures",
    ],
  },
  {
    icon: FileCheck,
    title: "Professional Delivery Discipline",
    description: "We are committed to delivering every project on time, within scope, and to the highest professional standards. Transparency, communication, and accountability define our delivery process.",
    principles: [
      "Clear project milestones and deliverables",
      "Regular progress updates and communication",
      "Formal change management for scope changes",
      "Post-delivery support and knowledge transfer",
    ],
  },
];

const trustPillars = [
  { icon: ShieldCheck, title: "Security", value: "Enterprise-Grade Protection" },
  { icon: Lock, title: "Privacy", value: "Confidentiality Guaranteed" },
  { icon: Users, title: "Partnership", value: "Long-Term Commitment" },
  { icon: FileCheck, title: "Quality", value: "Professional Standards" },
];

export default function TrustCenterPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-cyber-300 mb-6">
              <Shield className="w-4 h-4" /> Trust Center
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              Our Security <span className="gradient-text">Commitment</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300 max-w-2xl">
              Trust is the foundation of everything we do. Learn about our commitments to confidentiality, security, responsible data handling, and professional integrity.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Trust Pillars */}
      <section className="py-14 bg-navy-950 border-y border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {trustPillars.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="text-center p-5 rounded-xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm"
              >
                <div className="w-10 h-10 rounded-lg bg-cyber-500/10 flex items-center justify-center mx-auto mb-3">
                  <item.icon className="w-5 h-5 text-cyber-400" />
                </div>
                <p className="text-sm font-bold text-white">{item.value}</p>
                <p className="text-[11px] text-gray-500 mt-0.5">{item.title}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitments */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeading
            label="Our Commitments"
            title="How We Protect Your Trust"
            description="These commitments guide every engagement, every project, and every interaction with our clients."
          />

          <div className="grid md:grid-cols-2 gap-8">
            {commitments.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group p-6 md:p-8 rounded-2xl border border-gray-100 hover:shadow-lg hover:border-gray-200 transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-cyber-500 to-navy-600 rounded-r-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-navy-50 to-cyber-50 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-navy-700" />
                </div>
                <h3 className="text-xl font-bold text-navy-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{item.description}</p>
                <ul className="space-y-2">
                  {item.principles.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                      <span className="text-sm text-gray-700">{p}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrity Statement */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-4xl mx-auto container-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 md:p-12 rounded-2xl bg-gradient-to-br from-navy-900 to-navy-800 text-white text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-6">
              <Shield className="w-8 h-8 text-cyber-400" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Our Trust & Integrity Statement</h2>
            <div className="w-12 h-0.5 bg-cyber-500/50 mx-auto mb-6" />
            <p className="text-gray-300 leading-relaxed max-w-3xl mx-auto mb-8 text-base">
              NIFTECH Cyber Security Firm is built on a foundation of trust, integrity, and professional accountability. 
              We understand that our clients entrust us with their most sensitive digital assets and business-critical systems. 
              We honor that trust through rigorous security practices, transparent communication, ethical conduct, 
              and an unwavering commitment to delivering results that exceed expectations. Every member of our team 
              operates with the understanding that our reputation is defined by the trust our clients place in us.
            </p>
            <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-white/[0.06] border border-white/[0.08]">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                <span className="text-xs font-bold text-white">AK</span>
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-white">Engr. Alhassan Koroma</p>
                <p className="text-[11px] text-gray-400">Founder & Principal Consultant</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto container-padding text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Talk to Our Team</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Have questions about our security practices or how we protect your data? We&apos;re happy to discuss.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/consultation">
              <Button variant="primary" size="xl">
                Book Consultation <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="xl">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
