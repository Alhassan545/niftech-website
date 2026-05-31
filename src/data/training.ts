export interface TrainingProgram {
  slug: string;
  title: string;
  description: string;
  duration: string;
  level: string;
  audience: string[];
  topics: string[];
  icon: string;
}

export const trainingPrograms: TrainingProgram[] = [
  {
    slug: "cybersecurity-awareness",
    title: "Cybersecurity Awareness Training",
    description:
      "Comprehensive awareness training that equips employees with the knowledge and skills to recognize and respond to cyber threats. Covers phishing, social engineering, password security, safe browsing, and incident reporting.",
    duration: "1–2 days",
    level: "Beginner",
    audience: ["All employees", "Management", "Executive teams"],
    topics: [
      "Understanding the cyber threat landscape",
      "Recognizing phishing and social engineering",
      "Password security and authentication",
      "Safe internet and email practices",
      "Data protection and privacy",
      "Incident reporting procedures",
    ],
    icon: "ShieldAlert",
  },
  {
    slug: "ethical-hacking-basics",
    title: "Ethical Hacking Basics",
    description:
      "An introduction to ethical hacking concepts and techniques. Participants learn how attackers think, common attack methods, and basic penetration testing tools and techniques in a controlled, legal environment.",
    duration: "3–5 days",
    level: "Intermediate",
    audience: ["IT professionals", "Security enthusiasts", "Computer science students"],
    topics: [
      "Introduction to ethical hacking and legal frameworks",
      "Reconnaissance and information gathering",
      "Scanning and enumeration techniques",
      "Common vulnerability exploitation",
      "Web application security basics",
      "Report writing and responsible disclosure",
    ],
    icon: "Terminal",
  },
  {
    slug: "network-security-fundamentals",
    title: "Network Security Fundamentals",
    description:
      "A practical training program covering the essential principles and practices of network security. Participants learn about network architecture, security controls, monitoring, and defense strategies.",
    duration: "3–5 days",
    level: "Intermediate",
    audience: ["Network administrators", "IT staff", "System administrators"],
    topics: [
      "Network architecture and security design",
      "Firewall configuration and management",
      "Intrusion detection and prevention",
      "VPN and secure remote access",
      "Wireless network security",
      "Network monitoring and incident detection",
    ],
    icon: "Network",
  },
  {
    slug: "digital-safety-workshops",
    title: "Digital Safety Workshops",
    description:
      "Interactive workshops designed for non-technical audiences covering essential digital safety practices. Ideal for community organizations, schools, and the general workforce.",
    duration: "Half day – 1 day",
    level: "Beginner",
    audience: ["General workforce", "Community groups", "Students", "Educators"],
    topics: [
      "Safe social media practices",
      "Mobile device security",
      "Online privacy protection",
      "Identifying scams and fraud",
      "Secure online transactions",
      "Digital identity protection",
    ],
    icon: "Users",
  },
  {
    slug: "ict-support-training",
    title: "ICT Support Training",
    description:
      "Practical, hands-on training for IT support professionals covering hardware troubleshooting, operating system management, networking basics, and help desk operations.",
    duration: "5–10 days",
    level: "Beginner to Intermediate",
    audience: ["IT support staff", "Help desk technicians", "Junior IT professionals"],
    topics: [
      "Hardware troubleshooting and maintenance",
      "Operating system installation and configuration",
      "Networking fundamentals and troubleshooting",
      "Help desk operations and ticketing",
      "Remote support tools and techniques",
      "Documentation and reporting",
    ],
    icon: "Wrench",
  },
  {
    slug: "student-mentorship",
    title: "Student Mentorship Program",
    description:
      "A structured mentorship program for computer science and IT students, providing guidance on career development, practical skills building, and industry exposure in cybersecurity and IT.",
    duration: "Ongoing (3–6 months)",
    level: "All levels",
    audience: ["University students", "College students", "Recent graduates"],
    topics: [
      "Career paths in cybersecurity and IT",
      "Building a professional portfolio",
      "Practical project guidance",
      "Industry certification roadmaps",
      "Networking and professional development",
      "Interview preparation and soft skills",
    ],
    icon: "BookOpen",
  },
  {
    slug: "staff-cyber-awareness",
    title: "Staff Cyber Awareness Training",
    description:
      "Targeted cybersecurity awareness training designed for organizational staff at all levels. Focuses on role-specific threats and defensive behaviors to build a security-conscious organizational culture.",
    duration: "1 day",
    level: "Beginner",
    audience: ["Organizational staff", "Department heads", "Administrative staff"],
    topics: [
      "Role-specific cyber threats",
      "Email security and phishing defense",
      "Secure document handling",
      "Access control and authentication",
      "Physical security awareness",
      "Building a security-first culture",
    ],
    icon: "Shield",
  },
  {
    slug: "seminars-workshops",
    title: "Seminars and Workshops",
    description:
      "Custom seminars and workshops on emerging cybersecurity topics, digital transformation, and technology trends. Ideal for conferences, corporate events, and institutional learning days.",
    duration: "Half day – 2 days",
    level: "Varies",
    audience: ["Professionals", "Executives", "Conference attendees", "Industry groups"],
    topics: [
      "Current cyber threat landscape",
      "Digital transformation strategies",
      "Cloud security considerations",
      "AI and cybersecurity",
      "Regulatory compliance updates",
      "Industry-specific security challenges",
    ],
    icon: "Presentation",
  },
];
