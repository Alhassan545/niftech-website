"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Cookie } from "lucide-react";

export default function CookieNoticePage() {
  return (
    <>
      <section className="relative pt-32 pb-16 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-cyber-300 mb-6">
              <Cookie className="w-4 h-4" /> Cookie Notice
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Cookie Notice</h1>
            <p className="mt-4 text-gray-300">Last updated: April 2025</p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto container-padding prose prose-lg prose-headings:text-navy-900 prose-p:text-gray-600 prose-a:text-cyber-600 max-w-none">
          <h2>What Are Cookies?</h2>
          <p>
            Cookies are small text files stored on your device when you visit a website. They help websites remember your preferences, understand how you use the site, and improve your overall experience.
          </p>

          <h2>How We Use Cookies</h2>
          <p>NIFTECH Cyber Security Firm uses cookies for the following purposes:</p>

          <h3>Essential Cookies</h3>
          <p>
            These cookies are strictly necessary for the website to function properly. They enable core features such as security, authentication, and accessibility. You cannot opt out of essential cookies.
          </p>
          <ul>
            <li><strong>Session cookies</strong> — maintain your login session and form state</li>
            <li><strong>Security cookies</strong> — protect against cross-site request forgery (CSRF)</li>
            <li><strong>Cookie consent</strong> — remember your cookie preferences</li>
          </ul>

          <h3>Functional Cookies</h3>
          <p>
            These cookies allow the website to remember choices you make (such as theme preferences or form entries) and provide enhanced, more personalized features.
          </p>

          <h3>Analytics Cookies</h3>
          <p>
            We may use analytics cookies to understand how visitors interact with our website. This data helps us improve site performance and user experience. Analytics data is collected in aggregate and does not personally identify you.
          </p>

          <h2>Third-Party Cookies</h2>
          <p>
            Some pages may include content from third-party services (such as embedded maps or videos). These services may set their own cookies. We have no control over third-party cookies — please refer to the respective third-party privacy policies for more information.
          </p>

          <h2>Managing Your Cookies</h2>
          <p>
            You can control and manage cookies through your browser settings. Most browsers allow you to:
          </p>
          <ul>
            <li>View what cookies are stored and delete individual cookies</li>
            <li>Block third-party cookies</li>
            <li>Block cookies from particular sites</li>
            <li>Block all cookies</li>
            <li>Delete all cookies when you close your browser</li>
          </ul>
          <p>
            Please note that blocking certain cookies may impact your experience on our website and limit the functionality of some features.
          </p>

          <h2>Updates to This Notice</h2>
          <p>
            We may update this Cookie Notice from time to time to reflect changes in technology, legislation, or our data practices. Any updates will be posted on this page with a revised date.
          </p>

          <h2>Contact Us</h2>
          <p>
            If you have questions about our use of cookies, please contact us at{" "}
            <a href="mailto:alhassankoroma54@gmail.com">alhassankoroma54@gmail.com</a> or visit our{" "}
            <Link href="/contact">Contact page</Link>.
          </p>

          <div className="mt-8 flex gap-4 not-prose">
            <Link href="/privacy" className="text-sm text-cyber-600 hover:text-cyber-700 font-medium">Privacy Policy →</Link>
            <Link href="/terms" className="text-sm text-cyber-600 hover:text-cyber-700 font-medium">Terms of Service →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
