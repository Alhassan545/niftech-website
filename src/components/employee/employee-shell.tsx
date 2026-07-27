"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import {
  Shield,
  LayoutDashboard,
  Clock,
  CalendarOff,
  CalendarCheck,
  Megaphone,
  Star,
  User,
  Menu,
  X,
  LogOut,
  Home,
} from "lucide-react";

const sidebarLinks = [
  { label: "Dashboard", href: "/employee", icon: LayoutDashboard },
  { label: "Timesheets", href: "/employee/timesheets", icon: Clock },
  { label: "Leave Requests", href: "/employee/leave", icon: CalendarOff },
  { label: "Attendance", href: "/employee/attendance", icon: CalendarCheck },
  { label: "Announcements", href: "/employee/announcements", icon: Megaphone },
  { label: "Performance", href: "/employee/performance", icon: Star },
  { label: "Profile", href: "/employee/profile", icon: User },
];

export function EmployeeShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 h-14 bg-white border-b border-gray-100 flex items-center justify-between px-4">
        <Link href="/employee" className="flex items-center gap-2">
          <Shield className="w-6 h-6 text-cyber-600" />
          <span className="text-sm font-bold text-navy-900">Employee Portal</span>
        </Link>
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-navy-900 p-1">
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 h-full w-64 bg-white border-r border-gray-100 transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center gap-3 px-6 h-16 border-b border-gray-100">
          <Shield className="w-7 h-7 text-cyber-600" />
          <div>
            <p className="text-sm font-bold text-navy-900">NIFTECH</p>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider">Employee Portal</p>
          </div>
        </div>

        <nav className="px-3 py-4 space-y-1 overflow-y-auto h-[calc(100vh-8rem)]">
          {sidebarLinks.map((link) => {
            const isActive = pathname === link.href || (link.href !== "/employee" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? "bg-cyber-50 text-cyber-700"
                    : "text-gray-600 hover:text-navy-900 hover:bg-gray-50"
                }`}
              >
                <link.icon className="w-4 h-4 shrink-0" />
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 px-3 py-4 border-t border-gray-100">
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-500 hover:text-navy-900 hover:bg-gray-50 transition-all mb-1"
          >
            <Home className="w-4 h-4" /> Back to Website
          </Link>
          <button
            onClick={() => signOut({ callbackUrl: "/auth/login" })}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-500 hover:text-red-600 hover:bg-red-50 transition-all"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
          {session?.user && (
            <div className="mt-3 px-3">
              <p className="text-xs font-medium text-navy-900 truncate">{session.user.name}</p>
              <p className="text-[10px] text-gray-400 truncate">{session.user.email}</p>
            </div>
          )}
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-30 bg-black/30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main */}
      <main className="lg:ml-64 pt-14 lg:pt-0 min-h-screen">
        <div className="p-4 md:p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
}
