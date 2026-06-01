"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Cloud, Server, Database, Lock, Cpu, Globe, ArrowRight, CheckCircle2, ChevronDown, Shield, Zap, DollarSign, Settings, Users, BarChart3, Network, HardDrive, Key, Eye, FileCheck, Layers } from "lucide-react";

interface CloudService {
  icon: React.ElementType;
  title: string;
  desc: string;
  color: string;
  details: {
    overview: string;
    features: string[];
    benefits: string[];
    useCases: string[];
    technologies: string[];
  };
}

const services: CloudService[] = [
  {
    icon: Cloud,
    title: "Public Cloud",
    desc: "Deploy on AWS, Azure, or Google Cloud with managed infrastructure and cost optimization.",
    color: "cyan",
    details: {
      overview: "Public cloud computing allows your organization to leverage the massive infrastructure of leading cloud providers — Amazon Web Services (AWS), Microsoft Azure, and Google Cloud Platform (GCP) — without the capital expenditure of building and maintaining your own data centers. NIFTECH designs, deploys, and manages your public cloud environments with a focus on security, cost efficiency, and performance. We handle the complexity of cloud architecture so you can focus on running your business.",
      features: [
        "Cloud architecture design tailored to your workload requirements",
        "Compute instances (EC2, Azure VMs, GCE) sized for optimal performance and cost",
        "Auto-scaling groups that automatically adjust capacity based on demand",
        "Load balancing across multiple availability zones for high availability",
        "Virtual Private Cloud (VPC) configuration with proper network segmentation",
        "Infrastructure as Code (IaC) using Terraform, CloudFormation, or Pulumi",
        "Cost optimization with Reserved Instances, Savings Plans, and spot strategies",
        "Monitoring dashboards with CloudWatch, Azure Monitor, or Cloud Monitoring",
      ],
      benefits: [
        "Eliminate upfront hardware costs — pay only for what you use",
        "Scale from one server to thousands in minutes, not months",
        "Access global infrastructure with data centers across 30+ regions",
        "99.99% uptime SLA backed by world-class infrastructure",
        "Automatic security patches and hardware maintenance by the provider",
        "Built-in disaster recovery with multi-region replication options",
      ],
      useCases: [
        "Web applications and SaaS platforms requiring elastic scaling",
        "Development and testing environments that spin up and down on demand",
        "Big data analytics and machine learning model training",
        "Content delivery and media streaming at global scale",
        "Startups needing enterprise infrastructure without enterprise costs",
      ],
      technologies: ["Amazon AWS", "Microsoft Azure", "Google Cloud Platform", "Terraform", "CloudFormation", "Kubernetes (EKS/AKS/GKE)", "Docker", "Ansible"],
    },
  },
  {
    icon: Server,
    title: "Private Cloud",
    desc: "Dedicated cloud environments with enhanced security, compliance, and full control.",
    color: "blue",
    details: {
      overview: "Private cloud provides your organization with a dedicated cloud environment that is not shared with other tenants. This offers the agility and scalability of cloud computing while maintaining the security, compliance, and control of on-premises infrastructure. NIFTECH designs and manages private cloud environments using industry-leading virtualization and container technologies. Whether hosted on-premises, in a colocation facility, or on a dedicated cloud provider, we ensure your private cloud meets the strictest security and regulatory requirements.",
      features: [
        "Dedicated hypervisor clusters using VMware vSphere, Proxmox, or Hyper-V",
        "Software-defined networking (SDN) with full network isolation",
        "Private container orchestration with Kubernetes or Docker Swarm",
        "Dedicated storage arrays with SAN/NAS configuration",
        "Hardware Security Modules (HSM) for cryptographic key management",
        "Custom firewall rules and microsegmentation policies",
        "Compliance-ready configurations (ISO 27001, SOC 2, HIPAA, PCI-DSS)",
        "Dedicated management portal with role-based access control",
      ],
      benefits: [
        "Complete control over hardware, network, and data sovereignty",
        "No shared resources — guaranteed performance with no noisy neighbors",
        "Meet strict regulatory requirements for data residency and compliance",
        "Customize every layer of the stack to your organization's needs",
        "Enhanced security with physical and logical isolation",
        "Predictable costs with fixed capacity planning",
      ],
      useCases: [
        "Financial institutions handling sensitive transaction data",
        "Healthcare organizations subject to patient data regulations",
        "Government agencies requiring data sovereignty within national borders",
        "Organizations with strict compliance requirements (PCI-DSS, HIPAA)",
        "Enterprises needing guaranteed performance for mission-critical workloads",
      ],
      technologies: ["VMware vSphere", "Proxmox VE", "Microsoft Hyper-V", "OpenStack", "Kubernetes", "Ceph Storage", "pfSense / OPNsense", "Zabbix"],
    },
  },
  {
    icon: Database,
    title: "Cloud Storage",
    desc: "Scalable object storage, file systems, and database hosting with geo-redundancy.",
    color: "indigo",
    details: {
      overview: "Cloud storage solutions provide scalable, durable, and cost-effective storage for your organization's data. NIFTECH implements comprehensive cloud storage strategies that cover everything from hot data requiring instant access to cold archival storage for long-term retention. We design storage architectures that ensure your data is always available, protected, and compliant with your organization's data governance policies. Our solutions span object storage, block storage, file systems, and managed database services across multiple cloud providers.",
      features: [
        "Object storage (S3, Azure Blob, GCS) for unstructured data at petabyte scale",
        "Block storage (EBS, Azure Managed Disks) for high-performance database workloads",
        "Network file systems (EFS, Azure Files) for shared access across instances",
        "Managed database hosting — PostgreSQL, MySQL, MongoDB, Redis",
        "Automated backup with configurable retention policies (daily, weekly, monthly)",
        "Cross-region replication for disaster recovery and data availability",
        "Storage lifecycle policies to automatically tier data and reduce costs",
        "Encryption at rest (AES-256) and in transit (TLS 1.3) for all storage types",
      ],
      benefits: [
        "Store unlimited data without managing physical hardware",
        "99.999999999% (11 nines) durability for critical data",
        "Reduce storage costs by 40-70% with intelligent tiering",
        "Access data from anywhere with millisecond latency",
        "Automatic versioning and point-in-time recovery",
        "Meet compliance requirements with data residency controls",
      ],
      useCases: [
        "Media and content platforms storing images, videos, and documents",
        "Database hosting for web applications and enterprise systems",
        "Backup and disaster recovery for on-premises infrastructure",
        "Data lakes for analytics and business intelligence",
        "Archive storage for regulatory compliance and long-term retention",
      ],
      technologies: ["Amazon S3", "Azure Blob Storage", "Google Cloud Storage", "PostgreSQL (RDS/Cloud SQL)", "MongoDB Atlas", "Redis", "MinIO", "Backblaze B2"],
    },
  },
  {
    icon: Lock,
    title: "Cloud Security",
    desc: "Zero-trust architecture, encryption, IAM, and compliance monitoring for cloud workloads.",
    color: "red",
    details: {
      overview: "Cloud security is the foundation of every cloud deployment. NIFTECH implements comprehensive security frameworks that protect your cloud workloads, data, and users from external threats and internal risks. Our cloud security approach follows the zero-trust model — never trust, always verify — ensuring that every request, user, and device is authenticated and authorized before accessing any resource. We design security architectures that are deeply integrated into your cloud infrastructure, not bolted on as an afterthought.",
      features: [
        "Zero-trust network architecture with identity-based access policies",
        "Identity and Access Management (IAM) with least-privilege role design",
        "Multi-Factor Authentication (MFA) enforcement for all cloud accounts",
        "Web Application Firewall (WAF) to protect against OWASP Top 10 threats",
        "Cloud Security Posture Management (CSPM) with continuous scanning",
        "Security Information and Event Management (SIEM) integration",
        "Encryption at rest and in transit with customer-managed keys (CMK)",
        "Network security groups, NACLs, and VPC flow log monitoring",
        "Vulnerability scanning and penetration testing for cloud workloads",
        "Compliance monitoring dashboards (ISO 27001, SOC 2, GDPR, NIST)",
      ],
      benefits: [
        "Protect against data breaches with defense-in-depth security",
        "Achieve compliance certifications faster with pre-configured controls",
        "Detect and respond to threats in real-time with 24/7 monitoring",
        "Reduce your attack surface with microsegmentation and zero-trust",
        "Maintain data sovereignty with encryption and access controls",
        "Get audit-ready reports and compliance documentation on demand",
      ],
      useCases: [
        "Organizations migrating sensitive workloads to the cloud",
        "Companies subject to regulatory compliance (GDPR, HIPAA, PCI-DSS)",
        "Multi-cloud environments needing unified security policies",
        "DevSecOps teams integrating security into CI/CD pipelines",
        "Incident response and forensic investigation for cloud breaches",
      ],
      technologies: ["AWS GuardDuty", "Azure Sentinel", "Google Chronicle", "Wazuh SIEM", "HashiCorp Vault", "CrowdStrike", "Prisma Cloud", "Cloudflare WAF"],
    },
  },
  {
    icon: Cpu,
    title: "Cloud Migration",
    desc: "Seamless migration of on-premise applications and data to the cloud with minimal downtime.",
    color: "emerald",
    details: {
      overview: "Cloud migration is the process of moving your organization's applications, data, and workloads from on-premises infrastructure to the cloud. NIFTECH manages the entire migration lifecycle — from initial assessment and planning through execution, testing, and post-migration optimization. Our methodology minimizes downtime, reduces risk, and ensures that your applications perform better in the cloud than they did on-premises. We have successfully migrated everything from simple websites to complex multi-tier enterprise applications.",
      features: [
        "Cloud Readiness Assessment — evaluate your current infrastructure for migration",
        "Migration strategy selection (Rehost, Replatform, Refactor, Rebuild, Replace)",
        "Detailed migration plan with phased approach and rollback procedures",
        "Database migration with zero-data-loss guarantees using DMS tools",
        "Application migration with load testing and performance benchmarking",
        "DNS cutover planning with minimal downtime (typically under 30 minutes)",
        "Staff training and knowledge transfer on new cloud environment",
        "Post-migration optimization — right-sizing, cost tuning, performance monitoring",
        "Legacy application modernization during migration when beneficial",
        "Hybrid cloud configuration for phased or partial migrations",
      ],
      benefits: [
        "Reduce infrastructure costs by 40-60% after migration and optimization",
        "Improve application performance with modern cloud-native architectures",
        "Eliminate hardware refresh cycles and data center maintenance",
        "Enable remote work with cloud-accessible applications and data",
        "Improve disaster recovery with built-in cloud replication",
        "Accelerate innovation with access to cloud-native services (AI/ML, serverless)",
      ],
      useCases: [
        "Organizations outgrowing on-premises data center capacity",
        "Companies with aging hardware facing expensive refresh cycles",
        "Businesses wanting to enable remote and hybrid work models",
        "IT teams spending too much time on infrastructure maintenance",
        "Organizations consolidating multiple locations into a unified cloud",
      ],
      technologies: ["AWS Migration Hub", "Azure Migrate", "Google Cloud Migrate", "AWS DMS", "CloudEndure", "Velero (Kubernetes)", "Rclone", "Rsync"],
    },
  },
  {
    icon: Globe,
    title: "Multi-Cloud Strategy",
    desc: "Avoid vendor lock-in with multi-cloud architecture spanning multiple providers.",
    color: "purple",
    details: {
      overview: "A multi-cloud strategy distributes your workloads across two or more cloud providers to avoid vendor lock-in, optimize costs, and maximize resilience. NIFTECH designs and manages multi-cloud architectures that leverage the unique strengths of each provider — for example, running your machine learning workloads on Google Cloud while hosting your enterprise applications on AWS and using Azure for Microsoft 365 integration. We implement unified management, monitoring, and security policies across all your cloud environments.",
      features: [
        "Multi-cloud architecture design tailored to your workload requirements",
        "Unified monitoring and management across AWS, Azure, and Google Cloud",
        "Cross-cloud networking with secure VPN and peering connections",
        "Consistent security policies and identity management across providers",
        "Cloud-agnostic Infrastructure as Code using Terraform or Pulumi",
        "Cost optimization across providers — leveraging best pricing per workload",
        "Automated failover between providers for maximum availability",
        "Centralized logging and observability with Grafana, Datadog, or ELK Stack",
        "Vendor negotiation support for enterprise discount programs",
        "Regular cloud spend reviews and optimization recommendations",
      ],
      benefits: [
        "Eliminate vendor lock-in — switch providers or redistribute workloads freely",
        "Optimize costs by placing workloads on the most cost-effective provider",
        "Maximize availability with cross-provider disaster recovery",
        "Access best-of-breed services from each provider",
        "Increase negotiating leverage with cloud providers",
        "Meet data residency requirements by distributing across regions and providers",
      ],
      useCases: [
        "Enterprises requiring extreme availability (99.999% uptime)",
        "Organizations with different teams using different cloud providers",
        "Companies wanting to avoid dependency on a single cloud vendor",
        "Workloads that benefit from specific provider strengths",
        "Multinational organizations with data residency requirements in different regions",
      ],
      technologies: ["Terraform", "Pulumi", "Kubernetes (multi-cluster)", "Consul (HashiCorp)", "Grafana", "Datadog", "Cloudflare (CDN/DNS)", "Kong (API Gateway)"],
    },
  },
];

