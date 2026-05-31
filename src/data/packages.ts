export interface PackageFeature {
  text: string;
  included: boolean;
}

export interface PricingPackage {
  slug: string;
  name: string;
  tier: "starter" | "growth" | "professional" | "enterprise";
  tagline: string;
  target: string;
  features: PackageFeature[];
  support: string;
  recommended?: boolean;
  cta: string;
}

export const packages: PricingPackage[] = [
  {
    slug: "starter",
    name: "Starter",
    tier: "starter",
    tagline: "Essential protection for small teams",
    target: "Small businesses, sole proprietors, and early-stage startups with up to 10 users.",
    features: [
      { text: "Initial security assessment", included: true },
      { text: "Email security configuration", included: true },
      { text: "Basic endpoint protection", included: true },
      { text: "Security awareness orientation", included: true },
      { text: "Monthly security report", included: true },
      { text: "Email support (business hours)", included: true },
      { text: "Network monitoring", included: false },
      { text: "Incident response planning", included: false },
      { text: "Compliance support", included: false },
      { text: "Dedicated account manager", included: false },
    ],
    support: "Email support during business hours with 24-hour response time.",
    cta: "Get Started",
  },
  {
    slug: "growth",
    name: "Growth",
    tier: "growth",
    tagline: "Comprehensive security for growing businesses",
    target: "Growing SMEs, professional offices, and organizations with 10-50 users.",
    recommended: true,
    features: [
      { text: "Comprehensive security assessment", included: true },
      { text: "Email and phishing protection", included: true },
      { text: "Advanced endpoint protection", included: true },
      { text: "Staff cybersecurity training program", included: true },
      { text: "Weekly security monitoring reports", included: true },
      { text: "Priority email and phone support", included: true },
      { text: "Network security monitoring", included: true },
      { text: "Incident response planning", included: true },
      { text: "Compliance support", included: false },
      { text: "Dedicated account manager", included: false },
    ],
    support: "Priority email and phone support with 4-hour response time during business hours.",
    cta: "Choose Growth",
  },
  {
    slug: "professional",
    name: "Professional",
    tier: "professional",
    tagline: "Enterprise-grade protection for serious organizations",
    target: "Established organizations, NGOs, educational institutions, and companies with 50-200 users.",
    features: [
      { text: "Full penetration testing and assessment", included: true },
      { text: "Advanced email and endpoint protection", included: true },
      { text: "Advanced endpoint and server protection", included: true },
      { text: "Quarterly staff training and simulations", included: true },
      { text: "Real-time security monitoring dashboard", included: true },
      { text: "Priority support with escalation path", included: true },
      { text: "24/7 network and infrastructure monitoring", included: true },
      { text: "Incident response and recovery support", included: true },
      { text: "Compliance framework and audit preparation", included: true },
      { text: "Dedicated account manager", included: false },
    ],
    support: "Priority support with 2-hour response time and incident escalation procedures.",
    cta: "Go Professional",
  },
  {
    slug: "enterprise",
    name: "Enterprise",
    tier: "enterprise",
    tagline: "Tailored security partnership for large organizations",
    target: "Large enterprises, government agencies, and institutions with 200+ users or complex requirements.",
    features: [
      { text: "Custom security architecture design", included: true },
      { text: "Full-spectrum threat protection", included: true },
      { text: "Advanced SOC-level monitoring", included: true },
      { text: "Continuous training and awareness programs", included: true },
      { text: "Executive security dashboard and reporting", included: true },
      { text: "24/7 dedicated support team", included: true },
      { text: "Infrastructure and cloud security management", included: true },
      { text: "Full incident response retainer", included: true },
      { text: "Full regulatory compliance management", included: true },
      { text: "Dedicated senior account manager", included: true },
    ],
    support: "24/7 dedicated support with named account manager and guaranteed 1-hour response time.",
    cta: "Contact Us",
  },
];
