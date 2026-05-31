export interface Resource {
  slug: string;
  title: string;
  description: string;
  category: "checklist" | "guide" | "toolkit";
  icon: string;
  items?: string[];
}

export const resources: Resource[] = [
  {
    slug: "sme-cybersecurity-checklist",
    title: "SME Cybersecurity Checklist",
    description: "A practical security checklist for small and medium businesses to evaluate and strengthen their cybersecurity posture.",
    category: "checklist",
    icon: "ShieldCheck",
    items: [
      "Firewall and network security configured",
      "Antivirus and endpoint protection on all devices",
      "Regular software and system updates applied",
      "Strong password policies enforced",
      "Multi-factor authentication enabled",
      "Regular data backups tested and verified",
      "Staff cybersecurity awareness training conducted",
      "Incident response plan documented",
      "Access controls and user permissions reviewed",
      "Third-party vendor security assessed",
    ],
  },
  {
    slug: "password-safety-guide",
    title: "Password Safety Guide",
    description: "Best practices for creating, managing, and protecting passwords across your organization.",
    category: "guide",
    icon: "KeyRound",
    items: [
      "Use passwords with 12+ characters combining letters, numbers, and symbols",
      "Never reuse passwords across different accounts",
      "Implement a password manager for your team",
      "Enable multi-factor authentication everywhere possible",
      "Change passwords immediately if a breach is suspected",
      "Never share passwords via email or messaging",
      "Use unique passwords for every critical system",
      "Conduct regular password audits",
    ],
  },
  {
    slug: "phishing-awareness-guide",
    title: "Phishing Awareness Guide",
    description: "Learn to recognize, avoid, and report phishing attacks that target organizations through email and social engineering.",
    category: "guide",
    icon: "Fish",
    items: [
      "Check sender email addresses carefully for spoofing",
      "Hover over links before clicking to verify destinations",
      "Be suspicious of urgent or threatening language",
      "Never provide credentials through email links",
      "Report suspicious emails to your IT team immediately",
      "Verify unexpected requests through a separate channel",
      "Be cautious of attachments from unknown senders",
      "Conduct regular phishing simulation exercises",
    ],
  },
  {
    slug: "employee-cyber-awareness",
    title: "Employee Cyber Awareness Checklist",
    description: "A comprehensive checklist for building a security-conscious workforce that protects your organization every day.",
    category: "checklist",
    icon: "Users",
    items: [
      "All staff completed cybersecurity awareness training",
      "Clean desk and clear screen policy in place",
      "Secure Wi-Fi usage guidelines provided",
      "Social media security guidelines distributed",
      "USB and removable media policies enforced",
      "Remote work security procedures documented",
      "Reporting procedures for security incidents known",
      "Regular refresher training sessions scheduled",
    ],
  },
  {
    slug: "backup-readiness-checklist",
    title: "Backup Readiness Checklist",
    description: "Ensure your organization's data is properly backed up, tested, and recoverable when you need it most.",
    category: "checklist",
    icon: "Database",
    items: [
      "All critical data identified and classified",
      "Automated backup schedule configured",
      "Backups stored in multiple locations (on-site + cloud)",
      "Backup encryption enabled",
      "Regular backup restoration tests conducted",
      "Recovery time objectives (RTO) defined",
      "Recovery point objectives (RPO) defined",
      "Backup monitoring and alerting active",
    ],
  },
  {
    slug: "digital-safety-quick-guide",
    title: "Digital Safety Quick Guide for Organizations",
    description: "A concise, actionable guide covering the essential digital safety practices every organization should implement immediately.",
    category: "toolkit",
    icon: "BookOpen",
    items: [
      "Install and maintain antivirus on all devices",
      "Keep all software and systems up to date",
      "Use strong, unique passwords with MFA",
      "Back up data regularly and test restorations",
      "Train staff on phishing and social engineering",
      "Secure your Wi-Fi networks",
      "Control who has access to what data",
      "Have an incident response plan ready",
    ],
  },
];
