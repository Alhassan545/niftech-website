"use client";

import { Database } from "lucide-react";

interface AdminTablePlaceholderProps {
  columns: string[];
  rowCount?: number;
  emptyMessage?: string;
}

export function AdminTablePlaceholder({
  columns,
  rowCount = 5,
  emptyMessage = "Connect to database to see records. Run: npx prisma db push",
}: AdminTablePlaceholderProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              {columns.map((col) => (
                <th key={col} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: rowCount }).map((_, i) => (
              <tr key={i} className="border-b border-gray-50 last:border-0">
                {columns.map((col) => (
                  <td key={col} className="px-4 py-3">
                    <div className="h-3 rounded skeleton" style={{ width: `${60 + Math.random() * 40}%` }} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-center gap-2 py-6 border-t border-gray-50">
        <Database className="w-4 h-4 text-gray-300" />
        <p className="text-xs text-gray-400">{emptyMessage}</p>
      </div>
    </div>
  );
}
