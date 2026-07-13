"use client";

import { useEffect, useState, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RefreshCw, Plus, Laptop, UserPlus, UserMinus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DeleteButton } from "@/components/admin/admin-actions";
import { assetSchema, type AssetFormData } from "@/lib/validations";

interface AssetItem {
  id: string;
  name: string;
  category: string;
  serialNumber: string | null;
  status: string;
  warrantyUntil: string | null;
  assignments: { user: { id: string; name: string | null; email: string } }[];
}
interface UserOption { id: string; name: string | null; email: string; role: string; }

const categories = ["LAPTOP", "SERVER", "ROUTER", "SWITCH", "PHONE", "VEHICLE", "LICENSE", "SOFTWARE", "PRINTER", "OTHER"];

export function AssetsPageClient() {
  const [items, setItems] = useState<AssetItem[]>([]);
  const [users, setUsers] = useState<UserOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [assigningId, setAssigningId] = useState<string | null>(null);
  const [selectedUser, setSelectedUser] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AssetFormData>({ resolver: zodResolver(assetSchema), defaultValues: { status: "AVAILABLE" } });

  const load = useCallback(async () => {
    setLoading(true);
    const [assetsRes, usersRes] = await Promise.all([
      fetch("/api/admin/assets"),
      fetch("/api/admin/users"),
    ]);
    if (assetsRes.ok) setItems(await assetsRes.json());
    if (usersRes.ok) setUsers(await usersRes.json());
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function onSubmit(data: AssetFormData) {
    const res = await fetch("/api/admin/assets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      alert(body.error || "Failed to create asset.");
      return;
    }
    reset();
    setShowForm(false);
    load();
  }

  async function assign(assetId: string) {
    if (!selectedUser) return;
    const res = await fetch(`/api/admin/assets/${assetId}/assign`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: selectedUser }),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      alert(body.error || "Failed to assign asset.");
      return;
    }
    setAssigningId(null);
    setSelectedUser("");
    load();
  }

  async function returnAsset(assetId: string) {
    if (!confirm("Mark this asset as returned?")) return;
    const res = await fetch(`/api/admin/assets/${assetId}/assign`, { method: "DELETE" });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      alert(body.error || "Failed to return asset.");
      return;
    }
    load();
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Company Assets</h1>
          <p className="text-sm text-gray-500 mt-1">Track hardware, software licenses, and assignments.</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={load} className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50">
            <RefreshCw className={`w-4 h-4 text-gray-500 ${loading ? "animate-spin" : ""}`} />
          </button>
          <Button variant="primary" size="sm" onClick={() => setShowForm((s) => !s)}>
            <Plus className="w-4 h-4 mr-1.5" /> New Asset
          </Button>
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl border border-gray-100 p-5 mb-6 max-w-xl space-y-4">
          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Asset Name</label>
            <input {...register("name")} className="input-field" placeholder="e.g. Dell Latitude 5420" />
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Category</label>
              <select {...register("category")} className="input-field">
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              {errors.category && <p className="text-xs text-red-500 mt-1">{errors.category.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Serial Number</label>
              <input {...register("serialNumber")} className="input-field" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Purchase Date</label>
              <input type="date" {...register("purchaseDate")} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Warranty Until</label>
              <input type="date" {...register("warrantyUntil")} className="input-field" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Notes</label>
            <textarea {...register("notes")} className="input-field" rows={2} />
          </div>
          <Button type="submit" variant="primary" size="sm" disabled={isSubmitting}>
            {isSubmitting ? "Creating..." : "Create Asset"}
          </Button>
        </form>
      )}

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="py-12 text-center"><RefreshCw className="w-5 h-5 animate-spin text-gray-300 mx-auto mb-2" /><p className="text-sm text-gray-400">Loading...</p></div>
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Laptop className="w-12 h-12 text-gray-200 mb-4" />
            <p className="text-sm text-gray-400">No assets tracked yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Asset</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Category</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Serial</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Status</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Assigned To</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((a) => {
                  const currentAssignee = a.assignments[0]?.user;
                  return (
                    <tr key={a.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                      <td className="px-4 py-3 font-medium text-navy-900">{a.name}</td>
                      <td className="px-4 py-3 text-gray-600">{a.category}</td>
                      <td className="px-4 py-3 text-gray-400 text-xs">{a.serialNumber || "—"}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                          a.status === "AVAILABLE" ? "bg-emerald-100 text-emerald-700" :
                          a.status === "ASSIGNED" ? "bg-blue-100 text-blue-700" :
                          a.status === "MAINTENANCE" ? "bg-amber-100 text-amber-700" : "bg-gray-100 text-gray-600"
                        }`}>{a.status}</span>
                      </td>
                      <td className="px-4 py-3 text-gray-600 text-xs">{currentAssignee?.name || currentAssignee?.email || "—"}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          {a.status === "ASSIGNED" ? (
                            <button onClick={() => returnAsset(a.id)} className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-50" title="Mark returned">
                              <UserMinus className="w-3.5 h-3.5 text-gray-500" />
                            </button>
                          ) : assigningId === a.id ? (
                            <div className="flex items-center gap-1">
                              <select value={selectedUser} onChange={(e) => setSelectedUser(e.target.value)} className="text-xs border border-gray-200 rounded px-1.5 py-1">
                                <option value="">Select...</option>
                                {users.map((u) => (
                                  <option key={u.id} value={u.id}>{u.name || u.email}</option>
                                ))}
                              </select>
                              <button onClick={() => assign(a.id)} className="text-xs px-2 py-1 rounded bg-cyber-500 text-white">Go</button>
                            </div>
                          ) : (
                            <button onClick={() => setAssigningId(a.id)} className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-50" title="Assign">
                              <UserPlus className="w-3.5 h-3.5 text-gray-500" />
                            </button>
                          )}
                          <DeleteButton id={a.id} apiBase="/api/admin/assets" label="asset" onDeleted={() => load()} />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
