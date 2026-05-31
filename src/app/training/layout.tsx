import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Training & Academy",
  description:
    "Build cyber skills that matter with NIFTECH's training programs — from cybersecurity awareness to advanced ethical hacking, tailored for teams and individuals.",
  openGraph: {
    title: "Training & Academy | NIFTECH Cyber Security Firm",
    description:
      "Expert-led cybersecurity training programs, workshops, and certifications from NIFTECH Academy.",
    url: "https://niftech.com/training",
  },
};

export default function TrainingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
