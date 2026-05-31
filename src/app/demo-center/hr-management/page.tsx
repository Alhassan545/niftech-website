"use client";

import { useState } from "react";
import { DemoShell } from "@/components/demo/demo-shell";
import { StatCard, DataTable, StatusBadge, ActivityFeed, MiniBarChart } from "@/components/demo/demo-widgets";

const SIDEBAR = [
  { label: "Dashboard", icon: "LayoutDashboard" },
  { label: "Employees", icon: "Users", count: 64 },
  { label: "Recruitment", icon: "UserPlus", count: 5 },
  { label: "Leave", icon: "CalendarOff", count: 8 },
  { label: "Payroll", icon: "CreditCard" },
  { label: "Performance", icon: "Award" },
  { label: "Departments", icon: "Building2", count: 7 },
];

const EMPLOYEES = [
  { id: "EMP-001", name: "Aminata Sesay", department: "Engineering", role: "Senior Developer", status: "Active", joined: "2023-03-15" },
  { id: "EMP-002", name: "Mohamed Kamara", department: "Cybersecurity", role: "Security Analyst", status: "Active", joined: "2023-06-01" },
  { id: "EMP-003", name: "Fatmata Bangura", department: "Operations", role: "Office Manager", status: "Active", joined: "2022-11-10" },
  { id: "EMP-004", name: "Ibrahim Turay", department: "Sales", role: "Account Executive", status: "Active", joined: "2024-01-20" },
  { id: "EMP-005", name: "Hawa Conteh", department: "HR", role: "HR Coordinator", status: "Active", joined: "2023-08-05" },
  { id: "EMP-006", name: "Abu Bakarr Koroma", department: "Engineering", role: "Junior Developer", status: "Inactive", joined: "2024-04-12" },
  { id: "EMP-007", name: "Isata Jalloh", department: "Finance", role: "Accountant", status: "Active", joined: "2022-07-22" },
  { id: "EMP-008", name: "David Williams", department: "Support", role: "IT Support Lead", status: "Active", joined: "2023-01-09" },
];

const LEAVE_REQUESTS = [
  { id: "LV-041", employee: "Aminata Sesay", type: "Annual Leave", from: "2025-05-01", to: "2025-05-05", days: 5, status: "Approved" },
  { id: "LV-042", employee: "Mohamed Kamara", type: "Sick Leave", from: "2025-04-28", to: "2025-04-29", days: 2, status: "Approved" },
  { id: "LV-043", employee: "Ibrahim Turay", type: "Annual Leave", from: "2025-05-10", to: "2025-05-16", days: 5, status: "Pending" },
  { id: "LV-044", employee: "Hawa Conteh", type: "Personal Leave", from: "2025-05-03", to: "2025-05-03", days: 1, status: "Pending" },
  { id: "LV-045", employee: "David Williams", type: "Annual Leave", from: "2025-05-20", to: "2025-05-30", days: 9, status: "Pending" },
];

const RECRUITMENT = [
  { id: "REC-011", position: "Cloud Engineer", department: "Engineering", applicants: 23, status: "Open", posted: "2025-04-10" },
  { id: "REC-012", position: "Marketing Officer", department: "Sales", applicants: 41, status: "Open", posted: "2025-04-05" },
  { id: "REC-013", position: "Security Analyst", department: "Cybersecurity", applicants: 18, status: "In-Progress", posted: "2025-03-20" },
  { id: "REC-014", position: "Finance Assistant", department: "Finance", applicants: 35, status: "Closed", posted: "2025-02-15" },
  { id: "REC-015", position: "Support Technician", department: "Support", applicants: 12, status: "Open", posted: "2025-04-18" },
];

const ACTIVITY = [
  { text: "Leave approved for Aminata Sesay — 5 days annual leave", time: "1 hour ago", type: "success" as const },
  { text: "New job application: Cloud Engineer — John Marrah", time: "3 hours ago", type: "info" as const },
  { text: "Payroll processed for April 2025 — 64 employees", time: "1 day ago", type: "success" as const },
  { text: "Performance review due for Engineering team", time: "2 days ago", type: "warning" as const },
  { text: "New hire onboarded: Abu Bakarr Koroma — Junior Developer", time: "3 days ago", type: "info" as const },
];

