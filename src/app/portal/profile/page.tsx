"use client";

import { useSession } from "next-auth/react";
import { User, Mail, Building2, Phone, Shield } from "lucide-react";

export default function PortalProfilePage() {
  const { data: session } = useSession();

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-navy-900">Profile</h1>
        <p className="text-sm text-gray-500 mt-1">Manage your account information</p>
      </div>

      <div className="max-w-2xl space-y-6">
        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-navy-600 to-cyber-600 flex items-center justify-center">
              <span className="text-2xl font-bold text-white">
                {session?.user?.name?.charAt(0) || "U"}
              </span>
            </div>
            <div>
              <h2 className="text-lg font-bold text-navy-900">{session?.user?.name || "User"}</h2>
              <p className="text-sm text-gray-500">{session?.user?.email}</p>
              <span className="inline-flex items-center gap-1 mt-1 text-xs font-medium text-cyber-600 bg-cyber-50 px-2 py-0.5 rounded-full">
                <Shield className="w-3 h-3" />
                {(session?.user as { role?: string })?.role || "Client"}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Full Name</label>
              <input defaultValue={session?.user?.name || ""} className="input-field" disabled />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Email</label>
              <input defaultValue={session?.user?.email || ""} type="email" className="input-field" disabled />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-navy-900 mb-1.5">Company</label>
                <input className="input-field" placeholder="Not set" disabled />
              </div>
              <div>
                <label className="block text-sm font-medium text-navy-900 mb-1.5">Phone</label>
                <input className="input-field" placeholder="Not set" disabled />
              </div>
            </div>
          </div>

          <p className="text-xs text-gray-400 mt-6">
            Profile editing will be available once the database is connected. Contact support to update your details.
          </p>
        </div>
      </div>
    </div>
  );
}
