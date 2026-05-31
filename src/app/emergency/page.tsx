"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Phone, MessageSquare, Mail, Clock, Shield, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { emergencyCategories } from "@/data/emergency";
import { getIcon } from "@/components/ui/icon-map";
import { FormStatus, SubmitButton, type FormState } from "@/components/ui/form-status";

export default function EmergencyPage() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [selectedCategory, setSelectedCategory] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormState("loading");
    try {
      const formData = new FormData(e.currentTarget);
      const res = await fetch("/api/emergency", {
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
      {/* Hero — Urgent Tone */}
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-red-900 via-red-800 to-navy-900 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/20 backdrop-blur-sm border border-red-400/30 text-sm text-red-200 mb-6">
              <AlertTriangle className="w-4 h-4" /> Emergency Response
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              Security Incident?{" "}
              <span className="text-red-300">We&apos;re Here to Help.</span>
            </h1>
            <p className="mt-6 text-lg text-red-100/80 max-w-2xl">
              If your organization is facing an active security incident, suspected breach, or critical IT emergency, reach out immediately. Our incident response team is ready to assist.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <a href="tel:+23276646665">
                <Button variant="destructive" size="xl" className="bg-red-600 hover:bg-red-700 shadow-lg shadow-red-900/50">
                  <Phone className="mr-2 w-5 h-5" /> Call Now: +232 76 646 665
                </Button>
              </a>
              <a href="https://wa.me/23276646665" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="xl" className="border-white/30 text-white hover:bg-white/10">
                  <MessageSquare className="mr-2 w-5 h-5" /> WhatsApp
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Emergency Categories */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-10">
            <h2 className="text-2xl lg:text-3xl font-bold text-navy-900 mb-3">What Are You Experiencing?</h2>
            <p className="text-gray-600">Select the category that best describes your situation:</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {emergencyCategories.map((cat) => {
              const CIcon = getIcon(cat.icon);
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`p-5 rounded-xl border text-left transition-all ${
                    selectedCategory === cat.id
                      ? "border-red-300 bg-red-50 ring-2 ring-red-200"
                      : "border-gray-200 hover:border-gray-300 bg-white"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                      cat.severity === "critical" ? "bg-red-100" : cat.severity === "high" ? "bg-orange-100" : "bg-yellow-100"
                    }`}>
                      <CIcon className={`w-5 h-5 ${
                        cat.severity === "critical" ? "text-red-600" : cat.severity === "high" ? "text-orange-600" : "text-yellow-600"
                      }`} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-navy-900">{cat.title}</h3>
                      <p className="text-xs text-gray-500 mt-1">{cat.description}</p>
                      <span className={`inline-block mt-2 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                        cat.severity === "critical" ? "bg-red-100 text-red-700" :
                        cat.severity === "high" ? "bg-orange-100 text-orange-700" :
                        "bg-yellow-100 text-yellow-700"
                      }`}>
                        {cat.severity}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Emergency Form */}
          <div className="max-w-2xl mx-auto">
            <div className="rounded-2xl border-2 border-red-200 bg-red-50/30 p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-6">
                <AlertTriangle className="w-6 h-6 text-red-600" />
                <h3 className="text-lg font-bold text-navy-900">Report an Incident</h3>
              </div>

              {formState === "success" ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-8">
                  <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-navy-900 mb-2">Report Received</h3>
                  <p className="text-gray-600 mb-2">Our incident response team has been notified and will contact you as soon as possible.</p>
                  <p className="text-sm text-gray-500">For immediate assistance, call <strong>+232 76 646 665</strong></p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <FormStatus state={formState} />
                  <input type="hidden" name="category" value={selectedCategory} />
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="emergency-name" className="block text-sm font-medium text-navy-900 mb-1.5">Your Name *</label>
                      <input id="emergency-name" name="name" required className="input-field" placeholder="Full name" />
                    </div>
                    <div>
                      <label htmlFor="emergency-org" className="block text-sm font-medium text-navy-900 mb-1.5">Organization *</label>
                      <input id="emergency-org" name="organization" required className="input-field" placeholder="Organization name" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="emergency-email" className="block text-sm font-medium text-navy-900 mb-1.5">Email *</label>
                      <input id="emergency-email" name="email" type="email" required className="input-field" placeholder="you@organization.com" />
                    </div>
                    <div>
                      <label htmlFor="emergency-phone" className="block text-sm font-medium text-navy-900 mb-1.5">Phone *</label>
                      <input id="emergency-phone" name="phone" required className="input-field" placeholder="+232 76 XXX XXX" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="emergency-description" className="block text-sm font-medium text-navy-900 mb-1.5">Describe the Incident *</label>
                    <textarea id="emergency-description" name="description" required rows={5} className="input-field resize-none" placeholder="Describe what happened, when it started, what systems are affected, and any actions you have already taken..." />
                  </div>
                  <SubmitButton state={formState} className="w-full bg-red-600 hover:bg-red-700">
                    <Send className="mr-2 w-4 h-4" /> Submit Emergency Report
                  </SubmitButton>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Response Promise */}
      <section className="py-16 bg-navy-950">
        <div className="max-w-5xl mx-auto container-padding">
          <div className="grid sm:grid-cols-3 gap-8 text-center">
            <div>
              <Clock className="w-8 h-8 text-cyber-400 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-white mb-1">Rapid Response</h3>
              <p className="text-sm text-gray-400">We aim to acknowledge emergency reports within 1 hour during business hours.</p>
            </div>
            <div>
              <Shield className="w-8 h-8 text-cyber-400 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-white mb-1">Confidential Handling</h3>
              <p className="text-sm text-gray-400">All incident reports are treated with strict confidentiality and professionalism.</p>
            </div>
            <div>
              <Mail className="w-8 h-8 text-cyber-400 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-white mb-1">Direct Contact</h3>
              <p className="text-sm text-gray-400">Email alhassankoroma54@gmail.com or call +232 76 646 665 for immediate help.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
