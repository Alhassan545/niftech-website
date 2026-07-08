"use client";

import { useEffect, useState } from "react";
import { Receipt, RefreshCw, Download } from "lucide-react";

interface InvoiceItem {
  id: string; invoiceNo: string; amount: number; currency: string; status: string;
  dueDate: string | null; fileUrl: string | null; createdAt: string;
}

const statusColor: Record<string, string> = {
  PENDING: "bg-amber-50 text-amber-700 border-amber-100",
  PAID: "bg-green-50 text-green-700 border-green-100",
  OVERDUE: "bg-red-50 text-red-700 border-red-100",
  CANCELLED: "bg-gray-50 text-gray-600 border-gray-100",
};

export default function PortalInvoicesPage() {
  const [items, setItems] = useState<InvoiceItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/portal/invoices")
      .then((r) => (r.ok ? r.json() : []))
      .then(setItems)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-navy-900">Invoices</h1>
        <p className="text-sm text-gray-500 mt-1">View and download your billing history</p>
      </div>

      {loading ? (
        <div className="bg-white rounded-xl border border-gray-100 py-12 text-center">
          <RefreshCw className="w-5 h-5 animate-spin text-gray-300 mx-auto mb-2" />
          <p className="text-sm text-gray-400">Loading...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 p-8">
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <Receipt className="w-12 h-12 text-gray-200 mb-4" />
            <h3 className="text-lg font-bold text-navy-900 mb-1">No invoices yet</h3>
            <p className="text-sm text-gray-400 max-w-sm">Invoices issued to your organization will appear here.</p>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Invoice #</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Amount</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Status</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Due Date</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600"></th>
              </tr>
            </thead>
            <tbody>
              {items.map((inv) => (
                <tr key={inv.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                  <td className="px-4 py-3 font-medium text-navy-900">{inv.invoiceNo}</td>
                  <td className="px-4 py-3 text-gray-600">{inv.currency} {inv.amount.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${statusColor[inv.status] || statusColor.PENDING}`}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-400 text-xs">{inv.dueDate ? new Date(inv.dueDate).toLocaleDateString() : "—"}</td>
                  <td className="px-4 py-3">
                    {inv.fileUrl && (
                      <a href={inv.fileUrl} target="_blank" rel="noopener" className="text-cyber-600 hover:underline inline-flex items-center gap-1 text-xs font-medium">
                        <Download className="w-3.5 h-3.5" /> Download
                      </a>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
