"use client";

import { useEffect, useState, useCallback } from "react";
import {
  Users, Briefcase, Ticket, UserPlus, DollarSign, FileWarning, CalendarClock,
  Clock, TrendingUp, AlertTriangle, FlaskConical, Activity, HardDrive,
  Sparkles, CalendarDays, RefreshCw,
} from "lucide-react";

interface StatsResponse {
  widgets: {
    totalEmployees: number;
    activeProjects: number;
    openTickets: number;
    newClients30d: number;
    revenue: number;
    pendingInvoicesTotal: number;
    pendingInvoicesCount: number;
    pendingLeaveRequests: number;
    attendanceToday: number;
    openOpportunities: number;
    emergencyIncidentsOpen: number;
    researchPapersCount: number;
    storageUsedMB: number;
    activeUsers30d: number;
    upcomingMeetingsCount: number;
  };
  charts: {
    revenueTrend: { month: string; revenue: number }[];
    growthTrend: { month: string; clients: number }[];
    ticketsByStatus: { status: string; count: number }[];
    projectsByStatus: { status: string; count: number }[];
    opportunitiesByStage: { stage: string; count: number; value: number }[];
    leadsByStatus: { status: string; count: number }[];
  };
  upcomingMeetings: { id: string; title: string; scheduledAt: string; location: string | null }[];
  recentActivity: { action: string; entity: string; createdAt: string }[];
  systemHealth: { status: string; dbConnected: boolean; checkedAt: string };
}

function Widget({ icon: Icon, label, value, color }: { icon: React.ElementType; label: string; value: string | number; color: string }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-4">
      <div className="flex items-center justify-between mb-2">
        <div className={`w-9 h-9 rounded-lg ${color} flex items-center justify-center`}>
          <Icon className="w-4 h-4 text-white" />
        </div>
      </div>
      <p className="text-xl font-bold text-navy-900">{value}</p>
      <p className="text-xs text-gray-500 mt-0.5">{label}</p>
    </div>
  );
}

