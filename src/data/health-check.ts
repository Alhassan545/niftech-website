export interface HealthCheckCategory {
  id: string;
  title: string;
  icon: string;
  questions: HealthCheckQuestion[];
}

export interface HealthCheckQuestion {
  id: string;
  text: string;
  weight: number;
}

export const healthCheckCategories: HealthCheckCategory[] = [
  {
    id: "device-security",
    title: "Device Security",
    icon: "Monitor",
    questions: [
      { id: "ds1", text: "All company devices have up-to-date antivirus software installed", weight: 3 },
      { id: "ds2", text: "Operating systems and software are regularly updated and patched", weight: 3 },
      { id: "ds3", text: "Company devices are encrypted (full disk encryption)", weight: 2 },
      { id: "ds4", text: "Mobile devices used for work have security policies applied", weight: 2 },
    ],
  },
  {
    id: "email-protection",
    title: "Email Protection",
    icon: "Mail",
    questions: [
      { id: "ep1", text: "Email accounts have spam and phishing filters enabled", weight: 3 },
      { id: "ep2", text: "Staff can identify and report suspicious emails", weight: 3 },
      { id: "ep3", text: "Business email is hosted on a secure, professional platform", weight: 2 },
      { id: "ep4", text: "Email forwarding rules are regularly reviewed", weight: 1 },
    ],
  },
  {
    id: "password-hygiene",
    title: "Password Hygiene",
    icon: "KeyRound",
    questions: [
      { id: "ph1", text: "Strong password policies are enforced across the organization", weight: 3 },
      { id: "ph2", text: "Multi-factor authentication (MFA) is enabled on critical accounts", weight: 3 },
      { id: "ph3", text: "A password manager is used for managing credentials", weight: 2 },
      { id: "ph4", text: "Passwords are never shared via email or messaging apps", weight: 2 },
    ],
  },
  {
    id: "staff-awareness",
    title: "Staff Awareness",
    icon: "Users",
    questions: [
      { id: "sa1", text: "Staff have received cybersecurity awareness training", weight: 3 },
      { id: "sa2", text: "There is a clear procedure for reporting security incidents", weight: 3 },
      { id: "sa3", text: "Regular security reminders or updates are shared with staff", weight: 2 },
      { id: "sa4", text: "New employees receive security orientation during onboarding", weight: 2 },
    ],
  },
  {
    id: "backup-readiness",
    title: "Backup Readiness",
    icon: "Database",
    questions: [
      { id: "br1", text: "Critical business data is backed up regularly", weight: 3 },
      { id: "br2", text: "Backups are stored in a separate, secure location", weight: 3 },
      { id: "br3", text: "Backup restorations are tested periodically", weight: 2 },
      { id: "br4", text: "There is a documented data recovery plan", weight: 2 },
    ],
  },
  {
    id: "network-protection",
    title: "Network Protection",
    icon: "Wifi",
    questions: [
      { id: "np1", text: "Firewalls are configured and actively monitored", weight: 3 },
      { id: "np2", text: "Wi-Fi networks use strong encryption (WPA3 or WPA2)", weight: 2 },
      { id: "np3", text: "Guest Wi-Fi is separated from the main business network", weight: 2 },
      { id: "np4", text: "Remote access uses secure VPN connections", weight: 2 },
    ],
  },
  {
    id: "data-handling",
    title: "Data Handling",
    icon: "FileText",
    questions: [
      { id: "dh1", text: "Sensitive data is classified and handled according to policy", weight: 3 },
      { id: "dh2", text: "Data shared externally is encrypted or sent securely", weight: 2 },
      { id: "dh3", text: "There are clear data retention and disposal procedures", weight: 2 },
      { id: "dh4", text: "Personal data handling complies with relevant regulations", weight: 2 },
    ],
  },
  {
    id: "access-control",
    title: "Access Control",
    icon: "Lock",
    questions: [
      { id: "ac1", text: "User access is based on the principle of least privilege", weight: 3 },
      { id: "ac2", text: "Access to critical systems is logged and monitored", weight: 2 },
      { id: "ac3", text: "Former employees' access is promptly revoked", weight: 3 },
      { id: "ac4", text: "Administrative accounts are restricted and carefully managed", weight: 2 },
    ],
  },
];

export type RiskLevel = "low" | "moderate" | "high" | "critical";

export function getRiskLevel(score: number, maxScore: number): RiskLevel {
  const pct = (score / maxScore) * 100;
  if (pct >= 80) return "low";
  if (pct >= 60) return "moderate";
  if (pct >= 40) return "high";
  return "critical";
}

export const riskLevelConfig: Record<RiskLevel, { label: string; color: string; bg: string; description: string }> = {
  low: {
    label: "Low Risk",
    color: "text-green-600",
    bg: "bg-green-500",
    description: "Your organization demonstrates strong cybersecurity practices. Continue maintaining and improving your security posture.",
  },
  moderate: {
    label: "Moderate Risk",
    color: "text-yellow-600",
    bg: "bg-yellow-500",
    description: "Your organization has a reasonable security foundation but there are important areas that need strengthening to reduce risk.",
  },
  high: {
    label: "High Risk",
    color: "text-orange-600",
    bg: "bg-orange-500",
    description: "Your organization has significant security gaps that could lead to incidents. Immediate action is recommended.",
  },
  critical: {
    label: "Critical Risk",
    color: "text-red-600",
    bg: "bg-red-500",
    description: "Your organization is at serious risk of a cyber incident. Urgent professional assessment and remediation is strongly recommended.",
  },
};
