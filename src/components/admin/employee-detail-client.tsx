"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import {
  ArrowLeft, RefreshCw, UserX, UserCheck, ArrowRightLeft, StickyNote,
  TrendingUp, AlertOctagon, Laptop, Save,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmployeeDetail {
  id: string;
  name: string | null;
  email: string;
  employeeId: string | null;
  jobTitle: string | null;
  employmentType: string | null;
  salaryGrade: string | null;
  bankName: string | null;
  bankAccountNo: string | null;
  emergencyContactName: string | null;
  emergencyContactPhone: string | null;
  emergencyContactRelation: string | null;
  isActive: boolean;
  hireDate: string | null;
  employeeDept: { id: string; name: string } | null;
  promotionHistory: { id: string; toTitle: string; toGrade: string | null; effectiveDate: string; notes: string | null }[];
  disciplinaryRecords: { id: string; type: string; description: string; issuedDate: string }[];
  employeeNotes: { id: string; content: string; createdAt: string }[];
  assetAssignments: { id: string; asset: { id: string; name: string; category: string } }[];
  performanceReviews: { id: string; period: string; score: number | null; comments: string | null }[];
}
interface DepartmentOption { id: string; name: string; }

const tabs = [
  { key: "profile", label: "Profile" },
  { key: "notes", label: "Notes" },
  { key: "promotions", label: "Promotions" },
  { key: "disciplinary", label: "Disciplinary" },
  { key: "assets", label: "Assets" },
] as const;
type TabKey = (typeof tabs)[number]["key"];

