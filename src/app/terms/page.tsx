"use client";

import { motion } from "framer-motion";
import { FileText } from "lucide-react";

export default function TermsOfServicePage() {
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
              <FileText className="w-4 h-4" /> Legal
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
              Terms of Service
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
              <h2 className="text-2xl font-bold text-navy-900 mb-4">1. Acceptance of Terms</h2>
              <p className="text-gray-600 leading-relaxed">
                By accessing and using the NIFTECH Cyber Security Firm website (&quot;Site&quot;) and our services,
                you agree to be bound by these Terms of Service (&quot;Terms&quot;). If you do not agree to these
                Terms, please do not use our Site or services. These Terms apply to all visitors, clients,
                and users of the Site.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-4">2. Services</h2>
              <p className="text-gray-600 leading-relaxed">
                NIFTECH Cyber Security Firm provides cybersecurity consulting, managed IT services, web
                development, systems development, cloud solutions, training, and related technology services.
                The specific scope, deliverables, and terms of any engagement will be defined in a separate
                service agreement or statement of work between NIFTECH and the client.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-4">3. Use of the Website</h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                You agree to use our website only for lawful purposes and in accordance with these Terms.
                You agree not to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600">
                <li>Use the Site in any way that violates applicable laws or regulations.</li>
                <li>Attempt to gain unauthorized access to any part of the Site, server, or connected systems.</li>
                <li>Interfere with or disrupt the integrity or performance of the Site.</li>
                <li>Transmit any malicious code, viruses, or harmful content through our forms or systems.</li>
                <li>Use automated tools to scrape, crawl, or extract data from the Site without permission.</li>
                <li>Submit false, misleading, or spam content through our contact forms or application systems.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-4">4. Client Portal & Accounts</h2>
              <p className="text-gray-600 leading-relaxed">
                If you register for an account on our client portal, you are responsible for maintaining the
                confidentiality of your login credentials and for all activities that occur under your account.
                You agree to notify us immediately of any unauthorized use of your account. NIFTECH reserves
                the right to suspend or terminate accounts that violate these Terms or are used for unauthorized
                purposes.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-4">5. Intellectual Property</h2>
              <p className="text-gray-600 leading-relaxed">
                All content on this website — including text, graphics, logos, icons, images, code, and
                design elements — is the property of NIFTECH Cyber Security Firm and is protected by
                applicable intellectual property laws. You may not reproduce, distribute, modify, or
                create derivative works from any content on this Site without our express written permission.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-4">6. Service Engagements</h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                For professional service engagements:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600">
                <li><strong>Proposals & Quotes:</strong> All service proposals and quotes are valid for 30 days unless otherwise stated.</li>
                <li><strong>Scope:</strong> Services will be delivered according to the agreed-upon scope. Changes to scope may affect timelines and costs.</li>
                <li><strong>Confidentiality:</strong> Both parties agree to maintain confidentiality of proprietary information shared during an engagement.</li>
                <li><strong>Payment:</strong> Payment terms will be specified in individual service agreements. Late payments may incur additional fees.</li>
                <li><strong>Deliverables:</strong> All deliverables remain the property of the client upon full payment unless otherwise specified in the service agreement.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-4">7. Cyber Health Check & Free Tools</h2>
              <p className="text-gray-600 leading-relaxed">
                Our Cyber Health Check and other free assessment tools are provided for informational purposes
                only. Results are based on self-reported data and should not be considered a substitute for a
                professional security audit. NIFTECH does not guarantee the accuracy or completeness of
                assessment results and is not liable for any decisions made based on these tools.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-4">8. Limitation of Liability</h2>
              <p className="text-gray-600 leading-relaxed">
                To the maximum extent permitted by applicable law, NIFTECH Cyber Security Firm shall not be
                liable for any indirect, incidental, special, consequential, or punitive damages arising out
                of or relating to your use of the Site or our services. Our total liability for any claims
                arising under these Terms shall not exceed the amount paid by you to NIFTECH for the specific
                service giving rise to the claim.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-4">9. Disclaimer of Warranties</h2>
              <p className="text-gray-600 leading-relaxed">
                This website and its content are provided &quot;as is&quot; and &quot;as available&quot; without any warranties
                of any kind, either express or implied. While we strive to keep the information accurate
                and up-to-date, we make no representations or warranties about the completeness, reliability,
                or suitability of the information contained on this Site.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-4">10. Indemnification</h2>
              <p className="text-gray-600 leading-relaxed">
                You agree to indemnify and hold harmless NIFTECH Cyber Security Firm, its officers, directors,
                employees, and agents from any claims, damages, losses, or expenses (including legal fees)
                arising from your use of the Site, violation of these Terms, or infringement of any third-party
                rights.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-4">11. Governing Law</h2>
              <p className="text-gray-600 leading-relaxed">
                These Terms shall be governed by and construed in accordance with the laws of Sierra Leone.
                Any disputes arising from these Terms or your use of our services shall be subject to the
                exclusive jurisdiction of the courts of Sierra Leone.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-4">12. Modifications</h2>
              <p className="text-gray-600 leading-relaxed">
                NIFTECH reserves the right to modify these Terms at any time. Changes will be effective
                immediately upon posting on this page. Your continued use of the Site after any modifications
                constitutes acceptance of the updated Terms.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-4">13. Contact</h2>
              <p className="text-gray-600 leading-relaxed">
                If you have any questions about these Terms of Service, please contact us:
              </p>
              <div className="mt-4 p-6 rounded-xl bg-gray-50 border border-gray-100">
                <p className="font-semibold text-navy-900">NIFTECH Cyber Security Firm</p>
                <p className="text-gray-600 text-sm mt-1">Email: info@niftechsl.com</p>
                <p className="text-gray-600 text-sm">Phone: +232 76 646 665</p>
                <p className="text-gray-600 text-sm">Location: 190G Wilkinson Road, Freetown, Sierra Leone</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
