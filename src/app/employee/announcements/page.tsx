"use client";

import { useEffect, useState } from "react";
import { Megaphone, RefreshCw, Pin } from "lucide-react";

interface AnnouncementItem { id: string; title: string; content: string; pinned: boolean; createdAt: string; }

export default function EmployeeAnnouncementsPage() {
  const [items, setItems] = useState<AnnouncementItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/employee/announcements")
      .then((r) => (r.ok ? r.json() : []))
      .then(setItems)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-navy-900">Announcements</h1>
        <p className="text-sm text-gray-500 mt-1">Company news and updates</p>
      </div>

      {loading ? (
        <div className="bg-white rounded-xl border border-gray-100 py-12 text-center">
          <RefreshCw className="w-5 h-5 animate-spin text-gray-300 mx-auto mb-2" />
          <p className="text-sm text-gray-400">Loading...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 p-8">
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <Megaphone className="w-12 h-12 text-gray-200 mb-4" />
            <h3 className="text-lg font-bold text-navy-900 mb-1">No announcements</h3>
            <p className="text-sm text-gray-400">Check back later for company news and updates.</p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((a) => (
            <div key={a.id} className="bg-white rounded-xl border border-gray-100 p-5">
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="font-bold text-navy-900 flex items-center gap-2">
                  {a.pinned && <Pin className="w-3.5 h-3.5 text-cyber-600" />}
                  {a.title}
                </h3>
                <span className="text-xs text-gray-400 shrink-0">{new Date(a.createdAt).toLocaleDateString()}</span>
              </div>
              <p className="text-sm text-gray-600">{a.content}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
