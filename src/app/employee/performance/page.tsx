"use client";

import { useEffect, useState } from "react";
import { Star, RefreshCw } from "lucide-react";

interface ReviewItem {
  id: string; period: string; score: number | null;
  strengths: string | null; improvements: string | null; comments: string | null; createdAt: string;
}

export default function EmployeePerformancePage() {
  const [items, setItems] = useState<ReviewItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/employee/performance")
      .then((r) => (r.ok ? r.json() : []))
      .then(setItems)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-navy-900">Performance Reviews</h1>
        <p className="text-sm text-gray-500 mt-1">View your performance review history</p>
      </div>

      {loading ? (
        <div className="bg-white rounded-xl border border-gray-100 py-12 text-center">
          <RefreshCw className="w-5 h-5 animate-spin text-gray-300 mx-auto mb-2" />
          <p className="text-sm text-gray-400">Loading...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 p-8">
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <Star className="w-12 h-12 text-gray-200 mb-4" />
            <h3 className="text-lg font-bold text-navy-900 mb-1">No reviews yet</h3>
            <p className="text-sm text-gray-400">Your performance reviews will appear here once completed by your manager.</p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((r) => (
            <div key={r.id} className="bg-white rounded-xl border border-gray-100 p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-navy-900">{r.period}</h3>
                {r.score != null && (
                  <span className="text-sm font-bold text-cyber-700 bg-cyber-50 px-3 py-1 rounded-full">{r.score}/5</span>
                )}
              </div>
              {r.strengths && <p className="text-sm text-gray-600 mb-1"><span className="font-medium text-navy-900">Strengths:</span> {r.strengths}</p>}
              {r.improvements && <p className="text-sm text-gray-600 mb-1"><span className="font-medium text-navy-900">Areas to improve:</span> {r.improvements}</p>}
              {r.comments && <p className="text-sm text-gray-600"><span className="font-medium text-navy-900">Comments:</span> {r.comments}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
