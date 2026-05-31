"use client";

import Link from "next/link";
import { ArrowRight, Phone, Shield, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CTAStripProps {
  variant?: "consultation" | "emergency" | "health-check" | "default";
}

export function CTAStrip({ variant = "default" }: CTAStripProps) {
  if (variant === "emergency") {
    return (
      <section className="py-6 bg-gradient-to-r from-red-600 to-red-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-white">
            <Phone className="w-5 h-5" />
            <span className="text-sm font-semibold">Security Incident? Get immediate help:</span>
            <a href="tel:+23276646665" className="font-bold underline">+232 76 646 665</a>
          </div>
          <Link href="/emergency">
            <Button variant="outline" size="sm" className="border-white/40 text-white hover:bg-white/10 text-xs">
              Report Incident <ArrowRight className="ml-1 w-3.5 h-3.5" />
            </Button>
          </Link>
        </div>
      </section>
    );
  }

  if (variant === "health-check") {
    return (
      <section className="py-10 bg-gradient-to-r from-cyber-600 to-blue-700">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-white">
            <Activity className="w-8 h-8 shrink-0" />
            <div>
              <h3 className="text-lg font-bold">Free Cyber Health Check</h3>
              <p className="text-sm text-white/80">Assess your organization&apos;s security readiness in 5 minutes.</p>
            </div>
          </div>
          <Link href="/cyber-health-check">
            <Button variant="primary" size="lg" className="bg-white text-navy-900 hover:bg-gray-100 shadow-lg">
              Start Assessment <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    );
  }

  if (variant === "consultation") {
    return (
      <section className="py-10 bg-gradient-to-r from-navy-900 to-navy-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-white">
            <Shield className="w-8 h-8 text-cyber-400 shrink-0" />
            <div>
              <h3 className="text-lg font-bold">Ready to Secure Your Organization?</h3>
              <p className="text-sm text-gray-300">Book a free consultation with our security professionals.</p>
            </div>
          </div>
          <Link href="/consultation">
            <Button variant="primary" size="lg">
              Book Free Consultation <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="py-10 bg-gradient-to-r from-navy-900 to-navy-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-white">
          <h3 className="text-lg font-bold">Protect Your Organization Today</h3>
          <p className="text-sm text-gray-300">Talk to our team about how NIFTECH can secure your digital operations.</p>
        </div>
        <div className="flex gap-3">
          <Link href="/consultation">
            <Button variant="primary" size="lg">Get Started <ArrowRight className="ml-2 w-4 h-4" /></Button>
          </Link>
          <Link href="/solutions">
            <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10">
              View Solutions
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
