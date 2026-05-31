"use client";

import Link from "next/link";
import { Calendar, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PortalConsultationsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Consultations</h1>
          <p className="text-sm text-gray-500 mt-1">View and manage your consultation bookings</p>
        </div>
        <Link href="/portal/consultations/new">
          <Button variant="primary" size="sm">
            <Plus className="w-4 h-4 mr-1.5" /> Book Consultation
          </Button>
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 p-8">
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <Calendar className="w-12 h-12 text-gray-200 mb-4" />
          <h3 className="text-lg font-bold text-navy-900 mb-1">No consultations booked</h3>
          <p className="text-sm text-gray-400 mb-4 max-w-sm">
            Schedule a free initial consultation with our cybersecurity and IT experts.
          </p>
          <Link href="/portal/consultations/new">
            <Button variant="primary" size="sm">
              <Plus className="w-4 h-4 mr-1.5" /> Book Now
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
