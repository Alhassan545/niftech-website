"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { Ticket, Calendar, FileText, User, ArrowRight } from "lucide-react";

interface TicketItem { id: string; subject: string; status: string; createdAt: string; }
interface ConsultationItem { id: string; serviceType: string; status: string; createdAt: string; }

const quickLinks = [
  { label: "Submit Ticket", description: "Get help from our support team", href: "/portal/tickets/new", icon: Ticket, color: "bg-purple-500" },
  { label: "Book Consultation", description: "Schedule a meeting with our experts", href: "/portal/consultations/new", icon: Calendar, color: "bg-emerald-500" },
  { label: "Documents", description: "View shared project documents", href: "/portal/documents", icon: FileText, color: "bg-blue-500" },
  { label: "Profile", description: "Manage your account settings", href: "/portal/profile", icon: User, color: "bg-amber-500" },
];

export default function PortalDashboard() {
  const { data: session } = useSession();
  const [tickets, setTickets] = useState<TicketItem[]>([]);
  const [consultations, setConsultations] = useState<ConsultationItem[]>([]);

  useEffect(() => {
    fetch("/api/portal/tickets").then((r) => (r.ok ? r.json() : [])).then((data) => setTickets(data.slice(0, 3)));
    fetch("/api/portal/consultations").then((r) => (r.ok ? r.json() : [])).then((data) => setConsultations(data.slice(0, 3)));
  }, []);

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
          {tickets.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <Ticket className="w-10 h-10 text-gray-200 mb-3" />
              <p className="text-sm text-gray-400">No tickets yet</p>
              <Link href="/portal/tickets/new" className="text-xs text-cyber-600 font-medium mt-2 hover:underline">
                Create your first ticket &rarr;
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {tickets.map((t) => (
                <Link key={t.id} href="/portal/tickets" className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0 hover:bg-gray-50/50 -mx-2 px-2 rounded-lg">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-navy-900 truncate">{t.subject}</p>
                    <p className="text-xs text-gray-400">{new Date(t.createdAt).toLocaleDateString()}</p>
                  </div>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-cyber-50 text-cyber-700 shrink-0">{t.status}</span>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-navy-900 mb-4">Recent Consultations</h2>
          {consultations.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <Calendar className="w-10 h-10 text-gray-200 mb-3" />
              <p className="text-sm text-gray-400">No upcoming consultations</p>
              <Link href="/portal/consultations/new" className="text-xs text-cyber-600 font-medium mt-2 hover:underline">
                Book a consultation &rarr;
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {consultations.map((c) => (
                <Link key={c.id} href="/portal/consultations" className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0 hover:bg-gray-50/50 -mx-2 px-2 rounded-lg">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-navy-900 truncate">{c.serviceType}</p>
                    <p className="text-xs text-gray-400">{new Date(c.createdAt).toLocaleDateString()}</p>
                  </div>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-cyber-50 text-cyber-700 shrink-0">{c.status}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
