import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Emergency Response",
  description:
    "Report a security incident or IT emergency. NIFTECH's incident response team provides rapid, confidential support for organizations under active threat.",
  openGraph: {
    title: "Emergency Response | NIFTECH Cyber Security Firm",
    description:
      "Immediate cybersecurity incident response and emergency IT support from NIFTECH.",
  },
};

export default function EmergencyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
