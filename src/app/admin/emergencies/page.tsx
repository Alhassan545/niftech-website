"use client";

import { useEffect, useState, useCallback } from "react";
import { RefreshCw } from "lucide-react";
import { StatusSelect, DeleteButton, ViewButton, DetailModal } from "@/components/admin/admin-actions";

interface Emergency { id: string; name: string; email: string; phone: string; organization: string; category: string; severity: string; description: string; status: string; createdAt: string; }

export default function AdminEmergenciesPage() {
  const [items, setItems] = useState<Emergency[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Emergency | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/admin/emergencies");
    if (res.ok) setItems(await res.json());
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const severityColors: Record<string, string> = { critical: "bg-red-100 text-red-800", high: "bg-orange-50 text-orange-700", medium: "bg-amber-50 text-amber-700", low: "bg-green-50 text-green-700" };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Emergency Reports</h1>
          <p className="text-sm text-gray-500 mt-1">{items.filter(e => e.status === "NEW").length} new reports</p>
        </div>
        <button onClick={load} className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50"><RefreshCw className={`w-4 h-4 text-gray-500 ${loading ? "animate-spin" : ""}`} /></button>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="py-12 text-center"><RefreshCw className="w-5 h-5 animate-spin text-gray-300 mx-auto mb-2" /><p className="text-sm text-gray-400">Loading...</p></div>
        ) : items.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-8">No emergency reports yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Name</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Organization</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Category</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Severity</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Status</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Date</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((e) => (
                  <tr key={e.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="px-4 py-3"><p className="font-medium text-navy-900">{e.name}</p><p className="text-xs text-gray-400">{e.email}</p></td>
                    <td className="px-4 py-3 text-gray-600">{e.organization}</td>
                    <td className="px-4 py-3 text-gray-700">{e.category}</td>
                    <td className="px-4 py-3"><span className={`px-2 py-1 rounded-full text-xs font-bold uppercase ${severityColors[e.severity] || "bg-gray-100 text-gray-600"}`}>{e.severity}</span></td>
                    <td className="px-4 py-3"><StatusSelect id={e.id} current={e.status} options={["NEW", "ACKNOWLEDGED", "IN_PROGRESS", "RESOLVED"]} apiBase="/api/admin/emergencies" onUpdate={load} /></td>
                    <td className="px-4 py-3 text-gray-400 text-xs">{new Date(e.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <ViewButton onClick={() => setSelected(e)} />
                        <DeleteButton id={e.id} apiBase="/api/admin/emergencies" label="emergency" onDeleted={() => load()} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <DetailModal open={!!selected} onClose={() => setSelected(null)} title="Emergency Report">
        {selected && (
          <div className="space-y-4 text-sm">
            <div><span className="font-semibold text-navy-900">Name:</span> {selected.name}</div>
            <div><span className="font-semibold text-navy-900">Email:</span> {selected.email}</div>
            <div><span className="font-semibold text-navy-900">Phone:</span> {selected.phone}</div>
            <div><span className="font-semibold text-navy-900">Organization:</span> {selected.organization}</div>
            <div><span className="font-semibold text-navy-900">Category:</span> {selected.category}</div>
            <div><span className="font-semibold text-navy-900">Severity:</span> <span className="font-bold uppercase">{selected.severity}</span></div>
            <div><span className="font-semibold text-navy-900">Description:</span><p className="mt-1 text-gray-600 whitespace-pre-wrap">{selected.description}</p></div>
            <a href={`mailto:${selected.email}?subject=NIFTECH Emergency Response - ${selected.category}`} className="inline-block mt-2 px-4 py-2 rounded-lg bg-red-500 text-white text-sm font-semibold hover:bg-red-600 transition-colors">Reply via Email</a>
          </div>
        )}
      </DetailModal>
    </div>
  );
}
