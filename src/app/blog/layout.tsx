import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Stay informed with NIFTECH's cybersecurity blog — expert insights, threat intelligence, best practices, and industry news for African businesses and beyond.",
  openGraph: {
    title: "Blog | NIFTECH Cyber Security Firm",
    description:
      "Expert cybersecurity insights, threat intelligence, and best practices from NIFTECH.",
    url: "https://niftech.com/blog",
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
