"use client";

import { useState } from "react";
import { DemoShell } from "@/components/demo/demo-shell";
import { StatCard, DataTable, StatusBadge, ActivityFeed, MiniBarChart } from "@/components/demo/demo-widgets";

const SIDEBAR = [
  { label: "Dashboard", icon: "LayoutDashboard" },
  { label: "Bookings", icon: "Calendar", count: 28 },
  { label: "Services", icon: "Layers", count: 12 },
  { label: "Clients", icon: "Users", count: 156 },
  { label: "Staff", icon: "UserCircle", count: 6 },
  { label: "Settings", icon: "Settings" },
];

const BOOKINGS = [
  { id: "BK-501", client: "Aminata Sesay", service: "IT Consultation", staff: "Engr. Koroma", date: "2025-04-28", time: "09:00 AM", duration: "1 hr", status: "Completed" },
  { id: "BK-502", client: "TrustAid NGO", service: "Security Assessment", staff: "Mr. Kamara", date: "2025-04-28", time: "11:00 AM", duration: "2 hrs", status: "Completed" },
  { id: "BK-503", client: "Bright Academy", service: "System Demo", staff: "Engr. Koroma", date: "2025-04-29", time: "10:00 AM", duration: "1.5 hrs", status: "Pending" },
  { id: "BK-504", client: "Mohamed Bangura", service: "Website Consultation", staff: "Mrs. Bah", date: "2025-04-29", time: "02:00 PM", duration: "1 hr", status: "Pending" },
  { id: "BK-505", client: "SL Microfinance", service: "Penetration Test Briefing", staff: "Mr. Kamara", date: "2025-04-30", time: "09:30 AM", duration: "1 hr", status: "Pending" },
  { id: "BK-506", client: "Fatmata Jalloh", service: "Training Session", staff: "Engr. Koroma", date: "2025-04-30", time: "01:00 PM", duration: "3 hrs", status: "Pending" },
];

const SERVICES = [
  { id: "SVC-01", name: "IT Consultation", duration: "1 hour", price: "Le 200,000", bookings: 45, status: "Active" },
  { id: "SVC-02", name: "Security Assessment", duration: "2 hours", price: "Le 500,000", bookings: 22, status: "Active" },
  { id: "SVC-03", name: "System Demo", duration: "1.5 hours", price: "Free", bookings: 38, status: "Active" },
  { id: "SVC-04", name: "Website Consultation", duration: "1 hour", price: "Le 150,000", bookings: 31, status: "Active" },
  { id: "SVC-05", name: "Training Session", duration: "3 hours", price: "Le 750,000", bookings: 15, status: "Active" },
  { id: "SVC-06", name: "Penetration Test Briefing", duration: "1 hour", price: "Le 300,000", bookings: 12, status: "Active" },
];

const ACTIVITY = [
  { text: "Booking completed: Aminata Sesay — IT Consultation", time: "1 hour ago", type: "success" as const },
  { text: "New booking: Bright Academy — System Demo", time: "4 hours ago", type: "info" as const },
  { text: "Booking rescheduled: SL Microfinance", time: "1 day ago", type: "warning" as const },
  { text: "Client registered: Fatmata Jalloh", time: "1 day ago", type: "info" as const },
];

