"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Server, Cloud, Shield, Database, Network, Cpu, ArrowRight, Building2, CheckCircle2, ChevronDown, Settings, Zap } from "lucide-react";

interface InfraPillar {
  icon: React.ElementType;
  title: string;
  desc: string;
  link: string;
  details: { overview: string; capabilities: string[]; benefits: string[] };
}

const pillars: InfraPillar[] = [
  {
    icon: Cloud, title: "Cloud Infrastructure", desc: "Public, private, and hybrid cloud deployments with auto-scaling and global availability.", link: "/cloud-services",
    details: {
      overview: "NIFTECH designs, deploys, and manages cloud infrastructure across all major providers — AWS, Microsoft Azure, and Google Cloud Platform. Whether you need a public cloud for rapid scalability, a private cloud for data sovereignty and compliance, or a hybrid approach that combines both, our certified cloud architects build solutions tailored to your workloads. We handle everything from initial cloud strategy and architecture design through migration, optimization, and ongoing management. Every deployment includes infrastructure-as-code (Terraform/Pulumi), automated CI/CD pipelines, monitoring and alerting, and cost optimization to ensure you get maximum value from your cloud investment.",
      capabilities: ["Multi-cloud architecture across AWS, Azure, and Google Cloud Platform", "Private cloud deployments on VMware, OpenStack, or Proxmox", "Hybrid cloud with secure connectivity between on-premise and cloud environments", "Auto-scaling infrastructure that grows and shrinks with your traffic", "Infrastructure-as-Code (IaC) with Terraform for repeatable, version-controlled deployments", "Container orchestration with Kubernetes for microservice architectures", "Cloud migration — assessment, planning, and zero-downtime workload migration", "Cloud cost optimization — right-sizing, reserved instances, and spot instance strategies"],
      benefits: ["Scale instantly to handle any workload without upfront hardware investment", "Achieve 99.99% uptime with multi-region, redundant deployments", "Reduce infrastructure costs by 30-50% through optimization", "Deploy new environments in minutes instead of weeks", "Meet data sovereignty requirements with regional cloud deployments"],
    },
  },
  {
    icon: Server, title: "Hosting Solutions", desc: "Enterprise hosting from shared to dedicated servers with guaranteed uptime.", link: "/hosting",
    details: {
      overview: "NIFTECH's hosting infrastructure provides reliable, fast, and secure web hosting for businesses of all sizes. From shared hosting for small websites to dedicated servers for high-traffic applications, our hosting stack is built on NVMe SSD storage, LiteSpeed web servers, and a global CDN for maximum performance. Every plan includes free SSL certificates, daily backups, DDoS protection, and 24/7 expert support. For enterprises requiring custom infrastructure, we offer managed hosting with dedicated resources, load balancing, and SLA guarantees that ensure your applications are always available.",
      capabilities: ["Shared hosting with LiteSpeed and NVMe SSD for fast, affordable websites", "VPS hosting with dedicated CPU, RAM, and root access for full control", "Dedicated servers with custom hardware configurations and full management", "Managed WordPress hosting with automatic updates and staging environments", "Load-balanced hosting distributing traffic across multiple servers", "Geo-distributed hosting serving content from the nearest data center", "Application-specific hosting for Node.js, Python, PHP, and Java", "Custom hosting architecture for high-traffic, mission-critical applications"],
      benefits: ["99.99% uptime guaranteed with SLA-backed service credits", "10x faster loading with NVMe SSD and LiteSpeed server optimization", "Zero risk migration — our team handles everything with no downtime", "Scale from a single website to enterprise infrastructure without switching providers", "24/7 expert support from certified system administrators"],
    },
  },
  {
    icon: Shield, title: "Security Infrastructure", desc: "Zero-trust architecture, firewalls, intrusion detection, and compliance frameworks.", link: "/divisions/niftech-secure",
    details: {
      overview: "Security is not an add-on — it's a foundational layer of every infrastructure we build. NIFTECH's Security Infrastructure services implement defense-in-depth strategies that protect your organization at every level: network perimeter (firewalls, IDS/IPS, DDoS protection), endpoint (EDR, patch management), application (WAF, code scanning), data (encryption, DLP, backup), and identity (MFA, SSO, zero-trust). We design security architectures that comply with international standards (ISO 27001, SOC 2, PCI-DSS, GDPR) and provide continuous monitoring through our Security Operations Center (SOC).",
      capabilities: ["Next-generation firewall deployment and management (Fortinet, Palo Alto)", "Intrusion Detection/Prevention Systems (IDS/IPS) with custom rule sets", "Zero-trust network architecture — verify every user and device", "Web Application Firewall (WAF) protecting against OWASP Top 10 attacks", "DDoS protection — volumetric, protocol, and application-layer mitigation", "SIEM deployment — centralized security event logging and correlation", "Endpoint Detection and Response (EDR) across all devices", "Compliance framework implementation — ISO 27001, SOC 2, PCI-DSS"],
      benefits: ["Protect against the full spectrum of cyber threats with layered defense", "Meet compliance requirements for your industry and regulations", "24/7 monitoring detects and responds to threats in real-time", "Reduce risk of data breaches and associated financial/reputational costs", "Zero-trust architecture ensures security even with remote workforces"],
    },
  },
  {
    icon: Database, title: "Data Infrastructure", desc: "Databases, data warehouses, analytics pipelines, and intelligent storage solutions.", link: "/cloud-services",
    details: {
      overview: "Data is the foundation of modern business intelligence. NIFTECH builds data infrastructure that enables you to store, process, analyze, and act on your data effectively. We deploy and manage relational databases (PostgreSQL, MySQL, SQL Server), NoSQL databases (MongoDB, Redis, DynamoDB), data warehouses (Snowflake, BigQuery, Redshift), and real-time data pipelines (Apache Kafka, Apache Spark). Our data architects design schemas and pipelines optimized for your specific query patterns, ensuring fast performance and cost efficiency. Every data deployment includes automated backups, encryption at rest and in transit, and disaster recovery procedures.",
      capabilities: ["Relational database deployment and optimization (PostgreSQL, MySQL, SQL Server)", "NoSQL databases for high-throughput, flexible-schema workloads (MongoDB, Redis)", "Data warehouse design for analytics and business intelligence (Snowflake, BigQuery)", "Real-time data pipelines with Apache Kafka and stream processing", "ETL/ELT pipelines for data integration from multiple sources", "Database replication and clustering for high availability", "Data backup and disaster recovery with automated testing", "Data governance — access control, audit trails, and compliance"],
      benefits: ["Turn raw data into actionable business intelligence", "Handle millions of transactions per second with optimized databases", "Ensure zero data loss with automated backups and replication", "Enable real-time analytics and dashboards for decision-making", "Comply with data protection regulations with encryption and access controls"],
    },
  },
  {
    icon: Network, title: "Network Architecture", desc: "Enterprise networking, SD-WAN, VPN, load balancing, and traffic management.", link: "/managed-it",
    details: {
      overview: "A well-designed network is the backbone of your IT infrastructure. NIFTECH's network architecture services cover everything from LAN/WAN design for office environments to SD-WAN for multi-site connectivity, VPN for secure remote access, load balancing for application availability, and traffic management for optimal performance. We design networks that are resilient, secure, and performant — with redundant paths, automatic failover, and quality-of-service (QoS) policies that prioritize business-critical traffic. Our network engineers are certified in Cisco, Juniper, Fortinet, and open-source networking solutions.",
      capabilities: ["Enterprise LAN/WAN design with structured cabling and switching", "SD-WAN deployment for optimized multi-site and branch connectivity", "VPN solutions — site-to-site and remote access with MFA", "Load balancing for web applications and API services (HAProxy, NGINX, F5)", "DNS architecture — Anycast, DNSSEC, GeoDNS, and failover", "Wi-Fi design — survey, deployment, and management for office environments", "Network segmentation and micro-segmentation for security isolation", "Network monitoring with real-time traffic analysis and alerting"],
      benefits: ["Reliable connectivity across all office locations and remote workers", "Optimize bandwidth usage with intelligent traffic routing", "Eliminate single points of failure with redundant network paths", "Secure all network traffic with encryption and segmentation", "Full visibility into network performance and issues"],
    },
  },
  {
    icon: Cpu, title: "Compute Resources", desc: "Virtual machines, containers, serverless functions, and GPU compute for AI workloads.", link: "/cloud-services",
    details: {
      overview: "NIFTECH provides flexible compute resources to match any workload — from traditional virtual machines for legacy applications to containers for microservice architectures, serverless functions for event-driven processing, and GPU compute for machine learning and AI training. We help you choose the right compute model for each workload, optimize resource allocation to minimize costs, and implement auto-scaling policies that ensure performance under any load. Our compute infrastructure is designed for maximum flexibility, allowing you to run the right workload on the right platform at the right cost.",
      capabilities: ["Virtual machine provisioning across major cloud providers", "Container platforms — Docker and Kubernetes deployment and management", "Serverless computing — AWS Lambda, Azure Functions, Cloudflare Workers", "GPU compute for AI/ML model training and inference", "Bare-metal servers for performance-sensitive workloads", "Auto-scaling policies based on CPU, memory, requests, or custom metrics", "Spot/preemptible instance strategies for cost savings on batch workloads", "Compute cost optimization — right-sizing, scheduling, and reserved capacity"],
      benefits: ["Run any workload — from legacy apps to cutting-edge AI models", "Pay only for compute you actually use with auto-scaling and serverless", "Achieve millisecond response times with optimized compute resources", "Reduce compute costs by 40-60% through right-sizing and spot instances", "Deploy new compute resources in seconds with infrastructure-as-code"],
    },
  },
];

