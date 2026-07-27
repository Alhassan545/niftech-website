"use client";

import { useState } from "react";
import { Building2, Target, TrendingUp, CheckSquare } from "lucide-react";
import { CompaniesTab } from "@/components/admin/crm/companies-tab";
import { LeadsTab } from "@/components/admin/crm/leads-tab";
import { OpportunitiesTab } from "@/components/admin/crm/opportunities-tab";
import { TasksTab } from "@/components/admin/crm/tasks-tab";

const tabs = [
  { key: "companies", label: "Companies", icon: Building2 },
  { key: "leads", label: "Leads", icon: Target },
  { key: "opportunities", label: "Opportunities", icon: TrendingUp },
  { key: "tasks", label: "Tasks", icon: CheckSquare },
] as const;

type TabKey = (typeof tabs)[number]["key"];

export default function AdminCrmPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("companies");

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-navy-900">CRM</h1>
        <p className="text-sm text-gray-500 mt-1">Manage companies, leads, opportunities, and follow-up tasks.</p>
      </div>

      <div className="flex items-center gap-1 mb-6 border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
              activeTab === tab.key
                ? "border-cyber-500 text-cyber-700"
                : "border-transparent text-gray-500 hover:text-navy-900"
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "companies" && <CompaniesTab />}
      {activeTab === "leads" && <LeadsTab />}
      {activeTab === "opportunities" && <OpportunitiesTab />}
      {activeTab === "tasks" && <TasksTab />}
    </div>
  );
}
