"use client";

import { useEffect, useState, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RefreshCw, Plus, Building, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DeleteButton } from "@/components/admin/admin-actions";
import { departmentSchema, type DepartmentFormData } from "@/lib/validations";

interface DepartmentItem {
  id: string;
  name: string;
  description: string | null;
  budget: number | null;
  manager: { id: string; name: string | null; email: string } | null;
  staff: { id: string; name: string | null; email: string; jobTitle: string | null }[];
}
interface UserOption {
  id: string;
  name: string | null;
  email: string;
  role: string;
}

export function DepartmentsPageClient() {
  const [items, setItems] = useState<DepartmentItem[]>([]);
  const [users, setUsers] = useState<UserOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<DepartmentFormData>({ resolver: zodResolver(departmentSchema) });

  const load = useCallback(async () => {
    setLoading(true);
    const [deptRes, usersRes] = await Promise.all([
      fetch("/api/admin/departments"),
      fetch("/api/admin/users"),
    ]);
    if (deptRes.ok) setItems(await deptRes.json());
    if (usersRes.ok) setUsers(await usersRes.json());
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function onSubmit(data: DepartmentFormData) {
    const res = await fetch("/api/admin/departments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      alert(body.error || "Failed to create department.");
      return;
    }
    reset();
    setShowForm(false);
    load();
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Departments</h1>
          <p className="text-sm text-gray-500 mt-1">Organizational structure, budgets, and staff assignments.</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={load} className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50">
            <RefreshCw className={`w-4 h-4 text-gray-500 ${loading ? "animate-spin" : ""}`} />
          </button>
          <Button variant="primary" size="sm" onClick={() => setShowForm((s) => !s)}>
            <Plus className="w-4 h-4 mr-1.5" /> New Department
          </Button>
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl border border-gray-100 p-5 mb-6 max-w-xl space-y-4">
          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Department Name</label>
            <input {...register("name")} className="input-field" placeholder="e.g. Cyber Security" />
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Description</label>
            <textarea {...register("description")} className="input-field" rows={2} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Manager</label>
              <select {...register("managerId")} className="input-field">
                <option value="">— None —</option>
                {users.map((u) => (
                  <option key={u.id} value={u.id}>{u.name || u.email}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Budget (USD)</label>
              <input type="number" step="0.01" {...register("budget")} className="input-field" />
            </div>
          </div>
          <Button type="submit" variant="primary" size="sm" disabled={isSubmitting}>
            {isSubmitting ? "Creating..." : "Create Department"}
          </Button>
        </form>
      )}

      {loading ? (
        <div className="py-12 text-center"><RefreshCw className="w-5 h-5 animate-spin text-gray-300 mx-auto mb-2" /><p className="text-sm text-gray-400">Loading...</p></div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center bg-white rounded-xl border border-gray-100">
          <Building className="w-12 h-12 text-gray-200 mb-4" />
          <p className="text-sm text-gray-400">No departments yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((dept) => (
            <div key={dept.id} className="bg-white rounded-xl border border-gray-100 p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-bold text-navy-900">{dept.name}</h3>
                  {dept.description && <p className="text-xs text-gray-500 mt-0.5">{dept.description}</p>}
                </div>
                <DeleteButton id={dept.id} apiBase="/api/admin/departments" label="department" onDeleted={() => load()} />
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Manager</span>
                  <span className="font-medium text-navy-900">{dept.manager?.name || dept.manager?.email || "Unassigned"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Budget</span>
                  <span className="font-medium text-navy-900">{dept.budget != null ? `$${dept.budget.toLocaleString()}` : "—"}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 flex items-center gap-1"><Users className="w-3.5 h-3.5" /> Staff</span>
                  <span className="font-medium text-navy-900">{dept.staff.length}</span>
                </div>
              </div>
              {dept.staff.length > 0 && (
                <div className="mt-3 pt-3 border-t border-gray-50 flex flex-wrap gap-1.5">
                  {dept.staff.slice(0, 5).map((s) => (
                    <span key={s.id} className="text-[11px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                      {s.name || s.email}
                    </span>
                  ))}
                  {dept.staff.length > 5 && (
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">+{dept.staff.length - 5} more</span>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
