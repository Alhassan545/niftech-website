import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "See how NIFTECH has delivered measurable cybersecurity and IT results for organizations across Africa — real challenges, real solutions, proven impact.",
  openGraph: {
    title: "Case Studies | NIFTECH Cyber Security Firm",
    description:
      "Real-world success stories showcasing NIFTECH's impact in cybersecurity and IT transformation.",
    url: "https://niftech.com/case-studies",
  },
};

export default function CaseStudiesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
