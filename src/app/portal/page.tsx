"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { Ticket, Calendar, FileText, User, ArrowRight, Shield } from "lucide-react";

const quickLinks = [
  { label: "Submit Ticket", description: "Get help from our support team", href: "/portal/tickets/new", icon: Ticket, color: "bg-purple-500" },
  { label: "Book Consultation", description: "Schedule a meeting with our experts", href: "/portal/consultations/new", icon: Calendar, color: "bg-emerald-500" },
  { label: "Documents", description: "View shared project documents", href: "/portal/documents", icon: FileText, color: "bg-blue-500" },
  { label: "Profile", description: "Manage your account settings", href: "/portal/profile", icon: User, color: "bg-amber-500" },
];

export default function PortalDashboard() {
  const { data: session } = useSession();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-navy-900">
          Welcome{session?.user?.name ? `, ${session.user.name}` : ""}
        </h1>
        <p className="text-sm text-gray-500 mt-1">Your NIFTECH client portal dashboard</p>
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

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-navy-900 mb-4">Recent Tickets</h2>
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <Ticket className="w-10 h-10 text-gray-200 mb-3" />
            <p className="text-sm text-gray-400">No tickets yet</p>
            <Link href="/portal/tickets/new" className="text-xs text-cyber-600 font-medium mt-2 hover:underline">
              Create your first ticket &rarr;
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-navy-900 mb-4">Upcoming Consultations</h2>
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <Calendar className="w-10 h-10 text-gray-200 mb-3" />
            <p className="text-sm text-gray-400">No upcoming consultations</p>
            <Link href="/portal/consultations/new" className="text-xs text-cyber-600 font-medium mt-2 hover:underline">
              Book a consultation &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
