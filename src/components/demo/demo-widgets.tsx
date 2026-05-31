"use client";

import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { getIcon } from "@/components/ui/icon-map";

/* ─── Stat Card ─── */
interface StatCardProps {
  label: string;
  value: string | number;
  change?: string;
  trend?: "up" | "down" | "neutral";
  icon?: string;
  color?: string;
}

export function StatCard({ label, value, change, trend = "neutral", icon, color = "bg-blue-50 text-blue-600" }: StatCardProps) {
  const Icon = icon ? getIcon(icon) : null;
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">{label}</span>
        {Icon && (
          <div className={`w-8 h-8 rounded-lg ${color} flex items-center justify-center`}>
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>
      <p className="text-2xl font-bold text-navy-900">{value}</p>
      {change && (
        <div className="flex items-center gap-1 mt-1">
          {trend === "up" && <TrendingUp className="w-3 h-3 text-green-500" />}
          {trend === "down" && <TrendingDown className="w-3 h-3 text-red-500" />}
          {trend === "neutral" && <Minus className="w-3 h-3 text-gray-400" />}
          <span className={`text-xs font-medium ${trend === "up" ? "text-green-600" : trend === "down" ? "text-red-600" : "text-gray-500"}`}>
            {change}
          </span>
        </div>
      )}
    </div>
  );
}

/* ─── Data Table ─── */
interface Column {
  key: string;
  label: string;
  render?: (value: unknown, row: Record<string, unknown>) => React.ReactNode;
}

interface DataTableProps {
  columns: Column[];
  data: Record<string, unknown>[];
  title?: string;
}

export function DataTable({ columns, data, title }: DataTableProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      {title && (
        <div className="px-4 py-3 border-b border-gray-100">
          <h3 className="text-sm font-semibold text-navy-900">{title}</h3>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50">
              {columns.map((col) => (
                <th key={col.key} className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {data.map((row, i) => (
              <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-3 whitespace-nowrap text-gray-700">
                    {col.render ? col.render(row[col.key], row) : String(row[col.key] ?? "")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ─── Status Badge ─── */
const STATUS_COLORS: Record<string, string> = {
  active: "bg-green-100 text-green-700",
  inactive: "bg-gray-100 text-gray-600",
  pending: "bg-yellow-100 text-yellow-700",
  completed: "bg-blue-100 text-blue-700",
  critical: "bg-red-100 text-red-700",
  approved: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
  "in-progress": "bg-purple-100 text-purple-700",
  open: "bg-blue-100 text-blue-700",
  closed: "bg-gray-100 text-gray-600",
  paid: "bg-green-100 text-green-700",
  unpaid: "bg-red-100 text-red-700",
  overdue: "bg-red-100 text-red-700",
  enrolled: "bg-green-100 text-green-700",
  graduated: "bg-blue-100 text-blue-700",
  suspended: "bg-orange-100 text-orange-700",
  released: "bg-green-100 text-green-700",
  transferred: "bg-purple-100 text-purple-700",
};

export function StatusBadge({ status }: { status: string }) {
  const cls = STATUS_COLORS[status.toLowerCase()] || "bg-gray-100 text-gray-600";
  return (
    <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${cls}`}>
      {status}
    </span>
  );
}

/* ─── Mini Chart (bar) ─── */
export function MiniBarChart({ data, color = "bg-cyber-500" }: { data: number[]; color?: string }) {
  const max = Math.max(...data);
  return (
    <div className="flex items-end gap-1 h-16">
      {data.map((v, i) => (
        <div key={i} className="flex-1 flex flex-col justify-end">
          <div className={`${color} rounded-t-sm min-h-[2px]`} style={{ height: `${(v / max) * 100}%` }} />
        </div>
      ))}
    </div>
  );
}

/* ─── Activity Feed ─── */
interface Activity {
  text: string;
  time: string;
  type?: "info" | "success" | "warning" | "error";
}

export function ActivityFeed({ items, title = "Recent Activity" }: { items: Activity[]; title?: string }) {
  const dotColor = {
    info: "bg-blue-400",
    success: "bg-green-400",
    warning: "bg-yellow-400",
    error: "bg-red-400",
  };
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <h3 className="text-sm font-semibold text-navy-900 mb-3">{title}</h3>
      <div className="space-y-3">
        {items.map((item, i) => (
          <div key={i} className="flex items-start gap-2.5">
            <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${dotColor[item.type || "info"]}`} />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-700">{item.text}</p>
              <p className="text-[10px] text-gray-400 mt-0.5">{item.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
