"use client";

import Link from "next/link";
import { Ticket, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PortalTicketsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">My Tickets</h1>
          <p className="text-sm text-gray-500 mt-1">Track and manage your support requests</p>
        </div>
        <Link href="/portal/tickets/new">
          <Button variant="primary" size="sm">
            <Plus className="w-4 h-4 mr-1.5" /> New Ticket
          </Button>
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 p-8">
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <Ticket className="w-12 h-12 text-gray-200 mb-4" />
          <h3 className="text-lg font-bold text-navy-900 mb-1">No tickets yet</h3>
          <p className="text-sm text-gray-400 mb-4 max-w-sm">
            Submit a support ticket when you need help with cybersecurity, IT services, or account-related issues.
          </p>
          <Link href="/portal/tickets/new">
            <Button variant="primary" size="sm">
              <Plus className="w-4 h-4 mr-1.5" /> Create First Ticket
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
