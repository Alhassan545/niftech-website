"use client";

import { useState } from "react";
import { DemoShell } from "@/components/demo/demo-shell";
import { StatCard, DataTable, StatusBadge, ActivityFeed, MiniBarChart } from "@/components/demo/demo-widgets";

const SIDEBAR = [
  { label: "Dashboard", icon: "LayoutDashboard" },
  { label: "Contacts", icon: "Users", count: 389 },
  { label: "Deals", icon: "Handshake", count: 24 },
  { label: "Pipeline", icon: "GitBranch" },
  { label: "Tasks", icon: "CheckSquare", count: 11 },
  { label: "Analytics", icon: "BarChart3" },
];

const CONTACTS = [
  { id: "CON-001", name: "Freetown Mart Ltd", contact: "Alhaji Kamara", email: "info@freetownmart.sl", industry: "Retail", value: "$18,400", status: "Active" },
  { id: "CON-002", name: "Bright Academy", contact: "Mrs. Adama Bah", email: "admin@brightacademy.sl", industry: "Education", value: "$12,800", status: "Active" },
  { id: "CON-003", name: "SL Microfinance", contact: "Mohamed Sesay", email: "ops@slmf.sl", industry: "Finance", value: "$8,600", status: "Active" },
  { id: "CON-004", name: "Apex Logistics", contact: "Patrick Cole", email: "hello@apex.sl", industry: "Logistics", value: "$6,800", status: "Active" },
  { id: "CON-005", name: "HealthFirst Clinic", contact: "Dr. Koroma", email: "info@healthfirst.sl", industry: "Healthcare", value: "$15,000", status: "Active" },
  { id: "CON-006", name: "TrustAid NGO", contact: "Isata Jalloh", email: "programs@trustaid.org", industry: "Non-Profit", value: "$14,200", status: "Active" },
];

const DEALS = [
  { id: "DL-051", name: "Website Redesign", company: "Apex Logistics", value: "$6,800", stage: "Proposal", probability: "60%", status: "In-Progress" },
  { id: "DL-052", name: "Cloud Migration", company: "HealthFirst Clinic", value: "$15,000", stage: "Negotiation", probability: "80%", status: "In-Progress" },
  { id: "DL-053", name: "Annual IT Support", company: "Bright Academy", value: "$4,200", stage: "Closed Won", probability: "100%", status: "Completed" },
  { id: "DL-054", name: "Security Assessment", company: "SL Microfinance", value: "$3,500", stage: "Qualification", probability: "40%", status: "In-Progress" },
  { id: "DL-055", name: "HR System Build", company: "TrustAid NGO", value: "$5,500", stage: "Closed Won", probability: "100%", status: "Completed" },
];

const ACTIVITY = [
  { text: "Deal progressed: Cloud Migration moved to Negotiation", time: "2 hours ago", type: "success" as const },
  { text: "New contact added: HealthFirst Clinic", time: "5 hours ago", type: "info" as const },
  { text: "Follow-up due: Apex Logistics — Website Redesign", time: "1 day ago", type: "warning" as const },
  { text: "Deal closed: Annual IT Support — Bright Academy", time: "2 days ago", type: "success" as const },
];

