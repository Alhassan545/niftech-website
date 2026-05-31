"use client";

import { useState } from "react";
import { DemoShell } from "@/components/demo/demo-shell";
import { StatCard, DataTable, StatusBadge, ActivityFeed, MiniBarChart } from "@/components/demo/demo-widgets";

const SIDEBAR = [
  { label: "Dashboard", icon: "LayoutDashboard" },
  { label: "Inmates", icon: "Users", count: 487 },
  { label: "Cells", icon: "Grid3x3", count: 120 },
  { label: "Visitors", icon: "UserCheck", count: 14 },
  { label: "Incidents", icon: "AlertTriangle", count: 3 },
  { label: "Cases", icon: "FileText", count: 42 },
  { label: "Staff", icon: "Shield", count: 85 },
  { label: "Movement", icon: "ArrowRightLeft" },
];

const INMATES = [
  { id: "INM-1001", name: "John D. Koroma", block: "Block A", cell: "A-12", offense: "Fraud", sentence: "5 years", status: "Active", admission: "2022-03-15" },
  { id: "INM-1002", name: "Alpha B. Sesay", block: "Block B", cell: "B-04", offense: "Assault", sentence: "8 years", status: "Active", admission: "2021-08-20" },
  { id: "INM-1003", name: "Mohamed S. Turay", block: "Block A", cell: "A-08", offense: "Theft", sentence: "3 years", status: "Active", admission: "2023-01-10" },
  { id: "INM-1004", name: "Ibrahim F. Kamara", block: "Block C", cell: "C-15", offense: "Drug Possession", sentence: "4 years", status: "Active", admission: "2022-11-05" },
  { id: "INM-1005", name: "Samuel G. Williams", block: "Block B", cell: "B-11", offense: "Embezzlement", sentence: "6 years", status: "Released", admission: "2019-06-22" },
  { id: "INM-1006", name: "Patrick M. Cole", block: "Block A", cell: "A-20", offense: "Armed Robbery", sentence: "12 years", status: "Active", admission: "2020-04-18" },
  { id: "INM-1007", name: "David A. Bangura", block: "Block D", cell: "D-03", offense: "Forgery", sentence: "2 years", status: "Transferred", admission: "2023-09-12" },
  { id: "INM-1008", name: "Abu B. Conteh", block: "Block C", cell: "C-09", offense: "Cyber Crime", sentence: "5 years", status: "Active", admission: "2023-05-28" },
];

const VISITORS = [
  { id: "VIS-401", visitor: "Mrs. Aminata Koroma", inmate: "John D. Koroma", relation: "Wife", date: "2025-04-28", time: "10:00 AM", status: "Approved" },
  { id: "VIS-402", visitor: "Mr. Alhaji Sesay", inmate: "Alpha B. Sesay", relation: "Father", date: "2025-04-28", time: "11:30 AM", status: "Approved" },
  { id: "VIS-403", visitor: "Lawyer James Fofanah", inmate: "Patrick M. Cole", relation: "Legal Counsel", date: "2025-04-29", time: "09:00 AM", status: "Pending" },
  { id: "VIS-404", visitor: "Mrs. Hawa Turay", inmate: "Mohamed S. Turay", relation: "Mother", date: "2025-04-29", time: "02:00 PM", status: "Pending" },
];

const INCIDENTS = [
  { id: "INC-091", type: "Disturbance", location: "Block B — Yard", reported: "Officer Kamara", date: "2025-04-27", severity: "Critical", status: "Open" },
  { id: "INC-090", type: "Medical Emergency", location: "Block A — Cell A-08", reported: "Nurse Bangura", date: "2025-04-26", severity: "Critical", status: "Closed" },
  { id: "INC-089", type: "Contraband Found", location: "Block C — Inspection", reported: "Officer Sesay", date: "2025-04-25", severity: "Pending", status: "Open" },
  { id: "INC-088", type: "Altercation", location: "Block B — Canteen", reported: "Officer Williams", date: "2025-04-24", severity: "Active", status: "Closed" },
];

