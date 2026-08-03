import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with NIFTECH Cyber Security Firm. Reach out for cybersecurity consultations, IT support, emergency incident response, or partnership inquiries.",
  openGraph: {
    title: "Contact Us | NIFTECH Cyber Security Firm",
    description:
      "Contact NIFTECH for cybersecurity consultations, IT support, and emergency incident response.",
    url: "https://niftechsl.com/contact",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
