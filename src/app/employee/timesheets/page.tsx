"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Clock, RefreshCw, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { timesheetSchema, type TimesheetFormData } from "@/lib/validations";

interface TimesheetItem { id: string; date: string; hours: number; notes: string | null; status: string; }

const statusColor: Record<string, string> = {
  SUBMITTED: "bg-amber-50 text-amber-700 border-amber-100",
  APPROVED: "bg-green-50 text-green-700 border-green-100",
  REJECTED: "bg-red-50 text-red-700 border-red-100",
};

export default function EmployeeTimesheetsPage() {
  const [items, setItems] = useState<TimesheetItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TimesheetFormData>({
    resolver: zodResolver(timesheetSchema),
  });

  function load() {
    setLoading(true);
    fetch("/api/employee/timesheets")
      .then((r) => (r.ok ? r.json() : []))
      .then(setItems)
      .finally(() => setLoading(false));
  }

  useEffect(() => { load(); }, []);

  async function onSubmit(data: TimesheetFormData) {
    try {
      const res = await fetch("/api/employee/timesheets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        alert(body.error || "Failed to submit timesheet.");
        return;
      }
      reset();
      setShowForm(false);
      load();
    } catch {
      alert("Something went wrong. Please try again.");
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Timesheets</h1>
          <p className="text-sm text-gray-500 mt-1">Log and track your working hours</p>
        </div>
        <Button variant="primary" size="sm" onClick={() => setShowForm((s) => !s)}>
          <Plus className="w-4 h-4 mr-1.5" /> Log Hours
        </Button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl border border-gray-100 p-5 mb-6 max-w-xl space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Date</label>
              <input type="date" {...register("date")} className="input-field" />
              {errors.date && <p className="text-xs text-red-500 mt-1">{errors.date.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Hours</label>
              <input type="number" step="0.25" {...register("hours")} className="input-field" placeholder="8" />
              {errors.hours && <p className="text-xs text-red-500 mt-1">{errors.hours.message}</p>}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Notes</label>
            <textarea {...register("notes")} className="input-field" rows={3} placeholder="What did you work on?" />
          </div>
          <Button type="submit" variant="primary" size="sm" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit Timesheet"}
          </Button>
        </form>
      )}

      {loading ? (
        <div className="bg-white rounded-xl border border-gray-100 py-12 text-center">
          <RefreshCw className="w-5 h-5 animate-spin text-gray-300 mx-auto mb-2" />
          <p className="text-sm text-gray-400">Loading...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 p-8">
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <Clock className="w-12 h-12 text-gray-200 mb-4" />
            <h3 className="text-lg font-bold text-navy-900 mb-1">No timesheets logged</h3>
            <p className="text-sm text-gray-400">Log your working hours to keep an accurate record.</p>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 divide-y divide-gray-50">
          {items.map((t) => (
            <div key={t.id} className="p-4 sm:p-5 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-semibold text-navy-900">{new Date(t.date).toLocaleDateString()} — {t.hours} hrs</p>
                {t.notes && <p className="text-xs text-gray-400 mt-0.5 truncate">{t.notes}</p>}
              </div>
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full border shrink-0 ${statusColor[t.status] || statusColor.SUBMITTED}`}>
                {t.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
