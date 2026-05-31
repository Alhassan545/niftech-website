"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Briefcase, ArrowRight, MapPin, Clock, CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { FormStatus, SubmitButton, type FormState } from "@/components/ui/form-status";

const openPositions = [
  { title: "Cybersecurity Analyst", type: "Full-time", location: "Freetown, SL", department: "Security Operations" },
  { title: "Network Security Engineer", type: "Full-time", location: "Freetown, SL", department: "Engineering" },
  { title: "IT Support Specialist", type: "Full-time", location: "Freetown, SL", department: "IT Services" },
  { title: "Junior Penetration Tester", type: "Full-time / Internship", location: "Freetown, SL", department: "Offensive Security" },
  { title: "Training Coordinator", type: "Contract", location: "Remote / Freetown", department: "Academy" },
];

const benefits = [
  "Competitive compensation and growth opportunities",
  "Hands-on experience with real-world cybersecurity challenges",
  "Professional development and certification support",
  "Collaborative and innovative work environment",
  "Mentorship from industry experts",
  "Opportunity to make a real impact across Africa",
];

export default function CareersPage() {
  const [formState, setFormState] = useState<FormState>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormState("loading");
    const formData = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/careers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData)),
      });
      if (!res.ok) throw new Error("Failed");
      setFormState("success");
    } catch {
      setFormState("error");
    }
  }

  return (
    <>
      <section className="relative pt-32 pb-20 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-cyber-300 mb-6">
              <Briefcase className="w-4 h-4" /> Careers at NIFTECH
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              Join the <span className="gradient-text">Frontline</span> of Cyber Defense
            </h1>
            <p className="mt-6 text-lg text-gray-300 max-w-2xl">
              Build your career at NIFTECH, where passion for technology meets purpose. Help us secure Africa&apos;s digital future.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeading label="Open Positions" title="Current Opportunities" description="Explore our open roles and find where you fit." centered />
          <div className="space-y-4 max-w-4xl mx-auto">
            {openPositions.map((pos, i) => (
              <motion.div key={pos.title} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-5 rounded-xl border border-gray-100 hover:border-cyber-200 hover:shadow-md transition-all">
                  <div>
                    <h3 className="font-bold text-navy-900">{pos.title}</h3>
                    <div className="flex flex-wrap gap-3 mt-1 text-xs text-gray-500">
                      <span className="flex items-center gap-1"><Briefcase className="w-3.5 h-3.5" />{pos.department}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{pos.location}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{pos.type}</span>
                    </div>
                  </div>
                  <a href="#apply" className="mt-3 sm:mt-0"><Button variant="outline" size="sm">Apply <ArrowRight className="ml-1 w-3.5 h-3.5" /></Button></a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeading label="Why NIFTECH" title="Why Work With Us" centered />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {benefits.map((b, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="flex items-start gap-3 p-4 rounded-xl bg-white border border-gray-100">
                <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                <span className="text-sm text-gray-700">{b}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="apply" className="section-padding bg-white">
        <div className="max-w-2xl mx-auto container-padding">
          <SectionHeading label="Apply" title="Submit Your Application" centered />
          {formState === "success" ? (
            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="p-8 rounded-2xl bg-green-50 border border-green-200 text-center">
              <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-navy-900 mb-2">Application Received</h3>
              <p className="text-gray-600 mb-6">Thank you for your interest in NIFTECH. We&apos;ll review your application and get back to you soon.</p>
              <Button variant="outline" onClick={() => setFormState("idle")}>Submit Another Application</Button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <FormStatus state={formState} successMessage="Application submitted!" />
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="careers-name" className="block text-sm font-medium text-navy-900 mb-2">Full Name *</label>
                  <input id="careers-name" name="name" required className="input-field" placeholder="Your full name" />
                </div>
                <div>
                  <label htmlFor="careers-email" className="block text-sm font-medium text-navy-900 mb-2">Email *</label>
                  <input id="careers-email" name="email" type="email" required className="input-field" placeholder="you@email.com" />
                </div>
              </div>
              <div>
                <label htmlFor="careers-position" className="block text-sm font-medium text-navy-900 mb-2">Position *</label>
                <select id="careers-position" name="position" required className="input-field bg-white">
                  <option value="">Select a position</option>
                  {openPositions.map((p) => (<option key={p.title} value={p.title}>{p.title}</option>))}
                  <option value="General Application">General Application</option>
                </select>
              </div>
              <div>
                <label htmlFor="careers-cover" className="block text-sm font-medium text-navy-900 mb-2">Cover Letter / Message</label>
                <textarea id="careers-cover" name="coverLetter" rows={5} className="input-field resize-none" placeholder="Tell us about yourself and why you'd be a great fit..." />
              </div>
              <SubmitButton state={formState}>Submit Application <Send className="ml-2 w-4 h-4" /></SubmitButton>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