const transformSteps = [
  { step: "01", title: "Assessment", desc: "We audit your current infrastructure, identify gaps, and define your digital transformation roadmap." },
  { step: "02", title: "Architecture", desc: "Our architects design a modern, scalable infrastructure tailored to your business needs." },
  { step: "03", title: "Migration", desc: "Systematic migration of workloads with zero downtime, full data integrity, and testing at every stage." },
  { step: "04", title: "Optimization", desc: "Continuous performance monitoring, cost optimization, and security hardening post-migration." },
];

export default function InfrastructurePage() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-gold-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyber-500 rounded-full blur-[150px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/10 border border-gold-500/20 mb-6">
              <Building2 className="w-4 h-4 text-gold-400" />
              <span className="text-sm font-medium text-gold-300">Digital Infrastructure</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-cyber-400">Infrastructure</span> That Powers Growth
            </h1>
            <p className="text-lg text-gray-300 mb-4">
              End-to-end digital infrastructure services — from cloud and hosting to security and networking. We build the technology foundation that enables African businesses to scale globally.
            </p>
            <p className="text-sm text-gold-200/60 mb-8">Click any pillar below for comprehensive details.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/consultation" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-gold-500 to-amber-500 text-navy-900 font-semibold shadow-lg hover:shadow-xl transition-all">
                Start Transformation <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/hosting" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-white font-medium hover:bg-white/5 transition-all">
                View Hosting Plans
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Infrastructure Pillars</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Six foundational pillars forming a complete ecosystem. Click any pillar for details.</p>
          </div>
          <div className="space-y-4">
            {pillars.map((p, i) => {
              const isOpen = expanded === p.title;
              return (
                <motion.div key={p.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className={`rounded-2xl border transition-all duration-300 ${isOpen ? "border-gold-300 shadow-xl shadow-gold-100/50" : "border-gray-100 hover:border-gold-200 hover:shadow-lg"}`}>
                  <button onClick={() => setExpanded(isOpen ? null : p.title)} className="w-full flex items-center gap-4 p-6 text-left cursor-pointer">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${isOpen ? "bg-gold-500" : "bg-gradient-to-br from-gold-50 to-amber-50"}`}>
                      <p.icon className={`w-6 h-6 ${isOpen ? "text-white" : "text-gold-600"}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-navy-900 text-lg">{p.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{p.desc}</p>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-gold-500" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }} className="overflow-hidden">
                        <div className="px-6 pb-8 border-t border-gray-100">
                          <div className="mt-6 mb-8">
                            <h4 className="text-sm font-bold uppercase tracking-wider text-gold-600 mb-3">Overview</h4>
                            <p className="text-gray-700 leading-relaxed">{p.details.overview}</p>
                          </div>
                          <div className="grid md:grid-cols-2 gap-8">
                            <div>
                              <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-4 flex items-center gap-2"><Settings className="w-4 h-4 text-gold-500" /> Capabilities</h4>
                              <ul className="space-y-2.5">{p.details.capabilities.map((c) => (<li key={c} className="flex items-start gap-2.5 text-sm text-gray-700"><CheckCircle2 className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />{c}</li>))}</ul>
                            </div>
                            <div>
                              <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-4 flex items-center gap-2"><Zap className="w-4 h-4 text-amber-500" /> Key Benefits</h4>
                              <ul className="space-y-2.5">{p.details.benefits.map((b) => (<li key={b} className="flex items-start gap-2.5 text-sm text-gray-700"><CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />{b}</li>))}</ul>
                            </div>
                          </div>
                          <div className="mt-6 flex flex-wrap gap-3">
                            <Link href="/consultation" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold-500 text-navy-900 text-sm font-semibold hover:bg-gold-600 transition-all">Discuss {p.title} <ArrowRight className="w-4 h-4" /></Link>
                            <Link href={p.link} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-all">Learn More</Link>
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

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Digital Transformation Process</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">A proven methodology to modernize your technology infrastructure.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {transformSteps.map((item, i) => (
              <motion.div key={item.step} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="relative text-center">
                <div className="text-5xl font-bold text-gold-200 mb-4">{item.step}</div>
                <h3 className="text-lg font-bold text-navy-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Global Infrastructure Vision</h2>
              <p className="text-gray-300 mb-6">
                NIFTECH is building the digital infrastructure backbone for Africa. Our vision is to provide world-class technology infrastructure that enables businesses, governments, and institutions to operate at global standards.
              </p>
              <div className="space-y-3">
                {["Data centers optimized for African markets", "Low-latency connectivity across the continent", "Locally compliant with global standards", "Enabling the next billion users online"].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-gold-400" />
                    <span className="text-gray-300 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Countries", value: "6+" },
                { label: "Clients Served", value: "200+" },
                { label: "Uptime", value: "99.99%" },
                { label: "Support", value: "24/7" },
              ].map((stat) => (
                <div key={stat.label} className="bg-white/5 rounded-xl p-6 text-center border border-white/10">
                  <p className="text-3xl font-bold text-gold-400">{stat.value}</p>
                  <p className="text-xs text-gray-400 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-gold-600 to-navy-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Modernize Your Infrastructure?</h2>
          <p className="text-gold-100 mb-8">Get a free infrastructure assessment and transformation roadmap.</p>
          <Link href="/consultation" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-navy-900 font-bold hover:bg-gray-100 transition-all shadow-xl">Book Infrastructure Assessment <ArrowRight className="w-5 h-5" /></Link>
        </div>
      </section>
    </div>
  );
}
