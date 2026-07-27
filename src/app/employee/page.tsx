"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { Clock, CalendarOff, Megaphone, Star, ArrowRight } from "lucide-react";

interface Announcement { id: string; title: string; content: string; pinned: boolean; createdAt: string; }
interface Timesheet { id: string; date: string; hours: number; status: string; }
interface LeaveRequest { id: string; type: string; startDate: string; endDate: string; status: string; }

const quickLinks = [
  { label: "Log Timesheet", description: "Record your working hours", href: "/employee/timesheets", icon: Clock, color: "bg-purple-500" },
  { label: "Request Leave", description: "Submit a leave application", href: "/employee/leave", icon: CalendarOff, color: "bg-emerald-500" },
  { label: "Announcements", description: "Company news and updates", href: "/employee/announcements", icon: Megaphone, color: "bg-blue-500" },
  { label: "Performance", description: "View your review history", href: "/employee/performance", icon: Star, color: "bg-amber-500" },
];

export default function EmployeeDashboard() {
  const { data: session } = useSession();
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [timesheets, setTimesheets] = useState<Timesheet[]>([]);
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([]);

  useEffect(() => {
    fetch("/api/employee/announcements").then((r) => (r.ok ? r.json() : [])).then((data) => setAnnouncements(data.slice(0, 3)));
    fetch("/api/employee/timesheets").then((r) => (r.ok ? r.json() : [])).then((data) => setTimesheets(data.slice(0, 3)));
    fetch("/api/employee/leave").then((r) => (r.ok ? r.json() : [])).then((data) => setLeaveRequests(data.slice(0, 3)));
  }, []);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-navy-900">
          Welcome{session?.user?.name ? `, ${session.user.name}` : ""}
        </h1>
        <p className="text-sm text-gray-500 mt-1">Your NIFTECH employee portal dashboard</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        {quickLinks.map((link) => (
          <Link key={link.href} href={link.href}>
            <div className="bg-white rounded-xl border border-gray-100 p-5 hover:shadow-md hover:border-gray-200 transition-all group">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-lg ${link.color} flex items-center justify-center`}>
                  <link.icon className="w-5 h-5 text-white" />
                </div>
                <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-gray-500 transition-colors" />
              </div>
              <h3 className="font-bold text-navy-900">{link.label}</h3>
              <p className="text-xs text-gray-500 mt-0.5">{link.description}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-navy-900 mb-4">Pinned Announcements</h2>
          {announcements.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <Megaphone className="w-10 h-10 text-gray-200 mb-3" />
              <p className="text-sm text-gray-400">No announcements yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {announcements.map((a) => (
                <div key={a.id} className="border-b border-gray-50 last:border-0 pb-3 last:pb-0">
                  <p className="text-sm font-medium text-navy-900">{a.title}</p>
                  <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{a.content}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-navy-900 mb-4">Recent Timesheets</h2>
          {timesheets.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <Clock className="w-10 h-10 text-gray-200 mb-3" />
              <p className="text-sm text-gray-400">No timesheets logged</p>
              <Link href="/employee/timesheets" className="text-xs text-cyber-600 font-medium mt-2 hover:underline">
                Log hours &rarr;
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {timesheets.map((t) => (
                <div key={t.id} className="flex items-center justify-between py-1 border-b border-gray-50 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-navy-900">{new Date(t.date).toLocaleDateString()}</p>
                    <p className="text-xs text-gray-400">{t.hours} hrs</p>
                  </div>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-cyber-50 text-cyber-700">{t.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-navy-900 mb-4">Leave Requests</h2>
          {leaveRequests.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <CalendarOff className="w-10 h-10 text-gray-200 mb-3" />
              <p className="text-sm text-gray-400">No leave requests</p>
              <Link href="/employee/leave" className="text-xs text-cyber-600 font-medium mt-2 hover:underline">
                Request leave &rarr;
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {leaveRequests.map((l) => (
                <div key={l.id} className="flex items-center justify-between py-1 border-b border-gray-50 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-navy-900">{l.type}</p>
                    <p className="text-xs text-gray-400">{new Date(l.startDate).toLocaleDateString()} – {new Date(l.endDate).toLocaleDateString()}</p>
                  </div>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-cyber-50 text-cyber-700">{l.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
