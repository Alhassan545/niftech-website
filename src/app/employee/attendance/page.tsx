"use client";

import { useEffect, useState } from "react";
import { CalendarCheck, RefreshCw, LogIn, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AttendanceItem { id: string; date: string; clockIn: string | null; clockOut: string | null; status: string; }

export default function EmployeeAttendancePage() {
  const [items, setItems] = useState<AttendanceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  function load() {
    setLoading(true);
    fetch("/api/employee/attendance")
      .then((r) => (r.ok ? r.json() : []))
      .then(setItems)
      .finally(() => setLoading(false));
  }

  useEffect(() => { load(); }, []);

  const today = new Date().toDateString();
  const todayRecord = items.find((i) => new Date(i.date).toDateString() === today);

  async function clock(action: "CLOCK_IN" | "CLOCK_OUT") {
    setBusy(true);
    try {
      const res = await fetch("/api/employee/attendance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        alert(body.error || "Failed to record attendance.");
        return;
      }
      load();
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-navy-900">Attendance</h1>
        <p className="text-sm text-gray-500 mt-1">Clock in and out, and review your attendance history</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 p-6 mb-6 flex items-center justify-between flex-wrap gap-4">
        <div>
          <p className="text-sm text-gray-500">Today, {new Date().toLocaleDateString()}</p>
          <p className="text-lg font-bold text-navy-900 mt-1">
            {todayRecord?.clockIn
              ? `Clocked in at ${new Date(todayRecord.clockIn).toLocaleTimeString()}`
              : "Not clocked in yet"}
            {todayRecord?.clockOut && ` · Out at ${new Date(todayRecord.clockOut).toLocaleTimeString()}`}
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="primary" size="sm" onClick={() => clock("CLOCK_IN")} disabled={busy || !!todayRecord}>
            <LogIn className="w-4 h-4 mr-1.5" /> Clock In
          </Button>
          <Button variant="outline" size="sm" onClick={() => clock("CLOCK_OUT")} disabled={busy || !todayRecord || !!todayRecord?.clockOut}>
            <LogOut className="w-4 h-4 mr-1.5" /> Clock Out
          </Button>
        </div>
      </div>

      {loading ? (
        <div className="bg-white rounded-xl border border-gray-100 py-12 text-center">
          <RefreshCw className="w-5 h-5 animate-spin text-gray-300 mx-auto mb-2" />
          <p className="text-sm text-gray-400">Loading...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 p-8">
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <CalendarCheck className="w-12 h-12 text-gray-200 mb-4" />
            <h3 className="text-lg font-bold text-navy-900 mb-1">No attendance records</h3>
            <p className="text-sm text-gray-400">Clock in above to start recording your attendance.</p>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 divide-y divide-gray-50">
          {items.map((a) => (
            <div key={a.id} className="p-4 sm:p-5 flex items-center justify-between gap-4">
              <p className="font-semibold text-navy-900">{new Date(a.date).toLocaleDateString()}</p>
              <p className="text-xs text-gray-500">
                {a.clockIn ? new Date(a.clockIn).toLocaleTimeString() : "—"} → {a.clockOut ? new Date(a.clockOut).toLocaleTimeString() : "—"}
              </p>
              <span className="text-xs font-medium px-2.5 py-1 rounded-full border bg-blue-50 text-blue-700 border-blue-100 shrink-0">
                {a.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