function BarChart({ title, data, labelKey, valueKey, colorClass = "bg-cyber-500" }: {
  title: string;
  data: Record<string, string | number>[];
  labelKey: string;
  valueKey: string;
  colorClass?: string;
}) {
  const max = Math.max(1, ...data.map((d) => Number(d[valueKey]) || 0));
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5">
      <h3 className="text-sm font-bold text-navy-900 mb-4">{title}</h3>
      {data.length === 0 ? (
        <p className="text-xs text-gray-400 text-center py-6">No data yet.</p>
      ) : (
        <div className="space-y-2.5">
          {data.map((d, i) => {
            const value = Number(d[valueKey]) || 0;
            return (
              <div key={i} className="flex items-center gap-3">
                <span className="text-xs text-gray-500 w-28 truncate">{String(d[labelKey])}</span>
                <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className={`h-full ${colorClass} rounded-full transition-all`} style={{ width: `${(value / max) * 100}%` }} />
                </div>
                <span className="text-xs font-semibold text-navy-900 w-8 text-right">{value}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function LineChart({ title, data, labelKey, valueKey, prefix = "" }: {
  title: string;
  data: Record<string, string | number>[];
  labelKey: string;
  valueKey: string;
  prefix?: string;
}) {
  const values = data.map((d) => Number(d[valueKey]) || 0);
  const max = Math.max(1, ...values);
  const points = values.map((v, i) => `${(i / Math.max(1, values.length - 1)) * 100},${100 - (v / max) * 90}`).join(" ");

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5">
      <h3 className="text-sm font-bold text-navy-900 mb-4">{title}</h3>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-32">
        <polyline points={points} fill="none" stroke="#0ea5e9" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="flex justify-between mt-2">
        {data.map((d, i) => (
          <span key={i} className="text-[10px] text-gray-400">{String(d[labelKey])}</span>
        ))}
      </div>
      <p className="text-xs text-gray-500 mt-2">
        Latest: <span className="font-semibold text-navy-900">{prefix}{values[values.length - 1]?.toLocaleString() ?? 0}</span>
      </p>
    </div>
  );
}

export function ExecutiveDashboardClient() {
  const [data, setData] = useState<StatsResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/admin/executive/stats");
    if (res.ok) setData(await res.json());
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  if (loading && !data) {
    return (
      <div className="py-24 text-center">
        <RefreshCw className="w-6 h-6 animate-spin text-gray-300 mx-auto mb-3" />
        <p className="text-sm text-gray-400">Loading executive insights...</p>
      </div>
    );
  }
  if (!data) {
    return <p className="text-sm text-red-500">Failed to load executive dashboard data.</p>;
  }

  const { widgets, charts, upcomingMeetings, recentActivity } = data;

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Executive Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Real-time business intelligence across the organization.</p>
        </div>
        <button onClick={load} className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50">
          <RefreshCw className={`w-4 h-4 text-gray-500 ${loading ? "animate-spin" : ""}`} />
        </button>
      </div>

      {/* Widgets */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 mb-8">
        <Widget icon={Users} label="Total Employees" value={widgets.totalEmployees} color="bg-indigo-500" />
        <Widget icon={Briefcase} label="Active Projects" value={widgets.activeProjects} color="bg-blue-500" />
        <Widget icon={Ticket} label="Open Tickets" value={widgets.openTickets} color="bg-purple-500" />
        <Widget icon={UserPlus} label="New Clients (30d)" value={widgets.newClients30d} color="bg-emerald-500" />
        <Widget icon={DollarSign} label="Revenue" value={`$${widgets.revenue.toLocaleString()}`} color="bg-green-600" />
        <Widget icon={FileWarning} label="Pending Invoices" value={`${widgets.pendingInvoicesCount} · $${widgets.pendingInvoicesTotal.toLocaleString()}`} color="bg-amber-500" />
        <Widget icon={CalendarClock} label="Leave Requests" value={widgets.pendingLeaveRequests} color="bg-cyan-500" />
        <Widget icon={Clock} label="Attendance Today" value={widgets.attendanceToday} color="bg-teal-500" />
        <Widget icon={TrendingUp} label="CRM Opportunities" value={widgets.openOpportunities} color="bg-pink-500" />
        <Widget icon={AlertTriangle} label="Security Incidents" value={widgets.emergencyIncidentsOpen} color="bg-red-500" />
        <Widget icon={FlaskConical} label="Research Projects" value={widgets.researchPapersCount} color="bg-violet-500" />
        <Widget icon={Activity} label="System Health" value="Operational" color="bg-emerald-600" />
        <Widget icon={HardDrive} label="Storage Used" value={`${widgets.storageUsedMB} MB`} color="bg-slate-500" />
        <Widget icon={Sparkles} label="Active Users (30d)" value={widgets.activeUsers30d} color="bg-orange-500" />
        <Widget icon={CalendarDays} label="Upcoming Meetings" value={widgets.upcomingMeetingsCount} color="bg-sky-500" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <LineChart title="Revenue Trend (6mo)" data={charts.revenueTrend} labelKey="month" valueKey="revenue" prefix="$" />
        <LineChart title="Client Growth (6mo)" data={charts.growthTrend} labelKey="month" valueKey="clients" />
        <BarChart title="Project Status" data={charts.projectsByStatus} labelKey="status" valueKey="count" colorClass="bg-blue-500" />
        <BarChart title="Ticket Resolution" data={charts.ticketsByStatus} labelKey="status" valueKey="count" colorClass="bg-purple-500" />
        <BarChart title="CRM Pipeline (by Stage)" data={charts.opportunitiesByStage} labelKey="stage" valueKey="count" colorClass="bg-pink-500" />
        <BarChart title="Lead Status" data={charts.leadsByStatus} labelKey="status" valueKey="count" colorClass="bg-emerald-500" />
      </div>

      {/* Meetings + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h3 className="text-sm font-bold text-navy-900 mb-4">Upcoming Meetings</h3>
          {upcomingMeetings.length === 0 ? (
            <p className="text-xs text-gray-400 text-center py-6">No scheduled meetings.</p>
          ) : (
            <div className="space-y-3">
              {upcomingMeetings.map((m) => (
                <div key={m.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-navy-900">{m.title}</p>
                    <p className="text-xs text-gray-400">{m.location || "No location set"}</p>
                  </div>
                  <span className="text-xs text-gray-500">{new Date(m.scheduledAt).toLocaleString()}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h3 className="text-sm font-bold text-navy-900 mb-4">Recent System Activity</h3>
          {recentActivity.length === 0 ? (
            <p className="text-xs text-gray-400 text-center py-6">No recent activity.</p>
          ) : (
            <div className="space-y-2.5">
              {recentActivity.map((a, i) => (
                <div key={i} className="flex items-center justify-between py-1.5 border-b border-gray-50 last:border-0">
                  <span className="text-xs font-medium text-navy-900">{a.action.replace(/_/g, " ")}</span>
                  <span className="text-[11px] text-gray-400">{new Date(a.createdAt).toLocaleString()}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
