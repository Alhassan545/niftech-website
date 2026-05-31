"use client";

import { useState } from "react";
import { DemoShell } from "@/components/demo/demo-shell";
import { StatCard, DataTable, StatusBadge, ActivityFeed, MiniBarChart } from "@/components/demo/demo-widgets";

const SIDEBAR = [
  { label: "Dashboard", icon: "LayoutDashboard", count: undefined },
  { label: "Students", icon: "Users", count: 342 },
  { label: "Teachers", icon: "GraduationCap", count: 28 },
  { label: "Classes", icon: "BookOpen", count: 12 },
  { label: "Attendance", icon: "ClipboardCheck" },
  { label: "Grades", icon: "Award" },
  { label: "Fees", icon: "CreditCard", count: 15 },
  { label: "Reports", icon: "FileText" },
];

const STUDENTS = [
  { id: "STU-001", name: "Aminata Kamara", class: "JSS 3A", gender: "Female", status: "Enrolled", fees: "Paid" },
  { id: "STU-002", name: "Mohamed Sesay", class: "SSS 1B", gender: "Male", status: "Enrolled", fees: "Unpaid" },
  { id: "STU-003", name: "Fatmata Koroma", class: "JSS 2A", gender: "Female", status: "Enrolled", fees: "Paid" },
  { id: "STU-004", name: "Ibrahim Conteh", class: "SSS 2A", gender: "Male", status: "Suspended", fees: "Overdue" },
  { id: "STU-005", name: "Hawa Bangura", class: "JSS 1B", gender: "Female", status: "Enrolled", fees: "Paid" },
  { id: "STU-006", name: "Abu Bakarr Turay", class: "SSS 3A", gender: "Male", status: "Graduated", fees: "Paid" },
  { id: "STU-007", name: "Isata Mansaray", class: "JSS 3B", gender: "Female", status: "Enrolled", fees: "Paid" },
  { id: "STU-008", name: "Alhaji Kargbo", class: "SSS 1A", gender: "Male", status: "Enrolled", fees: "Unpaid" },
];

const TEACHERS = [
  { id: "TCH-001", name: "Mr. Samuel Johnson", subject: "Mathematics", classes: 3, status: "Active" },
  { id: "TCH-002", name: "Mrs. Adama Bah", subject: "English Language", classes: 4, status: "Active" },
  { id: "TCH-003", name: "Mr. David Williams", subject: "Physics", classes: 2, status: "Active" },
  { id: "TCH-004", name: "Mrs. Mariama Jalloh", subject: "Biology", classes: 3, status: "Active" },
  { id: "TCH-005", name: "Mr. Patrick Cole", subject: "Chemistry", classes: 2, status: "Inactive" },
];

const ACTIVITY = [
  { text: "New student Hawa Bangura enrolled in JSS 1B", time: "2 hours ago", type: "success" as const },
  { text: "Fee payment received from Aminata Kamara — Le 500,000", time: "3 hours ago", type: "success" as const },
  { text: "Attendance report generated for JSS 3A", time: "5 hours ago", type: "info" as const },
  { text: "Ibrahim Conteh suspended — disciplinary action", time: "1 day ago", type: "warning" as const },
  { text: "Exam results uploaded for SSS 2A — Chemistry", time: "1 day ago", type: "info" as const },
  { text: "Abu Bakarr Turay graduated — SSS 3A", time: "2 days ago", type: "success" as const },
];

