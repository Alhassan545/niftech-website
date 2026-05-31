"use client";

import { motion } from "framer-motion";
import { Shield, Lock } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-cyber-300 mb-6">
              <Lock className="w-4 h-4" /> Legal
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
              Privacy Policy
            </h1>
            <p className="mt-4 text-gray-300">
              Last updated: April 2025
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto container-padding">
          <div className="prose prose-gray max-w-none space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-4">1. Introduction</h2>
              <p className="text-gray-600 leading-relaxed">
                NIFTECH Cyber Security Firm (&quot;NIFTECH&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is committed to protecting
                the privacy and personal data of our website visitors, clients, and partners. This Privacy
                Policy explains how we collect, use, store, and protect your information when you visit our
                website at <strong>niftech-website.vercel.app</strong> or engage with our services.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-4">2. Information We Collect</h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                We may collect the following types of information:
              </p>
              <h3 className="text-lg font-semibold text-navy-800 mb-2">2.1 Information You Provide</h3>
              <ul className="list-disc pl-6 space-y-2 text-gray-600">
                <li><strong>Contact Information:</strong> Name, email address, phone number, and organization name when you submit our contact form, request a consultation, or subscribe to our newsletter.</li>
                <li><strong>Career Applications:</strong> Name, email, phone number, position of interest, and cover letter content.</li>
                <li><strong>Support Requests:</strong> Details you provide when submitting support tickets or emergency reports.</li>
                <li><strong>Assessment Data:</strong> Responses to our Cyber Health Check assessment tool.</li>
                <li><strong>Account Information:</strong> Email, name, and password when you register for our client portal.</li>
              </ul>

              <h3 className="text-lg font-semibold text-navy-800 mt-6 mb-2">2.2 Automatically Collected Information</h3>
              <ul className="list-disc pl-6 space-y-2 text-gray-600">
                <li><strong>Usage Data:</strong> Pages visited, time spent on pages, referring URLs, and browser type.</li>
                <li><strong>Device Information:</strong> IP address, operating system, and device type.</li>
                <li><strong>Cookies:</strong> Essential cookies for authentication and session management.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-4">3. How We Use Your Information</h2>
              <ul className="list-disc pl-6 space-y-2 text-gray-600">
                <li>To respond to your inquiries, consultation requests, and support tickets.</li>
                <li>To process career applications and communicate regarding open positions.</li>
                <li>To send newsletter updates and cybersecurity insights (only with your consent).</li>
                <li>To provide and maintain our client portal services.</li>
                <li>To improve our website, services, and user experience.</li>
                <li>To comply with legal obligations and protect our legitimate business interests.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-4">4. Data Storage & Security</h2>
              <p className="text-gray-600 leading-relaxed">
                We take the security of your data seriously. All data is stored in secure, encrypted databases
                hosted on industry-standard cloud infrastructure. We implement appropriate technical and
                organizational measures to protect your personal data against unauthorized access, alteration,
                disclosure, or destruction. These measures include:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600 mt-3">
                <li>Encrypted data transmission (HTTPS/TLS)</li>
                <li>Secure database hosting with access controls</li>
                <li>Regular security audits and vulnerability assessments</li>
                <li>Password hashing using industry-standard algorithms (bcrypt)</li>
                <li>JWT-based session management with secure token handling</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-4">5. Data Sharing</h2>
              <p className="text-gray-600 leading-relaxed">
                We do not sell, rent, or trade your personal information to third parties. We may share your
                data only in the following circumstances:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600 mt-3">
                <li><strong>Service Providers:</strong> Trusted third-party services that help us operate our website (e.g., email delivery via Resend, database hosting via Neon, deployment via Vercel).</li>
                <li><strong>Legal Requirements:</strong> When required by law, regulation, or legal process.</li>
                <li><strong>Business Protection:</strong> To protect the rights, property, or safety of NIFTECH, our clients, or others.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-4">6. Your Rights</h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                You have the following rights regarding your personal data:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600">
                <li><strong>Access:</strong> Request a copy of the personal data we hold about you.</li>
                <li><strong>Correction:</strong> Request correction of inaccurate or incomplete data.</li>
                <li><strong>Deletion:</strong> Request deletion of your personal data (subject to legal retention requirements).</li>
                <li><strong>Opt-out:</strong> Unsubscribe from our newsletter at any time by contacting us.</li>
                <li><strong>Portability:</strong> Request your data in a structured, machine-readable format.</li>
              </ul>
              <p className="text-gray-600 leading-relaxed mt-3">
                To exercise any of these rights, please contact us at <strong>alhassankoroma54@gmail.com</strong>.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-4">7. Cookies</h2>
              <p className="text-gray-600 leading-relaxed">
                Our website uses essential cookies required for authentication and session management.
                We do not use advertising or tracking cookies. By using our website, you consent to
                the use of essential cookies necessary for the proper functioning of our services.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-4">8. Third-Party Links</h2>
              <p className="text-gray-600 leading-relaxed">
                Our website may contain links to third-party websites. We are not responsible for the
                privacy practices or content of these external sites. We encourage you to review the
                privacy policies of any third-party sites you visit.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-4">9. Children&apos;s Privacy</h2>
              <p className="text-gray-600 leading-relaxed">
                Our services are not directed at individuals under the age of 16. We do not knowingly
                collect personal data from children. If we become aware that we have collected data from
                a child, we will take steps to delete it promptly.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-4">10. Changes to This Policy</h2>
              <p className="text-gray-600 leading-relaxed">
                We may update this Privacy Policy from time to time to reflect changes in our practices
                or legal requirements. Any updates will be posted on this page with a revised &quot;Last
                updated&quot; date. We encourage you to review this policy periodically.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-4">11. Contact Us</h2>
              <p className="text-gray-600 leading-relaxed">
                If you have any questions about this Privacy Policy or how we handle your data,
                please contact us:
              </p>
              <div className="mt-4 p-6 rounded-xl bg-gray-50 border border-gray-100">
                <p className="font-semibold text-navy-900">NIFTECH Cyber Security Firm</p>
                <p className="text-gray-600 text-sm mt-1">Email: alhassankoroma54@gmail.com</p>
                <p className="text-gray-600 text-sm">Phone: +232 76 646 665</p>
                <p className="text-gray-600 text-sm">Location: Freetown, Sierra Leone</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
