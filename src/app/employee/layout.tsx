import type { Metadata } from "next";
import { EmployeeShell } from "@/components/employee/employee-shell";

export const metadata: Metadata = {
  title: "Employee Portal",
  description: "NIFTECH employee portal — timesheets, leave, attendance, and more.",
  robots: { index: false, follow: false },
};

export default function EmployeeLayout({ children }: { children: React.ReactNode }) {
  return <EmployeeShell>{children}</EmployeeShell>;
}
