import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "End-to-end technology solutions from NIFTECH — cybersecurity, managed IT, cloud migration, digital transformation, and more, tailored to your organization.",
  openGraph: {
    title: "Solutions | NIFTECH Cyber Security Firm",
    description:
      "Tailored cybersecurity and IT solutions for organizations of every size, from NIFTECH.",
  },
};

export default function SolutionsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
