"use client";

import { useEffect, useState, useCallback } from "react";
import { RefreshCw } from "lucide-react";
import { StatusSelect, DeleteButton, ViewButton, DetailModal } from "@/components/admin/admin-actions";

interface Consultation { id: string; name: string; email: string; phone: string | null; serviceType: string; preferredDate: string | null; message: string | null; status: string; createdAt: string; }

export default function AdminConsultationsPage() {
  const [items, setItems] = useState<Consultation[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Consultation | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/admin/consultations");
    if (res.ok) setItems(await res.json());
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const counts = { NEW: 0, REVIEWING: 0, RESPONDED: 0, CLOSED: 0 };
  items.forEach(i => { if (i.status in counts) counts[i.status as keyof typeof counts]++; });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Consultation Requests</h1>
          <p className="text-sm text-gray-500 mt-1">Manage incoming consultation bookings and schedule meetings.</p>
        </div>
        <button onClick={load} className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50"><RefreshCw className={`w-4 h-4 text-gray-500 ${loading ? "animate-spin" : ""}`} /></button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: "New", count: counts.NEW, color: "bg-blue-50 text-blue-700 border-blue-100" },
          { label: "Reviewing", count: counts.REVIEWING, color: "bg-amber-50 text-amber-700 border-amber-100" },
          { label: "Responded", count: counts.RESPONDED, color: "bg-green-50 text-green-700 border-green-100" },
          { label: "Closed", count: counts.CLOSED, color: "bg-gray-50 text-gray-600 border-gray-100" },
        ].map((s) => (
          <div key={s.label} className={`px-4 py-3 rounded-lg border ${s.color}`}>
            <p className="text-lg font-bold">{s.count}</p>
            <p className="text-xs font-medium">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="py-12 text-center"><RefreshCw className="w-5 h-5 animate-spin text-gray-300 mx-auto mb-2" /><p className="text-sm text-gray-400">Loading...</p></div>
        ) : items.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-8">No consultation requests yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Name</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Email</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Service</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Status</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Date</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((c) => (
                  <tr key={c.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="px-4 py-3 font-medium text-navy-900">{c.name}</td>
                    <td className="px-4 py-3"><a href={`mailto:${c.email}`} className="text-cyber-600 hover:underline">{c.email}</a></td>
                    <td className="px-4 py-3 text-gray-600 font-medium">{c.serviceType}</td>
                    <td className="px-4 py-3"><StatusSelect id={c.id} current={c.status} options={["NEW", "REVIEWING", "RESPONDED", "CLOSED"]} apiBase="/api/admin/consultations" onUpdate={load} /></td>
                    <td className="px-4 py-3 text-gray-400 text-xs">{new Date(c.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <ViewButton onClick={() => setSelected(c)} />
                        <DeleteButton id={c.id} apiBase="/api/admin/consultations" label="consultation" onDeleted={() => load()} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <DetailModal open={!!selected} onClose={() => setSelected(null)} title="Consultation Details">
        {selected && (
          <div className="space-y-4 text-sm">
            <div><span className="font-semibold text-navy-900">Name:</span> {selected.name}</div>
            <div><span className="font-semibold text-navy-900">Email:</span> {selected.email}</div>
            <div><span className="font-semibold text-navy-900">Phone:</span> {selected.phone || "—"}</div>
            <div><span className="font-semibold text-navy-900">Service:</span> {selected.serviceType}</div>
            <div><span className="font-semibold text-navy-900">Preferred Date:</span> {selected.preferredDate || "—"}</div>
            <div><span className="font-semibold text-navy-900">Message:</span><p className="mt-1 text-gray-600 whitespace-pre-wrap">{selected.message || "—"}</p></div>
            <a href={`mailto:${selected.email}?subject=NIFTECH Consultation - ${selected.serviceType}`} className="inline-block mt-2 px-4 py-2 rounded-lg bg-cyber-500 text-white text-sm font-semibold hover:bg-cyber-600 transition-colors">Reply via Email</a>
          </div>
        )}
      </DetailModal>
    </div>
  );
}
