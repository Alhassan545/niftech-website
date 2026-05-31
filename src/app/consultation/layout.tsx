import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Consultation | NIFTECH Cyber Security Firm",
  description: "Schedule a free consultation with NIFTECH's cybersecurity and IT experts. Discuss your security needs, technology challenges, and digital transformation goals.",
  openGraph: {
    title: "Book a Consultation | NIFTECH Cyber Security Firm",
    description: "Schedule a free consultation with NIFTECH's cybersecurity and IT experts.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
