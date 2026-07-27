"use client";

import { useEffect, useState, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RefreshCw, Plus, CheckSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DeleteButton, StatusSelect } from "@/components/admin/admin-actions";
import { crmTaskSchema, type CrmTaskFormData } from "@/lib/validations";

interface TaskItem {
  id: string; title: string; description: string | null; dueDate: string | null;
  status: string; relatedType: string | null; createdAt: string;
}

const statuses = ["PENDING", "IN_PROGRESS", "DONE"];

export function TasksTab() {
  const [items, setItems] = useState<TaskItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CrmTaskFormData>({ resolver: zodResolver(crmTaskSchema), defaultValues: { status: "PENDING" } });

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/admin/crm/tasks");
    if (res.ok) setItems(await res.json());
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function onSubmit(data: CrmTaskFormData) {
    const res = await fetch("/api/admin/crm/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      alert(body.error || "Failed to create task.");
      return;
    }
    reset();
    setShowForm(false);
    load();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-500">{items.length} tasks</p>
        <div className="flex items-center gap-2">
          <button onClick={load} className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50">
            <RefreshCw className={`w-4 h-4 text-gray-500 ${loading ? "animate-spin" : ""}`} />
          </button>
          <Button variant="primary" size="sm" onClick={() => setShowForm((s) => !s)}>
            <Plus className="w-4 h-4 mr-1.5" /> New Task
          </Button>
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl border border-gray-100 p-5 mb-6 max-w-xl space-y-4">
          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Title</label>
            <input {...register("title")} className="input-field" />
            {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Description</label>
            <textarea {...register("description")} className="input-field" rows={2} />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Due Date</label>
            <input type="date" {...register("dueDate")} className="input-field" />
          </div>
          <Button type="submit" variant="primary" size="sm" disabled={isSubmitting}>
            {isSubmitting ? "Creating..." : "Create Task"}
          </Button>
        </form>
      )}

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="py-12 text-center"><RefreshCw className="w-5 h-5 animate-spin text-gray-300 mx-auto mb-2" /><p className="text-sm text-gray-400">Loading...</p></div>
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <CheckSquare className="w-12 h-12 text-gray-200 mb-4" />
            <p className="text-sm text-gray-400">No tasks yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Title</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Due Date</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Status</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((t) => (
                  <tr key={t.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="px-4 py-3 font-medium text-navy-900">
                      {t.title}
                      {t.description && <div className="text-xs text-gray-400 truncate max-w-xs">{t.description}</div>}
                    </td>
                    <td className="px-4 py-3 text-gray-400 text-xs">{t.dueDate ? new Date(t.dueDate).toLocaleDateString() : "—"}</td>
                    <td className="px-4 py-3"><StatusSelect id={t.id} current={t.status} options={statuses} apiBase="/api/admin/crm/tasks" onUpdate={load} /></td>
                    <td className="px-4 py-3">
                      <DeleteButton id={t.id} apiBase="/api/admin/crm/tasks" label="task" onDeleted={() => load()} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
