"use client";

import { useState } from "react";
import { DemoShell } from "@/components/demo/demo-shell";
import { StatCard, DataTable, StatusBadge, ActivityFeed, MiniBarChart } from "@/components/demo/demo-widgets";

const SIDEBAR = [
  { label: "Dashboard", icon: "LayoutDashboard" },
  { label: "Patients", icon: "Users", count: 1248 },
  { label: "Appointments", icon: "Calendar", count: 18 },
  { label: "Prescriptions", icon: "Pill" },
  { label: "Billing", icon: "CreditCard", count: 6 },
  { label: "Doctors", icon: "Stethoscope", count: 8 },
  { label: "Reports", icon: "FileText" },
];

const PATIENTS = [
  { id: "PAT-001", name: "Aminata Jalloh", age: 34, gender: "Female", phone: "+232-76-123-456", lastVisit: "2025-04-26", status: "Active" },
  { id: "PAT-002", name: "Mohamed Bangura", age: 45, gender: "Male", phone: "+232-77-234-567", lastVisit: "2025-04-25", status: "Active" },
  { id: "PAT-003", name: "Fatmata Sesay", age: 28, gender: "Female", phone: "+232-78-345-678", lastVisit: "2025-04-24", status: "Active" },
  { id: "PAT-004", name: "Ibrahim Kargbo", age: 52, gender: "Male", phone: "+232-76-456-789", lastVisit: "2025-04-20", status: "Active" },
  { id: "PAT-005", name: "Hawa Mansaray", age: 19, gender: "Female", phone: "+232-77-567-890", lastVisit: "2025-04-18", status: "Active" },
  { id: "PAT-006", name: "Abu Kamara", age: 67, gender: "Male", phone: "+232-76-678-901", lastVisit: "2025-04-15", status: "Inactive" },
];

const APPOINTMENTS = [
  { id: "APT-201", patient: "Aminata Jalloh", doctor: "Dr. Koroma", type: "Follow-up", date: "2025-04-28", time: "09:00 AM", status: "Completed" },
  { id: "APT-202", patient: "Mohamed Bangura", doctor: "Dr. Sesay", type: "Consultation", date: "2025-04-28", time: "10:30 AM", status: "Completed" },
  { id: "APT-203", patient: "Fatmata Sesay", doctor: "Dr. Koroma", type: "Lab Results", date: "2025-04-28", time: "02:00 PM", status: "Pending" },
  { id: "APT-204", patient: "Ibrahim Kargbo", doctor: "Dr. Williams", type: "Check-up", date: "2025-04-29", time: "09:30 AM", status: "Pending" },
  { id: "APT-205", patient: "Hawa Mansaray", doctor: "Dr. Sesay", type: "Vaccination", date: "2025-04-29", time: "11:00 AM", status: "Pending" },
];

const ACTIVITY = [
  { text: "Appointment completed: Aminata Jalloh with Dr. Koroma", time: "1 hour ago", type: "success" as const },
  { text: "New patient registered: Hawa Mansaray", time: "4 hours ago", type: "info" as const },
  { text: "Prescription issued for Mohamed Bangura — Amoxicillin", time: "5 hours ago", type: "info" as const },
  { text: "Lab results available: Fatmata Sesay — Blood Panel", time: "1 day ago", type: "success" as const },
  { text: "Invoice overdue: Ibrahim Kargbo — Le 250,000", time: "3 days ago", type: "warning" as const },
];

