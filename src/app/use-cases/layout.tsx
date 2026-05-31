import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Use Cases | NIFTECH Cyber Security Firm",
  description: "Real-world scenarios showing how NIFTECH helps organizations solve cybersecurity, IT, and digital transformation challenges.",
  openGraph: {
    title: "Use Cases | NIFTECH Cyber Security Firm",
    description: "See how NIFTECH solves real-world cybersecurity and IT challenges.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
