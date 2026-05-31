"use client";

import { useState } from "react";
import { DemoShell } from "@/components/demo/demo-shell";
import { StatCard, DataTable, StatusBadge, ActivityFeed, MiniBarChart } from "@/components/demo/demo-widgets";

const SIDEBAR = [
  { label: "Overview", icon: "LayoutDashboard" },
  { label: "Revenue", icon: "DollarSign" },
  { label: "Customers", icon: "Users", count: 234 },
  { label: "Projects", icon: "FolderKanban", count: 12 },
  { label: "Team", icon: "UserCircle", count: 18 },
  { label: "Reports", icon: "FileText" },
];

const PROJECTS = [
  { id: "PRJ-101", name: "E-Commerce Platform Redesign", client: "Freetown Mart", budget: "$12,000", progress: "75%", status: "In-Progress" },
  { id: "PRJ-102", name: "School MIS Implementation", client: "Bright Academy", budget: "$8,500", progress: "90%", status: "In-Progress" },
  { id: "PRJ-103", name: "Network Security Audit", client: "SL Microfinance", budget: "$4,200", progress: "100%", status: "Completed" },
  { id: "PRJ-104", name: "Corporate Website Build", client: "Apex Logistics", budget: "$6,800", progress: "45%", status: "In-Progress" },
  { id: "PRJ-105", name: "Cloud Migration", client: "HealthFirst Clinic", budget: "$15,000", progress: "20%", status: "In-Progress" },
  { id: "PRJ-106", name: "HR System Setup", client: "TrustAid NGO", budget: "$5,500", progress: "100%", status: "Completed" },
];

const CUSTOMERS = [
  { id: "CUS-001", name: "Freetown Mart", industry: "Retail", revenue: "$18,400", projects: 3, status: "Active" },
  { id: "CUS-002", name: "Bright Academy", industry: "Education", revenue: "$12,800", projects: 2, status: "Active" },
  { id: "CUS-003", name: "SL Microfinance", industry: "Finance", revenue: "$8,600", projects: 2, status: "Active" },
  { id: "CUS-004", name: "TrustAid NGO", industry: "Non-Profit", revenue: "$14,200", projects: 4, status: "Active" },
  { id: "CUS-005", name: "Apex Logistics", industry: "Logistics", revenue: "$6,800", projects: 1, status: "Active" },
  { id: "CUS-006", name: "HealthFirst Clinic", industry: "Healthcare", revenue: "$15,000", projects: 1, status: "Active" },
];

const ACTIVITY = [
  { text: "Invoice paid: Freetown Mart — $4,500", time: "2 hours ago", type: "success" as const },
  { text: "New project started: Cloud Migration for HealthFirst", time: "5 hours ago", type: "info" as const },
  { text: "Milestone reached: Bright Academy — 90% complete", time: "1 day ago", type: "success" as const },
  { text: "Overdue invoice: Apex Logistics — $2,800", time: "2 days ago", type: "warning" as const },
  { text: "Project completed: Network Security Audit", time: "3 days ago", type: "success" as const },
];

