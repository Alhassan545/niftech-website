import Link from "next/link";
import { Shield, ArrowLeft, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center gradient-bg-hero relative overflow-hidden">
      <div className="absolute inset-0 grid-bg" />
      <div className="relative max-w-lg mx-auto px-6 text-center">
        <div className="w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center mx-auto mb-8">
          <Shield className="w-10 h-10 text-cyber-400" />
        </div>
        <p className="text-8xl font-bold text-white/10 mb-4 select-none">404</p>
        <h1 className="text-3xl font-bold text-white mb-3">
          Page Not Found
        </h1>
        <p className="text-gray-400 text-sm leading-relaxed mb-8">
          The page you are looking for does not exist or has been moved.
          It might have been secured behind our firewall.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href="/">
            <Button variant="primary" size="lg">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          <Link href="/services">
            <Button variant="outlineLight" size="lg">
              <Search className="w-4 h-4 mr-2" />
              Browse Services
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