export function EmployeeDetailClient({ employeeId }: { employeeId: string }) {
  const [employee, setEmployee] = useState<EmployeeDetail | null>(null);
  const [departments, setDepartments] = useState<DepartmentOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabKey>("profile");
  const [saving, setSaving] = useState(false);
  const [profileForm, setProfileForm] = useState<Record<string, string>>({});
  const [noteContent, setNoteContent] = useState("");
  const [promotionForm, setPromotionForm] = useState({ toTitle: "", toGrade: "", effectiveDate: "", notes: "" });
  const [disciplinaryForm, setDisciplinaryForm] = useState({ type: "VERBAL_WARNING", description: "", actionTaken: "" });
  const [transferDeptId, setTransferDeptId] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    const [empRes, deptRes] = await Promise.all([
      fetch(`/api/admin/employees/${employeeId}`),
      fetch("/api/admin/departments"),
    ]);
    if (empRes.ok) {
      const data = await empRes.json();
      setEmployee(data);
      setProfileForm({
        name: data.name || "",
        jobTitle: data.jobTitle || "",
        employeeId: data.employeeId || "",
        employmentType: data.employmentType || "FULL_TIME",
        salaryGrade: data.salaryGrade || "",
        bankName: data.bankName || "",
        bankAccountNo: data.bankAccountNo || "",
        emergencyContactName: data.emergencyContactName || "",
        emergencyContactPhone: data.emergencyContactPhone || "",
        emergencyContactRelation: data.emergencyContactRelation || "",
      });
    }
    if (deptRes.ok) setDepartments(await deptRes.json());
    setLoading(false);
  }, [employeeId]);

  useEffect(() => { load(); }, [load]);

  async function saveProfile() {
    setSaving(true);
    const res = await fetch(`/api/admin/employees/${employeeId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(profileForm),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      alert(body.error || "Failed to save profile.");
    } else {
      load();
    }
    setSaving(false);
  }

  async function toggleActive() {
    if (!employee) return;
    const nextActive = !employee.isActive;
    if (!confirm(nextActive ? "Reactivate this employee?" : "Deactivate this employee?")) return;
    await fetch(`/api/admin/employees/${employeeId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: nextActive }),
    });
    load();
  }

  async function transfer() {
    if (!transferDeptId) return;
    const res = await fetch(`/api/admin/employees/${employeeId}/transfer`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ departmentId: transferDeptId }),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      alert(body.error || "Failed to transfer employee.");
      return;
    }
    setTransferDeptId("");
    load();
  }

  async function addNote() {
    if (!noteContent.trim()) return;
    const res = await fetch(`/api/admin/employees/${employeeId}/notes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: noteContent }),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      alert(body.error || "Failed to add note.");
      return;
    }
    setNoteContent("");
    load();
  }

  async function addPromotion() {
    if (!promotionForm.toTitle || !promotionForm.effectiveDate) {
      alert("New title and effective date are required.");
      return;
    }
    const res = await fetch(`/api/admin/employees/${employeeId}/promotions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(promotionForm),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      alert(body.error || "Failed to add promotion.");
      return;
    }
    setPromotionForm({ toTitle: "", toGrade: "", effectiveDate: "", notes: "" });
    load();
  }

  async function addDisciplinary() {
    if (!disciplinaryForm.description.trim()) {
      alert("Description is required.");
      return;
    }
    const res = await fetch(`/api/admin/employees/${employeeId}/disciplinary`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(disciplinaryForm),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      alert(body.error || "Failed to add disciplinary record.");
      return;
    }
    setDisciplinaryForm({ type: "VERBAL_WARNING", description: "", actionTaken: "" });
    load();
  }

  if (loading && !employee) {
    return <div className="py-16 text-center"><RefreshCw className="w-5 h-5 animate-spin text-gray-300 mx-auto mb-2" /><p className="text-sm text-gray-400">Loading employee...</p></div>;
  }
  if (!employee) {
    return <p className="text-sm text-red-500">Employee not found.</p>;
  }

  return (
    <div>
      <Link href="/admin/users" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-navy-900 mb-4">
        <ArrowLeft className="w-4 h-4" /> Back to Users
      </Link>

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">{employee.name || employee.email}</h1>
          <p className="text-sm text-gray-500 mt-1">
            {employee.jobTitle || "No title"} · {employee.employeeDept?.name || "Unassigned department"}
            {!employee.isActive && <span className="ml-2 text-xs font-bold text-red-500 uppercase">Deactivated</span>}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={toggleActive}>
            {employee.isActive ? <UserX className="w-4 h-4 mr-1.5" /> : <UserCheck className="w-4 h-4 mr-1.5" />}
            {employee.isActive ? "Deactivate" : "Reactivate"}
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-1 mb-6 border-b border-gray-200 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
              activeTab === tab.key ? "border-cyber-500 text-cyber-700" : "border-transparent text-gray-500 hover:text-navy-900"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "profile" && (
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 p-5 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-navy-900 mb-1.5">Full Name</label>
                <input className="input-field" value={profileForm.name || ""} onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium text-navy-900 mb-1.5">Employee Number</label>
                <input className="input-field" value={profileForm.employeeId || ""} onChange={(e) => setProfileForm({ ...profileForm, employeeId: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium text-navy-900 mb-1.5">Job Title / Position</label>
                <input className="input-field" value={profileForm.jobTitle || ""} onChange={(e) => setProfileForm({ ...profileForm, jobTitle: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium text-navy-900 mb-1.5">Employment Type</label>
                <select className="input-field" value={profileForm.employmentType || "FULL_TIME"} onChange={(e) => setProfileForm({ ...profileForm, employmentType: e.target.value })}>
                  <option value="FULL_TIME">Full Time</option>
                  <option value="PART_TIME">Part Time</option>
                  <option value="CONTRACT">Contract</option>
                  <option value="INTERN">Intern</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-navy-900 mb-1.5">Salary Grade</label>
                <input className="input-field" value={profileForm.salaryGrade || ""} onChange={(e) => setProfileForm({ ...profileForm, salaryGrade: e.target.value })} />
              </div>
            </div>

            <hr className="border-gray-100" />
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Bank Details</p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-navy-900 mb-1.5">Bank Name</label>
                <input className="input-field" value={profileForm.bankName || ""} onChange={(e) => setProfileForm({ ...profileForm, bankName: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium text-navy-900 mb-1.5">Account Number</label>
                <input className="input-field" value={profileForm.bankAccountNo || ""} onChange={(e) => setProfileForm({ ...profileForm, bankAccountNo: e.target.value })} />
              </div>
            </div>

            <hr className="border-gray-100" />
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Emergency Contact</p>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-navy-900 mb-1.5">Name</label>
                <input className="input-field" value={profileForm.emergencyContactName || ""} onChange={(e) => setProfileForm({ ...profileForm, emergencyContactName: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium text-navy-900 mb-1.5">Phone</label>
                <input className="input-field" value={profileForm.emergencyContactPhone || ""} onChange={(e) => setProfileForm({ ...profileForm, emergencyContactPhone: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium text-navy-900 mb-1.5">Relation</label>
                <input className="input-field" value={profileForm.emergencyContactRelation || ""} onChange={(e) => setProfileForm({ ...profileForm, emergencyContactRelation: e.target.value })} />
              </div>
            </div>

            <Button variant="primary" size="sm" onClick={saveProfile} disabled={saving}>
              <Save className="w-4 h-4 mr-1.5" /> {saving ? "Saving..." : "Save Profile"}
            </Button>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-1.5"><ArrowRightLeft className="w-3.5 h-3.5" /> Transfer Department</p>
            <select className="input-field mb-3" value={transferDeptId} onChange={(e) => setTransferDeptId(e.target.value)}>
              <option value="">Select department...</option>
              {departments.map((d) => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
            <Button variant="outline" size="sm" onClick={transfer} className="w-full">Transfer</Button>

            <hr className="border-gray-100 my-4" />
            <p className="text-xs text-gray-500">Current Department</p>
            <p className="text-sm font-medium text-navy-900">{employee.employeeDept?.name || "Unassigned"}</p>
          </div>
        </div>
      )}

      {activeTab === "notes" && (
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <div className="flex gap-2 mb-4">
            <input className="input-field flex-1" placeholder="Add a note about this employee..." value={noteContent} onChange={(e) => setNoteContent(e.target.value)} />
            <Button variant="primary" size="sm" onClick={addNote}><StickyNote className="w-4 h-4 mr-1.5" /> Add</Button>
          </div>
          {employee.employeeNotes.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-8">No notes yet.</p>
          ) : (
            <div className="space-y-3">
              {employee.employeeNotes.map((n) => (
                <div key={n.id} className="border-b border-gray-50 pb-3 last:border-0">
                  <p className="text-sm text-navy-900">{n.content}</p>
                  <p className="text-xs text-gray-400 mt-1">{new Date(n.createdAt).toLocaleString()}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "promotions" && (
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
            <input className="input-field" placeholder="New Title" value={promotionForm.toTitle} onChange={(e) => setPromotionForm({ ...promotionForm, toTitle: e.target.value })} />
            <input className="input-field" placeholder="New Grade" value={promotionForm.toGrade} onChange={(e) => setPromotionForm({ ...promotionForm, toGrade: e.target.value })} />
            <input type="date" className="input-field" value={promotionForm.effectiveDate} onChange={(e) => setPromotionForm({ ...promotionForm, effectiveDate: e.target.value })} />
            <Button variant="primary" size="sm" onClick={addPromotion}><TrendingUp className="w-4 h-4 mr-1.5" /> Add</Button>
          </div>
          {employee.promotionHistory.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-8">No promotion history.</p>
          ) : (
            <div className="space-y-3">
              {employee.promotionHistory.map((p) => (
                <div key={p.id} className="flex items-center justify-between border-b border-gray-50 pb-3 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-navy-900">{p.toTitle} {p.toGrade && `(${p.toGrade})`}</p>
                    {p.notes && <p className="text-xs text-gray-500">{p.notes}</p>}
                  </div>
                  <span className="text-xs text-gray-400">{new Date(p.effectiveDate).toLocaleDateString()}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "disciplinary" && (
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-2 mb-4">
            <select className="input-field" value={disciplinaryForm.type} onChange={(e) => setDisciplinaryForm({ ...disciplinaryForm, type: e.target.value })}>
              <option value="VERBAL_WARNING">Verbal Warning</option>
              <option value="WRITTEN_WARNING">Written Warning</option>
              <option value="SUSPENSION">Suspension</option>
              <option value="TERMINATION">Termination</option>
              <option value="OTHER">Other</option>
            </select>
            <input className="input-field md:col-span-2" placeholder="Description" value={disciplinaryForm.description} onChange={(e) => setDisciplinaryForm({ ...disciplinaryForm, description: e.target.value })} />
            <Button variant="primary" size="sm" onClick={addDisciplinary}><AlertOctagon className="w-4 h-4 mr-1.5" /> Add</Button>
          </div>
          {employee.disciplinaryRecords.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-8">No disciplinary records.</p>
          ) : (
            <div className="space-y-3">
              {employee.disciplinaryRecords.map((d) => (
                <div key={d.id} className="border-b border-gray-50 pb-3 last:border-0">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-red-500">{d.type.replace(/_/g, " ")}</span>
                    <span className="text-xs text-gray-400">{new Date(d.issuedDate).toLocaleDateString()}</span>
                  </div>
                  <p className="text-sm text-navy-900 mt-1">{d.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "assets" && (
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          {employee.assetAssignments.length === 0 ? (
            <div className="text-center py-8">
              <Laptop className="w-10 h-10 text-gray-200 mx-auto mb-2" />
              <p className="text-sm text-gray-400">No assets currently assigned.</p>
            </div>
          ) : (
            <div className="space-y-2">
              {employee.assetAssignments.map((a) => (
                <div key={a.id} className="flex items-center justify-between border-b border-gray-50 pb-2 last:border-0">
                  <span className="text-sm font-medium text-navy-900">{a.asset.name}</span>
                  <span className="text-xs text-gray-500">{a.asset.category}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
