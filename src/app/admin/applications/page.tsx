"use client";

import { useEffect, useState, useCallback } from "react";
import { RefreshCw } from "lucide-react";
import { StatusSelect, DeleteButton, ViewButton, DetailModal } from "@/components/admin/admin-actions";

interface AppDoc { label: string; name: string; url: string; type: string; size: number; }
interface Application { id: string; name: string; email: string; phone: string | null; position: string; coverLetter: string | null; resumeUrl: string | null; documents: string | null; status: string; createdAt: string; }

function parseDocs(raw: string | null): AppDoc[] {
  if (!raw) return [];
  try { const d = JSON.parse(raw); return Array.isArray(d) ? d : []; } catch { return []; }
}

export default function AdminApplicationsPage() {
  const [items, setItems] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Application | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/admin/applications");
    if (res.ok) setItems(await res.json());
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const statusCounts: Record<string, number> = {};
  items.forEach(a => { statusCounts[a.status] = (statusCounts[a.status] || 0) + 1; });

  const statuses = [
    { label: "Received", key: "RECEIVED", color: "bg-blue-50 text-blue-700 border-blue-100" },
    { label: "Screening", key: "SCREENING", color: "bg-amber-50 text-amber-700 border-amber-100" },
    { label: "Interview", key: "INTERVIEW", color: "bg-purple-50 text-purple-700 border-purple-100" },
    { label: "Offered", key: "OFFERED", color: "bg-green-50 text-green-700 border-green-100" },
    { label: "Rejected", key: "REJECTED", color: "bg-red-50 text-red-700 border-red-100" },
    { label: "Closed", key: "CLOSED", color: "bg-gray-50 text-gray-600 border-gray-100" },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Career Applications</h1>
          <p className="text-sm text-gray-500 mt-1">Review and manage job applications.</p>
        </div>
        <button onClick={load} className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50"><RefreshCw className={`w-4 h-4 text-gray-500 ${loading ? "animate-spin" : ""}`} /></button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        {statuses.map((s) => (
          <div key={s.label} className={`px-4 py-3 rounded-lg border ${s.color} text-center`}>
            <p className="text-lg font-bold">{statusCounts[s.key] || 0}</p>
            <p className="text-xs font-medium">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="py-12 text-center"><RefreshCw className="w-5 h-5 animate-spin text-gray-300 mx-auto mb-2" /><p className="text-sm text-gray-400">Loading...</p></div>
        ) : items.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-8">No career applications yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Name</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Email</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Position</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Status</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Applied</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((a) => (
                  <tr key={a.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="px-4 py-3 font-medium text-navy-900">{a.name}</td>
                    <td className="px-4 py-3"><a href={`mailto:${a.email}`} className="text-cyber-600 hover:underline">{a.email}</a></td>
                    <td className="px-4 py-3 text-gray-600 font-medium">{a.position}</td>
                    <td className="px-4 py-3"><StatusSelect id={a.id} current={a.status} options={["RECEIVED", "SCREENING", "INTERVIEW", "OFFERED", "REJECTED", "CLOSED"]} apiBase="/api/admin/applications" onUpdate={load} /></td>
                    <td className="px-4 py-3 text-gray-400 text-xs">{new Date(a.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <ViewButton onClick={() => setSelected(a)} />
                        <DeleteButton id={a.id} apiBase="/api/admin/applications" label="application" onDeleted={() => load()} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <DetailModal open={!!selected} onClose={() => setSelected(null)} title="Application Details">
        {selected && (
          <div className="space-y-4 text-sm">
            <div><span className="font-semibold text-navy-900">Name:</span> {selected.name}</div>
            <div><span className="font-semibold text-navy-900">Email:</span> {selected.email}</div>
            <div><span className="font-semibold text-navy-900">Phone:</span> {selected.phone || "—"}</div>
            <div><span className="font-semibold text-navy-900">Position:</span> {selected.position}</div>
            <div><span className="font-semibold text-navy-900">Cover Letter:</span><p className="mt-1 text-gray-600 whitespace-pre-wrap">{selected.coverLetter || "—"}</p></div>
            {(() => {
              const docs = parseDocs(selected.documents);
              if (docs.length > 0) {
                return (
                  <div>
                    <span className="font-semibold text-navy-900">Documents:</span>
                    <ul className="mt-1 space-y-1">
                      {docs.map((d, i) => (
                        <li key={i}>
                          <a href={d.url} target="_blank" rel="noopener" className="text-cyber-600 hover:underline">
                            {d.label}: {d.name} ({Math.round(d.size / 1024)} KB)
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              }
              return selected.resumeUrl ? (
                <div><span className="font-semibold text-navy-900">Resume:</span> <a href={selected.resumeUrl} target="_blank" rel="noopener" className="text-cyber-600 hover:underline">Download</a></div>
              ) : null;
            })()}
            <a href={`mailto:${selected.email}?subject=NIFTECH - Your Application for ${selected.position}`} className="inline-block mt-2 px-4 py-2 rounded-lg bg-cyber-500 text-white text-sm font-semibold hover:bg-cyber-600 transition-colors">Reply via Email</a>
          </div>
        )}
      </DetailModal>
    </div>
  );
}
