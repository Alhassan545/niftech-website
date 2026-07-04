"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Cloud, Server, Database, HardDrive, Mail, Shield, ArrowRight, CheckCircle2, Zap, ChevronDown, Settings } from "lucide-react";

interface HostingService {
  icon: React.ElementType;
  title: string;
  desc: string;
  details: { overview: string; features: string[]; benefits: string[]; technologies: string[] };
}

const services: HostingService[] = [
  {
    icon: Server, title: "Shared Hosting", desc: "Affordable, reliable web hosting for small businesses and personal websites with 99.9% uptime guarantee.",
    details: {
      overview: "Shared hosting is the most cost-effective way to get your website online. Your site is hosted on a powerful server alongside other websites, sharing server resources while maintaining isolated accounts for security. NIFTECH shared hosting uses LiteSpeed web servers with NVMe SSD storage, delivering up to 10x faster loading speeds compared to traditional hosting. Every plan includes free SSL certificates, daily backups, one-click CMS installation (WordPress, Joomla, Drupal), and our 24/7 support team ready to help with any issue.",
      features: ["LiteSpeed web server with LSCache for WordPress acceleration", "NVMe SSD storage for ultra-fast read/write performance", "Free SSL certificates with auto-renewal for every domain", "cPanel control panel with intuitive website management tools", "One-click installer for 400+ applications (WordPress, WooCommerce, etc.)", "Daily automated backups with one-click restore capability", "Free website migration from any existing hosting provider", "99.9% uptime guarantee backed by our SLA"],
      benefits: ["Most affordable hosting option — starting at just $9.99/month", "No technical expertise needed — manage everything through cPanel", "Free migration means zero downtime when switching to NIFTECH", "Automatic backups protect your data without any effort", "Perfect starting point for blogs, portfolios, and small business websites"],
      technologies: ["LiteSpeed", "cPanel", "CloudLinux", "NVMe SSD", "Let's Encrypt SSL", "Softaculous", "PHP 8.x", "MariaDB"],
    },
  },
  {
    icon: HardDrive, title: "VPS Hosting", desc: "Dedicated virtual private servers with full root access, scalable resources, and enterprise-grade performance.",
    details: {
      overview: "Virtual Private Server (VPS) hosting gives your website or application its own dedicated resources on a virtualized server. Unlike shared hosting, your CPU, RAM, and storage are guaranteed and not shared with other users. NIFTECH VPS hosting offers full root access, allowing you to install custom software, configure server settings, and run any application you need. Our VPS instances run on enterprise-grade hardware with KVM virtualization, ensuring true resource isolation and consistent performance.",
      features: ["Dedicated CPU cores, RAM, and NVMe SSD storage — guaranteed resources", "Full root/SSH access for complete server control and customization", "KVM virtualization for true hardware-level isolation", "Choice of operating system — Ubuntu, CentOS, Debian, AlmaLinux, Windows Server", "Instant scaling — upgrade CPU, RAM, or storage without downtime", "Integrated firewall with custom rule configuration", "Free DDoS protection up to 10Gbps", "Automated snapshots and backup scheduling"],
      benefits: ["Guaranteed performance — no resource sharing with other users", "Full control to install any software or framework you need", "Scale resources up or down based on your actual usage", "Ideal stepping stone between shared hosting and dedicated servers", "Cost-effective alternative to dedicated hardware"],
      technologies: ["KVM Virtualization", "NVMe SSD RAID", "Ubuntu/CentOS", "Docker", "Nginx/Apache", "CloudLinux", "IPv4 + IPv6", "10Gbps DDoS Protection"],
    },
  },
  {
    icon: Cloud, title: "Managed Cloud Hosting", desc: "Fully managed cloud infrastructure on AWS, Azure, or Google Cloud. We handle the complexity.",
    details: {
      overview: "Managed cloud hosting combines the power and scalability of major cloud platforms (AWS, Azure, Google Cloud) with NIFTECH's expert management. You get all the benefits of cloud infrastructure — auto-scaling, global availability, and enterprise reliability — without needing to hire cloud engineers or manage complex configurations. Our team handles server setup, security hardening, performance optimization, monitoring, updates, and troubleshooting 24/7. You focus on your business while we ensure your infrastructure runs flawlessly.",
      features: ["Deployment on AWS, Azure, or Google Cloud — your choice of provider", "Server provisioning, configuration, and security hardening by our engineers", "24/7 proactive monitoring with alerting and automatic issue resolution", "Auto-scaling that adjusts resources based on traffic demand automatically", "CDN configuration for global content delivery with sub-100ms latency", "Automated deployment pipelines with staging and production environments", "SSL management, DNS configuration, and domain setup included", "Monthly performance reports and optimization recommendations"],
      benefits: ["Enterprise-grade cloud without hiring a DevOps team", "Focus on your application — we handle all infrastructure complexity", "Scale from 10 users to 10 million without infrastructure changes", "24/7 monitoring means issues are resolved before you notice them", "Cost optimization — we ensure you only pay for resources you actually use"],
      technologies: ["Amazon AWS", "Microsoft Azure", "Google Cloud", "Terraform", "Docker", "Kubernetes", "Nginx", "Cloudflare CDN"],
    },
  },
  {
    icon: Database, title: "Cloud Deployment & DevOps", desc: "Application deployment, containerization, CI/CD pipelines, and auto-scaling infrastructure.",
    details: {
      overview: "Modern applications require modern deployment practices. NIFTECH's Cloud Deployment and DevOps services help your development team ship code faster, more reliably, and at scale. We design and implement complete CI/CD (Continuous Integration/Continuous Deployment) pipelines that automatically test, build, and deploy your applications. Using containerization (Docker) and orchestration (Kubernetes), we ensure your applications are portable, scalable, and resilient. Whether you're deploying a Next.js frontend, a Python API, or a complex microservices architecture, we have you covered.",
      features: ["CI/CD pipeline design and implementation (GitHub Actions, GitLab CI, Jenkins)", "Docker containerization of applications for consistent deployments", "Kubernetes cluster setup and management for container orchestration", "Blue-green and canary deployment strategies for zero-downtime releases", "Infrastructure as Code (Terraform, Pulumi) for reproducible environments", "Staging, testing, and production environment configuration", "Application performance monitoring (APM) with Datadog or New Relic", "Automated rollback capabilities for failed deployments"],
      benefits: ["Deploy new features in minutes instead of hours or days", "Zero-downtime deployments keep your users happy", "Consistent environments eliminate 'works on my machine' problems", "Automated testing catches bugs before they reach production", "Scale horizontally by adding more containers automatically"],
      technologies: ["Docker", "Kubernetes", "GitHub Actions", "GitLab CI", "Terraform", "Helm Charts", "ArgoCD", "Prometheus + Grafana"],
    },
  },
  {
    icon: Mail, title: "Business Email Hosting", desc: "Professional email solutions with custom domains, encryption, spam protection, and collaboration tools.",
    details: {
      overview: "Professional email is the foundation of business communication. NIFTECH Business Email Hosting gives your team @yourcompany.com email addresses with enterprise-grade features — large mailboxes, advanced spam filtering, email encryption, calendar sharing, and mobile sync. We support both self-hosted email servers for organizations requiring data sovereignty and cloud-based solutions (Microsoft 365, Google Workspace) for teams wanting integrated productivity tools. Every plan includes anti-spam, anti-virus, and anti-phishing protection.",
      features: ["Custom domain email addresses — name@yourcompany.com", "Large mailboxes — 15GB to unlimited storage depending on plan", "Advanced spam and phishing protection with AI-powered filtering", "Email encryption (TLS in transit, optional S/MIME or PGP at rest)", "Mobile sync for iOS, Android, and desktop email clients (IMAP/Exchange)", "Shared calendars, contacts, and task management", "Admin console for user management, policies, and security settings", "Email migration from existing provider with zero message loss"],
      benefits: ["Establish credibility with professional @yourcompany.com addresses", "Protect your organization from phishing and spam attacks", "Access email from any device — desktop, phone, tablet, webmail", "Centralized management makes onboarding and offboarding employees easy", "Meet compliance requirements with email retention and archiving"],
      technologies: ["Microsoft 365", "Google Workspace", "Zimbra", "hMailServer", "SpamAssassin", "ClamAV", "Roundcube", "SOGo"],
    },
  },
  {
    icon: Shield, title: "Backup & Disaster Recovery", desc: "Automated backups, geo-redundant storage, and rapid disaster recovery solutions.",
    details: {
      overview: "Data loss can be catastrophic — whether from hardware failure, cyber attacks, human error, or natural disasters. NIFTECH's Backup and Disaster Recovery (BDR) services protect your critical data with automated, encrypted, geo-redundant backups and tested recovery procedures. We implement the 3-2-1 backup strategy: 3 copies of your data, on 2 different media types, with 1 copy stored offsite. Our disaster recovery plans include defined Recovery Time Objectives (RTO) and Recovery Point Objectives (RPO) to ensure your business can resume operations quickly after any incident.",
      features: ["Automated daily, weekly, and monthly backup schedules", "Incremental backups to minimize storage costs and backup windows", "Geo-redundant storage — backups replicated across multiple data centers", "AES-256 encryption for all backup data at rest and in transit", "Full server snapshots for rapid bare-metal recovery", "Database-specific backups with point-in-time recovery capability", "Disaster Recovery Plan (DRP) documentation and annual testing", "One-click restore with granular file, folder, and database recovery"],
      benefits: ["Protect against ransomware — recover without paying attackers", "Meet compliance requirements for data retention and recovery", "Minimize downtime with tested, documented recovery procedures", "Reduce data loss risk to near-zero with frequent automated backups", "Peace of mind knowing your business can recover from any disaster"],
      technologies: ["Veeam", "Restic", "Rclone", "AWS S3 Glacier", "Backblaze B2", "BorgBackup", "Proxmox Backup Server", "ZFS Snapshots"],
    },
  },
];

