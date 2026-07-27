"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { GlobalSearch } from "@/components/admin/global-search";
import {
  Shield,
  LayoutDashboard,
  FileText,
  Calendar,
  Ticket,
  Mail,
  Briefcase,
  MessageSquare,
  Users,
  Menu,
  X,
  LogOut,
  ChevronRight,
  Home,
  AlertTriangle,
  ClipboardList,
  Building2,
  BarChart3,
  Building,
  Laptop,
  Kanban,
  FileBarChart,
  ShieldCheck,
  Settings,
} from "lucide-react";

const sidebarLinks = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Executive Dashboard", href: "/admin/executive", icon: BarChart3 },
  { label: "Departments", href: "/admin/departments", icon: Building },
  { label: "Projects", href: "/admin/projects", icon: Kanban },
  { label: "Company Assets", href: "/admin/assets", icon: Laptop },
  { label: "Blog Posts", href: "/admin/blog", icon: FileText },
  { label: "CRM", href: "/admin/crm", icon: Building2 },
  { label: "Consultations", href: "/admin/consultations", icon: Calendar },
  { label: "Contact Messages", href: "/admin/contacts", icon: MessageSquare },
  { label: "Quote Requests", href: "/admin/quotes", icon: ClipboardList },
  { label: "Emergencies", href: "/admin/emergencies", icon: AlertTriangle },
  { label: "Support Tickets", href: "/admin/tickets", icon: Ticket },
  { label: "Newsletter", href: "/admin/newsletter", icon: Mail },
  { label: "Applications", href: "/admin/applications", icon: Briefcase },
  { label: "Users", href: "/admin/users", icon: Users },
  { label: "Reports", href: "/admin/reports", icon: FileBarChart },
  { label: "Role Management", href: "/admin/roles", icon: ShieldCheck },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 h-14 bg-navy-900 flex items-center justify-between px-4">
        <Link href="/admin" className="flex items-center gap-2">
          <Shield className="w-6 h-6 text-cyber-400" />
          <span className="text-sm font-bold text-white">NIFTECH Admin</span>
        </Link>
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-white p-1">
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 h-full w-64 bg-navy-900 text-white transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center gap-3 px-6 h-16 border-b border-white/10">
          <Shield className="w-7 h-7 text-cyber-400" />
          <div>
            <p className="text-sm font-bold">NIFTECH</p>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider">Admin Panel</p>
          </div>
        </div>

        <nav className="px-3 py-4 space-y-1 overflow-y-auto h-[calc(100vh-8rem)]">
          {sidebarLinks.map((link) => {
            const isActive = pathname === link.href || (link.href !== "/admin" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? "bg-cyber-500/20 text-cyber-400"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <link.icon className="w-4 h-4 shrink-0" />
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 px-3 py-4 border-t border-white/10">
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-all mb-1"
          >
            <Home className="w-4 h-4" /> View Website
          </Link>
          <button
            onClick={() => signOut({ callbackUrl: "/auth/login" })}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
          {session?.user && (
            <div className="mt-3 px-3">
              <p className="text-xs font-medium text-white truncate">{session.user.name}</p>
              <p className="text-[10px] text-gray-500 truncate">{session.user.email}</p>
              <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-cyber-500/20 text-cyber-400">
                {(session.user as any).role || "USER"}
              </span>
            </div>
          )}
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main */}
      <main className="lg:ml-64 pt-14 lg:pt-0 min-h-screen">
        <div className="hidden lg:flex items-center justify-end px-8 py-3 border-b border-gray-100 bg-white">
          <GlobalSearch />
        </div>
        <div className="p-4 md:p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
}
