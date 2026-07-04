"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Globe, Mail, Shield, Server, ArrowRight, CheckCircle2, ChevronDown, Settings, Zap } from "lucide-react";

interface DomainService {
  icon: React.ElementType;
  title: string;
  desc: string;
  details: { overview: string; includes: string[]; benefits: string[] };
}

const services: DomainService[] = [
  {
    icon: Globe, title: "Domain Registration", desc: "Register .com, .org, .net, .io, .africa, and country-specific domains with privacy protection.",
    details: {
      overview: "Your domain name is your digital identity — it's the first thing customers see and the foundation of your online presence. NIFTECH offers domain registration for hundreds of TLDs (Top-Level Domains) including .com, .org, .net, .io, .africa, .gm (Gambia), and many more. Every domain registration includes free WHOIS privacy protection (keeping your personal information hidden from public databases), DNS management, and auto-renewal to prevent accidental expiration. We also offer domain transfer services if you already own a domain elsewhere and want to consolidate management with NIFTECH.",
      includes: ["Registration for 500+ TLDs — .com, .org, .net, .io, .africa, .gm, and more", "Free WHOIS privacy protection hiding your personal information from public lookups", "DNS management panel for A records, CNAME, MX, TXT, and other DNS records", "Auto-renewal to prevent accidental domain expiration", "Domain transfer service — move existing domains to NIFTECH management", "Domain forwarding and URL redirection configuration", "Domain lock to prevent unauthorized transfers", "Bulk domain registration for businesses securing multiple TLDs"],
      benefits: ["Establish your brand identity with a professional domain name", "Protect your personal information with free WHOIS privacy", "Never lose your domain with automatic renewal enabled by default", "Manage all your domains from a single, intuitive dashboard", "Secure related TLDs (.com, .net, .org) to protect your brand"],
    },
  },
  {
    icon: Mail, title: "Business Email Hosting", desc: "Professional email with custom domains — @yourcompany.com with unlimited storage and encryption.",
    details: {
      overview: "A professional email address (@yourcompany.com) instantly establishes credibility with clients, partners, and customers. NIFTECH Business Email Hosting provides enterprise-grade email infrastructure with large or unlimited mailboxes, advanced spam protection, email encryption, calendar sharing, and seamless mobile sync. We offer both cloud-hosted solutions (Microsoft 365, Google Workspace) for teams wanting integrated productivity suites, and self-hosted email for organizations requiring complete data sovereignty. Migration from your current provider is free and includes zero message loss.",
      includes: ["Custom domain email addresses — name@yourcompany.com for every team member", "Large mailboxes — 15GB to unlimited storage depending on your plan", "Webmail access plus sync with Outlook, Thunderbird, Apple Mail, and mobile devices", "Shared calendars, contacts, and task management for team collaboration", "Advanced spam and phishing protection with AI-powered filtering", "Email encryption — TLS for all connections, optional S/MIME for end-to-end", "Admin console for user management, aliases, groups, and security policies", "Free migration from any existing email provider — Gmail, Yahoo, GoDaddy, etc."],
      benefits: ["Look professional from day one with @yourcompany.com addresses", "Access email from any device — desktop, mobile, tablet, and webmail", "Protect your team from phishing and spam with enterprise-grade filtering", "Centralized admin makes adding and removing employees simple", "Free migration means no messages lost when switching to NIFTECH"],
    },
  },
  {
    icon: Server, title: "DNS Management", desc: "Advanced DNS management with CDN integration, failover routing, and DNSSEC security.",
    details: {
      overview: "DNS (Domain Name System) is the internet's phone book — it translates your domain name into the IP address of your server. NIFTECH's DNS Management service provides advanced, reliable DNS hosting with features far beyond basic domain registrar DNS. We offer Anycast DNS for faster resolution from any location, DNSSEC for cryptographic verification of DNS responses (preventing DNS spoofing attacks), GeoDNS for directing users to the nearest server, failover DNS that automatically switches to backup servers during outages, and comprehensive DNS analytics showing query volumes and patterns.",
      includes: ["Anycast DNS network for sub-20ms resolution from any global location", "DNSSEC support — cryptographic signing to prevent DNS spoofing and cache poisoning", "GeoDNS — route users to the nearest server based on their geographic location", "Failover DNS — automatic switchover to backup servers when primary is unavailable", "Unlimited DNS records — A, AAAA, CNAME, MX, TXT, SRV, CAA, and more", "API access for programmatic DNS management and automation", "DNS analytics — query volumes, response times, and geographic distribution", "Low TTL support for rapid DNS propagation during changes"],
      benefits: ["Faster website loading with Anycast DNS resolving from the nearest node", "Prevent DNS hijacking attacks with DNSSEC cryptographic verification", "Automatic failover keeps your site online even when a server goes down", "GeoDNS routing improves performance for globally distributed audiences", "Full API access enables DevOps automation of DNS management"],
    },
  },
  {
    icon: Shield, title: "Email Security", desc: "Anti-spam, anti-phishing, malware scanning, and email encryption for business communications.",
    details: {
      overview: "Email is the #1 attack vector for cybercriminals — 91% of cyberattacks start with a phishing email. NIFTECH's Email Security service adds multiple layers of protection to your business email, blocking spam, phishing attempts, malware attachments, and business email compromise (BEC) attacks before they reach your users' inboxes. Our email security stack includes AI-powered threat detection, sandboxing of suspicious attachments, link rewriting to check URLs at click time, DMARC/DKIM/SPF configuration to prevent email spoofing, and email encryption for sensitive communications.",
      includes: ["AI-powered spam and phishing detection with 99.9% accuracy", "Attachment sandboxing — suspicious files are detonated in a safe environment", "URL rewriting and click-time scanning to block malicious links", "Business Email Compromise (BEC) protection detecting impersonation attacks", "DMARC, DKIM, and SPF configuration to prevent your domain from being spoofed", "Email Data Loss Prevention (DLP) — block emails containing sensitive data patterns", "Email encryption — enforce TLS for all outbound email, optional S/MIME", "Quarantine management — admin review of blocked emails with release capability"],
      benefits: ["Block 99.9% of spam and phishing emails before they reach inboxes", "Prevent ransomware delivery through malicious email attachments", "Stop domain spoofing — ensure nobody can send fake emails as your company", "Protect sensitive data from being emailed outside the organization", "Reduce risk of business email compromise and financial fraud"],
    },
  },
];

