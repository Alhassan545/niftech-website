"use client";

import { Download, Users, Briefcase, CalendarClock, Clock, TrendingUp, Laptop, FileText } from "lucide-react";

const reports = [
  { type: "employees", label: "Employee Report", description: "All employee profiles, roles, and status.", icon: Users },
  { type: "projects", label: "Project Report", description: "Project status, priority, budget, and progress.", icon: Briefcase },
  { type: "leave", label: "Leave Report", description: "All leave requests and approval status.", icon: CalendarClock },
  { type: "attendance", label: "Attendance Report", description: "Clock-in/out records (last 1000 entries).", icon: Clock },
  { type: "crm", label: "CRM / Sales Report", description: "Opportunities, stage, and pipeline value.", icon: TrendingUp },
  { type: "assets", label: "Company Assets Report", description: "Hardware, software, and license inventory.", icon: Laptop },
  { type: "invoices", label: "Financial Report", description: "Invoices, amounts, and payment status.", icon: FileText },
];

export default function AdminReportsPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-navy-900">Reports</h1>
        <p className="text-sm text-gray-500 mt-1">Generate and download CSV reports across the organization.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {reports.map((r) => (
          <div key={r.type} className="bg-white rounded-xl border border-gray-100 p-5 flex flex-col">
            <div className="w-10 h-10 rounded-lg bg-cyber-50 flex items-center justify-center mb-3">
              <r.icon className="w-5 h-5 text-cyber-600" />
            </div>
            <h3 className="font-bold text-navy-900">{r.label}</h3>
            <p className="text-xs text-gray-500 mt-1 flex-1">{r.description}</p>
            <a
              href={`/api/admin/reports/export?type=${r.type}`}
              className="mt-4 inline-flex items-center justify-center gap-1.5 text-sm font-semibold px-3 py-2 rounded-lg border border-gray-200 hover:border-cyber-300 hover:bg-cyber-50 text-navy-900 transition-colors"
            >
              <Download className="w-4 h-4" /> Download CSV
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
