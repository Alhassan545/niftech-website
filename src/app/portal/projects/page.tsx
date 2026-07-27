"use client";

import { useEffect, useState } from "react";
import { Briefcase, RefreshCw } from "lucide-react";

interface ProjectItem {
  id: string; name: string; description: string | null; status: string;
  startDate: string | null; dueDate: string | null; budget: number | null;
  assignedTo: { name: string | null; email: string } | null;
}

const statusColor: Record<string, string> = {
  PLANNING: "bg-gray-50 text-gray-600 border-gray-100",
  IN_PROGRESS: "bg-blue-50 text-blue-700 border-blue-100",
  ON_HOLD: "bg-amber-50 text-amber-700 border-amber-100",
  COMPLETED: "bg-green-50 text-green-700 border-green-100",
  CANCELLED: "bg-red-50 text-red-700 border-red-100",
};

export default function PortalProjectsPage() {
  const [items, setItems] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/portal/projects")
      .then((r) => (r.ok ? r.json() : []))
      .then(setItems)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-navy-900">My Projects</h1>
        <p className="text-sm text-gray-500 mt-1">Track progress on projects delivered by NIFTECH</p>
      </div>

      {loading ? (
        <div className="bg-white rounded-xl border border-gray-100 py-12 text-center">
          <RefreshCw className="w-5 h-5 animate-spin text-gray-300 mx-auto mb-2" />
          <p className="text-sm text-gray-400">Loading...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 p-8">
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <Briefcase className="w-12 h-12 text-gray-200 mb-4" />
            <h3 className="text-lg font-bold text-navy-900 mb-1">No active projects</h3>
            <p className="text-sm text-gray-400 max-w-sm">
              Once NIFTECH begins work on a project for your organization, it will appear here.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {items.map((p) => (
            <div key={p.id} className="bg-white rounded-xl border border-gray-100 p-5">
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="font-bold text-navy-900">{p.name}</h3>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full border shrink-0 ${statusColor[p.status] || statusColor.PLANNING}`}>
                  {p.status.replace("_", " ")}
                </span>
              </div>
              {p.description && <p className="text-sm text-gray-500 mb-3">{p.description}</p>}
              <div className="text-xs text-gray-400 space-y-1">
                {p.assignedTo && <p>Engineer: {p.assignedTo.name || p.assignedTo.email}</p>}
                {p.dueDate && <p>Due: {new Date(p.dueDate).toLocaleDateString()}</p>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
