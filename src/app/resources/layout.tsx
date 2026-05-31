import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Access NIFTECH's cybersecurity resources — guides, whitepapers, checklists, and tools to help your organization strengthen its security posture.",
  openGraph: {
    title: "Resources | NIFTECH Cyber Security Firm",
    description:
      "Free cybersecurity guides, checklists, and resources from NIFTECH to strengthen your digital defenses.",
  },
};

export default function ResourcesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
