export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  icon: string;
  details: string[];
}

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: "Discover",
    description: "We begin by understanding your organization, your operations, your technology landscape, and your specific challenges and objectives.",
    icon: "Search",
    details: [
      "Stakeholder interviews and needs analysis",
      "Technology environment review",
      "Business process understanding",
      "Risk and threat landscape assessment",
    ],
  },
  {
    step: 2,
    title: "Assess",
    description: "We conduct a thorough assessment of your current security posture, infrastructure, and operational readiness to identify vulnerabilities and opportunities.",
    icon: "ClipboardCheck",
    details: [
      "Security posture evaluation",
      "Vulnerability scanning and analysis",
      "Infrastructure health assessment",
      "Gap analysis and risk scoring",
    ],
  },
  {
    step: 3,
    title: "Protect",
    description: "We design and implement tailored security solutions and IT improvements that address your specific risks and strengthen your digital resilience.",
    icon: "Shield",
    details: [
      "Solution design and architecture",
      "Security controls implementation",
      "Infrastructure hardening and optimization",
      "Staff training and awareness programs",
    ],
  },
  {
    step: 4,
    title: "Support",
    description: "We provide ongoing monitoring, management, and support to ensure your systems remain secure, available, and performing at their best.",
    icon: "Headphones",
    details: [
      "Continuous monitoring and alerting",
      "Incident response and recovery",
      "Technical support and helpdesk",
      "Regular reporting and communication",
    ],
  },
  {
    step: 5,
    title: "Improve",
    description: "We continuously review, refine, and improve your security posture and IT operations based on emerging threats, changing needs, and new opportunities.",
    icon: "TrendingUp",
    details: [
      "Periodic security reassessments",
      "Technology roadmap planning",
      "Threat intelligence updates",
      "Continuous improvement recommendations",
    ],
  },
];
