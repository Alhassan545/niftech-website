import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cyber Health Check",
  description:
    "Free cybersecurity assessment tool. Evaluate your organization's security readiness in minutes and get actionable recommendations from NIFTECH.",
  openGraph: {
    title: "Cyber Health Check | NIFTECH Cyber Security Firm",
    description:
      "Assess your organization's cybersecurity readiness with NIFTECH's free interactive assessment tool.",
  },
};

export default function CyberHealthCheckLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
