import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join NIFTECH Cyber Security Firm — explore open positions in cybersecurity, IT engineering, training, and more. Build your career on the frontline of cyber defense.",
  openGraph: {
    title: "Careers | NIFTECH Cyber Security Firm",
    description:
      "Explore career opportunities at NIFTECH and help secure Africa's digital future.",
    url: "https://niftech.com/careers",
  },
};

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
