export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  industry: string;
  challenge: string;
  solution: string;
  results: string;
  metrics: { label: string; value: string }[];
  tags: string[];
  featured: boolean;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "educational-institution-network-hardening",
    title: "Securing a National Educational Institution's Network Infrastructure",
    client: "Freetown International Academy",
    industry: "Education",
    challenge:
      "The institution's network was built over several years without a cohesive security strategy. Multiple unmanaged access points, flat network architecture, and outdated firmware created significant security vulnerabilities. Student and administrative systems shared the same network segment, and there was no intrusion detection capability.",
    solution:
      "NIFTECH conducted a comprehensive network assessment and implemented a multi-phase hardening project. We redesigned the network architecture with proper segmentation, deployed managed firewalls, implemented 802.1X authentication, upgraded all network devices to current firmware, and deployed a network-based intrusion detection system. We also established ongoing monitoring and maintenance procedures.",
    results:
      "The institution achieved a 95% reduction in unauthorized network access attempts, complete separation of student and administrative networks, real-time threat detection capability, and compliance with educational data protection requirements. Staff reported improved network performance and reliability.",
    metrics: [
      { label: "Unauthorized Access Reduction", value: "95%" },
      { label: "Network Uptime Improvement", value: "99.5%" },
      { label: "Security Incidents", value: "Zero in 12 months" },
      { label: "Compliance Status", value: "Fully Compliant" },
    ],
    tags: ["education", "network-security", "infrastructure"],
    featured: true,
  },
  {
    slug: "sme-cybersecurity-upgrade",
    title: "Comprehensive Cybersecurity Upgrade for a Growing SME",
    client: "SierraConnect Technologies",
    industry: "Technology",
    challenge:
      "As the company grew from 15 to 80 employees, their ad-hoc IT security measures became inadequate. They experienced a minor ransomware incident that disrupted operations for three days, exposing the need for a systematic approach to cybersecurity. Employee devices were inconsistently protected, and there were no formal security policies or incident response procedures.",
    solution:
      "NIFTECH developed and implemented a comprehensive cybersecurity program including endpoint protection deployment across all devices, email security gateway implementation, security awareness training for all staff, incident response plan development, regular vulnerability assessments, and managed security monitoring. We also established security policies and procedures aligned with industry best practices.",
    results:
      "The company has experienced zero successful attacks since implementation. Employee phishing susceptibility dropped from 42% to under 5% after training. The managed security service provides continuous monitoring without requiring dedicated internal security staff, saving the company significant hiring costs.",
    metrics: [
      { label: "Successful Attacks Post-Implementation", value: "Zero" },
      { label: "Phishing Susceptibility Reduction", value: "42% → 5%" },
      { label: "Security Incident Response Time", value: "Under 30 minutes" },
      { label: "Annual Security Cost Savings", value: "40%" },
    ],
    tags: ["sme", "cybersecurity", "managed-services"],
    featured: true,
  },
  {
    slug: "ngo-it-support-transformation",
    title: "Transforming IT Operations for a Regional NGO",
    client: "West Africa Health Initiative",
    industry: "NGO / Healthcare",
    challenge:
      "The organization operated across multiple field offices with no centralized IT management. Each office had independently configured systems, inconsistent backup procedures, and no standardized security measures. Data sharing between offices relied on unsecured email attachments, and IT support was reactive and inconsistent.",
    solution:
      "NIFTECH implemented a centralized IT management framework across all offices. We deployed a secure cloud infrastructure for data sharing and collaboration, standardized endpoint configurations, implemented centralized backup with offsite replication, established VPN connectivity between offices, and provided a managed help desk service. Security policies were developed specifically for the NGO's operational context.",
    results:
      "The organization achieved unified IT operations across all offices, a 70% reduction in IT-related disruptions, secure and compliant data handling for sensitive health information, and predictable IT costs through a managed services agreement. Staff productivity improved measurably with reliable, standardized IT services.",
    metrics: [
      { label: "IT Disruption Reduction", value: "70%" },
      { label: "Data Security Compliance", value: "100%" },
      { label: "Help Desk Resolution Time", value: "Under 4 hours" },
      { label: "Offices Connected Securely", value: "All 6 locations" },
    ],
    tags: ["ngo", "managed-it", "healthcare", "cloud"],
    featured: true,
  },
  {
    slug: "email-security-financial-services",
    title: "Email Security Overhaul for a Financial Services Firm",
    client: "Freetown Commerce Bank",
    industry: "Banking & Finance",
    challenge:
      "The firm was experiencing increasing volumes of sophisticated phishing attacks targeting employees with access to financial systems. Several near-miss incidents involving business email compromise attempts highlighted the urgent need for enhanced email security. Existing email filtering was basic and failed to catch targeted attacks.",
    solution:
      "NIFTECH deployed an advanced email security gateway with AI-powered threat detection, implemented DMARC, SPF, and DKIM email authentication, conducted targeted phishing simulations and training, established email encryption for sensitive communications, and created an email security incident response process. We also implemented data loss prevention rules to prevent sensitive data from leaving the organization via email.",
    results:
      "Phishing emails reaching employee inboxes dropped by 98%. The firm passed a regulatory email security audit with zero findings. Business email compromise attempts are now detected and blocked automatically. Employee reporting of suspicious emails increased by 300%, indicating improved security awareness.",
    metrics: [
      { label: "Phishing Email Reduction", value: "98%" },
      { label: "BEC Attempts Blocked", value: "100%" },
      { label: "Regulatory Audit Findings", value: "Zero" },
      { label: "Suspicious Email Reporting", value: "+300%" },
    ],
    tags: ["email-security", "financial-services", "phishing"],
    featured: false,
  },
  {
    slug: "infrastructure-modernization-government",
    title: "Government Agency Infrastructure Modernization",
    client: "Sierra Leone Agricultural Development Agency",
    industry: "Government",
    challenge:
      "The agency operated on aging infrastructure with servers running end-of-life operating systems, unmanaged network equipment, and no disaster recovery capability. Critical agricultural data and citizen records were at risk due to hardware failures and security vulnerabilities. The existing IT setup could not support the agency's digitization goals.",
    solution:
      "NIFTECH planned and executed a phased infrastructure modernization project. We deployed new server infrastructure with virtualization, implemented proper network architecture with security controls, established automated backup and disaster recovery, migrated legacy applications to supported platforms, and implemented security monitoring. The project included comprehensive documentation and staff training to ensure sustainability.",
    results:
      "The agency now operates on modern, secure infrastructure capable of supporting their digital transformation objectives. System reliability improved to 99.9% uptime, disaster recovery capability was established with tested procedures, and the security posture was elevated from ad-hoc to structured and monitored.",
    metrics: [
      { label: "System Uptime", value: "99.9%" },
      { label: "Recovery Point Objective", value: "4 hours" },
      { label: "Legacy Systems Migrated", value: "100%" },
      { label: "Staff Trained", value: "All IT personnel" },
    ],
    tags: ["government", "infrastructure", "modernization", "disaster-recovery"],
    featured: true,
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}

export function getFeaturedCaseStudies(): CaseStudy[] {
  return caseStudies.filter((cs) => cs.featured);
}