const plans = [
  { name: "Starter", price: "$9.99", period: "/month", features: ["5GB SSD Storage", "1 Website", "Free SSL Certificate", "Daily Backups", "99.9% Uptime", "Email Support"], popular: false },
  { name: "Business", price: "$29.99", period: "/month", features: ["50GB SSD Storage", "10 Websites", "Free SSL + CDN", "Real-time Backups", "99.99% Uptime", "Priority Support", "Staging Environment"], popular: true },
  { name: "Enterprise", price: "$99.99", period: "/month", features: ["Unlimited Storage", "Unlimited Websites", "Advanced Security Suite", "Managed Backups", "100% Uptime SLA", "Dedicated Support", "Custom Infrastructure", "Load Balancing"], popular: false },
];

const stats = [
  { value: "99.99%", label: "Uptime Guarantee" },
  { value: "50+", label: "Data Centers" },
  { value: "10Gbps", label: "Network Speed" },
  { value: "24/7", label: "Expert Support" },
];

export default function NiftechCloudPage() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-navy-950 via-blue-900 to-navy-800 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-cyber-500 rounded-full blur-[150px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
              <Cloud className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-medium text-blue-300">NIFTECH Cloud Division</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Cloud & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyber-400">Hosting</span> Infrastructure
            </h1>
            <p className="text-lg text-gray-300 mb-4 leading-relaxed">
              Enterprise-grade hosting, cloud deployment, and managed infrastructure services. From shared hosting to fully managed cloud — we power your digital presence.
            </p>
            <p className="text-sm text-blue-200/60 mb-8">Click any service below to read the full details.</p>
            <div className="flex flex-wrap gap-4">
              <Link href="#pricing" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyber-500 text-white font-semibold hover:from-blue-600 hover:to-cyber-600 transition-all shadow-lg">
                View Hosting Plans <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/consultation" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-white font-medium hover:bg-white/5 transition-all">
                Custom Solution
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-navy-900 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-gray-400 mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Cloud & Hosting Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Scalable, secure, and reliable infrastructure. Click any service for comprehensive details.</p>
          </div>
          <div className="space-y-4">
            {services.map((s, i) => {
              const isOpen = expanded === s.title;
              return (
                <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className={`rounded-2xl border transition-all duration-300 ${isOpen ? "border-blue-300 shadow-xl shadow-blue-100/50" : "border-gray-100 hover:border-blue-200 hover:shadow-lg"}`}>
                  <button onClick={() => setExpanded(isOpen ? null : s.title)} className="w-full flex items-center gap-4 p-6 text-left cursor-pointer">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${isOpen ? "bg-blue-500" : "bg-blue-50"}`}>
                      <s.icon className={`w-6 h-6 ${isOpen ? "text-white" : "text-blue-500"}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-navy-900 text-lg">{s.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{s.desc}</p>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-blue-500" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }} className="overflow-hidden">
                        <div className="px-6 pb-8 border-t border-gray-100">
                          <div className="mt-6 mb-8">
                            <h4 className="text-sm font-bold uppercase tracking-wider text-blue-600 mb-3">Overview</h4>
                            <p className="text-gray-700 leading-relaxed">{s.details.overview}</p>
                          </div>
                          <div className="grid md:grid-cols-2 gap-8">
                            <div>
                              <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-4 flex items-center gap-2"><Settings className="w-4 h-4 text-blue-500" /> What&apos;s Included</h4>
                              <ul className="space-y-2.5">{s.details.features.map((f) => (<li key={f} className="flex items-start gap-2.5 text-sm text-gray-700"><CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />{f}</li>))}</ul>
                            </div>
                            <div>
                              <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-4 flex items-center gap-2"><Zap className="w-4 h-4 text-gold-500" /> Key Benefits</h4>
                              <ul className="space-y-2.5">{s.details.benefits.map((b) => (<li key={b} className="flex items-start gap-2.5 text-sm text-gray-700"><CheckCircle2 className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />{b}</li>))}</ul>
                            </div>
                          </div>
                          <div className="mt-8 bg-navy-50 rounded-xl p-5">
                            <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-3">Technologies</h4>
                            <div className="flex flex-wrap gap-2">{s.details.technologies.map((t) => (<span key={t} className="px-3 py-1.5 bg-white rounded-lg text-xs font-medium text-navy-700 border border-navy-100">{t}</span>))}</div>
                          </div>
                          <div className="mt-6 flex flex-wrap gap-3">
                            <Link href="/consultation" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-500 text-white text-sm font-semibold hover:bg-blue-600 transition-all">Discuss {s.title} <ArrowRight className="w-4 h-4" /></Link>
                            <Link href="/request-demo" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-all">Request Demo</Link>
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

      <section id="pricing" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Hosting Plans</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Choose the perfect hosting plan. All plans include free migration support.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <motion.div key={plan.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className={`relative rounded-2xl p-8 ${plan.popular ? "bg-gradient-to-b from-navy-900 to-navy-800 text-white shadow-2xl scale-105 border-2 border-gold-400" : "bg-white border border-gray-200"}`}>
                {plan.popular && <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-gold-400 to-gold-500 text-navy-900 text-xs font-bold uppercase tracking-wider">Most Popular</div>}
                <h3 className={`text-lg font-bold ${plan.popular ? "text-white" : "text-navy-900"}`}>{plan.name}</h3>
                <div className="mt-4 mb-6">
                  <span className={`text-4xl font-bold ${plan.popular ? "text-white" : "text-navy-900"}`}>{plan.price}</span>
                  <span className={`text-sm ${plan.popular ? "text-gray-300" : "text-gray-500"}`}>{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <CheckCircle2 className={`w-4 h-4 shrink-0 ${plan.popular ? "text-gold-400" : "text-green-500"}`} />
                      <span className={`text-sm ${plan.popular ? "text-gray-200" : "text-gray-600"}`}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/consultation" className={`block text-center py-3 rounded-xl font-semibold transition-all ${plan.popular ? "bg-gold-400 text-navy-900 hover:bg-gold-300 shadow-lg" : "bg-navy-900 text-white hover:bg-navy-800"}`}>Get Started</Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-blue-600 to-navy-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Launch Your Cloud Infrastructure</h2>
          <p className="text-lg text-blue-100 mb-8">Get started with reliable, secure hosting in minutes.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/consultation" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-navy-900 font-bold hover:bg-gray-100 transition-all shadow-xl">Get Started Today <ArrowRight className="w-5 h-5" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
