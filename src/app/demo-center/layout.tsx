import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Demo Center",
  description:
    "Explore NIFTECH's interactive system demos — school management, HR, inventory, business dashboards, clinic administration, and more. See what we build before you commit.",
  openGraph: {
    title: "Demo Center | NIFTECH Cyber Security Firm",
    description:
      "Interactive demos of custom systems built by NIFTECH. Explore school, HR, inventory, and business management systems.",
  },
};

export default function DemoCenterLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
