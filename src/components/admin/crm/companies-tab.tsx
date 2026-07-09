"use client";

import { useEffect, useState, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RefreshCw, Plus, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DeleteButton } from "@/components/admin/admin-actions";
import { companySchema, type CompanyFormData } from "@/lib/validations";

interface CompanyItem {
  id: string; name: string; industry: string | null; website: string | null;
  phone: string | null; leads: { id: string }[]; opportunities: { id: string }[]; createdAt: string;
}

export function CompaniesTab() {
  const [items, setItems] = useState<CompanyItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CompanyFormData>({ resolver: zodResolver(companySchema) });

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/admin/crm/companies");
    if (res.ok) setItems(await res.json());
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function onSubmit(data: CompanyFormData) {
    const res = await fetch("/api/admin/crm/companies", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      alert(body.error || "Failed to create company.");
      return;
    }
    reset();
    setShowForm(false);
    load();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-500">{items.length} companies</p>
        <div className="flex items-center gap-2">
          <button onClick={load} className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50">
            <RefreshCw className={`w-4 h-4 text-gray-500 ${loading ? "animate-spin" : ""}`} />
          </button>
          <Button variant="primary" size="sm" onClick={() => setShowForm((s) => !s)}>
            <Plus className="w-4 h-4 mr-1.5" /> New Company
          </Button>
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl border border-gray-100 p-5 mb-6 max-w-xl space-y-4">
          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Company Name</label>
            <input {...register("name")} className="input-field" placeholder="Acme Corp" />
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Industry</label>
              <input {...register("industry")} className="input-field" placeholder="Technology" />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Phone</label>
              <input {...register("phone")} className="input-field" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Website</label>
            <input {...register("website")} className="input-field" placeholder="https://example.com" />
            {errors.website && <p className="text-xs text-red-500 mt-1">{errors.website.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Address</label>
            <input {...register("address")} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Notes</label>
            <textarea {...register("notes")} className="input-field" rows={2} />
          </div>
          <Button type="submit" variant="primary" size="sm" disabled={isSubmitting}>
            {isSubmitting ? "Creating..." : "Create Company"}
          </Button>
        </form>
      )}

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="py-12 text-center"><RefreshCw className="w-5 h-5 animate-spin text-gray-300 mx-auto mb-2" /><p className="text-sm text-gray-400">Loading...</p></div>
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Building2 className="w-12 h-12 text-gray-200 mb-4" />
            <p className="text-sm text-gray-400">No companies yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Name</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Industry</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Website</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Leads</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Opportunities</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((c) => (
                  <tr key={c.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="px-4 py-3 font-medium text-navy-900">{c.name}</td>
                    <td className="px-4 py-3 text-gray-600">{c.industry || "—"}</td>
                    <td className="px-4 py-3">
                      {c.website ? <a href={c.website} target="_blank" rel="noopener" className="text-cyber-600 hover:underline">{c.website}</a> : "—"}
                    </td>
                    <td className="px-4 py-3 text-gray-600">{c.leads.length}</td>
                    <td className="px-4 py-3 text-gray-600">{c.opportunities.length}</td>
                    <td className="px-4 py-3">
                      <DeleteButton id={c.id} apiBase="/api/admin/crm/companies" label="company" onDeleted={() => load()} />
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
