"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { ArrowLeft, RefreshCw, Plus, CheckCircle2, Circle, Trash2, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProjectDetail {
  id: string;
  name: string;
  description: string | null;
  status: string;
  priority: string;
  progress: number;
  budget: number | null;
  dueDate: string | null;
  client: { id: string; name: string | null; email: string; company: string | null };
  assignedTo: { id: string; name: string | null } | null;
  milestones: { id: string; title: string; completed: boolean; dueDate: string | null }[];
  riskItems: { id: string; description: string; impact: string; likelihood: string; status: string; mitigation: string | null }[];
}

export function ProjectDetailClient({ projectId }: { projectId: string }) {
  const [project, setProject] = useState<ProjectDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [milestoneTitle, setMilestoneTitle] = useState("");
  const [milestoneDate, setMilestoneDate] = useState("");
  const [riskDescription, setRiskDescription] = useState("");
  const [riskImpact, setRiskImpact] = useState("MEDIUM");
  const [riskLikelihood, setRiskLikelihood] = useState("MEDIUM");

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch(`/api/admin/projects/${projectId}`);
    if (res.ok) setProject(await res.json());
    setLoading(false);
  }, [projectId]);

  useEffect(() => { load(); }, [load]);

  async function updateProgress(progress: number) {
    await fetch(`/api/admin/projects/${projectId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ progress }),
    });
    load();
  }

  async function addMilestone() {
    if (!milestoneTitle.trim()) return;
    await fetch(`/api/admin/projects/${projectId}/milestones`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: milestoneTitle, dueDate: milestoneDate }),
    });
    setMilestoneTitle("");
    setMilestoneDate("");
    load();
  }

  async function toggleMilestone(id: string, completed: boolean) {
    await fetch(`/api/admin/projects/${projectId}/milestones/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !completed }),
    });
    load();
  }

  async function deleteMilestone(id: string) {
    await fetch(`/api/admin/projects/${projectId}/milestones/${id}`, { method: "DELETE" });
    load();
  }

  async function addRisk() {
    if (!riskDescription.trim()) return;
    await fetch(`/api/admin/projects/${projectId}/risks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ description: riskDescription, impact: riskImpact, likelihood: riskLikelihood }),
    });
    setRiskDescription("");
    load();
  }

  async function updateRiskStatus(id: string, status: string) {
    await fetch(`/api/admin/projects/${projectId}/risks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    load();
  }

  if (loading && !project) {
    return <div className="py-16 text-center"><RefreshCw className="w-5 h-5 animate-spin text-gray-300 mx-auto mb-2" /><p className="text-sm text-gray-400">Loading project...</p></div>;
  }
  if (!project) {
    return <p className="text-sm text-red-500">Project not found.</p>;
  }

  return (
    <div>
      <Link href="/admin/projects" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-navy-900 mb-4">
        <ArrowLeft className="w-4 h-4" /> Back to Projects
      </Link>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-navy-900">{project.name}</h1>
        <p className="text-sm text-gray-500 mt-1">
          {project.client.company || project.client.name || project.client.email} · {project.assignedTo?.name || "Unassigned"}
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-bold text-navy-900">Progress</h3>
              <span className="text-sm font-bold text-cyber-600">{project.progress}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={project.progress}
              onChange={(e) => updateProgress(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="text-sm font-bold text-navy-900 mb-4">Milestones</h3>
            <div className="flex gap-2 mb-4">
              <input className="input-field flex-1" placeholder="Milestone title" value={milestoneTitle} onChange={(e) => setMilestoneTitle(e.target.value)} />
              <input type="date" className="input-field w-40" value={milestoneDate} onChange={(e) => setMilestoneDate(e.target.value)} />
              <Button variant="primary" size="sm" onClick={addMilestone}><Plus className="w-4 h-4" /></Button>
            </div>
            {project.milestones.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-6">No milestones yet.</p>
            ) : (
              <div className="space-y-2">
                {project.milestones.map((m) => (
                  <div key={m.id} className="flex items-center justify-between border-b border-gray-50 pb-2 last:border-0">
                    <button onClick={() => toggleMilestone(m.id, m.completed)} className="flex items-center gap-2 text-sm">
                      {m.completed ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <Circle className="w-4 h-4 text-gray-300" />}
                      <span className={m.completed ? "line-through text-gray-400" : "text-navy-900"}>{m.title}</span>
                    </button>
                    <div className="flex items-center gap-3">
                      {m.dueDate && <span className="text-xs text-gray-400">{new Date(m.dueDate).toLocaleDateString()}</span>}
                      <button onClick={() => deleteMilestone(m.id)}><Trash2 className="w-3.5 h-3.5 text-gray-400 hover:text-red-500" /></button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="text-sm font-bold text-navy-900 mb-4 flex items-center gap-1.5"><ShieldAlert className="w-4 h-4" /> Risk Register</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-2 mb-4">
              <input className="input-field md:col-span-2" placeholder="Risk description" value={riskDescription} onChange={(e) => setRiskDescription(e.target.value)} />
              <select className="input-field" value={riskImpact} onChange={(e) => setRiskImpact(e.target.value)}>
                <option value="LOW">Low Impact</option>
                <option value="MEDIUM">Medium Impact</option>
                <option value="HIGH">High Impact</option>
              </select>
              <Button variant="primary" size="sm" onClick={addRisk}><Plus className="w-4 h-4 mr-1" /> Add</Button>
            </div>
            {project.riskItems.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-6">No risks logged.</p>
            ) : (
              <div className="space-y-2">
                {project.riskItems.map((r) => (
                  <div key={r.id} className="border-b border-gray-50 pb-2 last:border-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-navy-900">{r.description}</p>
                      <select value={r.status} onChange={(e) => updateRiskStatus(r.id, e.target.value)} className="text-xs border border-gray-200 rounded px-1.5 py-1">
                        <option value="OPEN">Open</option>
                        <option value="MITIGATED">Mitigated</option>
                        <option value="CLOSED">Closed</option>
                      </select>
                    </div>
                    <span className="text-[11px] text-gray-400">Impact: {r.impact} · Likelihood: {r.likelihood}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-5 h-fit">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Details</p>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-gray-500">Status</dt><dd className="font-medium text-navy-900">{project.status}</dd></div>
            <div className="flex justify-between"><dt className="text-gray-500">Priority</dt><dd className="font-medium text-navy-900">{project.priority}</dd></div>
            <div className="flex justify-between"><dt className="text-gray-500">Budget</dt><dd className="font-medium text-navy-900">{project.budget != null ? `$${project.budget.toLocaleString()}` : "—"}</dd></div>
            <div className="flex justify-between"><dt className="text-gray-500">Due Date</dt><dd className="font-medium text-navy-900">{project.dueDate ? new Date(project.dueDate).toLocaleDateString() : "—"}</dd></div>
          </dl>
          {project.description && (
            <>
              <hr className="border-gray-100 my-3" />
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Description</p>
              <p className="text-sm text-gray-600">{project.description}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
