import Link from "next/link";
import { prisma } from "@/lib/prisma";
import {
  FileText,
  Calendar,
  Ticket,
  Mail,
  Briefcase,
  MessageSquare,
  Users,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";

export const dynamic = "force-dynamic";

const iconMap: Record<string, React.ElementType> = { FileText, Calendar, Ticket, Mail, Briefcase, MessageSquare, Users, AlertTriangle };

async function getStats() {
  const [contacts, consultations, newsletters, applications, users, tickets, quotes, emergencies] = await Promise.all([
    prisma.contactSubmission.count(),
    prisma.consultationRequest.count(),
    prisma.newsletterSubscriber.count(),
    prisma.careerApplication.count(),
    prisma.user.count(),
    prisma.supportTicket.count(),
    prisma.quoteRequest.count(),
    prisma.emergencyReport.count(),
  ]);
  return { contacts, consultations, newsletters, applications, users, tickets, quotes, emergencies };
}

async function getRecentActivity() {
  const [recentContacts, recentConsultations, recentQuotes] = await Promise.all([
    prisma.contactSubmission.findMany({ take: 3, orderBy: { createdAt: "desc" }, select: { name: true, subject: true, createdAt: true } }),
    prisma.consultationRequest.findMany({ take: 3, orderBy: { createdAt: "desc" }, select: { name: true, serviceType: true, createdAt: true } }),
    prisma.quoteRequest.findMany({ take: 3, orderBy: { createdAt: "desc" }, select: { name: true, service: true, createdAt: true } }),
  ]);
  const items = [
    ...recentContacts.map(c => ({ type: "Contact", name: c.name, detail: c.subject, date: c.createdAt })),
    ...recentConsultations.map(c => ({ type: "Consultation", name: c.name, detail: c.serviceType, date: c.createdAt })),
    ...recentQuotes.map(c => ({ type: "Quote", name: c.name, detail: c.service, date: c.createdAt })),
  ].sort((a, b) => b.date.getTime() - a.date.getTime()).slice(0, 8);
  return items;
}

export default async function AdminDashboard() {
  const stats = await getStats();
  const activity = await getRecentActivity();

  const cards = [
    { label: "Contact Messages", value: stats.contacts, icon: "MessageSquare", href: "/admin/contacts", color: "bg-amber-500" },
    { label: "Consultations", value: stats.consultations, icon: "Calendar", href: "/admin/consultations", color: "bg-emerald-500" },
    { label: "Quote Requests", value: stats.quotes, icon: "FileText", href: "/admin/quotes", color: "bg-blue-500" },
    { label: "Emergencies", value: stats.emergencies, icon: "AlertTriangle", href: "/admin/emergencies", color: "bg-red-500" },
    { label: "Newsletter Subs", value: stats.newsletters, icon: "Mail", href: "/admin/newsletter", color: "bg-cyan-500" },
    { label: "Applications", value: stats.applications, icon: "Briefcase", href: "/admin/applications", color: "bg-rose-500" },
    { label: "Users", value: stats.users, icon: "Users", href: "/admin/users", color: "bg-indigo-500" },
    { label: "Support Tickets", value: stats.tickets, icon: "Ticket", href: "/admin/tickets", color: "bg-purple-500" },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-navy-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Overview of your NIFTECH platform</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((stat) => {
          const Icon = iconMap[stat.icon] || FileText;
          return (
            <Link key={stat.label} href={stat.href}>
              <div className="bg-white rounded-xl border border-gray-100 p-5 hover:shadow-md hover:border-gray-200 transition-all group">
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-gray-500 transition-colors" />
                </div>
                <p className="text-2xl font-bold text-navy-900">{stat.value}</p>
                <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mt-8 grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-navy-900 mb-4">Recent Activity</h2>
          {activity.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-8">No activity yet. Submissions will appear here.</p>
          ) : (
            <div className="space-y-3">
              {activity.map((item, i) => (
                <div key={i} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                    item.type === "Contact" ? "bg-amber-500" : item.type === "Consultation" ? "bg-emerald-500" : "bg-blue-500"
                  }`}>
                    {item.type[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-navy-900 truncate">{item.name} — {item.detail}</p>
                    <p className="text-xs text-gray-400">{item.type} · {item.date.toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-navy-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "New Blog Post", href: "/admin/blog/new", icon: "FileText" },
              { label: "View Tickets", href: "/admin/tickets", icon: "Ticket" },
              { label: "Manage Users", href: "/admin/users", icon: "Users" },
              { label: "Newsletter", href: "/admin/newsletter", icon: "Mail" },
            ].map((action) => {
              const AIcon = iconMap[action.icon] || FileText;
              return (
                <Link
                  key={action.href}
                  href={action.href}
                  className="flex items-center gap-2 p-3 rounded-lg border border-gray-100 hover:border-cyber-200 hover:bg-cyber-50/50 transition-all text-sm font-medium text-navy-900"
                >
                  <AIcon className="w-4 h-4 text-cyber-600" />
                  {action.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
