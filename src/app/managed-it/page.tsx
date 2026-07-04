"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Monitor, Headphones, Shield, BarChart3, Wrench, Clock, ArrowRight, CheckCircle2, ChevronDown, Settings, Zap } from "lucide-react";

interface ManagedService {
  icon: React.ElementType;
  title: string;
  desc: string;
  details: { overview: string; includes: string[]; benefits: string[] };
}

const services: ManagedService[] = [
  {
    icon: Monitor, title: "Remote Monitoring & Management", desc: "24/7 monitoring of your entire IT infrastructure — servers, networks, endpoints, and applications.",
    details: {
      overview: "NIFTECH's Remote Monitoring and Management (RMM) service provides continuous, real-time visibility into your entire IT environment. Our Network Operations Center (NOC) monitors your servers, workstations, network devices, and cloud services around the clock — detecting issues before they impact your business. When a threshold is breached (CPU usage, disk space, memory, service availability), our system automatically creates an alert and, where possible, executes automated remediation. For issues requiring human intervention, our engineers are notified immediately and begin troubleshooting within minutes.",
      includes: ["24/7/365 monitoring of servers, workstations, network devices, and printers", "Real-time alerting with configurable thresholds for CPU, RAM, disk, and services", "Automated remediation scripts for common issues (service restarts, disk cleanup)", "Network monitoring — bandwidth usage, latency, packet loss, and device health", "Application monitoring — uptime checks, response time, and error tracking", "Monthly infrastructure health reports with trend analysis", "Asset inventory management — hardware and software tracking", "Uptime dashboards accessible to your team via secure portal"],
      benefits: ["Issues detected and resolved before they affect your employees", "Reduce downtime by 70% compared to break-fix IT support", "Complete visibility into your infrastructure health at all times", "Proactive approach prevents problems instead of reacting to them", "Detailed reports help plan capacity upgrades before you run out of resources"],
    },
  },
  {
    icon: Headphones, title: "IT Help Desk", desc: "Dedicated support team handling user issues, tickets, and troubleshooting across your organization.",
    details: {
      overview: "Your employees shouldn't waste time struggling with IT problems. NIFTECH's IT Help Desk provides your team with a single point of contact for all technology issues — from password resets and email problems to software installation and hardware troubleshooting. Users can submit requests via phone, email, or our self-service portal. Every ticket is tracked, prioritized, and resolved according to defined SLAs. Our help desk team can support both on-site and remote workers, and we provide regular reports showing ticket volumes, resolution times, and recurring issues to drive continuous improvement.",
      includes: ["Multi-channel support — phone, email, chat, and self-service portal", "Ticket management with prioritization (Critical, High, Medium, Low)", "Remote desktop support for immediate troubleshooting of user issues", "Password resets, account unlocks, and user provisioning", "Software installation, configuration, and troubleshooting", "Printer, scanner, and peripheral device support", "New employee onboarding — account setup, email, and workstation configuration", "Monthly reports — ticket volumes, resolution times, satisfaction scores"],
      benefits: ["Employees get IT help fast — average resolution under 2 hours", "Single point of contact for all IT issues reduces confusion", "Free up your internal IT team to focus on strategic projects", "Consistent support quality with documented procedures and SLAs", "Detailed reporting helps identify recurring issues for permanent resolution"],
    },
  },
  {
    icon: Shield, title: "Security Management", desc: "Endpoint protection, patch management, vulnerability scanning, and security policy enforcement.",
    details: {
      overview: "Managed security is essential in today's threat landscape. NIFTECH's Security Management service protects your endpoints, servers, and network from cyber threats through a layered defense strategy. We deploy and manage enterprise-grade endpoint protection (EDR), ensure all systems are patched against known vulnerabilities, run regular vulnerability scans to identify weaknesses, and enforce security policies across your organization. Our security team stays current with the latest threats and adjusts your defenses proactively.",
      includes: ["Endpoint Detection and Response (EDR) deployment and management", "Automated patch management — OS and third-party application updates", "Monthly vulnerability scanning with remediation recommendations", "Security policy configuration and enforcement across all devices", "Email security — spam filtering, phishing protection, and quarantine management", "Web filtering — blocking access to malicious and inappropriate websites", "USB and removable media control to prevent data exfiltration", "Security awareness training recommendations based on threat trends"],
      benefits: ["Protect every device in your organization with enterprise-grade security", "Eliminate the #1 attack vector — unpatched software vulnerabilities", "Identify security weaknesses before attackers exploit them", "Enforce consistent security policies across all users and devices", "Reduce risk of data breaches, ransomware, and business email compromise"],
    },
  },
  {
    icon: Wrench, title: "Maintenance & Lifecycle Management", desc: "Proactive maintenance, software updates, hardware lifecycle management, and capacity planning.",
    details: {
      overview: "Proactive maintenance prevents the costly downtime and emergency repairs that come with a reactive approach. NIFTECH's Maintenance and Lifecycle Management service keeps your IT infrastructure healthy, current, and performing optimally. We handle all routine maintenance — software updates, firmware upgrades, disk defragmentation, log rotation, and certificate renewals. We also track the lifecycle of your hardware assets, alerting you when equipment approaches end-of-life and helping you plan cost-effective replacements before failures occur.",
      includes: ["Scheduled maintenance windows for updates and optimization tasks", "Operating system updates and service pack installations", "Firmware updates for network equipment, storage, and peripherals", "Hard drive health monitoring with predictive failure detection (SMART)", "SSL certificate tracking and renewal management", "Hardware asset lifecycle tracking with end-of-life notifications", "Capacity planning — forecasting when you'll need hardware upgrades", "Vendor coordination for warranty claims and hardware replacement"],
      benefits: ["Prevent unexpected failures with proactive maintenance", "Extend the useful life of your hardware through proper care", "Plan hardware replacements ahead of time — no emergency purchases", "Keep all software current and secure with regular updates", "Reduce total cost of ownership through lifecycle management"],
    },
  },
  {
    icon: BarChart3, title: "Performance Optimization", desc: "Network optimization, application tuning, and infrastructure performance monitoring.",
    details: {
      overview: "Slow networks, lagging applications, and underperforming infrastructure frustrate employees and reduce productivity. NIFTECH's Performance Optimization service continuously monitors and tunes your IT environment for peak performance. We analyze network traffic patterns to optimize routing and QoS settings, tune application and database performance, optimize server resource allocation, and implement caching strategies. Regular performance reviews identify bottlenecks and recommend improvements before they become critical issues.",
      includes: ["Network performance analysis — bandwidth utilization, latency, and bottleneck identification", "Quality of Service (QoS) configuration prioritizing business-critical applications", "Server performance tuning — CPU, memory, and storage optimization", "Database query optimization and index management", "Application performance monitoring with response time tracking", "Wi-Fi coverage analysis and optimization for office environments", "Internet connection load balancing across multiple ISP links", "Quarterly performance review meetings with optimization recommendations"],
      benefits: ["Faster networks and applications increase employee productivity", "Identify and resolve bottlenecks before they cause complaints", "Optimal resource utilization means you get more from existing hardware", "Prioritize business-critical traffic over non-essential browsing", "Data-driven recommendations for infrastructure improvements"],
    },
  },
  {
    icon: Clock, title: "Business Continuity & DR", desc: "Backup strategies, disaster recovery planning, and high-availability architecture implementation.",
    details: {
      overview: "Business continuity planning ensures your organization can continue operating during and after a disaster — whether it's a ransomware attack, server failure, natural disaster, or human error. NIFTECH designs, implements, and manages comprehensive backup and disaster recovery (DR) solutions tailored to your Recovery Time Objective (RTO) and Recovery Point Objective (RPO). We ensure your critical data is backed up, your recovery procedures are documented and tested, and your team knows exactly what to do when an incident occurs.",
      includes: ["Backup strategy design based on your RTO and RPO requirements", "Automated backup implementation for servers, databases, and workstations", "Geo-redundant backup storage — copies stored in multiple physical locations", "Disaster Recovery Plan (DRP) documentation with step-by-step procedures", "Annual DR testing — simulated disaster recovery to verify procedures work", "Failover configuration for critical systems and applications", "Ransomware recovery procedures — clean restore from known-good backups", "Business impact analysis identifying your most critical systems and data"],
      benefits: ["Recover from any disaster — ransomware, hardware failure, or human error", "Meet compliance requirements for data backup and recovery", "Tested procedures mean faster recovery when incidents actually occur", "Reduce downtime from hours or days to minutes", "Peace of mind knowing your business can survive any disruption"],
    },
  },
];

