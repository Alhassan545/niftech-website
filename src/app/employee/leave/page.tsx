"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarOff, RefreshCw, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { leaveRequestSchema, type LeaveRequestFormData } from "@/lib/validations";

interface LeaveItem { id: string; type: string; startDate: string; endDate: string; reason: string | null; status: string; }

const statusColor: Record<string, string> = {
  PENDING: "bg-amber-50 text-amber-700 border-amber-100",
  APPROVED: "bg-green-50 text-green-700 border-green-100",
  REJECTED: "bg-red-50 text-red-700 border-red-100",
};

const leaveTypes = ["ANNUAL", "SICK", "UNPAID", "MATERNITY", "PATERNITY", "OTHER"];

export default function EmployeeLeavePage() {
  const [items, setItems] = useState<LeaveItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeaveRequestFormData>({
    resolver: zodResolver(leaveRequestSchema),
    defaultValues: { type: "ANNUAL" },
  });

  function load() {
    setLoading(true);
    fetch("/api/employee/leave")
      .then((r) => (r.ok ? r.json() : []))
      .then(setItems)
      .finally(() => setLoading(false));
  }

  useEffect(() => { load(); }, []);

  async function onSubmit(data: LeaveRequestFormData) {
    try {
      const res = await fetch("/api/employee/leave", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        alert(body.error || "Failed to submit leave request.");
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
          <h1 className="text-2xl font-bold text-navy-900">Leave Requests</h1>
          <p className="text-sm text-gray-500 mt-1">Submit and track your leave applications</p>
        </div>
        <Button variant="primary" size="sm" onClick={() => setShowForm((s) => !s)}>
          <Plus className="w-4 h-4 mr-1.5" /> Request Leave
        </Button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl border border-gray-100 p-5 mb-6 max-w-xl space-y-4">
          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Leave Type</label>
            <select {...register("type")} className="input-field">
              {leaveTypes.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Start Date</label>
              <input type="date" {...register("startDate")} className="input-field" />
              {errors.startDate && <p className="text-xs text-red-500 mt-1">{errors.startDate.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">End Date</label>
              <input type="date" {...register("endDate")} className="input-field" />
              {errors.endDate && <p className="text-xs text-red-500 mt-1">{errors.endDate.message}</p>}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Reason</label>
            <textarea {...register("reason")} className="input-field" rows={3} placeholder="Brief reason for leave" />
          </div>
          <Button type="submit" variant="primary" size="sm" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit Request"}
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
            <CalendarOff className="w-12 h-12 text-gray-200 mb-4" />
            <h3 className="text-lg font-bold text-navy-900 mb-1">No leave requests</h3>
            <p className="text-sm text-gray-400">Your leave application history will appear here.</p>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 divide-y divide-gray-50">
          {items.map((l) => (
            <div key={l.id} className="p-4 sm:p-5 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-semibold text-navy-900">{l.type}</p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {new Date(l.startDate).toLocaleDateString()} – {new Date(l.endDate).toLocaleDateString()}
                </p>
              </div>
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full border shrink-0 ${statusColor[l.status] || statusColor.PENDING}`}>
                {l.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
