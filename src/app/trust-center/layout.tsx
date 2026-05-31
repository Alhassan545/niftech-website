import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Trust Center | NIFTECH Cyber Security Firm",
  description: "Our security commitments, confidentiality policies, and trust principles. Learn how NIFTECH protects your data and delivers with integrity.",
  openGraph: {
    title: "Trust Center | NIFTECH Cyber Security Firm",
    description: "Our security commitments, confidentiality policies, and trust principles.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
