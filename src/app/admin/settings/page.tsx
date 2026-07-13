"use client";

import { useEffect, useState, useCallback } from "react";
import { RefreshCw, Save } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Settings {
  id: string;
  companyName: string;
  logoUrl: string | null;
  primaryColor: string;
  supportEmail: string | null;
  currency: string;
  taxRate: number;
}

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<Record<string, string>>({});

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/admin/settings");
    if (res.ok) {
      const data = await res.json();
      setSettings(data);
      setForm({
        companyName: data.companyName || "",
        logoUrl: data.logoUrl || "",
        primaryColor: data.primaryColor || "#0ea5e9",
        supportEmail: data.supportEmail || "",
        currency: data.currency || "USD",
        taxRate: String(data.taxRate ?? 0),
      });
    }
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function save() {
    setSaving(true);
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      alert(body.error || "Failed to save settings.");
    } else {
      load();
    }
    setSaving(false);
  }

  if (loading && !settings) {
    return <div className="py-16 text-center"><RefreshCw className="w-5 h-5 animate-spin text-gray-300 mx-auto" /></div>;
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-navy-900">Company Settings</h1>
        <p className="text-sm text-gray-500 mt-1">Branding, financial defaults, and platform preferences.</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 p-5 max-w-2xl space-y-4">
        <div>
          <label className="block text-sm font-medium text-navy-900 mb-1.5">Company Name</label>
          <input className="input-field" value={form.companyName || ""} onChange={(e) => setForm({ ...form, companyName: e.target.value })} />
        </div>
        <div>
          <label className="block text-sm font-medium text-navy-900 mb-1.5">Logo URL</label>
          <input className="input-field" value={form.logoUrl || ""} onChange={(e) => setForm({ ...form, logoUrl: e.target.value })} placeholder="https://..." />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Primary Brand Color</label>
            <div className="flex items-center gap-2">
              <input type="color" value={form.primaryColor || "#0ea5e9"} onChange={(e) => setForm({ ...form, primaryColor: e.target.value })} className="h-10 w-14 rounded border border-gray-200" />
              <input className="input-field flex-1" value={form.primaryColor || ""} onChange={(e) => setForm({ ...form, primaryColor: e.target.value })} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Support Email</label>
            <input className="input-field" value={form.supportEmail || ""} onChange={(e) => setForm({ ...form, supportEmail: e.target.value })} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Default Currency</label>
            <select className="input-field" value={form.currency || "USD"} onChange={(e) => setForm({ ...form, currency: e.target.value })}>
              <option value="USD">USD</option>
              <option value="GHS">GHS</option>
              <option value="EUR">EUR</option>
              <option value="GBP">GBP</option>
              <option value="NGN">NGN</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Tax Rate (%)</label>
            <input type="number" step="0.01" className="input-field" value={form.taxRate || "0"} onChange={(e) => setForm({ ...form, taxRate: e.target.value })} />
          </div>
        </div>

        <Button variant="primary" size="sm" onClick={save} disabled={saving}>
          <Save className="w-4 h-4 mr-1.5" /> {saving ? "Saving..." : "Save Settings"}
        </Button>
      </div>
    </div>
  );
}
