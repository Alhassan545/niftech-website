import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Team | NIFTECH Cyber Security Firm",
  description: "Meet the NIFTECH team — cybersecurity experts, engineers, developers, and operations professionals delivering trusted IT solutions.",
  openGraph: {
    title: "Our Team | NIFTECH Cyber Security Firm",
    description: "Meet the NIFTECH team — cybersecurity experts, engineers, and developers.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
