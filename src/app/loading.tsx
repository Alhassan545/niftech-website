import { Shield } from "lucide-react";

export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white" role="status" aria-label="Loading page">
      <div className="relative">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-navy-600 to-cyber-600 flex items-center justify-center animate-pulse">
          <Shield className="w-8 h-8 text-white" aria-hidden="true" />
        </div>
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-navy-600 to-cyber-600 animate-ping opacity-20" aria-hidden="true" />
      </div>
      <div className="mt-6 flex items-center gap-1.5" aria-hidden="true">
        <div className="w-2 h-2 rounded-full bg-cyber-500 animate-bounce" style={{ animationDelay: "0ms" }} />
        <div className="w-2 h-2 rounded-full bg-cyber-500 animate-bounce" style={{ animationDelay: "150ms" }} />
        <div className="w-2 h-2 rounded-full bg-cyber-500 animate-bounce" style={{ animationDelay: "300ms" }} />
      </div>
      <p className="mt-4 text-sm text-gray-400 font-medium">Loading...</p>
    </div>
  );
}
