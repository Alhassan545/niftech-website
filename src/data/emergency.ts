export interface EmergencyCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  severity: "critical" | "high" | "medium";
}

export const emergencyCategories: EmergencyCategory[] = [
  {
    id: "malware-ransomware",
    title: "Malware or Ransomware Attack",
    description: "Your systems are infected with malicious software, files are encrypted, or you are being asked to pay a ransom.",
    icon: "Bug",
    severity: "critical",
  },
  {
    id: "unauthorized-access",
    title: "Unauthorized Access",
    description: "Someone has gained unauthorized access to your systems, accounts, or data without permission.",
    icon: "UserX",
    severity: "critical",
  },
  {
    id: "data-breach",
    title: "Data Breach or Data Loss",
    description: "Sensitive data has been exposed, stolen, or accidentally deleted and you need immediate assistance.",
    icon: "DatabaseZap",
    severity: "critical",
  },
  {
    id: "phishing-compromise",
    title: "Phishing or Account Compromise",
    description: "An employee clicked a suspicious link, provided credentials to a fake site, or an account has been taken over.",
    icon: "Fish",
    severity: "high",
  },
  {
    id: "network-failure",
    title: "Network Failure or Outage",
    description: "Your network is down, experiencing severe disruption, or you suspect a denial-of-service attack.",
    icon: "WifiOff",
    severity: "high",
  },
  {
    id: "suspicious-activity",
    title: "Suspicious Activity Detected",
    description: "You have noticed unusual behavior on your systems, unexpected emails, or strange account activity.",
    icon: "AlertTriangle",
    severity: "medium",
  },
  {
    id: "it-downtime",
    title: "Critical IT System Downtime",
    description: "A critical business system, server, or application is down and affecting your operations.",
    icon: "ServerCrash",
    severity: "high",
  },
  {
    id: "other-emergency",
    title: "Other Security Concern",
    description: "You have a security concern or IT emergency that does not fit the categories above but requires urgent attention.",
    icon: "ShieldAlert",
    severity: "medium",
  },
];
