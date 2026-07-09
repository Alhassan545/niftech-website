"use client";

import { useEffect, useState, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RefreshCw, Plus, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DeleteButton, StatusSelect } from "@/components/admin/admin-actions";
import { leadSchema, type LeadFormData } from "@/lib/validations";

interface LeadItem {
  id: string; name: string; email: string | null; phone: string | null; status: string; source: string | null;
  company: { id: string; name: string } | null; owner: { name: string | null; email: string } | null; createdAt: string;
}
interface CompanyOption { id: string; name: string; }

const statuses = ["NEW", "CONTACTED", "QUALIFIED", "DISQUALIFIED", "CONVERTED"];
const sources = ["WEBSITE", "REFERRAL", "EVENT", "COLD_OUTREACH", "OTHER"];

export function LeadsTab() {
  const [items, setItems] = useState<LeadItem[]>([]);
  const [companies, setCompanies] = useState<CompanyOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormData>({ resolver: zodResolver(leadSchema), defaultValues: { status: "NEW" } });

  const load = useCallback(async () => {
    setLoading(true);
    const [leadsRes, companiesRes] = await Promise.all([
      fetch("/api/admin/crm/leads"),
      fetch("/api/admin/crm/companies"),
    ]);
    if (leadsRes.ok) setItems(await leadsRes.json());
    if (companiesRes.ok) setCompanies(await companiesRes.json());
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function onSubmit(data: LeadFormData) {
    const res = await fetch("/api/admin/crm/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      alert(body.error || "Failed to create lead.");
      return;
    }
    reset();
    setShowForm(false);
    load();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-500">{items.length} leads</p>
        <div className="flex items-center gap-2">
          <button onClick={load} className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50">
            <RefreshCw className={`w-4 h-4 text-gray-500 ${loading ? "animate-spin" : ""}`} />
          </button>
          <Button variant="primary" size="sm" onClick={() => setShowForm((s) => !s)}>
            <Plus className="w-4 h-4 mr-1.5" /> New Lead
          </Button>
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl border border-gray-100 p-5 mb-6 max-w-xl space-y-4">
          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Name</label>
            <input {...register("name")} className="input-field" />
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Email</label>
              <input {...register("email")} className="input-field" />
              {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Phone</label>
              <input {...register("phone")} className="input-field" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Company</label>
              <select {...register("companyId")} className="input-field">
                <option value="">— None —</option>
                {companies.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Source</label>
              <select {...register("source")} className="input-field">
                <option value="">— Select —</option>
                {sources.map((s) => (
                  <option key={s} value={s}>{s.replace("_", " ")}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Notes</label>
            <textarea {...register("notes")} className="input-field" rows={2} />
          </div>
          <Button type="submit" variant="primary" size="sm" disabled={isSubmitting}>
            {isSubmitting ? "Creating..." : "Create Lead"}
          </Button>
        </form>
      )}

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="py-12 text-center"><RefreshCw className="w-5 h-5 animate-spin text-gray-300 mx-auto mb-2" /><p className="text-sm text-gray-400">Loading...</p></div>
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Target className="w-12 h-12 text-gray-200 mb-4" />
            <p className="text-sm text-gray-400">No leads yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Name</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Company</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Source</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Status</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Owner</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((l) => (
                  <tr key={l.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="px-4 py-3 font-medium text-navy-900">
                      {l.name}
                      {l.email && <div className="text-xs text-gray-400">{l.email}</div>}
                    </td>
                    <td className="px-4 py-3 text-gray-600">{l.company?.name || "—"}</td>
                    <td className="px-4 py-3 text-gray-600">{l.source || "—"}</td>
                    <td className="px-4 py-3"><StatusSelect id={l.id} current={l.status} options={statuses} apiBase="/api/admin/crm/leads" onUpdate={load} /></td>
                    <td className="px-4 py-3 text-gray-600 text-xs">{l.owner?.name || l.owner?.email || "—"}</td>
                    <td className="px-4 py-3">
                      <DeleteButton id={l.id} apiBase="/api/admin/crm/leads" label="lead" onDeleted={() => load()} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
