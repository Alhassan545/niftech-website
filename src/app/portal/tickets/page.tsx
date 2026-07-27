"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Ticket, Plus, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TicketItem {
  id: string; subject: string; category: string; priority: string; status: string; createdAt: string;
  replies: { id: string }[];
}

const statusColor: Record<string, string> = {
  OPEN: "bg-blue-50 text-blue-700 border-blue-100",
  IN_PROGRESS: "bg-amber-50 text-amber-700 border-amber-100",
  RESOLVED: "bg-green-50 text-green-700 border-green-100",
  CLOSED: "bg-gray-50 text-gray-600 border-gray-100",
};

export default function PortalTicketsPage() {
  const [tickets, setTickets] = useState<TicketItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/portal/tickets")
      .then((r) => (r.ok ? r.json() : []))
      .then(setTickets)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">My Tickets</h1>
          <p className="text-sm text-gray-500 mt-1">Track and manage your support requests</p>
        </div>
        <Link href="/portal/tickets/new">
          <Button variant="primary" size="sm">
            <Plus className="w-4 h-4 mr-1.5" /> New Ticket
          </Button>
        </Link>
      </div>

      {loading ? (
        <div className="bg-white rounded-xl border border-gray-100 py-12 text-center">
          <RefreshCw className="w-5 h-5 animate-spin text-gray-300 mx-auto mb-2" />
          <p className="text-sm text-gray-400">Loading...</p>
        </div>
      ) : tickets.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 p-8">
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <Ticket className="w-12 h-12 text-gray-200 mb-4" />
            <h3 className="text-lg font-bold text-navy-900 mb-1">No tickets yet</h3>
            <p className="text-sm text-gray-400 mb-4 max-w-sm">
              Submit a support ticket when you need help with cybersecurity, IT services, or account-related issues.
            </p>
            <Link href="/portal/tickets/new">
              <Button variant="primary" size="sm">
                <Plus className="w-4 h-4 mr-1.5" /> Create First Ticket
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 divide-y divide-gray-50">
          {tickets.map((t) => (
            <div key={t.id} className="p-4 sm:p-5 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-semibold text-navy-900 truncate">{t.subject}</p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {t.category} · {new Date(t.createdAt).toLocaleDateString()} · {t.replies.length} {t.replies.length === 1 ? "reply" : "replies"}
                </p>
              </div>
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full border shrink-0 ${statusColor[t.status] || statusColor.OPEN}`}>
                {t.status.replace("_", " ")}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