export default function CustomerManagementDemo() {
  const [active, setActive] = useState("Dashboard");

  return (
    <DemoShell name="ClientHub" color="from-cyan-500 to-blue-600" icon="UserCircle" sidebarItems={SIDEBAR} activeItem={active} onItemChange={setActive}>
      {active === "Dashboard" && (
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-bold text-navy-900">CRM Dashboard</h2>
            <p className="text-sm text-gray-500">Customer relationship overview</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Total Contacts" value={389} change="+15 this month" trend="up" icon="Users" color="bg-cyan-50 text-cyan-600" />
            <StatCard label="Active Deals" value={3} change="$25,300 pipeline" trend="up" icon="Handshake" color="bg-green-50 text-green-600" />
            <StatCard label="Closed Revenue" value="$9.7K" change="This quarter" trend="up" icon="DollarSign" color="bg-purple-50 text-purple-600" />
            <StatCard label="Pending Tasks" value={11} change="4 due today" trend="down" icon="CheckSquare" color="bg-amber-50 text-amber-600" />
          </div>
          <div className="grid lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-4">
              <h3 className="text-sm font-semibold text-navy-900 mb-3">Monthly Deal Value ($K)</h3>
              <MiniBarChart data={[5.2, 8.1, 3.6, 12.4, 6.8, 9.7, 7.3]} color="bg-cyan-500" />
              <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                <span>Oct</span><span>Nov</span><span>Dec</span><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span>
              </div>
            </div>
            <ActivityFeed items={ACTIVITY} />
          </div>
        </div>
      )}

      {active === "Contacts" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div><h2 className="text-lg font-bold text-navy-900">Contacts</h2><p className="text-sm text-gray-500">389 contacts</p></div>
            <button className="px-4 py-2 rounded-lg bg-cyan-600 text-white text-sm font-medium hover:bg-cyan-700 transition-colors">+ Add Contact</button>
          </div>
          <DataTable columns={[
            { key: "id", label: "ID" },
            { key: "name", label: "Company", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
            { key: "contact", label: "Contact Person" },
            { key: "industry", label: "Industry" },
            { key: "value", label: "Revenue" },
            { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
          ]} data={CONTACTS} />
        </div>
      )}

      {active === "Deals" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div><h2 className="text-lg font-bold text-navy-900">Deals</h2><p className="text-sm text-gray-500">Sales pipeline</p></div>
            <button className="px-4 py-2 rounded-lg bg-cyan-600 text-white text-sm font-medium hover:bg-cyan-700 transition-colors">+ New Deal</button>
          </div>
          <DataTable columns={[
            { key: "id", label: "ID" },
            { key: "name", label: "Deal", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
            { key: "company", label: "Company" },
            { key: "value", label: "Value" },
            { key: "stage", label: "Stage" },
            { key: "probability", label: "Prob." },
            { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
          ]} data={DEALS} />
        </div>
      )}

      {active === "Pipeline" && (
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-navy-900">Sales Pipeline</h2>
            <p className="text-sm text-gray-500">Deal stages and conversion funnel</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { stage: "Lead", count: 12, value: "$18.2K", color: "bg-gray-100 text-gray-700" },
              { stage: "Qualification", count: 5, value: "$8.5K", color: "bg-blue-100 text-blue-700" },
              { stage: "Proposal", count: 3, value: "$12.3K", color: "bg-purple-100 text-purple-700" },
              { stage: "Negotiation", count: 2, value: "$21.8K", color: "bg-amber-100 text-amber-700" },
              { stage: "Closed Won", count: 8, value: "$42.6K", color: "bg-green-100 text-green-700" },
            ].map((s) => (
              <div key={s.stage} className="bg-white rounded-xl border border-gray-200 p-4 text-center">
                <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${s.color} mb-2`}>{s.stage}</span>
                <p className="text-xl font-bold text-navy-900">{s.count}</p>
                <p className="text-[11px] text-gray-400">{s.value}</p>
              </div>
            ))}
          </div>
          <DataTable
            title="Active Pipeline Deals"
            columns={[
              { key: "deal", label: "Deal", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "company", label: "Company" },
              { key: "value", label: "Value" },
              { key: "stage", label: "Stage" },
              { key: "probability", label: "Prob." },
              { key: "nextAction", label: "Next Action" },
            ]}
            data={[
              { deal: "Cloud Migration", company: "HealthFirst Clinic", value: "$15,000", stage: "Negotiation", probability: "80%", nextAction: "Contract review" },
              { deal: "Website Redesign", company: "Apex Logistics", value: "$6,800", stage: "Proposal", probability: "60%", nextAction: "Proposal follow-up" },
              { deal: "Security Assessment", company: "SL Microfinance", value: "$3,500", stage: "Qualification", probability: "40%", nextAction: "Technical meeting" },
              { deal: "Network Infrastructure", company: "TrustAid NGO", value: "$8,200", stage: "Lead", probability: "25%", nextAction: "Discovery call" },
              { deal: "Mobile App Development", company: "Freetown Mart", value: "$12,000", stage: "Proposal", probability: "55%", nextAction: "Demo presentation" },
            ]}
          />
        </div>
      )}

      {active === "Tasks" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Tasks & Follow-ups</h2>
              <p className="text-sm text-gray-500">11 tasks pending — 4 due today</p>
            </div>
            <button className="px-4 py-2 rounded-lg bg-cyan-600 text-white text-sm font-medium hover:bg-cyan-700 transition-colors">+ Add Task</button>
          </div>
          <DataTable
            columns={[
              { key: "task", label: "Task", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "related", label: "Related To" },
              { key: "assigned", label: "Assigned To" },
              { key: "due", label: "Due Date" },
              { key: "priority", label: "Priority", render: (v) => <StatusBadge status={String(v)} /> },
              { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
            ]}
            data={[
              { task: "Follow up on Cloud Migration proposal", related: "HealthFirst Clinic", assigned: "Ibrahim Turay", due: "2025-04-28", priority: "Critical", status: "Pending" },
              { task: "Send updated quote for Website Redesign", related: "Apex Logistics", assigned: "Ibrahim Turay", due: "2025-04-28", priority: "Active", status: "Pending" },
              { task: "Schedule technical meeting", related: "SL Microfinance", assigned: "Mohamed Kamara", due: "2025-04-29", priority: "Active", status: "Pending" },
              { task: "Prepare demo for Mobile App", related: "Freetown Mart", assigned: "Aminata Sesay", due: "2025-04-30", priority: "Active", status: "In-Progress" },
              { task: "Send Q1 service report to TrustAid", related: "TrustAid NGO", assigned: "Fatmata Bangura", due: "2025-04-28", priority: "Pending", status: "Pending" },
              { task: "Renewal discussion — Annual IT Support", related: "Bright Academy", assigned: "Ibrahim Turay", due: "2025-05-01", priority: "Pending", status: "Pending" },
              { task: "Review insurance compliance docs", related: "SL Microfinance", assigned: "Mohamed Kamara", due: "2025-04-28", priority: "Critical", status: "Pending" },
            ]}
          />
        </div>
      )}

      {active === "Analytics" && (
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-navy-900">CRM Analytics</h2>
            <p className="text-sm text-gray-500">Performance insights and trends</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Conversion Rate" value="32%" change="+5% vs Q1" trend="up" icon="TrendingUp" color="bg-green-50 text-green-600" />
            <StatCard label="Avg Deal Size" value="$7.8K" change="+12% growth" trend="up" icon="DollarSign" color="bg-purple-50 text-purple-600" />
            <StatCard label="Sales Cycle" value="28 days" change="-3 days improved" trend="up" icon="Clock" color="bg-blue-50 text-blue-600" />
            <StatCard label="Customer Retention" value="94%" change="6% churn" trend="up" icon="Users" color="bg-cyan-50 text-cyan-600" />
          </div>
          <div className="grid lg:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <h3 className="text-sm font-semibold text-navy-900 mb-3">Monthly Closed Revenue ($K)</h3>
              <MiniBarChart data={[5.2, 8.1, 3.6, 12.4, 6.8, 9.7, 7.3]} color="bg-cyan-500" />
              <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                <span>Oct</span><span>Nov</span><span>Dec</span><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <h3 className="text-sm font-semibold text-navy-900 mb-3">Deals Closed per Month</h3>
              <MiniBarChart data={[3, 5, 2, 7, 4, 6, 5]} color="bg-blue-500" />
              <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                <span>Oct</span><span>Nov</span><span>Dec</span><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span>
              </div>
            </div>
          </div>
          <ActivityFeed items={[
            { text: "Highest revenue month: January — $12.4K closed", time: "Monthly insight", type: "success" as const },
            { text: "Pipeline value increased 18% compared to last quarter", time: "Quarterly trend", type: "info" as const },
            { text: "Top performer: Ibrahim Turay — 8 deals closed in Q1", time: "Team highlight", type: "success" as const },
            { text: "Customer retention improved from 91% to 94%", time: "YoY comparison", type: "info" as const },
          ]} title="Key Insights" />
        </div>
      )}
    </DemoShell>
  );
}
