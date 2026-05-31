"use client";

import { useEffect, useState, useCallback } from "react";
import { RefreshCw } from "lucide-react";
import { StatusSelect, DeleteButton, ViewButton, DetailModal } from "@/components/admin/admin-actions";

interface Ticket { id: string; subject: string; description: string; category: string; priority: string; status: string; createdAt: string; author: { name: string | null; email: string }; }

export default function AdminTicketsPage() {
  const [items, setItems] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Ticket | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/admin/tickets");
    if (res.ok) setItems(await res.json());
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const statusCounts: Record<string, number> = {};
  items.forEach(t => { statusCounts[t.status] = (statusCounts[t.status] || 0) + 1; });

  const statuses = [
    { label: "Open", key: "OPEN", color: "bg-blue-50 text-blue-700 border-blue-100" },
    { label: "In Progress", key: "IN_PROGRESS", color: "bg-amber-50 text-amber-700 border-amber-100" },
    { label: "Waiting Client", key: "WAITING_CLIENT", color: "bg-purple-50 text-purple-700 border-purple-100" },
    { label: "Resolved", key: "RESOLVED", color: "bg-green-50 text-green-700 border-green-100" },
    { label: "Closed", key: "CLOSED", color: "bg-gray-50 text-gray-600 border-gray-100" },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Support Tickets</h1>
          <p className="text-sm text-gray-500 mt-1">Manage client support tickets and track resolutions.</p>
        </div>
        <button onClick={load} className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50"><RefreshCw className={`w-4 h-4 text-gray-500 ${loading ? "animate-spin" : ""}`} /></button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
        {statuses.map((s) => (
          <div key={s.label} className={`px-4 py-3 rounded-lg border ${s.color}`}>
            <p className="text-lg font-bold">{statusCounts[s.key] || 0}</p>
            <p className="text-xs font-medium">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="py-12 text-center"><RefreshCw className="w-5 h-5 animate-spin text-gray-300 mx-auto mb-2" /><p className="text-sm text-gray-400">Loading...</p></div>
        ) : items.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-8">No support tickets yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Subject</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Client</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Category</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Priority</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Status</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Created</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((t) => (
                  <tr key={t.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="px-4 py-3 font-medium text-navy-900">{t.subject}</td>
                    <td className="px-4 py-3 text-gray-600">{t.author?.name || t.author?.email || "—"}</td>
                    <td className="px-4 py-3 text-gray-500">{t.category}</td>
                    <td className="px-4 py-3"><span className={`px-2 py-1 rounded-full text-xs font-medium ${t.priority === "HIGH" ? "bg-red-50 text-red-700" : t.priority === "MEDIUM" ? "bg-amber-50 text-amber-700" : "bg-gray-100 text-gray-600"}`}>{t.priority}</span></td>
                    <td className="px-4 py-3"><StatusSelect id={t.id} current={t.status} options={["OPEN", "IN_PROGRESS", "WAITING_CLIENT", "RESOLVED", "CLOSED"]} apiBase="/api/admin/tickets" onUpdate={load} /></td>
                    <td className="px-4 py-3 text-gray-400 text-xs">{new Date(t.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <ViewButton onClick={() => setSelected(t)} />
                        <DeleteButton id={t.id} apiBase="/api/admin/tickets" label="ticket" onDeleted={() => load()} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <DetailModal open={!!selected} onClose={() => setSelected(null)} title="Ticket Details">
        {selected && (
          <div className="space-y-4 text-sm">
            <div><span className="font-semibold text-navy-900">Subject:</span> {selected.subject}</div>
            <div><span className="font-semibold text-navy-900">Client:</span> {selected.author?.name || "—"} ({selected.author?.email})</div>
            <div><span className="font-semibold text-navy-900">Category:</span> {selected.category}</div>
            <div><span className="font-semibold text-navy-900">Priority:</span> {selected.priority}</div>
            <div><span className="font-semibold text-navy-900">Description:</span><p className="mt-1 text-gray-600 whitespace-pre-wrap">{selected.description}</p></div>
            <a href={`mailto:${selected.author?.email}?subject=Re: ${selected.subject}`} className="inline-block mt-2 px-4 py-2 rounded-lg bg-cyber-500 text-white text-sm font-semibold hover:bg-cyber-600 transition-colors">Reply via Email</a>
          </div>
        )}
      </DetailModal>
    </div>
  );
}
