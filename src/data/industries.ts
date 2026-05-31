export interface Industry {
  slug: string;
  title: string;
  description: string;
  icon: string;
  image?: string;
  challenges: string[];
  solutions: string[];
}

export const industries: Industry[] = [
  {
    slug: "government",
    title: "Government",
    description:
      "Protecting critical government infrastructure, securing citizen data, and enabling secure digital government services with robust cybersecurity frameworks and reliable IT systems.",
    icon: "Building2",
    image: "/images/industries/government.webp",
    challenges: [
      "Legacy infrastructure with known vulnerabilities",
      "Protecting sensitive citizen data and national records",
      "Meeting regulatory and compliance mandates",
      "Enabling secure digital government services",
    ],
    solutions: [
      "Infrastructure modernization and hardening",
      "Data protection and encryption implementation",
      "Compliance framework development and audit preparation",
      "Secure e-government platform support",
    ],
  },
  {
    slug: "ngos",
    title: "NGOs & International Organizations",
    description:
      "Enabling NGOs to protect sensitive program data, secure field operations, and maintain donor trust through practical, cost-effective cybersecurity and IT solutions.",
    icon: "Heart",
    image: "/images/industries/ngos.webp",
    challenges: [
      "Securing operations across multiple field locations",
      "Protecting beneficiary and program data",
      "Limited IT budgets and technical staff",
      "Maintaining donor trust and data compliance",
    ],
    solutions: [
      "Centralized IT management across locations",
      "Cost-effective security solutions for NGO budgets",
      "Data protection and secure collaboration platforms",
      "Staff cybersecurity awareness training programs",
    ],
  },
  {
    slug: "education",
    title: "Education",
    description:
      "Securing educational institutions, protecting student data, enabling safe digital learning environments, and building cybersecurity awareness among students and staff.",
    icon: "GraduationCap",
    image: "/images/industries/education.webp",
    challenges: [
      "Large, diverse user populations with varying tech literacy",
      "Protecting student records and research data",
      "Open network environments vulnerable to attack",
      "Budget constraints limiting security investments",
    ],
    solutions: [
      "Network segmentation and access control",
      "Student data protection and privacy compliance",
      "Cybersecurity education and awareness programs",
      "Affordable managed security services for schools",
    ],
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    description:
      "Protecting patient data, securing medical systems, and ensuring healthcare operations remain available and compliant through specialized cybersecurity services.",
    icon: "Stethoscope",
    image: "/images/industries/healthcare.webp",
    challenges: [
      "Protecting sensitive patient health information",
      "Securing connected medical devices and systems",
      "Ensuring system availability for critical care",
      "Meeting health data regulatory requirements",
    ],
    solutions: [
      "Health data encryption and access controls",
      "Medical device security assessment",
      "High-availability infrastructure design",
      "Healthcare compliance consulting and implementation",
    ],
  },
  {
    slug: "banking-finance",
    title: "Banking & Finance",
    description:
      "Delivering advanced cybersecurity for financial institutions to protect transactions, prevent fraud, ensure regulatory compliance, and maintain customer trust.",
    icon: "Landmark",
    image: "/images/industries/banking-finance.webp",
    challenges: [
      "Sophisticated fraud and cyber theft attempts",
      "Strict regulatory and compliance requirements",
      "Protecting high-value transaction systems",
      "Securing mobile and digital banking platforms",
    ],
    solutions: [
      "Advanced threat detection and fraud prevention",
      "Regulatory compliance support (PCI DSS, etc.)",
      "Transaction system security hardening",
      "Mobile banking security assessment and testing",
    ],
  },
  {
    slug: "smes",
    title: "Small & Medium Enterprises",
    description:
      "Providing affordable, practical cybersecurity and IT solutions that help SMEs protect their business, meet customer expectations, and grow securely.",
    icon: "Store",
    image: "/images/industries/smes.webp",
    challenges: [
      "Limited budgets for dedicated security staff",
      "Growing digital presence without growing security",
      "Vulnerability to ransomware and phishing",
      "Lack of formal IT policies and procedures",
    ],
    solutions: [
      "Affordable managed security packages for SMEs",
      "Cybersecurity awareness training for all staff",
      "Email and endpoint protection deployment",
      "IT policy development and implementation",
    ],
  },
  {
    slug: "startups",
    title: "Startups",
    description:
      "Helping startups build security into their products and operations from day one, establishing trust with customers and investors through strong security practices.",
    icon: "Rocket",
    image: "/images/industries/startups.webp",
    challenges: [
      "Building products quickly without compromising security",
      "Limited resources for dedicated security teams",
      "Meeting investor and customer security expectations",
      "Scaling security alongside business growth",
    ],
    solutions: [
      "Security-by-design consulting for new products",
      "Cloud security configuration and review",
      "Scalable security architecture planning",
      "Penetration testing for new applications",
    ],
  },
  {
    slug: "telecommunications",
    title: "Telecommunications",
    description:
      "Securing telecommunications infrastructure, protecting subscriber data, and ensuring network reliability through specialized cybersecurity services for telcos.",
    icon: "Radio",
    image: "/images/industries/telecommunications.webp",
    challenges: [
      "Protecting vast network infrastructure",
      "Securing subscriber personal data",
      "DDoS attacks and service disruption threats",
      "Regulatory compliance across jurisdictions",
    ],
    solutions: [
      "Network infrastructure security hardening",
      "Subscriber data protection and privacy",
      "DDoS mitigation and resilience planning",
      "Telecom regulatory compliance support",
    ],
  },
  {
    slug: "e-commerce",
    title: "E-Commerce",
    description:
      "Protecting online businesses, securing payment transactions, preventing fraud, and building customer trust through comprehensive e-commerce security solutions.",
    icon: "ShoppingCart",
    image: "/images/industries/e-commerce.webp",
    challenges: [
      "Payment fraud and transaction security",
      "Protecting customer personal and financial data",
      "Website and application security vulnerabilities",
      "Maintaining trust and reputation online",
    ],
    solutions: [
      "Payment security and PCI compliance",
      "Web application security testing",
      "Customer data protection implementation",
      "Fraud detection and prevention systems",
    ],
  },
  {
    slug: "private-enterprises",
    title: "Private Enterprises",
    description:
      "Delivering enterprise-grade cybersecurity and IT solutions that protect corporate assets, intellectual property, and business operations across all sectors.",
    icon: "Building",
    image: "/images/industries/private-enterprises.webp",
    challenges: [
      "Protecting intellectual property and trade secrets",
      "Complex IT environments with multiple systems",
      "Insider threats and access control challenges",
      "Business continuity and disaster recovery",
    ],
    solutions: [
      "Enterprise security architecture design",
      "Data loss prevention implementation",
      "Identity and access management",
      "Business continuity and disaster recovery planning",
    ],
  },
];