export default function CloudServicesPage() {
  const [expandedService, setExpandedService] = useState<string | null>(null);

  const toggleService = (title: string) => {
    setExpandedService(expandedService === title ? null : title);
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-navy-950 via-blue-900 to-navy-800 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-10 right-20 w-80 h-80 bg-blue-500 rounded-full blur-[150px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-6">
              <Cloud className="w-4 h-4 text-cyan-400" />
              <span className="text-sm font-medium text-cyan-300">Cloud Infrastructure Services</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Enterprise <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">Cloud</span> Solutions
            </h1>
            <p className="text-lg text-gray-300 mb-4">
              Scalable, secure, and cost-optimized cloud infrastructure. From migration to management — we handle the complexity so you can focus on growth.
            </p>
            <p className="text-sm text-cyan-200/60 mb-8">Click on any service below to read the full details, features, and benefits.</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/consultation" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold shadow-lg hover:shadow-xl transition-all">
                Get Cloud Assessment <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/request-demo" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-white font-medium hover:bg-white/5 transition-all">
                Request Demo
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Interactive Cloud Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Cloud Infrastructure Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Complete cloud lifecycle management from architecture to ongoing optimization. Click on any service to read comprehensive details.</p>
          </div>

          <div className="space-y-4">
            {services.map((s, i) => {
              const isExpanded = expandedService === s.title;
              return (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className={`rounded-2xl border transition-all duration-300 ${isExpanded ? "border-cyan-300 shadow-xl shadow-cyan-100/50" : "border-gray-100 hover:border-cyan-200 hover:shadow-lg"}`}
                >
                  {/* Clickable Header */}
                  <button
                    onClick={() => toggleService(s.title)}
                    className="w-full flex items-center gap-4 p-6 text-left cursor-pointer"
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${isExpanded ? "bg-cyan-500 text-white" : "bg-cyan-50"}`}>
                      <s.icon className={`w-6 h-6 ${isExpanded ? "text-white" : "text-cyan-600"}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-navy-900 text-lg">{s.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{s.desc}</p>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${isExpanded ? "rotate-180 text-cyan-500" : ""}`} />
                  </button>

                  {/* Expandable Content */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-8 border-t border-gray-100">
                          {/* Overview */}
                          <div className="mt-6 mb-8">
                            <h4 className="text-sm font-bold uppercase tracking-wider text-cyan-600 mb-3">Overview</h4>
                            <p className="text-gray-700 leading-relaxed">{s.details.overview}</p>
                          </div>

                          <div className="grid md:grid-cols-2 gap-8">
                            {/* Features */}
                            <div>
                              <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-4 flex items-center gap-2">
                                <Settings className="w-4 h-4 text-cyan-500" /> What&apos;s Included
                              </h4>
                              <ul className="space-y-2.5">
                                {s.details.features.map((f) => (
                                  <li key={f} className="flex items-start gap-2.5 text-sm text-gray-700">
                                    <CheckCircle2 className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
                                    {f}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Benefits */}
                            <div>
                              <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-4 flex items-center gap-2">
                                <Zap className="w-4 h-4 text-gold-500" /> Key Benefits
                              </h4>
                              <ul className="space-y-2.5">
                                {s.details.benefits.map((b) => (
                                  <li key={b} className="flex items-start gap-2.5 text-sm text-gray-700">
                                    <CheckCircle2 className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                                    {b}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          {/* Use Cases & Technologies */}
                          <div className="grid md:grid-cols-2 gap-8 mt-8">
                            <div className="bg-gray-50 rounded-xl p-5">
                              <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-3 flex items-center gap-2">
                                <Layers className="w-4 h-4 text-indigo-500" /> Ideal Use Cases
                              </h4>
                              <ul className="space-y-2">
                                {s.details.useCases.map((u) => (
                                  <li key={u} className="text-sm text-gray-600 flex items-start gap-2">
                                    <span className="text-indigo-400 mt-1.5">•</span> {u}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div className="bg-navy-50 rounded-xl p-5">
                              <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-3">Technologies We Use</h4>
                              <div className="flex flex-wrap gap-2">
                                {s.details.technologies.map((t) => (
                                  <span key={t} className="px-3 py-1.5 bg-white rounded-lg text-xs font-medium text-navy-700 border border-navy-100">
                                    {t}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* CTA */}
                          <div className="mt-6 flex flex-wrap gap-3">
                            <Link href="/consultation" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 text-white text-sm font-semibold hover:bg-cyan-600 transition-all">
                              Discuss {s.title} <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link href="/request-demo" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-all">
                              Request Demo
                            </Link>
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

      {/* Benefits & Platforms */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-6">Why Choose NIFTECH Cloud?</h2>
              <div className="space-y-4">
                {[
                  "Reduce infrastructure costs by up to 60%",
                  "Scale instantly to meet demand — from 1 to 10,000 users",
                  "99.99% uptime with global redundancy and failover",
                  "Enterprise-grade security and compliance (ISO 27001, SOC 2)",
                  "Pay only for what you use — no wasted capacity",
                  "24/7 monitoring and expert support from certified engineers",
                  "Automatic disaster recovery and backup",
                  "Africa-optimized network routing for low latency",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-cyan-500 shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-navy-900 mb-4">Supported Platforms</h3>
              <div className="grid grid-cols-2 gap-3">
                {["Amazon AWS", "Microsoft Azure", "Google Cloud", "DigitalOcean", "Cloudflare", "Hetzner", "Linode", "Vultr"].map((p) => (
                  <div key={p} className="bg-white rounded-xl px-4 py-3 text-center shadow-sm border border-gray-100">
                    <span className="text-sm font-semibold text-navy-900">{p}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-cyan-600 to-navy-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Move to the Cloud Today</h2>
          <p className="text-cyan-100 mb-8 max-w-2xl mx-auto">Get a free cloud assessment and migration plan from our certified engineers. We&apos;ll analyze your current infrastructure and design the optimal cloud strategy for your organization.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/consultation" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-navy-900 font-bold hover:bg-gray-100 transition-all shadow-xl">
              Get Free Assessment <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/request-demo" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-white/30 text-white font-bold hover:bg-white/10 transition-all">
              Request Demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
