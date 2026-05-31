import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Innovation Lab",
  description:
    "NIFTECH Labs — our research and innovation unit exploring AI-driven cybersecurity, local digital innovation, and next-generation technology solutions for Africa and beyond.",
  openGraph: {
    title: "NIFTECH Labs | Innovation & Research",
    description: "Exploring AI, cybersecurity, and digital innovation at NIFTECH Labs.",
  },
};

export default function InnovationLabLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
