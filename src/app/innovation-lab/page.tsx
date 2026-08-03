"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Lightbulb, ArrowRight, Cpu, Brain, Globe, Microscope, Rocket, Shield, Sparkles, Zap, ChevronDown, Database, Code2, Monitor, Server } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";

const labSections = [
  {
    icon: Shield,
    title: "Cybersecurity Research",
    status: "Active Research",
    summary: "Advancing threat detection, zero-trust architecture, and security frameworks for African organizations.",
    content: "NIFTECH Labs is actively researching next-generation cybersecurity solutions designed for the unique challenges faced by organizations across Africa. Our cybersecurity research division focuses on developing simplified zero-trust security frameworks that small and medium enterprises can implement without enterprise-level budgets. We are exploring advanced threat detection methodologies that combine signature-based analysis with behavioral monitoring to identify both known and unknown threats in real time. Our team is also building localized threat intelligence databases focused specifically on cyber threats targeting West African organizations, government institutions, and critical digital infrastructure. This research extends to creating automated vulnerability scanning and assessment tools tailored to the regulatory and technical landscape of the region. We believe that world-class cybersecurity should be accessible to every organization, regardless of size or budget, and our research is driving us toward that goal.",
  },
  {
    icon: Brain,
    title: "AI & Automation",
    status: "In Development",
    summary: "Machine learning models for anomaly detection, automated security audits, and intelligent monitoring.",
    content: "Our AI and Automation research lab is pioneering the use of artificial intelligence and machine learning in cybersecurity and IT operations specifically tailored for the African context. We are developing machine learning models for real-time anomaly detection that can identify suspicious network behavior, unauthorized access attempts, and data exfiltration patterns before they escalate into full-scale breaches. The lab is also creating AI-powered automated security audit tools that can scan entire IT environments, generate comprehensive risk reports, and recommend prioritized remediation actions — all without requiring expensive external consultants. Beyond security, we are exploring intelligent automation for routine IT operations including automated backup verification, system health monitoring, patch management, and compliance checking. Our goal is to enable organizations to maintain enterprise-grade security and operational efficiency even with limited technical staff, using AI as a force multiplier for small IT teams across Sierra Leone and beyond.",
  },
  {
    icon: Globe,
    title: "Cloud Computing",
    status: "Prototype",
    summary: "Secure cloud platforms, hybrid deployments, and offline-first systems for low-connectivity environments.",
    content: "NIFTECH Labs is building innovative cloud computing solutions that address the connectivity and infrastructure challenges unique to Sierra Leone and much of sub-Saharan Africa. Our flagship cloud research project, NIFTECH EduCloud, is a secure cloud platform designed specifically for schools and educational institutions that need reliable access to digital resources even in areas with intermittent internet connectivity. We are developing hybrid cloud architectures that seamlessly synchronize data between local on-premises servers and cloud infrastructure, ensuring that organizations never lose access to critical systems. Our offline-first digital systems research focuses on building resilient applications that work fully offline and sync intelligently when connectivity is restored — critical for clinics, schools, and government offices in rural Sierra Leone. We are also exploring cost-effective cloud hosting solutions using regional data centers and optimized content delivery networks to reduce latency and improve performance for African users, making enterprise cloud computing accessible and affordable.",
  },
  {
    icon: Rocket,
    title: "Digital Transformation",
    status: "Active",
    summary: "Modernizing institutional workflows, digital identity solutions, and government technology systems.",
    content: "The Digital Transformation division of NIFTECH Labs is dedicated to helping organizations across Africa modernize their operations through strategic technology adoption. We are researching and developing digital identity and access management solutions for institutional use — from student portals and employee management systems to government citizen services platforms — all built with privacy-first design principles. Our team is creating frameworks for digitizing paper-based workflows in government ministries, healthcare facilities, and educational institutions, reducing inefficiency and improving service delivery. We are exploring secure digital signature and document verification systems that can replace manual processes while maintaining legal compliance. The lab is also developing comprehensive digital transformation roadmaps tailored for African SMEs, complete with phased implementation guides, cost-benefit analyses, and change management strategies. Our vision is to empower organizations to embrace digital transformation confidently, with security and sustainability built into every step of the journey.",
  },
  {
    icon: Database,
    title: "Data Systems",
    status: "In Development",
    summary: "Enterprise data management, analytics platforms, and secure database architectures.",
    content: "NIFTECH Labs is developing advanced data systems and analytics platforms designed to help organizations harness the power of their data while maintaining the highest standards of security and compliance. Our research covers secure database architecture design for sensitive environments including healthcare, government, and financial services, where data integrity and confidentiality are paramount. We are building custom data analytics dashboards that provide real-time business intelligence, operational metrics, and security monitoring in a single unified interface. The lab is exploring data warehousing solutions optimized for the infrastructure constraints common in African deployments, including limited bandwidth and intermittent power supply. We are also researching data backup and disaster recovery strategies that ensure business continuity even in challenging environments. Our automated data pipeline tools enable organizations to collect, process, and analyze data from multiple sources without requiring specialized data engineering expertise, democratizing access to data-driven decision making across the continent.",
  },
  {
    icon: Code2,
    title: "Dynamic Web Development",
    status: "Active",
    summary: "Modern, responsive web applications built with cutting-edge frameworks and performance-first design.",
    content: "NIFTECH Labs is at the forefront of dynamic web development, building modern, high-performance web applications using industry-leading frameworks including Next.js, React, TypeScript, and Node.js. Our web development research focuses on creating lightning-fast, SEO-optimized websites and web applications that deliver exceptional user experiences across all devices. We are developing reusable component libraries, design systems, and starter templates specifically optimized for African businesses and institutions — from e-commerce platforms to organizational portals. The lab is also exploring Progressive Web App (PWA) technology to deliver app-like experiences through the browser, reducing the barrier to entry for users in markets where app store access may be limited. Our research extends to serverless architectures, edge computing, and content delivery optimization to ensure web applications perform well even in regions with variable internet speeds. Every web project we build prioritizes security, accessibility, and performance, ensuring organizations get world-class digital presence without compromise.",
  },
  {
    icon: Monitor,
    title: "Software Development",
    status: "Active",
    summary: "Custom business software, APIs, and enterprise applications tailored to organizational needs.",
    content: "The Software Development division of NIFTECH Labs focuses on building custom enterprise software solutions that solve real business problems for organizations across Africa. We develop full-stack applications using modern architectures — from RESTful APIs and microservices to monolithic enterprise systems — choosing the right approach based on organizational needs, scale, and budget. Our team is building reusable software frameworks for common business challenges including customer relationship management, human resources, financial reporting, and inventory control. We emphasize clean architecture, comprehensive testing, and thorough documentation to ensure every software product we deliver is maintainable, scalable, and secure. The lab is also researching low-code and no-code platforms that can empower non-technical users within organizations to build simple tools and automations, reducing dependency on developers for routine tasks. Our software development methodology integrates security at every stage — from requirements gathering through deployment — ensuring that applications are protected against common vulnerabilities from day one.",
  },
  {
    icon: Server,
    title: "System Development",
    status: "In Development",
    summary: "Integrated management systems for schools, hospitals, prisons, and government institutions.",
    content: "NIFTECH Labs is pioneering the development of comprehensive, integrated management systems designed specifically for the operational realities of African institutions. Our system development research covers full-lifecycle institutional management — from school management systems with student records, attendance tracking, and grade management, to hospital management platforms handling patient records, appointments, billing, and pharmacy operations. We are developing prison and correctional facility management systems, HR and payroll platforms, and government citizen services portals. Each system is designed with security, data integrity, and user-friendliness as core principles. The lab is researching modular system architectures that allow institutions to start with core functionality and expand as needs grow, avoiding the all-or-nothing approach that often fails in resource-constrained environments. We are also exploring interoperability standards that allow different institutional systems to exchange data securely, enabling government-wide digital ecosystems. Our systems are built to work reliably in challenging infrastructure environments, with offline capability, low-bandwidth optimization, and robust backup systems built in from the start.",
  },
];

