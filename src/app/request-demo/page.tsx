"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Monitor,
  ArrowRight,
  CheckCircle2,
  Play,
  Users,
  Calendar,
  Shield,
  MessageSquare,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { demos } from "@/data/demos";

const industries = [
  "Government",
  "Education",
  "Healthcare",
  "Banking & Finance",
  "NGO / Non-Profit",
  "SME / Startup",
  "Telecommunications",
  "Manufacturing",
  "Retail / E-commerce",
  "Other",
];

const userCounts = ["1–10", "11–50", "51–200", "201–500", "500+"];

export default function RequestDemoPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const form = new FormData(e.currentTarget);
    const data = Object.fromEntries(form.entries());
    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone,
          company: data.organization,
          serviceType: `Demo Request: ${data.solution}`,
          preferredDate: data.preferredDate,
          message: `Industry: ${data.industry}\nUsers: ${data.users}\nPreferred Time: ${data.preferredTime}\n\n${data.message}`,
        }),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <section className="relative pt-32 pb-20 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
            <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-green-400" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Demo Request Received!</h1>
            <p className="text-gray-300 text-lg mb-8">
              We&apos;ll prepare a personalized demo and reach out within 24 hours to confirm your session.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/demo-center"><Button variant="primary" size="lg">Browse Live Demos <ArrowRight className="ml-2 w-4 h-4" /></Button></Link>
              <Link href="/"><Button variant="outlineLight" size="lg">Back to Home</Button></Link>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-cyber-300 mb-6">
              <Play className="w-4 h-4" /> Request a Demo
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              See Our Solutions <span className="gradient-text">In Action</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300 max-w-2xl">
              Request a personalized, live walkthrough of any NIFTECH solution. Our team will demonstrate exactly how it works for your organization.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form + Sidebar */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-navy-900">Demo Request Details</h2>
                <p className="text-sm text-gray-500 mt-1">Tell us what you&apos;d like to see and we&apos;ll prepare a personalized walkthrough.</p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-gray-400 mb-4">Your Information</h3>
                  <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-navy-900 mb-1.5">Full Name *</label>
                    <input id="name" name="name" type="text" required className="input-field" placeholder="Your full name" />
                  </div>
                  <div>
                    <label htmlFor="organization" className="block text-sm font-semibold text-navy-900 mb-1.5">Organization *</label>
                    <input id="organization" name="organization" type="text" required className="input-field" placeholder="Company / organization name" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-navy-900 mb-1.5">Email Address *</label>
                    <input id="email" name="email" type="email" required className="input-field" placeholder="you@organization.com" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-navy-900 mb-1.5">Phone / WhatsApp</label>
                    <input id="phone" name="phone" type="tel" className="input-field" placeholder="+232 XX XXX XXX" />
                  </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-gray-400 mb-4">Solution & Industry</h3>
                  <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="solution" className="block text-sm font-semibold text-navy-900 mb-1.5">Solution Interested In *</label>
                    <select id="solution" name="solution" required className="input-field">
                      <option value="">Select a solution</option>
                      {demos.map((d) => <option key={d.slug} value={d.name}>{d.name}</option>)}
                      <option value="Custom Solution">Custom Solution</option>
                      <option value="Not sure yet">Not sure yet</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="industry" className="block text-sm font-semibold text-navy-900 mb-1.5">Industry *</label>
                    <select id="industry" name="industry" required className="input-field">
                      <option value="">Select industry</option>
                      {industries.map((ind) => <option key={ind} value={ind}>{ind}</option>)}
                    </select>
                  </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-gray-400 mb-4">Scheduling</h3>
                  <div className="grid sm:grid-cols-3 gap-5">
                  <div>
                    <label htmlFor="users" className="block text-sm font-semibold text-navy-900 mb-1.5">Number of Users</label>
                    <select id="users" name="users" className="input-field">
                      <option value="">Select</option>
                      {userCounts.map((u) => <option key={u} value={u}>{u}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="preferredDate" className="block text-sm font-semibold text-navy-900 mb-1.5">Preferred Date</label>
                    <input id="preferredDate" name="preferredDate" type="date" className="input-field" />
                  </div>
                  <div>
                    <label htmlFor="preferredTime" className="block text-sm font-semibold text-navy-900 mb-1.5">Preferred Time</label>
                    <select id="preferredTime" name="preferredTime" className="input-field">
                      <option value="">Select time</option>
                      <option value="Morning (9am-12pm)">Morning (9am–12pm)</option>
                      <option value="Afternoon (12pm-3pm)">Afternoon (12pm–3pm)</option>
                      <option value="Evening (3pm-6pm)">Evening (3pm–6pm)</option>
                    </select>
                  </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-navy-900 mb-1.5">Additional Details</label>
                  <textarea id="message" name="message" rows={4} className="input-field" placeholder="Any specific features you'd like to see, or questions for the demo..." />
                </div>

                {status === "error" && (
                  <div className="p-4 rounded-xl bg-red-50 border border-red-100 text-sm text-red-700">
                    Something went wrong. Please try again or reach out directly.
                  </div>
                )}

                <div className="pt-2">
                  <Button type="submit" variant="primary" size="xl" disabled={status === "loading"} className="w-full sm:w-auto">
                    {status === "loading" ? (
                      <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" /> Submitting...</>
                    ) : (
                      <>Request My Demo <ArrowRight className="ml-2 w-5 h-5" /></>
                    )}
                  </Button>
                  <p className="text-xs text-gray-400 mt-3">Personalized demo · No obligation · Response within 24 hours</p>
                </div>
              </form>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              <div className="p-6 rounded-2xl bg-navy-50 border border-navy-100">
                <Monitor className="w-8 h-8 text-cyber-600 mb-3" />
                <h3 className="text-lg font-bold text-navy-900 mb-3">Available Demos</h3>
                <ul className="space-y-2">
                  {demos.slice(0, 6).map((d) => (
                    <li key={d.slug}>
                      <Link href={`/demo-center/${d.slug}`} className="flex items-center gap-2 text-sm text-gray-600 hover:text-cyber-600 transition-colors">
                        <Play className="w-3 h-3 shrink-0" /> {d.name}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/demo-center" className="text-sm font-semibold text-cyber-600 hover:text-cyber-700">
                      View all {demos.length} demos →
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="p-6 rounded-2xl bg-gradient-to-br from-navy-900 to-navy-800 text-white">
                <Shield className="w-8 h-8 text-cyber-400 mb-3" />
                <h3 className="text-lg font-bold mb-2">Need Help Choosing?</h3>
                <p className="text-sm text-gray-300 mb-4">Not sure which solution fits your needs? Talk to our team for a recommendation.</p>
                <div className="space-y-2">
                  <a href="tel:+23276646665" className="flex items-center gap-2 text-sm text-cyber-300 hover:text-white transition-colors">
                    <Phone className="w-4 h-4" /> +232 76 646 665
                  </a>
                  <a href="https://wa.me/23276646665?text=Hello%20NIFTECH%2C%20I%20would%20like%20to%20request%20a%20demo." target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-cyber-300 hover:text-white transition-colors">
                    <MessageSquare className="w-4 h-4" /> WhatsApp Us
                  </a>
                </div>
              </div>

              <div className="p-6 rounded-2xl border border-gray-100">
                <h3 className="text-lg font-bold text-navy-900 mb-3">Demo Process</h3>
                <div className="space-y-4">
                  {[
                    { icon: Calendar, label: "Submit your demo request" },
                    { icon: Users, label: "We match you with the right specialist" },
                    { icon: Monitor, label: "Live walkthrough of your solution" },
                    { icon: CheckCircle2, label: "Get a customization proposal" },
                  ].map((s, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-cyber-50 flex items-center justify-center">
                        <s.icon className="w-4 h-4 text-cyber-600" />
                      </div>
                      <span className="text-sm text-gray-700">{s.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
