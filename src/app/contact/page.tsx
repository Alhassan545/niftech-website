"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, MessageSquare, Shield, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { FormStatus, SubmitButton, type FormState } from "@/components/ui/form-status";
import { ContactCard } from "@/components/ui/contact-card";

const categories = [
  "Cybersecurity Services",
  "IT Solutions",
  "Training & Academy",
  "Managed IT Services",
  "Consultation Request",
  "Partnership Inquiry",
  "General Inquiry",
];

export default function ContactPage() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormState("loading");
    setErrorMsg("");
    const formData = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData)),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data?.error || "Something went wrong. Please try again or contact us directly.");
        setFormState("error");
        return;
      }
      setFormState("success");
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.");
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
              <MessageSquare className="w-4 h-4" /> Get In Touch
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              Contact <span className="gradient-text">NIFTECH</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300 max-w-2xl">
              Ready to strengthen your cybersecurity posture or optimize your IT infrastructure? Reach out to us for a free initial consultation.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <div className="mb-8">
                <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-cyber-600">Send a Message</span>
                <h2 className="text-2xl lg:text-3xl font-bold text-navy-900 mt-2">How Can We Help?</h2>
                <p className="text-sm text-gray-500 mt-2">Fill out the form and our team will respond within 24 hours.</p>
              </div>

              {formState === "success" ? (
                <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="p-8 rounded-2xl bg-green-50 border border-green-200 text-center">
                  <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-navy-900 mb-2">Message Sent Successfully</h3>
                  <p className="text-gray-600 mb-6">Thank you for contacting NIFTECH. Our team will review your message and respond within 24 hours.</p>
                  <Button variant="outline" onClick={() => setFormState("idle")}>Send Another Message</Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <FormStatus state={formState} errorMessage={errorMsg || undefined} />
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-navy-800 mb-1.5 uppercase tracking-wider">Full Name *</label>
                      <input id="contact-name" name="name" required className="input-field" placeholder="Your full name" />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-navy-800 mb-1.5 uppercase tracking-wider">Email Address *</label>
                      <input id="contact-email" name="email" type="email" required className="input-field" placeholder="you@company.com" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-semibold text-navy-800 mb-1.5 uppercase tracking-wider">Phone Number</label>
                      <input id="contact-phone" name="phone" className="input-field" placeholder="+232 76 XXX XXX" />
                    </div>
                    <div>
                      <label htmlFor="contact-company" className="block text-xs font-semibold text-navy-800 mb-1.5 uppercase tracking-wider">Company / Organization</label>
                      <input id="contact-company" name="company" className="input-field" placeholder="Your organization" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-category" className="block text-xs font-semibold text-navy-800 mb-1.5 uppercase tracking-wider">Inquiry Category *</label>
                    <select id="contact-category" name="category" required className="input-field bg-white">
                      <option value="">Select a category</option>
                      {categories.map((c) => (<option key={c} value={c}>{c}</option>))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-semibold text-navy-800 mb-1.5 uppercase tracking-wider">Subject *</label>
                    <input id="contact-subject" name="subject" required minLength={3} className="input-field" placeholder="Brief subject line" />
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-navy-800 mb-1.5 uppercase tracking-wider">Message *</label>
                    <textarea id="contact-message" name="message" required minLength={10} rows={5} className="input-field resize-none" placeholder="Describe your needs or questions..." />
                    <p className="text-xs text-gray-400 mt-1">Minimum 10 characters.</p>
                  </div>
                  <SubmitButton state={formState}>
                    Send Message <Send className="ml-2 w-4 h-4" />
                  </SubmitButton>
                </form>
              )}
            </div>

            <div className="space-y-6">
              <ContactCard />

              <div className="p-6 rounded-2xl bg-gradient-to-br from-navy-900 to-navy-800 text-white">
                <Shield className="w-8 h-8 text-cyber-400 mb-4" />
                <h3 className="text-lg font-bold mb-4">Contact Information</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-cyber-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium">Email</p>
                      <a href="mailto:info@niftechsl.com" className="text-sm text-gray-300 hover:text-cyber-400 transition-colors">info@niftechsl.com</a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-cyber-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium">Phone</p>
                      <p className="text-sm text-gray-300">+232 76 646 665</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MessageSquare className="w-5 h-5 text-cyber-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium">WhatsApp</p>
                      <p className="text-sm text-gray-300">+232 76 646 665</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-cyber-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium">Office</p>
                      <p className="text-sm text-gray-300">Freetown, Sierra Leone</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-cyber-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium">Working Hours</p>
                      <p className="text-sm text-gray-300">Mon – Fri: 8:00 AM – 6:00 PM</p>
                      <p className="text-sm text-gray-300">Sat: 9:00 AM – 1:00 PM</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="p-6 rounded-2xl border border-red-200 bg-red-50">
                <h3 className="text-lg font-bold text-navy-900 mb-2">Emergency Support</h3>
                <p className="text-sm text-gray-600 mb-3">Experiencing an active security incident? Our incident response team is available for urgent cases.</p>
                <a href="/emergency">
                  <Button variant="destructive" size="sm">Emergency Contact</Button>
                </a>
              </div>

              <div className="p-6 rounded-2xl border border-cyber-100 bg-cyber-50/50">
                <h3 className="text-lg font-bold text-navy-900 mb-2">Book a Consultation</h3>
                <p className="text-sm text-gray-600 mb-3">Schedule a free, no-obligation consultation to discuss your cybersecurity and IT needs.</p>
                <a href="/consultation">
                  <Button variant="primary" size="sm">Book Consultation</Button>
                </a>
              </div>

              <div className="p-6 rounded-2xl border border-violet-100 bg-violet-50/50">
                <h3 className="text-lg font-bold text-navy-900 mb-2">Request a Demo</h3>
                <p className="text-sm text-gray-600 mb-3">See our management systems and platforms in action with a personalized live demo.</p>
                <a href="/request-demo">
                  <Button variant="outline" size="sm">Request Demo</Button>
                </a>
              </div>

              <div className="h-64 rounded-2xl overflow-hidden border border-gray-200">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126848.54563671899!2d-13.313142!3d8.4656765!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xf04c4f5af6b4c51%3A0x3448e6e5163a0b42!2sFreetown%2C%20Sierra%20Leone!5e0!3m2!1sen!2s!4v1714300000000!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="NIFTECH Office Location — Freetown, Sierra Leone"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