export default function ClinicManagementDemo() {
  const [active, setActive] = useState("Dashboard");

  return (
    <DemoShell name="ClinicSecure" color="from-red-500 to-rose-600" icon="Heart" sidebarItems={SIDEBAR} activeItem={active} onItemChange={setActive}>
      {active === "Dashboard" && (
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-bold text-navy-900">Clinic Dashboard</h2>
            <p className="text-sm text-gray-500">Patient care and operations overview</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Total Patients" value="1,248" change="+18 this month" trend="up" icon="Users" color="bg-red-50 text-red-600" />
            <StatCard label="Today's Appointments" value={18} change="5 remaining" trend="neutral" icon="Calendar" color="bg-blue-50 text-blue-600" />
            <StatCard label="Pending Bills" value={6} change="Le 1.2M outstanding" trend="down" icon="CreditCard" color="bg-amber-50 text-amber-600" />
            <StatCard label="Active Doctors" value={8} icon="Stethoscope" color="bg-emerald-50 text-emerald-600" />
          </div>
          <div className="grid lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-4">
              <h3 className="text-sm font-semibold text-navy-900 mb-3">Weekly Patient Visits</h3>
              <MiniBarChart data={[42, 38, 45, 51, 44, 28, 12]} color="bg-rose-500" />
              <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
              </div>
            </div>
            <ActivityFeed items={ACTIVITY.slice(0, 4)} />
          </div>
        </div>
      )}

      {active === "Patients" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Patient Records</h2>
              <p className="text-sm text-gray-500">1,248 registered patients</p>
            </div>
            <button className="px-4 py-2 rounded-lg bg-rose-600 text-white text-sm font-medium hover:bg-rose-700 transition-colors">+ Register Patient</button>
          </div>
          <DataTable
            columns={[
              { key: "id", label: "ID" },
              { key: "name", label: "Patient", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "age", label: "Age" },
              { key: "gender", label: "Gender" },
              { key: "phone", label: "Phone" },
              { key: "lastVisit", label: "Last Visit" },
              { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
            ]}
            data={PATIENTS}
          />
        </div>
      )}

      {active === "Appointments" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Appointments</h2>
              <p className="text-sm text-gray-500">18 appointments today</p>
            </div>
            <button className="px-4 py-2 rounded-lg bg-rose-600 text-white text-sm font-medium hover:bg-rose-700 transition-colors">+ Book Appointment</button>
          </div>
          <DataTable
            columns={[
              { key: "id", label: "ID" },
              { key: "patient", label: "Patient", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "doctor", label: "Doctor" },
              { key: "type", label: "Type" },
              { key: "date", label: "Date" },
              { key: "time", label: "Time" },
              { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
            ]}
            data={APPOINTMENTS}
          />
        </div>
      )}

      {active === "Prescriptions" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Prescriptions</h2>
              <p className="text-sm text-gray-500">Recent prescriptions issued</p>
            </div>
            <button className="px-4 py-2 rounded-lg bg-rose-600 text-white text-sm font-medium hover:bg-rose-700 transition-colors">+ New Prescription</button>
          </div>
          <DataTable
            columns={[
              { key: "id", label: "Rx ID" },
              { key: "patient", label: "Patient", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "doctor", label: "Prescribed By" },
              { key: "medication", label: "Medication" },
              { key: "dosage", label: "Dosage" },
              { key: "duration", label: "Duration" },
              { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
            ]}
            data={[
              { id: "RX-301", patient: "Aminata Jalloh", doctor: "Dr. Koroma", medication: "Amoxicillin 500mg", dosage: "3x daily", duration: "7 days", status: "Active" },
              { id: "RX-302", patient: "Mohamed Bangura", doctor: "Dr. Sesay", medication: "Ibuprofen 400mg", dosage: "2x daily", duration: "5 days", status: "Active" },
              { id: "RX-303", patient: "Fatmata Sesay", doctor: "Dr. Koroma", medication: "Metformin 850mg", dosage: "2x daily", duration: "30 days", status: "Active" },
              { id: "RX-304", patient: "Ibrahim Kargbo", doctor: "Dr. Williams", medication: "Lisinopril 10mg", dosage: "1x daily", duration: "90 days", status: "Active" },
              { id: "RX-305", patient: "Hawa Mansaray", doctor: "Dr. Sesay", medication: "Paracetamol 500mg", dosage: "As needed", duration: "3 days", status: "Completed" },
              { id: "RX-306", patient: "Abu Kamara", doctor: "Dr. Williams", medication: "Amlodipine 5mg", dosage: "1x daily", duration: "60 days", status: "Active" },
            ]}
          />
        </div>
      )}

      {active === "Billing" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Billing & Invoices</h2>
              <p className="text-sm text-gray-500">Patient billing management</p>
            </div>
            <button className="px-4 py-2 rounded-lg bg-rose-600 text-white text-sm font-medium hover:bg-rose-700 transition-colors">+ Create Invoice</button>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Total Billed" value="Le 4.8M" change="This month" trend="up" icon="CreditCard" color="bg-green-50 text-green-600" />
            <StatCard label="Collected" value="Le 3.6M" change="75% collected" trend="up" icon="DollarSign" color="bg-blue-50 text-blue-600" />
            <StatCard label="Outstanding" value="Le 1.2M" change="6 invoices" trend="down" icon="AlertTriangle" color="bg-red-50 text-red-600" />
            <StatCard label="Insurance Claims" value={8} change="3 pending" trend="neutral" icon="FileText" color="bg-purple-50 text-purple-600" />
          </div>
          <DataTable
            title="Recent Invoices"
            columns={[
              { key: "id", label: "Invoice" },
              { key: "patient", label: "Patient", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "service", label: "Service" },
              { key: "amount", label: "Amount" },
              { key: "date", label: "Date" },
              { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
            ]}
            data={[
              { id: "INV-501", patient: "Aminata Jalloh", service: "Consultation + Lab", amount: "Le 350,000", date: "2025-04-28", status: "Paid" },
              { id: "INV-502", patient: "Mohamed Bangura", service: "X-Ray + Consultation", amount: "Le 450,000", date: "2025-04-27", status: "Paid" },
              { id: "INV-503", patient: "Ibrahim Kargbo", service: "Full Check-up", amount: "Le 250,000", date: "2025-04-25", status: "Unpaid" },
              { id: "INV-504", patient: "Hawa Mansaray", service: "Vaccination", amount: "Le 75,000", date: "2025-04-24", status: "Paid" },
              { id: "INV-505", patient: "Abu Kamara", service: "Specialist Referral", amount: "Le 500,000", date: "2025-04-22", status: "Overdue" },
            ]}
          />
        </div>
      )}

      {active === "Doctors" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Doctors</h2>
              <p className="text-sm text-gray-500">8 doctors on staff</p>
            </div>
          </div>
          <DataTable
            columns={[
              { key: "name", label: "Doctor", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "specialty", label: "Specialty" },
              { key: "patients", label: "Patients Today" },
              { key: "schedule", label: "Schedule" },
              { key: "rating", label: "Rating" },
              { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
            ]}
            data={[
              { name: "Dr. Koroma", specialty: "General Practice", patients: 12, schedule: "Mon-Fri 8AM-4PM", rating: "4.9/5", status: "Active" },
              { name: "Dr. Sesay", specialty: "Pediatrics", patients: 8, schedule: "Mon-Fri 9AM-5PM", rating: "4.8/5", status: "Active" },
              { name: "Dr. Williams", specialty: "Internal Medicine", patients: 6, schedule: "Mon-Thu 8AM-2PM", rating: "4.7/5", status: "Active" },
              { name: "Dr. Bangura", specialty: "Obstetrics", patients: 5, schedule: "Tue-Sat 8AM-4PM", rating: "4.8/5", status: "Active" },
              { name: "Dr. Jalloh", specialty: "Dermatology", patients: 4, schedule: "Mon-Wed 10AM-4PM", rating: "4.6/5", status: "Active" },
              { name: "Dr. Conteh", specialty: "Orthopedics", patients: 3, schedule: "Wed-Fri 8AM-2PM", rating: "4.5/5", status: "Active" },
              { name: "Dr. Turay", specialty: "ENT", patients: 2, schedule: "Mon, Thu 9AM-1PM", rating: "4.7/5", status: "Active" },
              { name: "Dr. Cole", specialty: "Ophthalmology", patients: 0, schedule: "Fri 8AM-12PM", rating: "4.4/5", status: "Inactive" },
            ]}
          />
        </div>
      )}

      {active === "Reports" && (
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-navy-900">Clinical Reports</h2>
            <p className="text-sm text-gray-500">Generate and view reports</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: "Patient Statistics", desc: "Registrations, visits, and demographics overview", date: "Generated Apr 28" },
              { title: "Revenue Report", desc: "Income by department, doctor, and service type", date: "Generated Apr 27" },
              { title: "Appointment Trends", desc: "Booking patterns, no-shows, and peak hours", date: "Generated Apr 25" },
              { title: "Prescription Log", desc: "Medications prescribed and pharmacy dispensing log", date: "Generated Apr 24" },
              { title: "Lab Results Summary", desc: "Tests conducted, turnaround times, and results", date: "Generated Apr 22" },
              { title: "Insurance Claims", desc: "Claims filed, approved, rejected, and pending", date: "Generated Apr 20" },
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
