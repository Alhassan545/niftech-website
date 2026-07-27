"use client";

import { useEffect, useState, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RefreshCw, Plus, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DeleteButton, StatusSelect } from "@/components/admin/admin-actions";
import { opportunitySchema, type OpportunityFormData } from "@/lib/validations";

interface OpportunityItem {
  id: string; title: string; stage: string; value: number | null; currency: string;
  expectedCloseDate: string | null; company: { id: string; name: string } | null;
  owner: { name: string | null; email: string } | null; createdAt: string;
}
interface CompanyOption { id: string; name: string; }

const stages = ["PROSPECTING", "QUALIFICATION", "PROPOSAL", "NEGOTIATION", "WON", "LOST"];

export function OpportunitiesTab() {
  const [items, setItems] = useState<OpportunityItem[]>([]);
  const [companies, setCompanies] = useState<CompanyOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<OpportunityFormData>({ resolver: zodResolver(opportunitySchema), defaultValues: { stage: "PROSPECTING", currency: "USD" } });

  const load = useCallback(async () => {
    setLoading(true);
    const [oppsRes, companiesRes] = await Promise.all([
      fetch("/api/admin/crm/opportunities"),
      fetch("/api/admin/crm/companies"),
    ]);
    if (oppsRes.ok) setItems(await oppsRes.json());
    if (companiesRes.ok) setCompanies(await companiesRes.json());
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function onSubmit(data: OpportunityFormData) {
    const res = await fetch("/api/admin/crm/opportunities", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      alert(body.error || "Failed to create opportunity.");
      return;
    }
    reset();
    setShowForm(false);
    load();
  }

  const pipelineValue = items.filter((o) => o.stage !== "WON" && o.stage !== "LOST").reduce((sum, o) => sum + (o.value || 0), 0);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-500">{items.length} opportunities · Open pipeline: ${pipelineValue.toLocaleString()}</p>
        <div className="flex items-center gap-2">
          <button onClick={load} className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50">
            <RefreshCw className={`w-4 h-4 text-gray-500 ${loading ? "animate-spin" : ""}`} />
          </button>
          <Button variant="primary" size="sm" onClick={() => setShowForm((s) => !s)}>
            <Plus className="w-4 h-4 mr-1.5" /> New Opportunity
          </Button>
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl border border-gray-100 p-5 mb-6 max-w-xl space-y-4">
          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Title</label>
            <input {...register("title")} className="input-field" placeholder="e.g. Managed Security Contract" />
            {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Company</label>
            <select {...register("companyId")} className="input-field">
              <option value="">— None —</option>
              {companies.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Value</label>
              <input type="number" step="0.01" {...register("value")} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Currency</label>
              <input {...register("currency")} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Expected Close</label>
              <input type="date" {...register("expectedCloseDate")} className="input-field" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Notes</label>
            <textarea {...register("notes")} className="input-field" rows={2} />
          </div>
          <Button type="submit" variant="primary" size="sm" disabled={isSubmitting}>
            {isSubmitting ? "Creating..." : "Create Opportunity"}
          </Button>
        </form>
      )}

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="py-12 text-center"><RefreshCw className="w-5 h-5 animate-spin text-gray-300 mx-auto mb-2" /><p className="text-sm text-gray-400">Loading...</p></div>
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <TrendingUp className="w-12 h-12 text-gray-200 mb-4" />
            <p className="text-sm text-gray-400">No opportunities yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Title</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Company</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Value</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Stage</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Expected Close</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((o) => (
                  <tr key={o.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="px-4 py-3 font-medium text-navy-900">{o.title}</td>
                    <td className="px-4 py-3 text-gray-600">{o.company?.name || "—"}</td>
                    <td className="px-4 py-3 text-gray-600">{o.value != null ? `${o.currency} ${o.value.toLocaleString()}` : "—"}</td>
                    <td className="px-4 py-3"><StatusSelect id={o.id} current={o.stage} options={stages} apiBase="/api/admin/crm/opportunities" onUpdate={load} /></td>
                    <td className="px-4 py-3 text-gray-400 text-xs">{o.expectedCloseDate ? new Date(o.expectedCloseDate).toLocaleDateString() : "—"}</td>
                    <td className="px-4 py-3">
                      <DeleteButton id={o.id} apiBase="/api/admin/crm/opportunities" label="opportunity" onDeleted={() => load()} />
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
