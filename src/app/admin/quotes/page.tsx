"use client";

import { useEffect, useState, useCallback } from "react";
import { RefreshCw } from "lucide-react";
import { StatusSelect, DeleteButton, ViewButton, DetailModal } from "@/components/admin/admin-actions";

interface Quote { id: string; name: string; email: string; company: string | null; service: string; message: string | null; budget: string | null; status: string; createdAt: string; }

export default function AdminQuotesPage() {
  const [items, setItems] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Quote | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/admin/quotes");
    if (res.ok) setItems(await res.json());
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Quote Requests</h1>
          <p className="text-sm text-gray-500 mt-1">{items.length} total requests</p>
        </div>
        <button onClick={load} className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50"><RefreshCw className={`w-4 h-4 text-gray-500 ${loading ? "animate-spin" : ""}`} /></button>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="py-12 text-center"><RefreshCw className="w-5 h-5 animate-spin text-gray-300 mx-auto mb-2" /><p className="text-sm text-gray-400">Loading...</p></div>
        ) : items.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-8">No quote requests yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Name</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Email</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Company</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Service</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Status</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Date</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((q) => (
                  <tr key={q.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="px-4 py-3 font-medium text-navy-900">{q.name}</td>
                    <td className="px-4 py-3"><a href={`mailto:${q.email}`} className="text-cyber-600 hover:underline">{q.email}</a></td>
                    <td className="px-4 py-3 text-gray-500">{q.company || "—"}</td>
                    <td className="px-4 py-3 text-gray-700">{q.service}</td>
                    <td className="px-4 py-3"><StatusSelect id={q.id} current={q.status} options={["NEW", "REVIEWED", "RESPONDED", "CLOSED"]} apiBase="/api/admin/quotes" onUpdate={load} /></td>
                    <td className="px-4 py-3 text-gray-400 text-xs">{new Date(q.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <ViewButton onClick={() => setSelected(q)} />
                        <DeleteButton id={q.id} apiBase="/api/admin/quotes" label="quote" onDeleted={() => load()} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <DetailModal open={!!selected} onClose={() => setSelected(null)} title="Quote Request Details">
        {selected && (
          <div className="space-y-4 text-sm">
            <div><span className="font-semibold text-navy-900">Name:</span> {selected.name}</div>
            <div><span className="font-semibold text-navy-900">Email:</span> {selected.email}</div>
            <div><span className="font-semibold text-navy-900">Company:</span> {selected.company || "—"}</div>
            <div><span className="font-semibold text-navy-900">Service:</span> {selected.service}</div>
            <div><span className="font-semibold text-navy-900">Budget:</span> {selected.budget || "—"}</div>
            <div><span className="font-semibold text-navy-900">Message:</span><p className="mt-1 text-gray-600 whitespace-pre-wrap">{selected.message || "—"}</p></div>
            <a href={`mailto:${selected.email}?subject=NIFTECH Quote - ${selected.service}`} className="inline-block mt-2 px-4 py-2 rounded-lg bg-cyber-500 text-white text-sm font-semibold hover:bg-cyber-600 transition-colors">Reply via Email</a>
          </div>
        )}
      </DetailModal>
    </div>
  );
}
