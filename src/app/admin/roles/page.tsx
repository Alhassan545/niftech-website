"use client";

import { useEffect, useState, useCallback } from "react";
import { RefreshCw, Plus, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DeleteButton } from "@/components/admin/admin-actions";

interface RoleItem {
  id: string;
  name: string;
  baseAccess: string;
  permissions: string;
  description: string | null;
}

const suggestedRoles = [
  { name: "CEO", baseAccess: "SUPER_ADMIN" },
  { name: "Board Member", baseAccess: "ADMIN" },
  { name: "Managing Director", baseAccess: "SUPER_ADMIN" },
  { name: "Director", baseAccess: "ADMIN" },
  { name: "HR Manager", baseAccess: "ADMIN" },
  { name: "Finance Manager", baseAccess: "ADMIN" },
  { name: "Project Manager", baseAccess: "EDITOR" },
  { name: "Sales Manager", baseAccess: "EDITOR" },
  { name: "Research Manager", baseAccess: "EDITOR" },
  { name: "Cyber Security Manager", baseAccess: "ADMIN" },
  { name: "Cloud Administrator", baseAccess: "EDITOR" },
  { name: "Software Engineer", baseAccess: "EMPLOYEE" },
  { name: "Developer", baseAccess: "EMPLOYEE" },
  { name: "System Administrator", baseAccess: "ADMIN" },
  { name: "Support Officer", baseAccess: "EMPLOYEE" },
  { name: "Employee", baseAccess: "EMPLOYEE" },
  { name: "Intern", baseAccess: "EMPLOYEE" },
];

const accessColor: Record<string, string> = {
  SUPER_ADMIN: "bg-red-100 text-red-700",
  ADMIN: "bg-purple-100 text-purple-700",
  EDITOR: "bg-blue-100 text-blue-700",
  EMPLOYEE: "bg-emerald-100 text-emerald-700",
  CLIENT: "bg-gray-100 text-gray-600",
};

export default function AdminRolesPage() {
  const [roles, setRoles] = useState<RoleItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [baseAccess, setBaseAccess] = useState("EMPLOYEE");
  const [description, setDescription] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/admin/roles");
    if (res.ok) setRoles(await res.json());
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function createRole(roleName: string, access: string, desc = "") {
    const res = await fetch("/api/admin/roles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: roleName, baseAccess: access, description: desc, permissions: [] }),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      alert(body.error || "Failed to create role.");
      return;
    }
    load();
  }

  const existingNames = new Set(roles.map((r) => r.name));

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-navy-900">Role Management</h1>
        <p className="text-sm text-gray-500 mt-1">
          Granular job-title roles for documentation and future permission scoping. Actual access control is enforced
          by the base account role (Client / Employee / Editor / Admin / Super Admin).
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 p-5 mb-6">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Quick-Add Suggested Roles</p>
        <div className="flex flex-wrap gap-2">
          {suggestedRoles.filter((r) => !existingNames.has(r.name)).map((r) => (
            <button
              key={r.name}
              onClick={() => createRole(r.name, r.baseAccess)}
              className="text-xs px-3 py-1.5 rounded-full border border-gray-200 hover:border-cyber-300 hover:bg-cyber-50 text-navy-900"
            >
              + {r.name}
            </button>
          ))}
          {suggestedRoles.every((r) => existingNames.has(r.name)) && (
            <p className="text-xs text-gray-400">All suggested roles have been added.</p>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 p-5 mb-6 max-w-xl space-y-3">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Custom Role</p>
        <div className="grid grid-cols-2 gap-3">
          <input className="input-field" placeholder="Role name" value={name} onChange={(e) => setName(e.target.value)} />
          <select className="input-field" value={baseAccess} onChange={(e) => setBaseAccess(e.target.value)}>
            <option value="EMPLOYEE">Employee</option>
            <option value="EDITOR">Editor</option>
            <option value="ADMIN">Admin</option>
            <option value="SUPER_ADMIN">Super Admin</option>
          </select>
        </div>
        <input className="input-field" placeholder="Description (optional)" value={description} onChange={(e) => setDescription(e.target.value)} />
        <Button
          variant="primary"
          size="sm"
          onClick={() => {
            if (!name.trim()) return;
            createRole(name, baseAccess, description);
            setName(""); setDescription("");
          }}
        >
          <Plus className="w-4 h-4 mr-1.5" /> Add Role
        </Button>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="py-12 text-center"><RefreshCw className="w-5 h-5 animate-spin text-gray-300 mx-auto mb-2" /></div>
        ) : roles.length === 0 ? (
          <div className="py-12 text-center"><ShieldCheck className="w-10 h-10 text-gray-200 mx-auto mb-2" /><p className="text-sm text-gray-400">No roles defined yet.</p></div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Role</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Base Access</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Description</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {roles.map((r) => (
                <tr key={r.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                  <td className="px-4 py-3 font-medium text-navy-900">{r.name}</td>
                  <td className="px-4 py-3"><span className={`text-xs font-bold px-2 py-1 rounded-full ${accessColor[r.baseAccess]}`}>{r.baseAccess}</span></td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{r.description || "—"}</td>
                  <td className="px-4 py-3"><DeleteButton id={r.id} apiBase="/api/admin/roles" label="role" onDeleted={() => load()} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
