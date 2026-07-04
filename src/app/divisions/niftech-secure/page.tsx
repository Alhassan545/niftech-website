"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Shield, Search, Eye, AlertTriangle, GraduationCap, Lock, Server, ArrowRight, CheckCircle2, ChevronDown, Settings, Zap, Layers, FileCheck } from "lucide-react";

interface SecurityService {
  icon: React.ElementType;
  title: string;
  desc: string;
  details: { overview: string; features: string[]; benefits: string[]; tools: string[] };
}

const services: SecurityService[] = [
  {
    icon: Search, title: "Penetration Testing", desc: "Simulated attacks to identify vulnerabilities before hackers do. Web, network, and application testing.",
    details: {
      overview: "Penetration testing (ethical hacking) simulates real-world cyber attacks against your systems to identify exploitable vulnerabilities before malicious actors do. Our certified testers use the same tools and techniques as attackers — but with your permission and for your benefit. We test web applications, internal and external networks, wireless networks, APIs, and mobile applications. Every engagement concludes with a detailed report containing risk-rated findings and a prioritized remediation roadmap.",
      features: ["External network penetration testing — scanning internet-facing systems for vulnerabilities", "Internal network testing — simulating an insider threat or compromised employee workstation", "Web application testing — OWASP Top 10 coverage including SQL injection, XSS, CSRF, and authentication bypass", "API security testing — REST and GraphQL endpoint validation for authentication and authorization flaws", "Wireless network testing — rogue access point detection, WPA/WPA2 cracking, and evil twin attacks", "Social engineering — phishing campaigns, pretexting, and physical security testing", "Detailed risk report with CVSS severity scores and evidence (screenshots, PoC exploits)", "Executive summary for leadership and technical remediation guide for IT teams"],
      benefits: ["Discover vulnerabilities before attackers exploit them", "Meet compliance requirements for PCI-DSS, ISO 27001, SOC 2, and HIPAA", "Validate effectiveness of existing security controls", "Reduce the risk and cost of a real data breach", "Gain confidence in your security posture with third-party validation"],
      tools: ["Nmap", "Burp Suite Pro", "Metasploit", "Wireshark", "Kali Linux", "Nessus", "OWASP ZAP", "Cobalt Strike"],
    },
  },
  {
    icon: Eye, title: "Security Audits & Compliance", desc: "Comprehensive reviews of your security posture, policies, and infrastructure compliance.",
    details: {
      overview: "A security audit is a systematic evaluation of your organization's information systems, policies, procedures, and controls. NIFTECH conducts thorough audits aligned with international frameworks such as ISO 27001, NIST Cybersecurity Framework, CIS Controls, and SOC 2. We assess your technical infrastructure, review documentation, interview key personnel, and deliver a gap analysis with a clear roadmap to compliance. Our audits are ideal for organizations preparing for certification, responding to regulatory requirements, or wanting an independent assessment of their security maturity.",
      features: ["Gap analysis against ISO 27001, NIST CSF, CIS Controls, or SOC 2 frameworks", "Technical infrastructure review — firewalls, servers, endpoints, cloud configurations", "Policy and documentation review — security policies, acceptable use, data classification", "Access control audit — user permissions, privileged accounts, password policies", "Network architecture review — segmentation, traffic flow, VPN, and wireless security", "Data protection assessment — encryption, backup, retention, and handling procedures", "Compliance readiness report with prioritized findings and remediation recommendations", "Executive presentation and board-level security posture summary"],
      benefits: ["Understand your current security maturity level with an objective assessment", "Identify and prioritize gaps before regulators or attackers find them", "Prepare for ISO 27001, SOC 2, PCI-DSS, or GDPR certification", "Demonstrate due diligence to clients, partners, and stakeholders", "Get a clear roadmap from current state to desired compliance level"],
      tools: ["ISO 27001", "NIST CSF", "CIS Controls v8", "SOC 2 Type II", "GDPR", "PCI-DSS", "COBIT", "Qualys"],
    },
  },
  {
    icon: Server, title: "SOC Monitoring (24/7)", desc: "24/7 Security Operations Center monitoring, threat detection, and incident alerting.",
    details: {
      overview: "Our Security Operations Center (SOC) provides round-the-clock monitoring of your entire digital environment. Using advanced Security Information and Event Management (SIEM) systems, threat intelligence feeds, and expert analysts, we detect and respond to security threats in real time. NIFTECH SOC monitors your networks, servers, endpoints, cloud workloads, and applications for signs of compromise, suspicious activity, and policy violations. Every alert is triaged, investigated, and escalated according to defined severity levels and response procedures.",
      features: ["24/7/365 real-time monitoring of networks, servers, endpoints, and cloud environments", "SIEM deployment and management (Wazuh, Splunk, or Elastic SIEM)", "Threat detection with correlation rules, behavioral analytics, and anomaly detection", "Incident triage and investigation — every alert analyzed by human analysts", "Automated threat intelligence integration for known IOCs (Indicators of Compromise)", "Monthly security posture reports with trends, incidents, and recommendations", "Custom alerting rules tailored to your organization's risk profile", "Integration with your existing IT and security tools"],
      benefits: ["Detect threats in minutes, not months — average dwell time reduced from 200+ days", "Continuous protection without hiring a full in-house security team", "Meet compliance requirements for continuous monitoring (ISO 27001, PCI-DSS)", "Rapid incident escalation with guaranteed response SLAs", "Reduce overall security costs by 40-60% compared to building an in-house SOC"],
      tools: ["Wazuh SIEM", "Splunk", "Elastic Security", "MITRE ATT&CK", "CrowdStrike", "SentinelOne", "TheHive", "VirusTotal"],
    },
  },
  {
    icon: AlertTriangle, title: "Vulnerability Assessments", desc: "Systematic scanning and analysis to identify weaknesses across your digital assets.",
    details: {
      overview: "Vulnerability assessment is the process of systematically identifying, quantifying, and ranking security weaknesses in your systems, networks, and applications. Unlike penetration testing which attempts to exploit vulnerabilities, assessment focuses on comprehensive discovery and categorization. NIFTECH conducts both automated scanning and manual validation to ensure accuracy, minimize false positives, and deliver actionable results. We recommend quarterly assessments as a minimum, with continuous scanning for high-risk environments.",
      features: ["Automated vulnerability scanning of internal and external networks", "Web application vulnerability scanning for OWASP Top 10 issues", "Cloud configuration assessment for AWS, Azure, and Google Cloud", "Endpoint vulnerability assessment across Windows, Linux, and macOS", "Database security scanning for misconfigurations and known CVEs", "False positive validation — manual review to confirm real vulnerabilities", "Risk-rated vulnerability report with CVSS scores and remediation priorities", "Trend analysis showing vulnerability posture improvement over time"],
      benefits: ["Identify all known vulnerabilities across your entire infrastructure", "Prioritize remediation based on risk severity and business impact", "Track security improvement over time with trend reporting", "Meet regulatory requirements for regular vulnerability scanning", "Significantly reduce your attack surface with systematic patching"],
      tools: ["Nessus Professional", "OpenVAS", "Qualys", "Rapid7 InsightVM", "Nikto", "Nuclei", "Trivy", "ScoutSuite"],
    },
  },
  {
    icon: Shield, title: "Incident Response", desc: "Rapid response team for cyber attacks, data breaches, and security emergencies.",
    details: {
      overview: "When a cyber attack or data breach occurs, every minute counts. NIFTECH's Incident Response (IR) team provides rapid, expert assistance to contain threats, minimize damage, investigate root causes, and restore operations. Our IR service covers the complete incident lifecycle — from initial detection and containment through forensic investigation, eradication, recovery, and post-incident analysis. We also help organizations develop Incident Response Plans (IRPs) before incidents occur, ensuring your team knows exactly what to do when an attack happens.",
      features: ["Emergency response with 24-hour SLA for critical incidents", "Incident containment — isolating affected systems to prevent lateral movement", "Digital forensic investigation — evidence collection, chain of custody, timeline reconstruction", "Malware analysis — reverse engineering malware to understand attack vectors", "Root cause analysis — identifying how the breach occurred and what was compromised", "System recovery and restoration — rebuilding compromised systems securely", "Post-incident report with findings, timeline, and lessons learned", "Incident Response Plan (IRP) development and tabletop exercises"],
      benefits: ["Minimize breach damage with rapid, expert containment", "Preserve forensic evidence for legal proceedings or law enforcement", "Understand exactly what happened and what data was affected", "Meet regulatory breach notification requirements with documented response", "Prevent recurrence with root cause analysis and hardened defenses"],
      tools: ["Velociraptor", "Volatility", "Autopsy", "FTK Imager", "YARA", "Wireshark", "TheHive", "MITRE ATT&CK"],
    },
  },
  {
    icon: GraduationCap, title: "Security Awareness Training", desc: "Employee training programs to build a human firewall against social engineering.",
    details: {
      overview: "Over 90% of successful cyber attacks begin with a human error — typically a phishing email. NIFTECH's Security Awareness Training transforms your employees from your biggest vulnerability into your strongest defense. Our programs combine engaging interactive content, realistic phishing simulations, role-based training modules, and measurable outcomes to build a genuine security culture across your organization. We customize every program to your industry, risk profile, and employee roles.",
      features: ["Customized training programs tailored to your organization's industry and risk profile", "Realistic phishing simulation campaigns — emails, SMS, and voice phishing", "Interactive e-learning modules with quizzes and completion certificates", "Role-based training — specific content for executives, finance, IT, and general staff", "Social engineering awareness — phishing, pretexting, tailgating, and baiting", "Compliance training modules for GDPR, data protection, and industry regulations", "Monthly security awareness newsletters and tips", "Detailed reporting — completion rates, phishing click rates, improvement trends"],
      benefits: ["Reduce successful phishing attacks by up to 75% within 6 months", "Build a security-conscious culture across your entire organization", "Meet compliance requirements for security awareness training", "Protect against social engineering — the #1 attack vector globally", "Measurable improvement with before/after metrics and reporting"],
      tools: ["KnowBe4", "Gophish", "Custom LMS", "Microsoft 365 Attack Simulator", "Video Training", "Interactive Quizzes", "Phishing Dashboards", "Certificate System"],
    },
  },
];