export default function BookingSystemDemo() {
  const [active, setActive] = useState("Dashboard");

  return (
    <DemoShell name="BookIt" color="from-pink-500 to-fuchsia-600" icon="Calendar" sidebarItems={SIDEBAR} activeItem={active} onItemChange={setActive}>
      {active === "Dashboard" && (
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-bold text-navy-900">Booking Dashboard</h2>
            <p className="text-sm text-gray-500">Appointment and scheduling overview</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Total Bookings" value={28} change="+8 this week" trend="up" icon="Calendar" color="bg-pink-50 text-pink-600" />
            <StatCard label="Today's Sessions" value={4} change="2 remaining" trend="neutral" icon="Clock" color="bg-blue-50 text-blue-600" />
            <StatCard label="Total Clients" value={156} change="+5 new" trend="up" icon="Users" color="bg-emerald-50 text-emerald-600" />
            <StatCard label="Services Offered" value={12} icon="Layers" color="bg-purple-50 text-purple-600" />
          </div>
          <div className="grid lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-4">
              <h3 className="text-sm font-semibold text-navy-900 mb-3">Weekly Bookings</h3>
              <MiniBarChart data={[4, 6, 5, 8, 7, 3, 1]} color="bg-pink-500" />
              <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
              </div>
            </div>
            <ActivityFeed items={ACTIVITY} />
          </div>
        </div>
      )}

      {active === "Bookings" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div><h2 className="text-lg font-bold text-navy-900">Bookings</h2><p className="text-sm text-gray-500">Upcoming and recent appointments</p></div>
            <button className="px-4 py-2 rounded-lg bg-pink-600 text-white text-sm font-medium hover:bg-pink-700 transition-colors">+ New Booking</button>
          </div>
          <DataTable columns={[
            { key: "id", label: "ID" },
            { key: "client", label: "Client", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
            { key: "service", label: "Service" },
            { key: "staff", label: "Staff" },
            { key: "date", label: "Date" },
            { key: "time", label: "Time" },
            { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
          ]} data={BOOKINGS} />
        </div>
      )}

      {active === "Services" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div><h2 className="text-lg font-bold text-navy-900">Services</h2><p className="text-sm text-gray-500">Bookable services catalog</p></div>
            <button className="px-4 py-2 rounded-lg bg-pink-600 text-white text-sm font-medium hover:bg-pink-700 transition-colors">+ Add Service</button>
          </div>
          <DataTable columns={[
            { key: "id", label: "ID" },
            { key: "name", label: "Service", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
            { key: "duration", label: "Duration" },
            { key: "price", label: "Price" },
            { key: "bookings", label: "Total Bookings" },
            { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
          ]} data={SERVICES} />
        </div>
      )}

      {active === "Clients" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Clients</h2>
              <p className="text-sm text-gray-500">156 registered clients</p>
            </div>
            <button className="px-4 py-2 rounded-lg bg-pink-600 text-white text-sm font-medium hover:bg-pink-700 transition-colors">+ Add Client</button>
          </div>
          <DataTable
            columns={[
              { key: "name", label: "Client", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "email", label: "Email" },
              { key: "phone", label: "Phone" },
              { key: "totalBookings", label: "Bookings" },
              { key: "lastVisit", label: "Last Visit" },
              { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
            ]}
            data={[
              { name: "Aminata Sesay", email: "aminata@email.com", phone: "+232-76-123-456", totalBookings: 8, lastVisit: "2025-04-28", status: "Active" },
              { name: "TrustAid NGO", email: "programs@trustaid.org", phone: "+232-77-234-567", totalBookings: 5, lastVisit: "2025-04-28", status: "Active" },
              { name: "Bright Academy", email: "admin@bright.sl", phone: "+232-78-345-678", totalBookings: 3, lastVisit: "2025-04-25", status: "Active" },
              { name: "Mohamed Bangura", email: "mohamed@email.com", phone: "+232-76-456-789", totalBookings: 2, lastVisit: "2025-04-22", status: "Active" },
              { name: "SL Microfinance", email: "ops@slmf.sl", phone: "+232-77-567-890", totalBookings: 4, lastVisit: "2025-04-20", status: "Active" },
              { name: "Fatmata Jalloh", email: "fatmata@email.com", phone: "+232-76-678-901", totalBookings: 1, lastVisit: "2025-04-18", status: "Active" },
              { name: "Apex Logistics", email: "hello@apex.sl", phone: "+232-78-789-012", totalBookings: 6, lastVisit: "2025-04-15", status: "Inactive" },
            ]}
          />
        </div>
      )}

      {active === "Staff" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Staff Schedule</h2>
              <p className="text-sm text-gray-500">6 staff members — availability & workload</p>
            </div>
          </div>
          <DataTable
            columns={[
              { key: "name", label: "Staff Member", render: (v) => <span className="font-medium text-navy-900">{String(v)}</span> },
              { key: "role", label: "Role" },
              { key: "schedule", label: "Working Hours" },
              { key: "todayBookings", label: "Today" },
              { key: "weekBookings", label: "This Week" },
              { key: "status", label: "Status", render: (v) => <StatusBadge status={String(v)} /> },
            ]}
            data={[
              { name: "Engr. Koroma", role: "Senior Consultant", schedule: "Mon-Fri 8AM-5PM", todayBookings: 3, weekBookings: 12, status: "Active" },
              { name: "Mr. Kamara", role: "Security Specialist", schedule: "Mon-Fri 9AM-6PM", todayBookings: 2, weekBookings: 8, status: "Active" },
              { name: "Mrs. Bah", role: "Web Consultant", schedule: "Mon-Thu 9AM-4PM", todayBookings: 1, weekBookings: 5, status: "Active" },
              { name: "Mr. Williams", role: "IT Support", schedule: "Mon-Fri 8AM-5PM", todayBookings: 2, weekBookings: 10, status: "Active" },
              { name: "Mrs. Sesay", role: "Training Coordinator", schedule: "Tue-Fri 9AM-3PM", todayBookings: 0, weekBookings: 3, status: "Active" },
              { name: "Mr. Turay", role: "Project Manager", schedule: "Mon-Wed 10AM-4PM", todayBookings: 0, weekBookings: 2, status: "Inactive" },
            ]}
          />
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h3 className="text-sm font-semibold text-navy-900 mb-3">Staff Utilization This Week</h3>
            <MiniBarChart data={[85, 67, 42, 80, 25, 15]} color="bg-pink-500" />
            <div className="flex justify-between text-[10px] text-gray-400 mt-1">
              <span>Koroma</span><span>Kamara</span><span>Bah</span><span>Williams</span><span>Sesay</span><span>Turay</span>
            </div>
          </div>
        </div>
      )}

      {active === "Settings" && (
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-navy-900">System Settings</h2>
            <p className="text-sm text-gray-500">Booking system configuration</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-4">
              <h3 className="text-sm font-bold text-navy-900">General Settings</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 block mb-1">Business Name</label>
                  <input type="text" defaultValue="NIFTECH Cyber Security" className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-gray-50 text-sm" readOnly />
                </div>
                <div>
                  <label className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 block mb-1">Time Zone</label>
                  <input type="text" defaultValue="Africa/Freetown (GMT+0)" className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-gray-50 text-sm" readOnly />
                </div>
                <div>
                  <label className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 block mb-1">Default Booking Duration</label>
                  <input type="text" defaultValue="1 hour" className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-gray-50 text-sm" readOnly />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-4">
              <h3 className="text-sm font-bold text-navy-900">Notification Settings</h3>
              <div className="space-y-3">
                {[
                  { label: "Email confirmations", enabled: true },
                  { label: "SMS reminders", enabled: true },
                  { label: "Cancellation alerts", enabled: true },
                  { label: "No-show notifications", enabled: false },
                  { label: "Weekly summary email", enabled: true },
                ].map((s) => (
                  <div key={s.label} className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">{s.label}</span>
                    <div className={`w-9 h-5 rounded-full ${s.enabled ? "bg-pink-500" : "bg-gray-300"} relative cursor-pointer`}>
                      <div className={`absolute top-0.5 ${s.enabled ? "right-0.5" : "left-0.5"} w-4 h-4 rounded-full bg-white shadow`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </DemoShell>
  );
}