const futureProducts = [
  { name: "NIFTECH ThreatRadar", desc: "AI-powered threat monitoring for SMEs", timeline: "2025–2026" },
  { name: "NIFTECH SecureMail", desc: "Encrypted email solution for organizations", timeline: "2025" },
  { name: "NIFTECH AutoAudit", desc: "Automated security compliance checker", timeline: "2026" },
  { name: "NIFTECH EduCloud", desc: "Secure cloud platform for schools", timeline: "2025–2026" },
];

export default function InnovationLabPage() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-cyber-300 mb-6">
              <Lightbulb className="w-4 h-4" /> NIFTECH Labs
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              Innovation That{" "}
              <span className="gradient-text">Secures the Future</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300 max-w-2xl">
              NIFTECH Labs is our internal research and innovation unit — exploring AI-driven cybersecurity, digital transformation technologies, and next-generation solutions designed for Africa and the global stage.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="section-padding bg-white">
        <div className="max-w-5xl mx-auto container-padding">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-cyber-600 mb-3 block">Our Mission</span>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">Building Tomorrow&apos;s Security Today</h2>
              <p className="text-gray-600 mb-4">
                While we deliver world-class cybersecurity and IT services to clients today, NIFTECH Labs looks ahead — researching emerging threats, developing innovative tools, and creating technology solutions rooted in the real needs of African organizations.
              </p>
              <p className="text-gray-600">
                Our goal is to bridge the gap between global cybersecurity innovation and local African realities, creating practical, deployable solutions that make a real difference.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Brain, label: "AI Research", value: "4 Projects" },
                { icon: Shield, label: "Security R&D", value: "6 Initiatives" },
                { icon: Globe, label: "Local Impact", value: "Sierra Leone First" },
                { icon: Sparkles, label: "Innovation", value: "Continuous" },
              ].map((item, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-gray-50 rounded-xl p-4 text-center">
                  <item.icon className="w-8 h-8 text-cyber-600 mx-auto mb-2" />
                  <p className="text-lg font-bold text-navy-900">{item.value}</p>
                  <p className="text-xs text-gray-500">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Research Areas */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-4xl mx-auto container-padding">
          <SectionHeading label="Research Focus" title="What We're Exploring" description="Click on each area to learn more about our research and development initiatives." centered />
          <div className="space-y-4 mt-10">
            {labSections.map((area, i) => {
              const isOpen = expanded === i;
              return (
                <motion.div
                  key={area.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className={`rounded-2xl border bg-white overflow-hidden transition-all duration-300 ${isOpen ? "border-cyber-200 shadow-lg shadow-cyber-500/5" : "border-gray-200 hover:border-gray-300"}`}
                >
                  <button
                    onClick={() => setExpanded(isOpen ? null : i)}
                    className="w-full flex items-center gap-4 p-6 text-left"
                    aria-expanded={isOpen}
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 ${isOpen ? "bg-gradient-to-br from-cyber-500 to-blue-600" : "bg-navy-50"}`}>
                      <area.icon className={`w-6 h-6 transition-colors duration-300 ${isOpen ? "text-white" : "text-navy-600"}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-lg font-bold text-navy-900">{area.title}</h3>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-cyber-50 text-cyber-700 shrink-0">{area.status}</span>
                      </div>
                      <p className="text-sm text-gray-500">{area.summary}</p>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-0">
                          <div className="pl-16 border-l-2 border-cyber-100">
                            <p className="text-sm text-gray-600 leading-relaxed">{area.content}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Future Products */}
      <section className="section-padding bg-white">
        <div className="max-w-5xl mx-auto container-padding">
          <SectionHeading label="Product Pipeline" title="What's Coming" centered />
          <div className="grid sm:grid-cols-2 gap-4 mt-10">
            {futureProducts.map((product, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex items-start gap-4 p-4 rounded-xl border border-gray-100 hover:border-gray-200 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyber-500 to-blue-600 flex items-center justify-center shrink-0">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-navy-900">{product.name}</h3>
                  <p className="text-xs text-gray-600 mb-1">{product.desc}</p>
                  <span className="text-[10px] font-medium text-cyber-600">{product.timeline}</span>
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
          <Lightbulb className="w-10 h-10 text-cyber-400 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white mb-4">Interested in Collaborating?</h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Whether you&apos;re a researcher, institution, or organization interested in digital innovation partnerships — we&apos;d love to hear from you.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/consultation">
              <Button variant="primary" size="xl">Book Consultation <ArrowRight className="ml-2 w-5 h-5" /></Button>
            </Link>
            <Link href="/request-demo">
              <Button variant="outlineLight" size="xl">Request a Demo</Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
