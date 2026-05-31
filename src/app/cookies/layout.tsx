import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Notice",
  description: "Learn how NIFTECH Cyber Security Firm uses cookies and similar technologies on our website.",
};

export default function CookiesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