const CELLS = [
  { block: "Block A", total: 30, occupied: 28, available: 2, capacity: "93%" },
  { block: "Block B", total: 30, occupied: 27, available: 3, capacity: "90%" },
  { block: "Block C", total: 30, occupied: 30, available: 0, capacity: "100%" },
  { block: "Block D", total: 30, occupied: 22, available: 8, capacity: "73%" },
];

const ACTIVITY = [
  { text: "Incident reported: Disturbance in Block B yard", time: "1 hour ago", type: "error" as const },
  { text: "Visitor approved: Mrs. Aminata Koroma for INM-1001", time: "3 hours ago", type: "success" as const },
  { text: "Inmate transferred: David A. Bangura to Regional Facility", time: "1 day ago", type: "info" as const },
  { text: "Medical emergency resolved: Block A — Cell A-08", time: "2 days ago", type: "warning" as const },
  { text: "Samuel G. Williams released — sentence completed", time: "3 days ago", type: "success" as const },
  { text: "Staff shift change: Night duty roster updated", time: "3 days ago", type: "info" as const },
];

export default function PrisonManagementDemo() {
  const [active, setActive] = useState("Dashboard");

  return (
    <DemoShell name="PrisonOps" color="from-slate-700 to-slate-900" icon="Building2" sidebarItems={SIDEBAR} activeItem={active} onItemChange={setActive}>
      {active === "Dashboard" && (
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-bold text-navy-900">Facility Dashboard</h2>
            <p className="text-sm text-gray-500">Correctional facility operations overview</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Total Inmates" value={487} change="+2 admissions this week" trend="up" icon="Users" color="bg-slate-100 text-slate-700" />
            <StatCard label="Cell Occupancy" value="89%" change="Block C at 100%" trend="neutral" icon="Grid3x3" color="bg-blue-50 text-blue-600" />
            <StatCard label="Open Incidents" value={2} change="1 critical" trend="down" icon="AlertTriangle" color="bg-red-50 text-red-600" />
            <StatCard label="Today's Visitors" value={14} change="3 pending approval" trend="neutral" icon="UserCheck" color="bg-emerald-50 text-emerald-600" />
          </div>
          <div className="grid lg:grid-cols-3 gap-4">
            <div className="lg:col-span-1 bg-white rounded-xl border border-gray-200 p-4">
              <h3 className="text-sm font-semibold text-navy-900 mb-3">Cell Occupancy by Block</h3>
              <MiniBarChart data={[93, 90, 100, 73]} color="bg-slate-600" />
              <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                <span>Block A</span><span>B</span><span>C</span><span>D</span>
              </div>
            </div>
            <div className="lg:col-span-1">
              <ActivityFeed items={ACTIVITY.slice(0, 5)} title="Facility Activity" />
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <h3 className="text-sm font-semibold text-navy-900 mb-3">Block Overview</h3>
              <div className="space-y-2">
                {CELLS.map((c) => (
                  <div key={c.block} className="flex items-center justify-between p-2 rounded-lg bg-gray-50">
                    <span className="text-xs font-medium text-navy-900">{c.block}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-1.5 rounded-full bg-gray-200">
                        <div className={`h-full rounded-full ${c.available === 0 ? "bg-red-500" : "bg-emerald-500"}`} style={{ width: c.capacity }} />
                      </div>
                      <span className="text-[10px] text-gray-500 w-8">{c.capacity}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {active === "Inmates" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Inmate Records</h2>
              <p className="text-sm text-gray-500">487 inmates across 4 blocks</p>
            </div>
            <button className="px-4 py-2 rounded-lg bg-slate-700 text-white text-sm font-medium hover:bg-slate-800 transition-colors">+ New Admission</button>
          </div>
          <DataTable
            columns={[
              { key: "id", label: "ID" },
              { key: "name", label: "Name", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "block", label: "Block" },
              { key: "cell", label: "Cell" },
              { key: "offense", label: "Offense" },
              { key: "sentence", label: "Sentence" },
              { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
            ]}
            data={INMATES}
          />
        </div>
      )}

      {active === "Visitors" && (
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-navy-900">Visitor Log</h2>
            <p className="text-sm text-gray-500">Visitor registration and approval</p>
          </div>
          <DataTable
            columns={[
              { key: "id", label: "ID" },
              { key: "visitor", label: "Visitor", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "inmate", label: "Inmate" },
              { key: "relation", label: "Relation" },
              { key: "date", label: "Date" },
              { key: "time", label: "Time" },
              { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
            ]}
            data={VISITORS}
          />
        </div>
      )}

      {active === "Incidents" && (
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-navy-900">Incident Reports</h2>
            <p className="text-sm text-gray-500">Facility incident tracking and resolution</p>
          </div>
          <DataTable
            columns={[
              { key: "id", label: "ID" },
              { key: "type", label: "Type", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "location", label: "Location" },
              { key: "reported", label: "Reported By" },
              { key: "date", label: "Date" },
              { key: "severity", label: "Severity", render: (v) => <StatusBadge status={String(v)} /> },
              { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
            ]}
            data={INCIDENTS}
          />
        </div>
      )}

      {active === "Cells" && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-navy-900">Cell Allocation</h2>
          <DataTable
            columns={[
              { key: "block", label: "Block", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "total", label: "Total Cells" },
              { key: "occupied", label: "Occupied" },
              { key: "available", label: "Available", render: (v) => <span className={Number(v) === 0 ? "text-red-600 font-bold" : "text-green-600 font-bold"}>{String(v)}</span> },
              { key: "capacity", label: "Capacity" },
            ]}
            data={CELLS}
          />
        </div>
      )}

      {active === "Cases" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Case Tracking & Parole</h2>
              <p className="text-sm text-gray-500">42 active cases being tracked</p>
            </div>
          </div>
          <DataTable
            columns={[
              { key: "id", label: "Case ID" },
              { key: "inmate", label: "Inmate", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "type", label: "Case Type" },
              { key: "lawyer", label: "Legal Counsel" },
              { key: "nextHearing", label: "Next Hearing" },
              { key: "paroleDate", label: "Parole Eligible" },
              { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
            ]}
            data={[
              { id: "CS-201", inmate: "John D. Koroma", type: "Appeal", lawyer: "Adv. Fofanah", nextHearing: "2025-05-15", paroleDate: "2025-09-15", status: "Open" },
              { id: "CS-202", inmate: "Alpha B. Sesay", type: "Parole Review", lawyer: "Adv. Sesay", nextHearing: "2025-06-10", paroleDate: "2027-08-20", status: "Pending" },
              { id: "CS-203", inmate: "Mohamed S. Turay", type: "Early Release", lawyer: "Adv. Bangura", nextHearing: "2025-05-28", paroleDate: "2025-07-10", status: "In-Progress" },
              { id: "CS-204", inmate: "Ibrahim F. Kamara", type: "Transfer Request", lawyer: "—", nextHearing: "—", paroleDate: "2026-11-05", status: "Pending" },
              { id: "CS-205", inmate: "Patrick M. Cole", type: "Appeal", lawyer: "Adv. Williams", nextHearing: "2025-07-02", paroleDate: "2030-04-18", status: "Open" },
              { id: "CS-206", inmate: "Abu B. Conteh", type: "Parole Review", lawyer: "Adv. Fofanah", nextHearing: "2025-08-15", paroleDate: "2026-05-28", status: "Open" },
            ]}
          />
        </div>
      )}

      {active === "Staff" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Staff Roster</h2>
              <p className="text-sm text-gray-500">85 correctional staff on duty</p>
            </div>
            <button className="px-4 py-2 rounded-lg bg-slate-700 text-white text-sm font-medium hover:bg-slate-800 transition-colors">+ Add Staff</button>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="On Duty Today" value={42} change="Day shift" trend="neutral" icon="Shield" color="bg-slate-100 text-slate-700" />
            <StatCard label="Night Shift" value={28} change="Starting 6 PM" trend="neutral" icon="Users" color="bg-blue-50 text-blue-600" />
            <StatCard label="On Leave" value={8} change="3 returning tomorrow" trend="neutral" icon="CalendarOff" color="bg-amber-50 text-amber-600" />
            <StatCard label="Supervisors" value={7} change="1 per block" trend="neutral" icon="UserCheck" color="bg-green-50 text-green-600" />
          </div>
          <DataTable
            columns={[
              { key: "id", label: "Staff ID" },
              { key: "name", label: "Name", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "rank", label: "Rank" },
              { key: "assignment", label: "Assignment" },
              { key: "shift", label: "Shift" },
              { key: "joined", label: "Joined" },
              { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
            ]}
            data={[
              { id: "STF-001", name: "Officer Kamara", rank: "Senior Officer", assignment: "Block A", shift: "Day", joined: "2019-03-10", status: "Active" },
              { id: "STF-002", name: "Officer Sesay", rank: "Officer", assignment: "Block C — Inspection", shift: "Day", joined: "2021-06-15", status: "Active" },
              { id: "STF-003", name: "Officer Williams", rank: "Officer", assignment: "Block B", shift: "Night", joined: "2020-01-20", status: "Active" },
              { id: "STF-004", name: "Supervisor Bangura", rank: "Supervisor", assignment: "Block A-B", shift: "Day", joined: "2017-08-01", status: "Active" },
              { id: "STF-005", name: "Nurse Bangura", rank: "Medical Staff", assignment: "Medical Wing", shift: "Day", joined: "2022-04-12", status: "Active" },
              { id: "STF-006", name: "Officer Conteh", rank: "Officer", assignment: "Gate Security", shift: "Night", joined: "2023-02-28", status: "Active" },
            ]}
          />
        </div>
      )}

      {active === "Movement" && (
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-navy-900">Movement Log</h2>
            <p className="text-sm text-gray-500">Inmate movement tracking — today</p>
          </div>
          <DataTable
            columns={[
              { key: "time", label: "Time" },
              { key: "inmate", label: "Inmate", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "from", label: "From" },
              { key: "to", label: "To" },
              { key: "reason", label: "Reason" },
              { key: "escort", label: "Escorted By" },
              { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
            ]}
            data={[
              { time: "08:15 AM", inmate: "John D. Koroma", from: "Cell A-12", to: "Visitor Room", reason: "Legal Visit", escort: "Officer Kamara", status: "Completed" },
              { time: "09:00 AM", inmate: "Mohamed S. Turay", from: "Cell A-08", to: "Medical Wing", reason: "Medical Check-up", escort: "Officer Sesay", status: "Completed" },
              { time: "10:30 AM", inmate: "Ibrahim F. Kamara", from: "Cell C-15", to: "Court Transport", reason: "Hearing", escort: "Officer Williams", status: "In-Progress" },
              { time: "11:00 AM", inmate: "Alpha B. Sesay", from: "Cell B-04", to: "Exercise Yard", reason: "Scheduled Recreation", escort: "Officer Conteh", status: "Completed" },
              { time: "01:30 PM", inmate: "Abu B. Conteh", from: "Cell C-09", to: "Workshop", reason: "Vocational Training", escort: "Officer Kamara", status: "Pending" },
              { time: "02:00 PM", inmate: "Patrick M. Cole", from: "Cell A-20", to: "Interview Room", reason: "Parole Officer Meeting", escort: "Supervisor Bangura", status: "Pending" },
            ]}
          />
        </div>
      )}
    </DemoShell>
  );
}