const plans = [
  { name: "Essential", price: "$499", period: "/mo", desc: "For small businesses up to 25 users", features: ["Remote monitoring", "Helpdesk (business hours)", "Monthly reports", "Patch management", "Email support"], color: "border-gray-200" },
  { name: "Professional", price: "$999", period: "/mo", desc: "For growing businesses up to 100 users", features: ["24/7 monitoring", "Helpdesk (extended hours)", "Security management", "Weekly reports", "Priority support", "Quarterly reviews"], color: "border-gold-400", popular: true },
  { name: "Enterprise", price: "Custom", period: "", desc: "For large organizations", features: ["24/7 monitoring + SOC", "Dedicated account manager", "Full security suite", "Real-time dashboards", "On-site support", "SLA guarantees", "Custom integrations"], color: "border-gray-200" },
];

export default function ManagedITPage() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-navy-950 via-navy-900 to-green-900/20 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-green-500 rounded-full blur-[120px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 mb-6">
              <Monitor className="w-4 h-4 text-green-400" />
              <span className="text-sm font-medium text-green-300">Managed IT Services</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Managed IT <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyber-400">Support</span>
            </h1>
            <p className="text-lg text-gray-300 mb-4">
              Let NIFTECH manage your IT infrastructure so you can focus on your business. 24/7 monitoring, support, and maintenance.
            </p>
            <p className="text-sm text-green-200/60 mb-8">Click any service below for comprehensive details.</p>
            <Link href="/consultation" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold shadow-lg hover:shadow-xl transition-all">
              Get IT Support Plan <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-navy-900 mb-4">What We Manage</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Comprehensive IT management services. Click any service for full details.</p>
          </div>
          <div className="space-y-4">
            {services.map((s, i) => {
              const isOpen = expanded === s.title;
              return (
                <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className={`rounded-2xl border transition-all duration-300 ${isOpen ? "border-green-300 shadow-xl shadow-green-100/50" : "border-gray-100 hover:border-green-200 hover:shadow-lg"}`}>
                  <button onClick={() => setExpanded(isOpen ? null : s.title)} className="w-full flex items-center gap-4 p-6 text-left cursor-pointer">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${isOpen ? "bg-green-500" : "bg-green-50"}`}>
                      <s.icon className={`w-6 h-6 ${isOpen ? "text-white" : "text-green-600"}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-navy-900 text-lg">{s.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{s.desc}</p>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-green-500" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }} className="overflow-hidden">
                        <div className="px-6 pb-8 border-t border-gray-100">
                          <div className="mt-6 mb-8">
                            <h4 className="text-sm font-bold uppercase tracking-wider text-green-600 mb-3">Overview</h4>
                            <p className="text-gray-700 leading-relaxed">{s.details.overview}</p>
                          </div>
                          <div className="grid md:grid-cols-2 gap-8">
                            <div>
                              <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-4 flex items-center gap-2"><Settings className="w-4 h-4 text-green-500" /> What&apos;s Included</h4>
                              <ul className="space-y-2.5">{s.details.includes.map((item) => (<li key={item} className="flex items-start gap-2.5 text-sm text-gray-700"><CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />{item}</li>))}</ul>
                            </div>
                            <div>
                              <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-4 flex items-center gap-2"><Zap className="w-4 h-4 text-gold-500" /> Key Benefits</h4>
                              <ul className="space-y-2.5">{s.details.benefits.map((b) => (<li key={b} className="flex items-start gap-2.5 text-sm text-gray-700"><CheckCircle2 className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />{b}</li>))}</ul>
                            </div>
                          </div>
                          <div className="mt-6 flex flex-wrap gap-3">
                            <Link href="/consultation" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-green-500 text-white text-sm font-semibold hover:bg-green-600 transition-all">Discuss {s.title} <ArrowRight className="w-4 h-4" /></Link>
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
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Support Plans</h2>
            <p className="text-gray-600">Choose the level of IT management your business needs.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <motion.div key={plan.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className={`rounded-2xl p-6 bg-white border-2 ${plan.popular ? "border-gold-400 shadow-xl scale-105" : "border-gray-200"}`}>
                {plan.popular && <div className="text-xs font-bold text-gold-600 uppercase mb-2">Most Popular</div>}
                <h3 className="text-lg font-bold text-navy-900">{plan.name}</h3>
                <p className="text-xs text-gray-500 mt-1">{plan.desc}</p>
                <div className="mt-3 mb-6">
                  <span className="text-3xl font-bold text-navy-900">{plan.price}</span>
                  <span className="text-sm text-gray-500">{plan.period}</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                      <span className="text-sm text-gray-600">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/consultation" className="block text-center py-2.5 rounded-xl text-sm font-semibold bg-navy-900 text-white hover:bg-navy-800 transition-all">Get Started</Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-green-600 to-navy-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Let Us Handle Your IT</h2>
          <p className="text-green-100 mb-8">Focus on business growth while we keep your technology running perfectly.</p>
          <Link href="/consultation" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-navy-900 font-bold hover:bg-gray-100 transition-all shadow-xl">Book Free Consultation <ArrowRight className="w-5 h-5" /></Link>
        </div>
      </section>
    </div>
  );
}
