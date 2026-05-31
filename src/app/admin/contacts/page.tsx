"use client";

import { useEffect, useState, useCallback } from "react";
import { RefreshCw } from "lucide-react";
import { StatusSelect, DeleteButton, ViewButton, DetailModal } from "@/components/admin/admin-actions";

interface Contact { id: string; name: string; email: string; subject: string; message: string; status: string; createdAt: string; }

export default function AdminContactsPage() {
  const [items, setItems] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Contact | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/admin/contacts");
    if (res.ok) setItems(await res.json());
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Contact Messages</h1>
          <p className="text-sm text-gray-500 mt-1">View, respond to, and manage contact form submissions. {items.length} messages.</p>
        </div>
        <button onClick={load} className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50"><RefreshCw className={`w-4 h-4 text-gray-500 ${loading ? "animate-spin" : ""}`} /></button>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="py-12 text-center"><RefreshCw className="w-5 h-5 animate-spin text-gray-300 mx-auto mb-2" /><p className="text-sm text-gray-400">Loading...</p></div>
        ) : items.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-8">No contact submissions yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Name</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Email</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Subject</th>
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
                    <td className="px-4 py-3 text-gray-600 max-w-[200px] truncate">{c.subject}</td>
                    <td className="px-4 py-3"><StatusSelect id={c.id} current={c.status} options={["NEW", "READ", "RESPONDED", "CLOSED"]} apiBase="/api/admin/contacts" onUpdate={load} /></td>
                    <td className="px-4 py-3 text-gray-400 text-xs">{new Date(c.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <ViewButton onClick={() => setSelected(c)} />
                        <DeleteButton id={c.id} apiBase="/api/admin/contacts" label="message" onDeleted={() => load()} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <DetailModal open={!!selected} onClose={() => setSelected(null)} title="Contact Message">
        {selected && (
          <div className="space-y-4 text-sm">
            <div><span className="font-semibold text-navy-900">From:</span> {selected.name} &lt;{selected.email}&gt;</div>
            <div><span className="font-semibold text-navy-900">Subject:</span> {selected.subject}</div>
            <div><span className="font-semibold text-navy-900">Message:</span><p className="mt-1 text-gray-600 whitespace-pre-wrap">{selected.message}</p></div>
            <div><span className="font-semibold text-navy-900">Date:</span> {new Date(selected.createdAt).toLocaleString()}</div>
            <a href={`mailto:${selected.email}?subject=Re: ${selected.subject}`} className="inline-block mt-2 px-4 py-2 rounded-lg bg-cyber-500 text-white text-sm font-semibold hover:bg-cyber-600 transition-colors">Reply via Email</a>
          </div>
        )}
      </DetailModal>
    </div>
  );
}
