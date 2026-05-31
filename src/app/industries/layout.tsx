import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "NIFTECH serves government, healthcare, education, finance, telecom, and more with tailored cybersecurity and IT solutions for each industry's unique challenges.",
  openGraph: {
    title: "Industries We Serve | NIFTECH Cyber Security Firm",
    description:
      "Tailored cybersecurity and IT solutions for every industry — government, healthcare, finance, education, and more.",
    url: "https://niftech.com/industries",
  },
};

export default function IndustriesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
