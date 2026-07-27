"use client";

import { useState } from "react";
import { Trash2, ChevronDown, Loader2, Eye, X } from "lucide-react";

/* ── Status dropdown ─────────────────────────────────────── */
export function StatusSelect({
  id,
  current,
  options,
  apiBase,
  onUpdate,
}: {
  id: string;
  current: string;
  options: string[];
  apiBase: string;
  onUpdate?: () => void;
}) {
  const [value, setValue] = useState(current);
  const [loading, setLoading] = useState(false);

  async function change(newStatus: string) {
    if (newStatus === value) return;
    setLoading(true);
    try {
      await fetch(`${apiBase}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      setValue(newStatus);
      onUpdate?.();
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  }

  return (
    <div className="relative inline-block">
      <select
        value={value}
        onChange={(e) => change(e.target.value)}
        disabled={loading}
        className="text-xs font-medium px-2 py-1 rounded-lg border border-gray-200 bg-white cursor-pointer disabled:opacity-50 pr-6 appearance-none"
      >
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
      <ChevronDown className="w-3 h-3 absolute right-1.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
      {loading && <Loader2 className="w-3 h-3 absolute -right-5 top-1/2 -translate-y-1/2 animate-spin text-gray-400" />}
    </div>
  );
}

/* ── Delete button ─────────────────────────────────────── */
export function DeleteButton({
  id,
  apiBase,
  label = "Delete",
  onDeleted,
}: {
  id: string;
  apiBase: string;
  label?: string;
  onDeleted?: (id: string) => void;
}) {
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    if (!confirm(`Are you sure you want to delete this ${label.toLowerCase()}? This cannot be undone.`)) return;
    setLoading(true);
    try {
      await fetch(`${apiBase}/${id}`, { method: "DELETE" });
      onDeleted?.(id);
    } catch (e) {
      console.error(e);
      alert("Failed to delete");
    }
    setLoading(false);
  }

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="text-gray-400 hover:text-red-500 transition-colors disabled:opacity-50"
      title={label}
    >
      {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
    </button>
  );
}

/* ── Role selector (for users) ──────────────────────────── */
export function RoleSelect({
  id,
  current,
  onUpdate,
}: {
  id: string;
  current: string;
  onUpdate?: () => void;
}) {
  const roles = ["CLIENT", "INTERN", "EMPLOYEE", "EDITOR", "PROJECT_MANAGER", "FINANCE_MANAGER", "HR_MANAGER", "ADMIN", "SUPER_ADMIN"];
  const [value, setValue] = useState(current);
  const [loading, setLoading] = useState(false);

  async function change(newRole: string) {
    if (newRole === value) return;
    if (!confirm(`Change role to ${newRole}?`)) return;
    setLoading(true);
    try {
      await fetch(`/api/admin/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: newRole }),
      });
      setValue(newRole);
      onUpdate?.();
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  }

  return (
    <div className="relative inline-block">
      <select
        value={value}
        onChange={(e) => change(e.target.value)}
        disabled={loading}
        className="text-xs font-bold px-2 py-1 rounded-lg border border-gray-200 bg-white cursor-pointer disabled:opacity-50 pr-6 appearance-none"
      >
        {roles.map((r) => (
          <option key={r} value={r}>{r}</option>
        ))}
      </select>
      <ChevronDown className="w-3 h-3 absolute right-1.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
    </div>
  );
}

/* ── Detail drawer / modal ──────────────────────────────── */
export function DetailModal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto m-4" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 sticky top-0 bg-white rounded-t-2xl">
          <h3 className="text-lg font-bold text-navy-900">{title}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

/* ── View (eye) button ─────────────────────────────────── */
export function ViewButton({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="text-gray-400 hover:text-cyber-600 transition-colors" title="View details">
      <Eye className="w-4 h-4" />
    </button>
  );
}
