"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Calendar, Plus, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ConsultationItem {
  id: string; serviceType: string; message: string; status: string; preferredDate: string | null; createdAt: string;
}

const statusColor: Record<string, string> = {
  NEW: "bg-blue-50 text-blue-700 border-blue-100",
  REVIEWING: "bg-amber-50 text-amber-700 border-amber-100",
  RESPONDED: "bg-green-50 text-green-700 border-green-100",
  CLOSED: "bg-gray-50 text-gray-600 border-gray-100",
};

export default function PortalConsultationsPage() {
  const [items, setItems] = useState<ConsultationItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/portal/consultations")
      .then((r) => (r.ok ? r.json() : []))
      .then(setItems)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Consultations</h1>
          <p className="text-sm text-gray-500 mt-1">View and manage your consultation bookings</p>
        </div>
        <Link href="/portal/consultations/new">
          <Button variant="primary" size="sm">
            <Plus className="w-4 h-4 mr-1.5" /> Book Consultation
          </Button>
        </Link>
      </div>

      {loading ? (
        <div className="bg-white rounded-xl border border-gray-100 py-12 text-center">
          <RefreshCw className="w-5 h-5 animate-spin text-gray-300 mx-auto mb-2" />
          <p className="text-sm text-gray-400">Loading...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 p-8">
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <Calendar className="w-12 h-12 text-gray-200 mb-4" />
            <h3 className="text-lg font-bold text-navy-900 mb-1">No consultations booked</h3>
            <p className="text-sm text-gray-400 mb-4 max-w-sm">
              Schedule a free initial consultation with our cybersecurity and IT experts.
            </p>
            <Link href="/portal/consultations/new">
              <Button variant="primary" size="sm">
                <Plus className="w-4 h-4 mr-1.5" /> Book Now
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 divide-y divide-gray-50">
          {items.map((c) => (
            <div key={c.id} className="p-4 sm:p-5 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-semibold text-navy-900 truncate">{c.serviceType}</p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {c.preferredDate ? `Preferred: ${c.preferredDate} · ` : ""}{new Date(c.createdAt).toLocaleDateString()}
                </p>
              </div>
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full border shrink-0 ${statusColor[c.status] || statusColor.NEW}`}>
                {c.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
