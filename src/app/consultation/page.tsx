"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Shield,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Clock,
  Users,
  MessageSquare,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const serviceInterests = [
  "Cybersecurity Assessment",
  "Managed IT Services",
  "Web Development",
  "Custom Software / Systems",
  "Cloud Services",
  "Network & Infrastructure",
  "IT Consulting",
  "Training & Awareness",
  "Digital Transformation",
  "Other",
];

const budgetRanges = [
  "Under $1,000",
  "$1,000 – $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "$50,000+",
  "Not sure yet",
];

const benefits = [
  "Free initial consultation — no obligation",
  "Expert assessment of your current situation",
  "Tailored recommendations for your organization",
  "Clear project roadmap and transparent pricing",
  "Dedicated point of contact throughout",
];

export default function ConsultationPage() {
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
          company: data.company,
          serviceType: data.serviceInterest,
          preferredDate: data.preferredDate,
          message: `Budget: ${data.budget}\nProject Type: ${data.projectType}\nPreferred Time: ${data.preferredTime}\n\n${data.message}`,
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
      <>
        <section className="relative pt-32 pb-20 gradient-bg-hero overflow-hidden">
          <div className="absolute inset-0 grid-bg" />
          <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
              <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-400" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Consultation Request Received!</h1>
              <p className="text-gray-300 text-lg mb-8">
                Thank you for your interest. Our team will review your request and get back to you within 24 hours to schedule your consultation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/"><Button variant="primary" size="lg">Back to Home <ArrowRight className="ml-2 w-4 h-4" /></Button></Link>
                <Link href="/services"><Button variant="outlineLight" size="lg">Browse Services</Button></Link>
              </div>
            </motion.div>
          </div>
        </section>
      </>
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
              <Calendar className="w-4 h-4" /> Book a Consultation
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              Let&apos;s Discuss Your <span className="gradient-text">Security & Technology</span> Needs
            </h1>
            <p className="mt-6 text-lg text-gray-300 max-w-2xl">
              Schedule a free, no-obligation consultation with our experts. We&apos;ll assess your current situation and provide tailored recommendations.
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
                <h2 className="text-2xl font-bold text-navy-900">Consultation Details</h2>
                <p className="text-sm text-gray-500 mt-1">Fill in your details and we&apos;ll get back to you within 24 hours.</p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-gray-400 mb-4">Contact Information</h3>
                  <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-navy-900 mb-1.5">Full Name *</label>
                    <input id="name" name="name" type="text" required className="input-field" placeholder="Your full name" />
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm font-semibold text-navy-900 mb-1.5">Company / Organization</label>
                    <input id="company" name="company" type="text" className="input-field" placeholder="Organization name" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-navy-900 mb-1.5">Email Address *</label>
                    <input id="email" name="email" type="email" required className="input-field" placeholder="you@company.com" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-navy-900 mb-1.5">Phone / WhatsApp *</label>
                    <input id="phone" name="phone" type="tel" required className="input-field" placeholder="+232 XX XXX XXX" />
                  </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-gray-400 mb-4">Project Details</h3>
                  <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="serviceInterest" className="block text-sm font-semibold text-navy-900 mb-1.5">Service Interest *</label>
                    <select id="serviceInterest" name="serviceInterest" required className="input-field">
                      <option value="">Select a service area</option>
                      {serviceInterests.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="projectType" className="block text-sm font-semibold text-navy-900 mb-1.5">Project Type</label>
                    <select id="projectType" name="projectType" className="input-field">
                      <option value="">Select project type</option>
                      <option value="New project">New Project</option>
                      <option value="Existing system upgrade">Existing System Upgrade</option>
                      <option value="Security assessment">Security Assessment</option>
                      <option value="Managed services">Managed Services</option>
                      <option value="Consulting / Advisory">Consulting / Advisory</option>
                    </select>
                  </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-gray-400 mb-4">Scheduling</h3>
                  <div className="grid sm:grid-cols-3 gap-5">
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
                  <div>
                    <label htmlFor="budget" className="block text-sm font-semibold text-navy-900 mb-1.5">Budget Range</label>
                    <select id="budget" name="budget" className="input-field">
                      <option value="">Select budget</option>
                      {budgetRanges.map((b) => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-navy-900 mb-1.5">Tell Us About Your Needs</label>
                  <textarea id="message" name="message" rows={5} className="input-field" placeholder="Describe your project, challenges, or goals..." required />
                </div>

                {status === "error" && (
                  <div className="p-4 rounded-xl bg-red-50 border border-red-100 text-sm text-red-700">
                    Something went wrong. Please try again or contact us directly.
                  </div>
                )}

                <div className="pt-2">
                  <Button type="submit" variant="primary" size="xl" disabled={status === "loading"} className="w-full sm:w-auto">
                    {status === "loading" ? (
                      <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" /> Submitting...</>
                    ) : (
                      <>Book My Consultation <ArrowRight className="ml-2 w-5 h-5" /></>
                    )}
                  </Button>
                  <p className="text-xs text-gray-400 mt-3">Free consultation · No obligation · Response within 24 hours</p>
                </div>
              </form>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-gradient-to-br from-navy-50 to-cyber-50/30 border border-navy-100">
                <h3 className="text-lg font-bold text-navy-900 mb-4">What to Expect</h3>
                <ul className="space-y-3">
                  {benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                      <span className="text-sm text-gray-700">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-2xl bg-gradient-to-br from-navy-900 to-navy-800 text-white">
                <Shield className="w-8 h-8 text-cyber-400 mb-3" />
                <h3 className="text-lg font-bold mb-2">Prefer to Talk Now?</h3>
                <p className="text-sm text-gray-300 mb-4">Reach out directly via phone or WhatsApp for immediate assistance.</p>
                <div className="space-y-2">
                  <a href="tel:+23276646665" className="flex items-center gap-2 text-sm text-cyber-300 hover:text-white transition-colors">
                    <Phone className="w-4 h-4" /> +232 76 646 665
                  </a>
                  <a href="https://wa.me/23276646665?text=Hello%20NIFTECH%2C%20I%20would%20like%20to%20book%20a%20consultation." target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-cyber-300 hover:text-white transition-colors">
                    <MessageSquare className="w-4 h-4" /> WhatsApp Us
                  </a>
                </div>
              </div>

              <div className="p-6 rounded-2xl border border-gray-100">
                <h3 className="text-lg font-bold text-navy-900 mb-3">Process</h3>
                <div className="space-y-4">
                  {[
                    { icon: Calendar, step: "1", label: "Submit your request" },
                    { icon: Clock, step: "2", label: "We respond within 24 hours" },
                    { icon: Users, step: "3", label: "Meet with our experts" },
                    { icon: CheckCircle2, step: "4", label: "Receive tailored proposal" },
                  ].map((s) => (
                    <div key={s.step} className="flex items-center gap-3">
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
