import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Request a Demo | NIFTECH Cyber Security Firm",
  description: "See our solutions in action. Request a personalized live demo of NIFTECH's management systems, dashboards, and digital platforms.",
  openGraph: {
    title: "Request a Demo | NIFTECH Cyber Security Firm",
    description: "See our solutions in action. Request a personalized live demo.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
