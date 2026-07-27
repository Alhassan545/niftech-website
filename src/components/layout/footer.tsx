"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Facebook,
  ArrowRight,
} from "lucide-react";

const footerLinks = {
  divisions: [
    { label: "NIFTECH Secure", href: "/divisions/niftech-secure" },
    { label: "NIFTECH Cloud", href: "/divisions/niftech-cloud" },
    { label: "NIFTECH Systems", href: "/divisions/niftech-systems" },
    { label: "NIFTECH Style Mart", href: "/divisions/niftech-stylemart" },
    { label: "NIFTECH Labs", href: "/divisions/niftech-labs" },
    { label: "All Services", href: "/services" },
  ],
  infrastructure: [
    { label: "Cloud Services", href: "/cloud-services" },
    { label: "Hosting Solutions", href: "/hosting" },
    { label: "Domain & Email", href: "/domain-email" },
    { label: "Managed IT", href: "/managed-it" },
    { label: "Research & Development", href: "/services/category/research-and-development" },
    { label: "Enterprise Solutions", href: "/enterprise-solutions" },
    { label: "Digital Infrastructure", href: "/infrastructure" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Our Team", href: "/team" },
    { label: "Ecosystem", href: "/ecosystem" },
    { label: "Investors & Partners", href: "/investors" },
    { label: "Trust Center", href: "/trust-center" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
  resources: [
    { label: "Blog & Insights", href: "/blog" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Help Center", href: "/help-center" },
    { label: "Demo Center", href: "/demo-center" },
    { label: "Training & Academy", href: "/training" },
    { label: "FAQ", href: "/faq" },
    { label: "Emergency Support", href: "/emergency" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-navy-950 text-gray-300">
      {/* Footer CTA */}
      <div className="border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-white">Ready to transform your digital infrastructure?</h3>
              <p className="text-sm text-gray-400 mt-1">Book a free consultation with our technology experts.</p>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/consultation" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyber-500 to-blue-600 text-white text-sm font-semibold hover:from-cyber-600 hover:to-blue-700 transition-all shadow-lg shadow-cyber-500/20">
                Book Consultation <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/request-demo" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 text-white text-sm font-medium hover:bg-white/5 transition-all">
                Request Demo
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <Image
                src="/images/logo.png"
                alt="NIFTECH Logo"
                width={44}
                height={44}
                className="w-11 h-11 object-contain"
              />
              <div>
                <span className="text-lg font-bold text-white tracking-tight">NIFTECH</span>
                <span className="block text-[10px] tracking-[0.15em] uppercase text-gold-500">
                  Digital Infrastructure
                </span>
              </div>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 max-w-xs">
              Cybersecurity, cloud infrastructure, hosting, enterprise systems, digital commerce platforms, and technology solutions powering businesses across Africa.
            </p>
            <div className="flex items-center gap-3">
              {[
                { href: "https://www.linkedin.com/company/niftech", icon: Linkedin, label: "LinkedIn" },
                { href: "https://x.com/niftech_sl", icon: Twitter, label: "X (Twitter)" },
                { href: "https://www.facebook.com/niftechsl", icon: Facebook, label: "Facebook" },
                { href: "https://wa.me/23276646665?text=Hello%20NIFTECH", icon: Phone, label: "WhatsApp" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center hover:bg-cyber-500/15 hover:text-cyber-400 transition-all"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Divisions */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-gold-500 mb-5">
              Divisions
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.divisions.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Infrastructure */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-gold-500 mb-5">
              Infrastructure
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.infrastructure.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-gold-500 mb-5">
              Company
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-gold-500 mb-5">
              Resources
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Row */}
        <div className="border-t border-white/5 mt-10 pt-8">
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-400">
            <span className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-gold-500/60" />
              alhassankoroma54@gmail.com
            </span>
            <span className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-gold-500/60" />
              +232 76 646 665
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-gold-500/60" />
              Freetown, Sierra Leone
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-gray-600">
            &copy; {new Date().getFullYear()} NIFTECH Digital Infrastructure. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {[
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms of Service", href: "/terms" },
              { label: "Cookie Notice", href: "/cookies" },
            ].map((item) => (
              <Link key={item.href} href={item.href} className="text-[11px] text-gray-600 hover:text-gray-400 transition-colors">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
