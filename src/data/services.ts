export interface Service {
  slug: string;
  title: string;
  summary: string;
  description: string;
  icon: string;
  category: "cybersecurity" | "it-solutions" | "training" | "research";
  benefits: string[];
  useCases: string[];
  featured: boolean;
}

export const services: Service[] = [
  {
    slug: "penetration-testing",
    title: "Penetration Testing",
    summary:
      "Simulate real-world attacks to uncover vulnerabilities before malicious actors exploit them.",
    description:
      "Our penetration testing services go beyond automated scans. We employ certified ethical hackers who replicate advanced threat actor techniques across your network, web applications, APIs, and mobile platforms. Each engagement delivers a comprehensive report with prioritized findings and actionable remediation guidance.",
    icon: "Shield",
    category: "cybersecurity",
    benefits: [
      "Identify exploitable vulnerabilities before attackers do",
      "Meet regulatory and compliance requirements",
      "Validate existing security controls",
      "Reduce risk of data breaches and financial loss",
    ],
    useCases: [
      "Pre-launch security validation for web applications",
      "Annual compliance-driven penetration tests",
      "Post-incident security posture verification",
    ],
    featured: true,
  },
  {
    slug: "vulnerability-assessment",
    title: "Vulnerability Assessment",
    summary:
      "Comprehensive scanning and analysis to identify security weaknesses across your infrastructure.",
    description:
      "We conduct thorough vulnerability assessments using industry-leading tools and manual verification techniques. Our assessments cover network infrastructure, operating systems, applications, and databases, providing you with a clear picture of your security posture and a prioritized remediation roadmap.",
    icon: "Search",
    category: "cybersecurity",
    benefits: [
      "Complete visibility into security weaknesses",
      "Prioritized remediation recommendations",
      "Continuous monitoring and reassessment options",
      "Compliance-ready reporting",
    ],
    useCases: [
      "Quarterly security health checks",
      "New infrastructure deployment validation",
      "Merger and acquisition due diligence",
    ],
    featured: true,
  },
  {
    slug: "network-security",
    title: "Network Security",
    summary:
      "Design, implement, and manage robust network defenses to protect your critical data flows.",
    description:
      "NIFTECH delivers end-to-end network security services including firewall configuration, intrusion detection and prevention, network segmentation, VPN deployment, and continuous traffic monitoring. We architect security solutions that protect your data in transit while maintaining optimal network performance.",
    icon: "Network",
    category: "cybersecurity",
    benefits: [
      "Prevent unauthorized access to network resources",
      "Detect and block malicious traffic in real time",
      "Secure remote workforce connectivity",
      "Optimize network performance alongside security",
    ],
    useCases: [
      "Enterprise network hardening",
      "Branch office secure connectivity",
      "IoT device network isolation",
    ],
    featured: true,
  },
  {
    slug: "security-monitoring",
    title: "Security Monitoring",
    summary:
      "24/7 threat monitoring and real-time alerting to detect and respond to security incidents.",
    description:
      "Our Security Operations Center (SOC) capabilities provide round-the-clock monitoring of your digital assets. Using advanced SIEM technology, threat intelligence feeds, and behavioral analytics, we detect anomalies and potential threats before they escalate into full-blown incidents.",
    icon: "Eye",
    category: "cybersecurity",
    benefits: [
      "Real-time threat detection and alerting",
      "Reduced incident response time",
      "Comprehensive security event correlation",
      "Expert analysis and threat intelligence",
    ],
    useCases: [
      "Financial institutions requiring continuous monitoring",
      "Healthcare organizations protecting patient data",
      "Government agencies with sensitive information",
    ],
    featured: false,
  },
  {
    slug: "incident-response",
    title: "Incident Response",
    summary:
      "Rapid containment, investigation, and recovery when security incidents occur.",
    description:
      "When a breach or security incident occurs, every minute counts. Our incident response team provides rapid containment, forensic investigation, evidence preservation, and recovery services. We also develop and test incident response plans so your organization is prepared before an incident strikes.",
    icon: "AlertTriangle",
    category: "cybersecurity",
    benefits: [
      "Minimize damage from security breaches",
      "Preserve digital evidence for investigation",
      "Rapid recovery and business continuity",
      "Lessons learned to prevent recurrence",
    ],
    useCases: [
      "Ransomware attack response and recovery",
      "Data breach investigation and containment",
      "Insider threat investigation",
    ],
    featured: true,
  },
  {
    slug: "risk-assessment",
    title: "Risk Assessment",
    summary:
      "Evaluate your organization's risk landscape and develop strategies to mitigate threats.",
    description:
      "Our risk assessment services help organizations understand their threat landscape, identify critical assets, evaluate existing controls, and quantify risk exposure. We deliver actionable risk management strategies aligned with international standards including ISO 27001, NIST, and CIS frameworks.",
    icon: "BarChart3",
    category: "cybersecurity",
    benefits: [
      "Understand your complete risk profile",
      "Align security investments with business priorities",
      "Meet governance and regulatory requirements",
      "Build a risk-aware organizational culture",
    ],
    useCases: [
      "Annual enterprise risk assessments",
      "Third-party vendor risk evaluation",
      "Digital transformation risk planning",
    ],
    featured: false,
  },
  {
    slug: "cloud-security",
    title: "Cloud Security",
    summary:
      "Secure your cloud infrastructure, applications, and data across AWS, Azure, and GCP.",
    description:
      "As organizations migrate to the cloud, new attack surfaces emerge. NIFTECH provides comprehensive cloud security services including configuration audits, identity and access management, data encryption strategies, compliance monitoring, and cloud workload protection across major cloud platforms.",
    icon: "Cloud",
    category: "cybersecurity",
    benefits: [
      "Secure multi-cloud and hybrid environments",
      "Prevent cloud misconfigurations",
      "Protect sensitive data in the cloud",
      "Maintain compliance in cloud-first architectures",
    ],
    useCases: [
      "Cloud migration security planning",
      "SaaS application security review",
      "Cloud compliance auditing",
    ],
    featured: true,
  },
  {
    slug: "compliance-support",
    title: "Compliance Support",
    summary:
      "Navigate regulatory requirements and achieve compliance with industry standards.",
    description:
      "We help organizations achieve and maintain compliance with data protection regulations, industry standards, and governance frameworks. Our services include gap analysis, policy development, control implementation, audit preparation, and ongoing compliance monitoring for standards such as ISO 27001, GDPR, PCI DSS, and regional regulations.",
    icon: "FileCheck",
    category: "cybersecurity",
    benefits: [
      "Avoid regulatory fines and penalties",
      "Build customer trust through certified compliance",
      "Streamline audit preparation processes",
      "Establish robust governance frameworks",
    ],
    useCases: [
      "ISO 27001 certification readiness",
      "Data protection regulation compliance",
      "Financial industry regulatory compliance",
    ],
    featured: false,
  },
  {
    slug: "email-security",
    title: "Email Security",
    summary:
      "Protect your organization from phishing, spam, and email-borne threats.",
    description:
      "Email remains the primary attack vector for cyber threats. Our email security solutions include advanced threat filtering, phishing simulation and training, email encryption, DMARC/SPF/DKIM configuration, and secure email gateway deployment to protect your organization from business email compromise and data exfiltration.",
    icon: "Mail",
    category: "cybersecurity",
    benefits: [
      "Block phishing and spear-phishing attacks",
      "Prevent business email compromise",
      "Secure sensitive communications",
      "Reduce spam and malicious email volume",
    ],
    useCases: [
      "Enterprise email protection",
      "Executive anti-phishing programs",
      "Secure client communication channels",
    ],
    featured: false,
  },
  {
    slug: "endpoint-protection",
    title: "Endpoint Protection",
    summary:
      "Comprehensive endpoint security for workstations, servers, and mobile devices.",
    description:
      "Protect every device that connects to your network with our endpoint protection services. We deploy and manage next-generation antivirus, endpoint detection and response (EDR), device control policies, and patch management programs to secure laptops, desktops, servers, and mobile devices against advanced threats.",
    icon: "Laptop",
    category: "cybersecurity",
    benefits: [
      "Protect all endpoints from advanced malware",
      "Detect and respond to endpoint-level threats",
      "Manage and enforce security policies centrally",
      "Ensure timely patching and updates",
    ],
    useCases: [
      "Remote workforce endpoint security",
      "BYOD policy implementation",
      "Server and workstation hardening",
    ],
    featured: false,
  },
  {
    slug: "data-backup-recovery",
    title: "Data Backup and Recovery",
    summary:
      "Reliable backup solutions and disaster recovery planning to protect your critical data.",
    description:
      "Data loss can cripple an organization. NIFTECH implements robust backup strategies including automated backups, offsite and cloud replication, encryption at rest, and tested disaster recovery procedures. We ensure your organization can recover quickly from hardware failures, ransomware attacks, or natural disasters.",
    icon: "Database",
    category: "it-solutions",
    benefits: [
      "Protect against data loss from any cause",
      "Minimize downtime with rapid recovery",
      "Meet data retention regulatory requirements",
      "Peace of mind with tested recovery procedures",
    ],
    useCases: [
      "Business continuity planning",
      "Ransomware recovery preparation",
      "Regulatory data retention compliance",
    ],
    featured: false,
  },
  {
    slug: "it-consulting",
    title: "IT Consulting",
    summary:
      "Strategic technology advisory services to align IT with your business objectives.",
    description:
      "Our IT consulting services help organizations make informed technology decisions. We provide strategic planning, technology roadmaps, vendor evaluation, cost optimization, and digital transformation guidance. Whether you are a startup building your first IT infrastructure or an enterprise modernizing legacy systems, we deliver practical, actionable advice.",
    icon: "Lightbulb",
    category: "it-solutions",
    benefits: [
      "Align technology investments with business goals",
      "Reduce IT costs through optimization",
      "Leverage emerging technologies effectively",
      "Build scalable, future-proof IT architectures",
    ],
    useCases: [
      "Digital transformation strategy development",
      "IT infrastructure modernization planning",
      "Technology vendor selection and management",
    ],
    featured: true,
  },
  {
    slug: "network-setup-maintenance",
    title: "Network Setup and Maintenance",
    summary:
      "Professional network design, installation, and ongoing maintenance services.",
    description:
      "From initial network design to ongoing maintenance, NIFTECH provides complete networking services. We handle LAN/WAN design, structured cabling, wireless network deployment, network device configuration, performance optimization, and proactive monitoring to ensure your network runs reliably and securely.",
    icon: "Wifi",
    category: "it-solutions",
    benefits: [
      "Professionally designed network infrastructure",
      "Reliable connectivity and optimal performance",
      "Proactive maintenance reduces downtime",
      "Scalable architecture for business growth",
    ],
    useCases: [
      "New office network deployment",
      "Campus-wide wireless network design",
      "Network infrastructure upgrade and expansion",
    ],
    featured: false,
  },
  {
    slug: "system-administration",
    title: "System Administration",
    summary:
      "Expert management of servers, operating systems, and enterprise applications.",
    description:
      "Our system administration services cover server deployment, operating system management, Active Directory administration, virtualization, performance tuning, and system hardening. We keep your critical systems running smoothly, securely, and efficiently, whether on-premises or in the cloud.",
    icon: "Server",
    category: "it-solutions",
    benefits: [
      "Maximize system uptime and reliability",
      "Professional server and OS management",
      "Security hardening and patch management",
      "Performance optimization and capacity planning",
    ],
    useCases: [
      "Managed server administration",
      "Active Directory and identity management",
      "Virtualization environment management",
    ],
    featured: false,
  },
  {
    slug: "web-development",
    title: "Web Development",
    summary:
      "Custom, responsive, and secure websites and web applications for your business.",
    description:
      "NIFTECH builds modern, responsive, and secure web solutions tailored to your business needs. We develop corporate websites, web applications, e-commerce platforms, and internal portals using cutting-edge technologies. Every project is built with security, performance, and scalability as core requirements.",
    icon: "Globe",
    category: "it-solutions",
    benefits: [
      "Professional online presence for your brand",
      "Security-first development approach",
      "Responsive design across all devices",
      "SEO-optimized and performant websites",
    ],
    useCases: [
      "Corporate website development",
      "E-commerce platform development",
      "Internal web application development",
    ],
    featured: true,
  },
  {
    slug: "software-deployment",
    title: "Software Deployment",
    summary:
      "Efficient, tested software deployment and configuration management services.",
    description:
      "We handle the full software deployment lifecycle—from planning and testing through deployment and post-deployment support. Our services include enterprise application deployment, automated deployment pipelines, configuration management, and user training to ensure smooth technology rollouts across your organization.",
    icon: "Package",
    category: "it-solutions",
    benefits: [
      "Minimize deployment risks and downtime",
      "Standardized and repeatable deployment processes",
      "Comprehensive testing before production rollout",
      "Post-deployment monitoring and support",
    ],
    useCases: [
      "Enterprise software rollouts",
      "Automated deployment pipeline setup",
      "Legacy system migration and replacement",
    ],
    featured: false,
  },
  {
    slug: "ict-training",
    title: "ICT Training",
    summary:
      "Hands-on technology training programs for organizations, teams, and individuals.",
    description:
      "NIFTECH provides comprehensive ICT training programs designed for real-world application. Our training covers cybersecurity awareness, network administration, system management, cloud computing, and digital literacy. Programs are tailored for corporate teams, government staff, NGO personnel, students, and individual professionals.",
    icon: "GraduationCap",
    category: "training",
    benefits: [
      "Build internal technology capabilities",
      "Reduce human-factor security risks",
      "Hands-on, practical training approach",
      "Customized programs for your organization",
    ],
    useCases: [
      "Corporate cybersecurity awareness training",
      "IT team skills development",
      "Digital literacy programs for staff",
    ],
    featured: true,
  },
  {
    slug: "research-and-development",
    title: "Research & Development",
    summary:
      "Applied research and innovation in cybersecurity, AI, digital transformation, and emerging technologies.",
    description:
      "NIFTECH conducts applied research and development in cybersecurity, artificial intelligence, digital transformation, software systems, data analytics, blockchain, cloud computing, HealthTech, AgriTech, EdTech, and emerging technologies. We support institutions, businesses, government agencies, NGOs, and development partners with research-backed digital solutions, feasibility studies, technical assessments, innovation strategy, and technology implementation frameworks.",
    icon: "FlaskConical",
    category: "research",
    benefits: [
      "Research-backed, evidence-driven digital solutions",
      "Feasibility studies and technical assessments",
      "Innovation strategy and technology roadmaps",
      "Access to emerging technology expertise (AI, blockchain, IoT)",
    ],
    useCases: [
      "Technology feasibility studies for government and NGOs",
      "Innovation strategy for digital transformation programs",
      "Applied research for HealthTech, AgriTech, and EdTech solutions",
    ],
    featured: true,
  },
  {
    slug: "managed-it-services",
    title: "Managed IT Services",
    summary:
      "Comprehensive outsourced IT management for organizations of all sizes.",
    description:
      "Let NIFTECH manage your IT operations so you can focus on your core business. Our managed IT services include help desk support, infrastructure monitoring, patch management, backup management, vendor coordination, and strategic IT planning—all delivered under clear service level agreements.",
    icon: "Settings",
    category: "it-solutions",
    benefits: [
      "Predictable IT costs with flat-rate pricing",
      "Access to a full team of IT professionals",
      "Proactive monitoring prevents issues",
      "Focus on your business while we handle IT",
    ],
    useCases: [
      "SMEs needing full IT support without hiring in-house",
      "NGOs requiring reliable IT management",
      "Growing companies scaling their IT operations",
    ],
    featured: true,
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getFeaturedServices(): Service[] {
  return services.filter((s) => s.featured);
}

export function getServicesByCategory(category: string): Service[] {
  return services.filter((s) => s.category === category);
}
