"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RefreshCw, Plus, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { projectSchema, type ProjectFormData } from "@/lib/validations";

interface ProjectItem {
  id: string;
  name: string;
  status: string;
  priority: string;
  progress: number;
  dueDate: string | null;
  client: { id: string; name: string | null; email: string; company: string | null };
  assignedTo: { id: string; name: string | null } | null;
  milestones: { id: string; completed: boolean }[];
}
interface UserOption { id: string; name: string | null; email: string; role: string; }

const columns = [
  { key: "PLANNING", label: "Planning", color: "border-gray-300" },
  { key: "IN_PROGRESS", label: "In Progress", color: "border-blue-400" },
  { key: "ON_HOLD", label: "On Hold", color: "border-amber-400" },
  { key: "COMPLETED", label: "Completed", color: "border-emerald-400" },
  { key: "CANCELLED", label: "Cancelled", color: "border-red-400" },
];

const priorityColor: Record<string, string> = {
  LOW: "bg-gray-100 text-gray-600",
  MEDIUM: "bg-blue-100 text-blue-700",
  HIGH: "bg-amber-100 text-amber-700",
  CRITICAL: "bg-red-100 text-red-700",
};

export function ProjectsPageClient() {
  const [items, setItems] = useState<ProjectItem[]>([]);
  const [clients, setClients] = useState<UserOption[]>([]);
  const [users, setUsers] = useState<UserOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProjectFormData>({ resolver: zodResolver(projectSchema), defaultValues: { status: "PLANNING", priority: "MEDIUM" } });

  const load = useCallback(async () => {
    setLoading(true);
    const [projRes, usersRes] = await Promise.all([
      fetch("/api/admin/projects"),
      fetch("/api/admin/users"),
    ]);
    if (projRes.ok) setItems(await projRes.json());
    if (usersRes.ok) {
      const allUsers: UserOption[] = await usersRes.json();
      setClients(allUsers.filter((u) => u.role === "CLIENT"));
      setUsers(allUsers.filter((u) => u.role !== "CLIENT"));
    }
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function onSubmit(data: ProjectFormData) {
    const res = await fetch("/api/admin/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      alert(body.error || "Failed to create project.");
      return;
    }
    reset();
    setShowForm(false);
    load();
  }

  async function moveStatus(projectId: string, status: string) {
    await fetch(`/api/admin/projects/${projectId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    load();
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Project Management</h1>
          <p className="text-sm text-gray-500 mt-1">Kanban board of all client projects across the organization.</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={load} className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50">
            <RefreshCw className={`w-4 h-4 text-gray-500 ${loading ? "animate-spin" : ""}`} />
          </button>
          <Button variant="primary" size="sm" onClick={() => setShowForm((s) => !s)}>
            <Plus className="w-4 h-4 mr-1.5" /> New Project
          </Button>
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl border border-gray-100 p-5 mb-6 max-w-2xl space-y-4">
          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Project Name</label>
            <input {...register("name")} className="input-field" />
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Description</label>
            <textarea {...register("description")} className="input-field" rows={2} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Client</label>
              <select {...register("clientId")} className="input-field">
                <option value="">Select client...</option>
                {clients.map((c) => (
                  <option key={c.id} value={c.id}>{c.name || c.email}</option>
                ))}
              </select>
              {errors.clientId && <p className="text-xs text-red-500 mt-1">{errors.clientId.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Assigned Engineer</label>
              <select {...register("assignedToId")} className="input-field">
                <option value="">Unassigned</option>
                {users.map((u) => (
                  <option key={u.id} value={u.id}>{u.name || u.email}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Priority</label>
              <select {...register("priority")} className="input-field">
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
                <option value="CRITICAL">Critical</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Budget (USD)</label>
              <input type="number" step="0.01" {...register("budget")} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Start Date</label>
              <input type="date" {...register("startDate")} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Due Date</label>
              <input type="date" {...register("dueDate")} className="input-field" />
            </div>
          </div>
          <Button type="submit" variant="primary" size="sm" disabled={isSubmitting}>
            {isSubmitting ? "Creating..." : "Create Project"}
          </Button>
        </form>
      )}

      {loading ? (
        <div className="py-12 text-center"><RefreshCw className="w-5 h-5 animate-spin text-gray-300 mx-auto mb-2" /><p className="text-sm text-gray-400">Loading...</p></div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center bg-white rounded-xl border border-gray-100">
          <Briefcase className="w-12 h-12 text-gray-200 mb-4" />
          <p className="text-sm text-gray-400">No projects yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {columns.map((col) => {
            const colItems = items.filter((i) => i.status === col.key);
            return (
              <div key={col.key} className={`bg-gray-50 rounded-xl border-t-4 ${col.color} p-3 min-h-[200px]`}>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">{col.label} ({colItems.length})</p>
                <div className="space-y-2">
                  {colItems.map((p) => {
                    const doneMilestones = p.milestones.filter((m) => m.completed).length;
                    return (
                      <div key={p.id} className="bg-white rounded-lg border border-gray-100 p-3 hover:shadow-md transition-all">
                        <Link href={`/admin/projects/${p.id}`} className="text-sm font-semibold text-navy-900 hover:text-cyber-600 line-clamp-2">
                          {p.name}
                        </Link>
                        <p className="text-xs text-gray-400 mt-0.5">{p.client.company || p.client.name || p.client.email}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${priorityColor[p.priority]}`}>{p.priority}</span>
                          {p.milestones.length > 0 && <span className="text-[10px] text-gray-400">{doneMilestones}/{p.milestones.length} milestones</span>}
                        </div>
                        <div className="h-1.5 bg-gray-100 rounded-full mt-2 overflow-hidden">
                          <div className="h-full bg-cyber-500 rounded-full" style={{ width: `${p.progress}%` }} />
                        </div>
                        <select
                          value={p.status}
                          onChange={(e) => moveStatus(p.id, e.target.value)}
                          className="mt-2 w-full text-[11px] border border-gray-200 rounded px-1 py-1"
                        >
                          {columns.map((c) => (
                            <option key={c.key} value={c.key}>{c.label}</option>
                          ))}
                        </select>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
