"use client";

import { FileText, FolderOpen } from "lucide-react";

export default function PortalDocumentsPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-navy-900">Documents</h1>
        <p className="text-sm text-gray-500 mt-1">Shared project files, reports, and deliverables</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 p-8">
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <FolderOpen className="w-12 h-12 text-gray-200 mb-4" />
          <h3 className="text-lg font-bold text-navy-900 mb-1">No documents shared</h3>
          <p className="text-sm text-gray-400 max-w-sm">
            Project documents, security reports, and deliverables will appear here once shared by our team.
          </p>
        </div>
      </div>
    </div>
  );
}