export default function BusinessDashboardDemo() {
  const [active, setActive] = useState("Overview");

  return (
    <DemoShell name="BizPulse" color="from-purple-600 to-violet-600" icon="BarChart3" sidebarItems={SIDEBAR} activeItem={active} onItemChange={setActive}>
      {active === "Overview" && (
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-bold text-navy-900">Business Overview</h2>
            <p className="text-sm text-gray-500">Executive performance dashboard — Q2 2025</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Total Revenue" value="$75.8K" change="+18% vs Q1" trend="up" icon="DollarSign" color="bg-green-50 text-green-600" />
            <StatCard label="Active Projects" value={4} change="2 near completion" trend="up" icon="FolderKanban" color="bg-purple-50 text-purple-600" />
            <StatCard label="Active Clients" value={234} change="+12 this month" trend="up" icon="Users" color="bg-blue-50 text-blue-600" />
            <StatCard label="Team Members" value={18} change="2 open positions" trend="neutral" icon="UserCircle" color="bg-amber-50 text-amber-600" />
          </div>
          <div className="grid lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-4">
              <h3 className="text-sm font-semibold text-navy-900 mb-3">Monthly Revenue ($K)</h3>
              <MiniBarChart data={[9.2, 11.5, 8.8, 14.3, 12.1, 10.6, 13.8]} color="bg-purple-500" />
              <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                <span>Oct</span><span>Nov</span><span>Dec</span><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span>
              </div>
            </div>
            <ActivityFeed items={ACTIVITY.slice(0, 4)} />
          </div>
        </div>
      )}

      {active === "Projects" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Projects</h2>
              <p className="text-sm text-gray-500">Active and completed projects</p>
            </div>
            <button className="px-4 py-2 rounded-lg bg-purple-600 text-white text-sm font-medium hover:bg-purple-700 transition-colors">+ New Project</button>
          </div>
          <DataTable
            columns={[
              { key: "id", label: "ID" },
              { key: "name", label: "Project", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "client", label: "Client" },
              { key: "budget", label: "Budget" },
              { key: "progress", label: "Progress" },
              { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
            ]}
            data={PROJECTS}
          />
        </div>
      )}

      {active === "Customers" && (
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-navy-900">Customers</h2>
            <p className="text-sm text-gray-500">Client accounts and revenue tracking</p>
          </div>
          <DataTable
            columns={[
              { key: "id", label: "ID" },
              { key: "name", label: "Company", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "industry", label: "Industry" },
              { key: "revenue", label: "Revenue" },
              { key: "projects", label: "Projects" },
              { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
            ]}
            data={CUSTOMERS}
          />
        </div>
      )}

      {active === "Revenue" && (
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-navy-900">Revenue Breakdown</h2>
            <p className="text-sm text-gray-500">Financial performance — Q2 2025</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Gross Revenue" value="$75.8K" change="+18% vs Q1" trend="up" icon="DollarSign" color="bg-green-50 text-green-600" />
            <StatCard label="Expenses" value="$42.1K" change="Cost management" trend="neutral" icon="CreditCard" color="bg-red-50 text-red-600" />
            <StatCard label="Net Profit" value="$33.7K" change="+24% margin" trend="up" icon="TrendingUp" color="bg-purple-50 text-purple-600" />
            <StatCard label="Outstanding" value="$8.2K" change="3 invoices" trend="down" icon="FileText" color="bg-amber-50 text-amber-600" />
          </div>
          <DataTable
            title="Revenue by Service Line"
            columns={[
              { key: "service", label: "Service", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "revenue", label: "Revenue" },
              { key: "projects", label: "Projects" },
              { key: "margin", label: "Margin" },
              { key: "growth", label: "Growth" },
            ]}
            data={[
              { service: "Cybersecurity Services", revenue: "$28,400", projects: 8, margin: "52%", growth: "+22%" },
              { service: "Web & Software Development", revenue: "$19,300", projects: 5, margin: "45%", growth: "+15%" },
              { service: "Managed IT Services", revenue: "$15,600", projects: 12, margin: "38%", growth: "+8%" },
              { service: "Cloud Solutions", revenue: "$8,200", projects: 3, margin: "48%", growth: "+35%" },
              { service: "Training & Consulting", revenue: "$4,300", projects: 6, margin: "62%", growth: "+12%" },
            ]}
          />
        </div>
      )}

      {active === "Team" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Team Performance</h2>
              <p className="text-sm text-gray-500">18 team members — productivity overview</p>
            </div>
          </div>
          <DataTable
            columns={[
              { key: "name", label: "Team Member", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "role", label: "Role" },
              { key: "projects", label: "Active Projects" },
              { key: "completed", label: "Completed" },
              { key: "utilization", label: "Utilization", render: (v) => <span className={Number(String(v).replace('%','')) >= 80 ? "text-green-600 font-bold" : "text-amber-600 font-bold"}>{String(v)}</span> },
              { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
            ]}
            data={[
              { name: "Aminata Sesay", role: "Senior Developer", projects: 3, completed: 12, utilization: "92%", status: "Active" },
              { name: "Mohamed Kamara", role: "Security Analyst", projects: 2, completed: 8, utilization: "85%", status: "Active" },
              { name: "Fatmata Bangura", role: "Project Manager", projects: 4, completed: 15, utilization: "95%", status: "Active" },
              { name: "Ibrahim Turay", role: "Account Executive", projects: 2, completed: 6, utilization: "78%", status: "Active" },
              { name: "David Williams", role: "IT Support Lead", projects: 3, completed: 20, utilization: "88%", status: "Active" },
              { name: "Isata Jalloh", role: "Cloud Engineer", projects: 1, completed: 4, utilization: "72%", status: "Active" },
            ]}
          />
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h3 className="text-sm font-semibold text-navy-900 mb-3">Team Utilization (Last 7 Months)</h3>
            <MiniBarChart data={[78, 82, 85, 88, 84, 90, 87]} color="bg-purple-500" />
            <div className="flex justify-between text-[10px] text-gray-400 mt-1">
              <span>Oct</span><span>Nov</span><span>Dec</span><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span>
            </div>
          </div>
        </div>
      )}

      {active === "Reports" && (
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-navy-900">Business Reports</h2>
            <p className="text-sm text-gray-500">Executive insights and analytics</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: "Monthly P&L Statement", desc: "Profit and loss breakdown for the current month", date: "Generated Apr 28" },
              { title: "Client Revenue Report", desc: "Revenue contribution by client account", date: "Generated Apr 27" },
              { title: "Project Profitability", desc: "Margin analysis per active and completed project", date: "Generated Apr 25" },
              { title: "Cash Flow Forecast", desc: "Projected cash inflows and outflows for Q3", date: "Generated Apr 24" },
              { title: "Team Productivity", desc: "Individual and team utilization and output metrics", date: "Generated Apr 22" },
              { title: "Pipeline Forecast", desc: "Projected revenue from current sales pipeline", date: "Generated Apr 20" },
            ].map((r) => (
              <div key={r.title} className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer">
                <h4 className="text-sm font-bold text-navy-900 mb-1">{r.title}</h4>
                <p className="text-xs text-gray-500 mb-3">{r.desc}</p>
                <span className="text-[10px] text-gray-400">{r.date}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </DemoShell>
  );
}
