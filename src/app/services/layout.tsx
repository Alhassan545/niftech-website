import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore NIFTECH's comprehensive cybersecurity, IT solutions, and training services — from penetration testing to cloud security and managed IT.",
  openGraph: {
    title: "Services | NIFTECH Cyber Security Firm",
    description:
      "Comprehensive cybersecurity and IT solutions tailored for businesses of all sizes across Africa.",
    url: "https://niftech.com/services",
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