const emailPlans = [
  { name: "Basic Email", price: "$4.99", period: "/user/mo", features: ["Custom domain email", "15GB storage", "Web & mobile access", "Spam protection", "Calendar"] },
  { name: "Business Email", price: "$9.99", period: "/user/mo", features: ["Custom domain email", "50GB storage", "Advanced security", "Video conferencing", "Shared calendars", "Admin console"], popular: true },
  { name: "Enterprise Email", price: "$19.99", period: "/user/mo", features: ["Custom domain email", "Unlimited storage", "eDiscovery & retention", "DLP policies", "Advanced compliance", "Phone support", "SSO integration"] },
];

export default function DomainEmailPage() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-navy-950 via-navy-900 to-indigo-900 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-10 w-72 h-72 bg-indigo-500 rounded-full blur-[120px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-6">
              <Mail className="w-4 h-4 text-indigo-400" />
              <span className="text-sm font-medium text-indigo-300">Domain & Email Services</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Domain & <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Email</span> Solutions
            </h1>
            <p className="text-lg text-gray-300 mb-4">
              Professional domains and business email that establish credibility. Secure, reliable, and fully managed by NIFTECH.
            </p>
            <p className="text-sm text-indigo-200/60 mb-8">Click any service below for comprehensive details.</p>
            <Link href="/consultation" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold shadow-lg hover:shadow-xl transition-all">
              Get Started <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Domain & Email Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Everything you need for a professional digital identity. Click any service for details.</p>
          </div>
          <div className="space-y-4">
            {services.map((s, i) => {
              const isOpen = expanded === s.title;
              return (
                <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className={`rounded-2xl border transition-all duration-300 ${isOpen ? "border-indigo-300 shadow-xl shadow-indigo-100/50" : "border-gray-100 hover:border-indigo-200 hover:shadow-lg"}`}>
                  <button onClick={() => setExpanded(isOpen ? null : s.title)} className="w-full flex items-center gap-4 p-6 text-left cursor-pointer">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${isOpen ? "bg-indigo-500" : "bg-indigo-50"}`}>
                      <s.icon className={`w-6 h-6 ${isOpen ? "text-white" : "text-indigo-500"}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-navy-900 text-lg">{s.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{s.desc}</p>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-indigo-500" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }} className="overflow-hidden">
                        <div className="px-6 pb-8 border-t border-gray-100">
                          <div className="mt-6 mb-8">
                            <h4 className="text-sm font-bold uppercase tracking-wider text-indigo-600 mb-3">Overview</h4>
                            <p className="text-gray-700 leading-relaxed">{s.details.overview}</p>
                          </div>
                          <div className="grid md:grid-cols-2 gap-8">
                            <div>
                              <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-4 flex items-center gap-2"><Settings className="w-4 h-4 text-indigo-500" /> What&apos;s Included</h4>
                              <ul className="space-y-2.5">{s.details.includes.map((item) => (<li key={item} className="flex items-start gap-2.5 text-sm text-gray-700"><CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />{item}</li>))}</ul>
                            </div>
                            <div>
                              <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-4 flex items-center gap-2"><Zap className="w-4 h-4 text-gold-500" /> Key Benefits</h4>
                              <ul className="space-y-2.5">{s.details.benefits.map((b) => (<li key={b} className="flex items-start gap-2.5 text-sm text-gray-700"><CheckCircle2 className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />{b}</li>))}</ul>
                            </div>
                          </div>
                          <div className="mt-6 flex flex-wrap gap-3">
                            <Link href="/consultation" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-500 text-white text-sm font-semibold hover:bg-indigo-600 transition-all">Discuss {s.title} <ArrowRight className="w-4 h-4" /></Link>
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
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Business Email Plans</h2>
            <p className="text-gray-600">Professional email hosting with your custom domain.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {emailPlans.map((plan, i) => (
              <motion.div key={plan.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className={`rounded-2xl p-6 ${plan.popular ? "bg-navy-900 text-white shadow-2xl scale-105 border-2 border-gold-400" : "bg-white border border-gray-200"}`}>
                {plan.popular && <div className="text-xs font-bold text-gold-400 uppercase mb-2">Recommended</div>}
                <h3 className={`text-lg font-bold ${plan.popular ? "text-white" : "text-navy-900"}`}>{plan.name}</h3>
                <div className="mt-3 mb-6">
                  <span className={`text-3xl font-bold ${plan.popular ? "text-white" : "text-navy-900"}`}>{plan.price}</span>
                  <span className={`text-sm ${plan.popular ? "text-gray-300" : "text-gray-500"}`}>{plan.period}</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <CheckCircle2 className={`w-4 h-4 shrink-0 ${plan.popular ? "text-gold-400" : "text-green-500"}`} />
                      <span className={`text-sm ${plan.popular ? "text-gray-200" : "text-gray-600"}`}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/consultation" className={`block text-center py-2.5 rounded-xl text-sm font-semibold transition-all ${plan.popular ? "bg-gold-400 text-navy-900 hover:bg-gold-300" : "bg-navy-900 text-white hover:bg-navy-800"}`}>Get Started</Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-indigo-600 to-navy-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Get Your Professional Email Today</h2>
          <p className="text-indigo-100 mb-8">Look professional from day one with @yourcompany.com email.</p>
          <Link href="/consultation" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-navy-900 font-bold hover:bg-gray-100 transition-all shadow-xl">Set Up Business Email <ArrowRight className="w-5 h-5" /></Link>
        </div>
      </section>
    </div>
  );
}
