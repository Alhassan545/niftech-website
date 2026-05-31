import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Downloads | NIFTECH Cyber Security Firm",
  description: "Download NIFTECH's company profile, service brochure, capability statement, and cybersecurity checklists.",
  openGraph: {
    title: "Downloads | NIFTECH Cyber Security Firm",
    description: "Download our company profile, service brochure, and cybersecurity checklists.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