const stats = [
  { value: "500+", label: "Security Assessments" },
  { value: "99.9%", label: "Threat Detection Rate" },
  { value: "24/7", label: "Monitoring Coverage" },
  { value: "<15min", label: "Incident Response" },
];

export default function NiftechSecurePage() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyber-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-red-500 rounded-full blur-[150px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 mb-6">
              <Shield className="w-4 h-4 text-red-400" />
              <span className="text-sm font-medium text-red-300">NIFTECH Secure Division</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Enterprise <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-cyber-400">Cybersecurity</span> Solutions
            </h1>
            <p className="text-lg text-gray-300 mb-4 leading-relaxed">
              Protecting organizations with advanced threat detection, penetration testing, security audits, and 24/7 SOC monitoring. Your digital fortress starts here.
            </p>
            <p className="text-sm text-red-200/60 mb-8">Click any service below to read the full details.</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/consultation" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold hover:from-red-600 hover:to-red-700 transition-all shadow-lg">
                Get Security Assessment <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/emergency" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-white font-medium hover:bg-white/5 transition-all">
                Emergency Response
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
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Security Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Comprehensive cybersecurity services to protect, detect, and respond to threats. Click any service for full details.</p>
          </div>
          <div className="space-y-4">
            {services.map((s, i) => {
              const isOpen = expanded === s.title;
              return (
                <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className={`rounded-2xl border transition-all duration-300 ${isOpen ? "border-red-300 shadow-xl shadow-red-100/50" : "border-gray-100 hover:border-red-200 hover:shadow-lg"}`}>
                  <button onClick={() => setExpanded(isOpen ? null : s.title)} className="w-full flex items-center gap-4 p-6 text-left cursor-pointer">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${isOpen ? "bg-red-500" : "bg-red-50"}`}>
                      <s.icon className={`w-6 h-6 ${isOpen ? "text-white" : "text-red-500"}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-navy-900 text-lg">{s.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{s.desc}</p>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-red-500" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }} className="overflow-hidden">
                        <div className="px-6 pb-8 border-t border-gray-100">
                          <div className="mt-6 mb-8">
                            <h4 className="text-sm font-bold uppercase tracking-wider text-red-600 mb-3">Overview</h4>
                            <p className="text-gray-700 leading-relaxed">{s.details.overview}</p>
                          </div>
                          <div className="grid md:grid-cols-2 gap-8">
                            <div>
                              <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-4 flex items-center gap-2"><Settings className="w-4 h-4 text-red-500" /> What&apos;s Included</h4>
                              <ul className="space-y-2.5">{s.details.features.map((f) => (<li key={f} className="flex items-start gap-2.5 text-sm text-gray-700"><CheckCircle2 className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />{f}</li>))}</ul>
                            </div>
                            <div>
                              <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-4 flex items-center gap-2"><Zap className="w-4 h-4 text-gold-500" /> Key Benefits</h4>
                              <ul className="space-y-2.5">{s.details.benefits.map((b) => (<li key={b} className="flex items-start gap-2.5 text-sm text-gray-700"><CheckCircle2 className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />{b}</li>))}</ul>
                            </div>
                          </div>
                          <div className="mt-8 bg-navy-50 rounded-xl p-5">
                            <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-3">Tools & Frameworks</h4>
                            <div className="flex flex-wrap gap-2">{s.details.tools.map((t) => (<span key={t} className="px-3 py-1.5 bg-white rounded-lg text-xs font-medium text-navy-700 border border-navy-100">{t}</span>))}</div>
                          </div>
                          <div className="mt-6 flex flex-wrap gap-3">
                            <Link href="/consultation" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-500 text-white text-sm font-semibold hover:bg-red-600 transition-all">Discuss {s.title} <ArrowRight className="w-4 h-4" /></Link>
                            <Link href="/cyber-health-check" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-all">Free Health Check</Link>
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
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-6">Why NIFTECH Secure?</h2>
              <div className="space-y-4">
                {["Certified security professionals with global expertise", "24/7 real-time threat monitoring and response", "Compliance with ISO 27001, GDPR, and industry standards", "Tailored security solutions for African enterprises", "Proactive threat intelligence and vulnerability management", "Rapid incident response with guaranteed SLAs"].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-navy-900 to-navy-800 rounded-2xl p-8 text-white">
              <Lock className="w-12 h-12 text-red-400 mb-4" />
              <h3 className="text-xl font-bold mb-3">Security Assessment</h3>
              <p className="text-gray-300 text-sm mb-6">Get a comprehensive security assessment of your organization&apos;s digital infrastructure. Identify vulnerabilities before attackers do.</p>
              <Link href="/cyber-health-check" className="inline-flex items-center gap-2 text-sm font-semibold text-cyber-400 hover:text-cyber-300">Start Free Health Check <ArrowRight className="w-4 h-4" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-red-600 to-navy-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Protect Your Organization Today</h2>
          <p className="text-lg text-red-100 mb-8">Don&apos;t wait for a breach. Get proactive security from NIFTECH Secure.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/consultation" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-navy-900 font-bold hover:bg-gray-100 transition-all shadow-xl">Book Security Consultation <ArrowRight className="w-5 h-5" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
