import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Why NIFTECH",
  description:
    "Discover why organizations choose NIFTECH — security-first thinking, corporate-grade delivery, scalable solutions, and trusted innovation in cybersecurity and IT services.",
  openGraph: {
    title: "Why NIFTECH | Trust, Security & Innovation",
    description: "Why leading organizations choose NIFTECH for cybersecurity and IT solutions.",
  },
};

export default function WhyNiftechLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