export default function SchoolManagementDemo() {
  const [active, setActive] = useState("Dashboard");

  return (
    <DemoShell name="SchoolFlow" color="from-blue-600 to-indigo-600" icon="GraduationCap" sidebarItems={SIDEBAR} activeItem={active} onItemChange={setActive}>
      {active === "Dashboard" && (
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-bold text-navy-900">School Dashboard</h2>
            <p className="text-sm text-gray-500">Overview of school operations for the current term</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Total Students" value={342} change="+12 this term" trend="up" icon="Users" color="bg-blue-50 text-blue-600" />
            <StatCard label="Teachers" value={28} change="2 new hires" trend="up" icon="GraduationCap" color="bg-emerald-50 text-emerald-600" />
            <StatCard label="Attendance Rate" value="91.3%" change="+2.1% vs last week" trend="up" icon="ClipboardCheck" color="bg-purple-50 text-purple-600" />
            <StatCard label="Fee Collection" value="76%" change="Le 12.4M collected" trend="neutral" icon="CreditCard" color="bg-amber-50 text-amber-600" />
          </div>
          <div className="grid lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-4">
              <h3 className="text-sm font-semibold text-navy-900 mb-3">Weekly Attendance</h3>
              <MiniBarChart data={[88, 92, 90, 85, 93, 91, 89]} color="bg-blue-500" />
              <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
              </div>
            </div>
            <ActivityFeed items={ACTIVITY.slice(0, 4)} title="Recent Activity" />
          </div>
        </div>
      )}

      {active === "Students" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Students</h2>
              <p className="text-sm text-gray-500">342 students registered</p>
            </div>
            <button className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors">+ Add Student</button>
          </div>
          <DataTable
            columns={[
              { key: "id", label: "ID" },
              { key: "name", label: "Student Name", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "class", label: "Class" },
              { key: "gender", label: "Gender" },
              { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
              { key: "fees", label: "Fees", render: (v) => <StatusBadge status={String(v)} /> },
            ]}
            data={STUDENTS}
          />
        </div>
      )}

      {active === "Teachers" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Teachers</h2>
              <p className="text-sm text-gray-500">28 teachers on staff</p>
            </div>
            <button className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors">+ Add Teacher</button>
          </div>
          <DataTable
            columns={[
              { key: "id", label: "ID" },
              { key: "name", label: "Teacher Name", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "subject", label: "Subject" },
              { key: "classes", label: "Classes" },
              { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
            ]}
            data={TEACHERS}
          />
        </div>
      )}

      {active === "Classes" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Classes</h2>
              <p className="text-sm text-gray-500">12 classes across JSS and SSS</p>
            </div>
            <button className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors">+ Add Class</button>
          </div>
          <DataTable
            columns={[
              { key: "name", label: "Class Name", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "teacher", label: "Class Teacher" },
              { key: "students", label: "Students" },
              { key: "room", label: "Room" },
              { key: "avg", label: "Avg Score" },
            ]}
            data={[
              { name: "JSS 1A", teacher: "Mrs. Adama Bah", students: 32, room: "Room 101", avg: "72%" },
              { name: "JSS 1B", teacher: "Mr. Patrick Cole", students: 30, room: "Room 102", avg: "68%" },
              { name: "JSS 2A", teacher: "Mrs. Mariama Jalloh", students: 28, room: "Room 201", avg: "74%" },
              { name: "JSS 3A", teacher: "Mr. Samuel Johnson", students: 35, room: "Room 301", avg: "71%" },
              { name: "JSS 3B", teacher: "Mr. David Williams", students: 29, room: "Room 302", avg: "69%" },
              { name: "SSS 1A", teacher: "Mrs. Adama Bah", students: 27, room: "Room 401", avg: "66%" },
              { name: "SSS 1B", teacher: "Mr. Samuel Johnson", students: 31, room: "Room 402", avg: "70%" },
              { name: "SSS 2A", teacher: "Mrs. Mariama Jalloh", students: 26, room: "Room 501", avg: "73%" },
              { name: "SSS 3A", teacher: "Mr. David Williams", students: 24, room: "Room 601", avg: "76%" },
            ]}
          />
        </div>
      )}

      {active === "Attendance" && (
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-navy-900">Attendance Records</h2>
            <p className="text-sm text-gray-500">Daily attendance tracking — April 28, 2025</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Present Today" value={312} change="91.2%" trend="up" icon="Users" color="bg-green-50 text-green-600" />
            <StatCard label="Absent" value={22} change="6.4%" trend="down" icon="UserPlus" color="bg-red-50 text-red-600" />
            <StatCard label="Late Arrivals" value={8} change="2.3%" trend="neutral" icon="Clock" color="bg-amber-50 text-amber-600" />
            <StatCard label="Excused" value={5} icon="FileText" color="bg-blue-50 text-blue-600" />
          </div>
          <DataTable
            title="Today's Attendance by Class"
            columns={[
              { key: "class", label: "Class", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "total", label: "Total" },
              { key: "present", label: "Present" },
              { key: "absent", label: "Absent" },
              { key: "rate", label: "Rate", render: (v) => <span className={Number(String(v).replace('%','')) >= 90 ? "text-green-600 font-semibold" : "text-amber-600 font-semibold"}>{String(v)}</span> },
            ]}
            data={[
              { class: "JSS 1A", total: 32, present: 30, absent: 2, rate: "94%" },
              { class: "JSS 1B", total: 30, present: 27, absent: 3, rate: "90%" },
              { class: "JSS 2A", total: 28, present: 26, absent: 2, rate: "93%" },
              { class: "JSS 3A", total: 35, present: 31, absent: 4, rate: "89%" },
              { class: "JSS 3B", total: 29, present: 28, absent: 1, rate: "97%" },
              { class: "SSS 1A", total: 27, present: 24, absent: 3, rate: "89%" },
              { class: "SSS 1B", total: 31, present: 29, absent: 2, rate: "94%" },
              { class: "SSS 2A", total: 26, present: 24, absent: 2, rate: "92%" },
              { class: "SSS 3A", total: 24, present: 23, absent: 1, rate: "96%" },
            ]}
          />
        </div>
      )}

      {active === "Grades" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Exam Results</h2>
              <p className="text-sm text-gray-500">Term 2 examination results — 2024/2025</p>
            </div>
            <button className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors">Upload Results</button>
          </div>
          <DataTable
            columns={[
              { key: "student", label: "Student", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "class", label: "Class" },
              { key: "math", label: "Math" },
              { key: "english", label: "English" },
              { key: "science", label: "Science" },
              { key: "avg", label: "Average", render: (v) => <span className={Number(v) >= 70 ? "text-green-600 font-bold" : Number(v) >= 50 ? "text-amber-600 font-bold" : "text-red-600 font-bold"}>{String(v)}%</span> },
            ]}
            data={[
              { student: "Aminata Kamara", class: "JSS 3A", math: 85, english: 78, science: 82, avg: 82 },
              { student: "Mohamed Sesay", class: "SSS 1B", math: 62, english: 71, science: 58, avg: 64 },
              { student: "Fatmata Koroma", class: "JSS 2A", math: 91, english: 88, science: 85, avg: 88 },
              { student: "Ibrahim Conteh", class: "SSS 2A", math: 45, english: 52, science: 48, avg: 48 },
              { student: "Hawa Bangura", class: "JSS 1B", math: 73, english: 80, science: 69, avg: 74 },
              { student: "Abu Bakarr Turay", class: "SSS 3A", math: 88, english: 82, science: 90, avg: 87 },
              { student: "Isata Mansaray", class: "JSS 3B", math: 76, english: 84, science: 72, avg: 77 },
              { student: "Alhaji Kargbo", class: "SSS 1A", math: 55, english: 60, science: 52, avg: 56 },
            ]}
          />
        </div>
      )}

      {active === "Fees" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Fee Collection</h2>
              <p className="text-sm text-gray-500">Term 2 fee status — 2024/2025</p>
            </div>
            <button className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors">+ Record Payment</button>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Total Expected" value="Le 34.2M" icon="CreditCard" color="bg-blue-50 text-blue-600" />
            <StatCard label="Collected" value="Le 26.0M" change="76% collected" trend="up" icon="DollarSign" color="bg-green-50 text-green-600" />
            <StatCard label="Outstanding" value="Le 8.2M" change="82 students" trend="down" icon="AlertTriangle" color="bg-red-50 text-red-600" />
            <StatCard label="Scholarships" value={15} icon="Award" color="bg-purple-50 text-purple-600" />
          </div>
          <DataTable
            title="Recent Payments"
            columns={[
              { key: "date", label: "Date" },
              { key: "student", label: "Student", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "class", label: "Class" },
              { key: "amount", label: "Amount" },
              { key: "method", label: "Method" },
              { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
            ]}
            data={[
              { date: "2025-04-28", student: "Aminata Kamara", class: "JSS 3A", amount: "Le 500,000", method: "Mobile Money", status: "Paid" },
              { date: "2025-04-27", student: "Hawa Bangura", class: "JSS 1B", amount: "Le 500,000", method: "Bank Transfer", status: "Paid" },
              { date: "2025-04-26", student: "Isata Mansaray", class: "JSS 3B", amount: "Le 500,000", method: "Cash", status: "Paid" },
              { date: "2025-04-25", student: "Mohamed Sesay", class: "SSS 1B", amount: "Le 300,000", method: "Mobile Money", status: "Pending" },
              { date: "2025-04-24", student: "Alhaji Kargbo", class: "SSS 1A", amount: "Le 0", method: "—", status: "Overdue" },
            ]}
          />
        </div>
      )}

      {active === "Reports" && (
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-navy-900">Reports & Analytics</h2>
            <p className="text-sm text-gray-500">Generate and view school reports</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: "Enrollment Report", desc: "Student enrollment statistics by class and gender", date: "Generated Apr 28" },
              { title: "Attendance Summary", desc: "Weekly and monthly attendance rates across all classes", date: "Generated Apr 27" },
              { title: "Fee Collection Report", desc: "Revenue collected vs outstanding by term", date: "Generated Apr 25" },
              { title: "Academic Performance", desc: "Average scores by subject and class for Term 2", date: "Generated Apr 24" },
              { title: "Teacher Workload", desc: "Teaching hours and class assignments per teacher", date: "Generated Apr 22" },
              { title: "Discipline Report", desc: "Incident log and disciplinary actions taken", date: "Generated Apr 20" },
            ].map((r) => (
              <div key={r.title} className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer">
                <h4 className="text-sm font-bold text-navy-900 mb-1">{r.title}</h4>
                <p className="text-xs text-gray-500 mb-3">{r.desc}</p>
                <span className="text-[10px] text-gray-400">{r.date}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </DemoShell>
  );
}