export default function HRManagementDemo() {
  const [active, setActive] = useState("Dashboard");

  return (
    <DemoShell name="HR Command" color="from-emerald-600 to-teal-600" icon="Users" sidebarItems={SIDEBAR} activeItem={active} onItemChange={setActive}>
      {active === "Dashboard" && (
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-bold text-navy-900">HR Dashboard</h2>
            <p className="text-sm text-gray-500">Human resource management overview</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Total Employees" value={64} change="+3 this quarter" trend="up" icon="Users" color="bg-emerald-50 text-emerald-600" />
            <StatCard label="Open Positions" value={3} change="5 applicants today" trend="neutral" icon="UserPlus" color="bg-blue-50 text-blue-600" />
            <StatCard label="Pending Leave" value={3} change="8 total requests" trend="neutral" icon="CalendarOff" color="bg-amber-50 text-amber-600" />
            <StatCard label="Departments" value={7} icon="Building2" color="bg-purple-50 text-purple-600" />
          </div>
          <div className="grid lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-4">
              <h3 className="text-sm font-semibold text-navy-900 mb-3">Headcount by Department</h3>
              <MiniBarChart data={[14, 10, 8, 12, 6, 5, 9]} color="bg-emerald-500" />
              <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                <span>Eng</span><span>Cyber</span><span>Ops</span><span>Sales</span><span>HR</span><span>Finance</span><span>Support</span>
              </div>
            </div>
            <ActivityFeed items={ACTIVITY.slice(0, 4)} />
          </div>
        </div>
      )}

      {active === "Employees" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Employees</h2>
              <p className="text-sm text-gray-500">64 employees across 7 departments</p>
            </div>
            <button className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition-colors">+ Add Employee</button>
          </div>
          <DataTable
            columns={[
              { key: "id", label: "ID" },
              { key: "name", label: "Name", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "department", label: "Department" },
              { key: "role", label: "Role" },
              { key: "joined", label: "Joined" },
              { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
            ]}
            data={EMPLOYEES}
          />
        </div>
      )}

      {active === "Recruitment" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Recruitment</h2>
              <p className="text-sm text-gray-500">Active job openings and pipeline</p>
            </div>
            <button className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition-colors">+ Post Position</button>
          </div>
          <DataTable
            columns={[
              { key: "id", label: "ID" },
              { key: "position", label: "Position", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "department", label: "Department" },
              { key: "applicants", label: "Applicants" },
              { key: "posted", label: "Posted" },
              { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
            ]}
            data={RECRUITMENT}
          />
        </div>
      )}

      {active === "Leave" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Leave Requests</h2>
              <p className="text-sm text-gray-500">Manage employee leave applications</p>
            </div>
          </div>
          <DataTable
            columns={[
              { key: "id", label: "ID" },
              { key: "employee", label: "Employee", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "type", label: "Type" },
              { key: "from", label: "From" },
              { key: "to", label: "To" },
              { key: "days", label: "Days" },
              { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
            ]}
            data={LEAVE_REQUESTS}
          />
        </div>
      )}

      {active === "Payroll" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Payroll</h2>
              <p className="text-sm text-gray-500">Monthly payroll processing — April 2025</p>
            </div>
            <button className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition-colors">Run Payroll</button>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Total Payroll" value="$48,200" change="April 2025" trend="neutral" icon="DollarSign" color="bg-green-50 text-green-600" />
            <StatCard label="Employees Paid" value={62} change="of 64 total" trend="up" icon="Users" color="bg-blue-50 text-blue-600" />
            <StatCard label="Deductions" value="$4,850" change="Tax + Insurance" trend="neutral" icon="FileText" color="bg-amber-50 text-amber-600" />
            <StatCard label="Net Disbursed" value="$43,350" icon="CreditCard" color="bg-emerald-50 text-emerald-600" />
          </div>
          <DataTable
            title="Payroll Summary"
            columns={[
              { key: "name", label: "Employee", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "department", label: "Department" },
              { key: "gross", label: "Gross" },
              { key: "deductions", label: "Deductions" },
              { key: "net", label: "Net Pay" },
              { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
            ]}
            data={[
              { name: "Aminata Sesay", department: "Engineering", gross: "$1,800", deductions: "$180", net: "$1,620", status: "Paid" },
              { name: "Mohamed Kamara", department: "Cybersecurity", gross: "$1,650", deductions: "$165", net: "$1,485", status: "Paid" },
              { name: "Fatmata Bangura", department: "Operations", gross: "$1,200", deductions: "$120", net: "$1,080", status: "Paid" },
              { name: "Ibrahim Turay", department: "Sales", gross: "$1,400", deductions: "$140", net: "$1,260", status: "Paid" },
              { name: "Abu Bakarr Koroma", department: "Engineering", gross: "$950", deductions: "$95", net: "$855", status: "Pending" },
              { name: "David Williams", department: "Support", gross: "$1,300", deductions: "$130", net: "$1,170", status: "Paid" },
            ]}
          />
        </div>
      )}

      {active === "Performance" && (
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-navy-900">Performance Reviews</h2>
            <p className="text-sm text-gray-500">Q1 2025 performance evaluations</p>
          </div>
          <DataTable
            columns={[
              { key: "name", label: "Employee", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "department", label: "Department" },
              { key: "rating", label: "Rating", render: (v) => <span className={Number(v) >= 4 ? "text-green-600 font-bold" : Number(v) >= 3 ? "text-amber-600 font-bold" : "text-red-600 font-bold"}>{String(v)}/5</span> },
              { key: "goals", label: "Goals Met" },
              { key: "reviewer", label: "Reviewed By" },
              { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
            ]}
            data={[
              { name: "Aminata Sesay", department: "Engineering", rating: 4.5, goals: "8/9", reviewer: "CTO", status: "Completed" },
              { name: "Mohamed Kamara", department: "Cybersecurity", rating: 4.2, goals: "7/8", reviewer: "CISO", status: "Completed" },
              { name: "Fatmata Bangura", department: "Operations", rating: 3.8, goals: "6/7", reviewer: "COO", status: "Completed" },
              { name: "Ibrahim Turay", department: "Sales", rating: 3.5, goals: "5/8", reviewer: "VP Sales", status: "Completed" },
              { name: "Hawa Conteh", department: "HR", rating: 4.0, goals: "7/8", reviewer: "CEO", status: "Completed" },
              { name: "David Williams", department: "Support", rating: 4.3, goals: "9/10", reviewer: "IT Director", status: "Completed" },
              { name: "Abu Bakarr Koroma", department: "Engineering", rating: 3.2, goals: "4/7", reviewer: "CTO", status: "Pending" },
            ]}
          />
        </div>
      )}

      {active === "Departments" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Departments</h2>
              <p className="text-sm text-gray-500">7 departments across the organization</p>
            </div>
            <button className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition-colors">+ Add Department</button>
          </div>
          <DataTable
            columns={[
              { key: "name", label: "Department", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "head", label: "Department Head" },
              { key: "employees", label: "Employees" },
              { key: "budget", label: "Monthly Budget" },
              { key: "openRoles", label: "Open Roles" },
            ]}
            data={[
              { name: "Engineering", head: "Aminata Sesay", employees: 14, budget: "$25,200", openRoles: 1 },
              { name: "Cybersecurity", head: "Mohamed Kamara", employees: 10, budget: "$18,500", openRoles: 1 },
              { name: "Operations", head: "Fatmata Bangura", employees: 8, budget: "$9,600", openRoles: 0 },
              { name: "Sales & Marketing", head: "Ibrahim Turay", employees: 12, budget: "$16,800", openRoles: 1 },
              { name: "Human Resources", head: "Hawa Conteh", employees: 6, budget: "$7,200", openRoles: 0 },
              { name: "Finance", head: "Isata Jalloh", employees: 5, budget: "$6,500", openRoles: 0 },
              { name: "IT Support", head: "David Williams", employees: 9, budget: "$11,700", openRoles: 1 },
            ]}
          />
        </div>
      )}
    </DemoShell>
  );
}
