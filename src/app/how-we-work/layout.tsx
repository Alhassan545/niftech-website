import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How We Work | NIFTECH Cyber Security Firm",
  description: "Our proven 10-step process from consultation to continuous improvement. Learn how NIFTECH delivers professional cybersecurity and IT solutions.",
  openGraph: {
    title: "How We Work | NIFTECH Cyber Security Firm",
    description: "Our proven process for delivering professional cybersecurity and IT solutions.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
