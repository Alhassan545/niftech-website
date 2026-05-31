"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Menu, X, Home, ArrowLeft, ArrowRight, Bell, Search,
  ChevronDown, Info, MessageSquare, Monitor
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getIcon } from "@/components/ui/icon-map";

interface SidebarItem {
  label: string;
  icon: string;
  count?: number;
}

interface DemoShellProps {
  name: string;
  color: string;
  icon: string;
  sidebarItems: SidebarItem[];
  activeItem: string;
  onItemChange: (label: string) => void;
  children: ReactNode;
}

export function DemoShell({
  name,
  color,
  icon,
  sidebarItems,
  activeItem,
  onItemChange,
  children,
}: DemoShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const AppIcon = getIcon(icon);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Demo Banner */}
      <div className="bg-navy-900 text-white">
        <div className="max-w-[1920px] mx-auto px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs">
            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/10 border border-white/10">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              <span className="font-medium text-[11px]">Demo Mode</span>
            </div>
            <span className="hidden sm:inline text-gray-400">Interactive preview · Sample data only</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/demo-center" className="text-[11px] text-gray-400 hover:text-white flex items-center gap-1 transition-colors">
              <ArrowLeft className="w-3 h-3" /> All Demos
            </Link>
            <Link href="/request-demo" className="text-[11px] font-semibold px-3 py-1 rounded-md bg-cyber-500/20 text-cyber-300 hover:bg-cyber-500/30 transition-colors border border-cyber-500/20">
              Request Full Version
            </Link>
          </div>
        </div>
      </div>

      {/* App Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="flex items-center justify-between px-4 h-14">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-1.5 rounded-lg hover:bg-gray-100">
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="flex items-center gap-2.5">
              <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center shadow-sm`}>
                <AppIcon className="w-4 h-4 text-white" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-navy-900">NIFTECH {name}</span>
                <span className="hidden sm:inline px-1.5 py-0.5 rounded text-[10px] font-medium bg-gray-100 text-gray-400">Preview</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-50 border border-gray-100 text-gray-400 text-sm w-48">
              <Search className="w-3.5 h-3.5" />
              <span className="text-xs">Search...</span>
            </div>
            <button className="relative p-2 rounded-lg hover:bg-gray-50 transition-colors">
              <Bell className="w-4 h-4 text-gray-400" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
            </button>
            <div className="flex items-center gap-2 pl-3 border-l border-gray-100 ml-1">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-navy-600 to-navy-800 flex items-center justify-center text-white text-[11px] font-bold">
                A
              </div>
              <span className="hidden sm:block text-xs text-gray-600 font-medium">Admin</span>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`fixed lg:sticky top-14 left-0 z-30 h-[calc(100vh-3.5rem)] w-60 bg-white border-r border-gray-200 overflow-y-auto transition-transform lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
          <nav className="p-3 space-y-0.5">
            {sidebarItems.map((item) => {
              const SIcon = getIcon(item.icon);
              const isActive = activeItem === item.label;
              return (
                <button
                  key={item.label}
                  onClick={() => { onItemChange(item.label); setSidebarOpen(false); }}
                  className={`relative w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${
                    isActive
                      ? "bg-navy-50 text-navy-900 font-semibold"
                      : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
                  }`}
                >
                  {isActive && <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r-full bg-cyber-500" />}
                  <SIcon className={`w-4 h-4 shrink-0 ${isActive ? "text-cyber-600" : "text-gray-400"}`} />
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.count !== undefined && (
                    <span className={`text-[11px] tabular-nums px-1.5 py-0.5 rounded-full ${isActive ? "bg-cyber-100 text-cyber-700" : "bg-gray-100 text-gray-500"}`}>
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
          <div className="p-3 mt-4 border-t border-gray-100">
            <Link href="/request-demo" className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-cyber-600 hover:bg-cyber-50 transition-colors font-medium">
              <MessageSquare className="w-4 h-4" />
              Request Full Version
            </Link>
            <Link href="/demo-center" className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-gray-500 hover:bg-gray-50 transition-colors">
              <Monitor className="w-4 h-4" />
              Back to Demo Center
            </Link>
          </div>
        </aside>

        {/* Backdrop */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-20 bg-black/30 lg:hidden" onClick={() => setSidebarOpen(false)} />
        )}

        {/* Main Content */}
        <main className="flex-1 min-h-[calc(100vh-3.5rem)] p-4 lg:p-6 overflow-x-hidden">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} key={activeItem}>
            {children}
          </motion.div>

          {/* Bottom CTA */}
          <div className="mt-12 mb-4 rounded-2xl bg-gradient-to-r from-navy-900 to-navy-800 border border-white/10 p-6 lg:p-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-white">Want the full NIFTECH {name} system?</h3>
                <p className="text-sm text-gray-400 mt-1">Get a fully customized, production-ready version deployed for your organization.</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <Link href="/request-demo" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyber-500 to-blue-600 text-white text-sm font-semibold hover:from-cyber-600 hover:to-blue-700 transition-all shadow-lg shadow-cyber-500/20">
                  Request Full Version <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/demo-center" className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/10 text-white text-sm font-medium hover:bg-white/5 transition-all">
                  More Demos
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
