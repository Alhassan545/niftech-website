import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about NIFTECH Cyber Security Firm — our mission, values, and the expert team protecting organizations across Sierra Leone, Africa, and beyond.",
  openGraph: {
    title: "About Us | NIFTECH Cyber Security Firm",
    description:
      "Discover NIFTECH's mission to secure Africa's digital future through world-class cybersecurity and IT solutions.",
    url: "https://niftech.com/about",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
