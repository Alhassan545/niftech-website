import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Service Packages",
  description:
    "Explore NIFTECH's pre-configured service packages for cybersecurity, IT support, and digital solutions. Transparent pricing for every organization size.",
  openGraph: {
    title: "Service Packages | NIFTECH Cyber Security Firm",
    description:
      "Pre-configured cybersecurity and IT service packages with transparent pricing from NIFTECH.",
  },
};

export default function PackagesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
