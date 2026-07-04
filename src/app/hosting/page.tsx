"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Server, Shield, Zap, Globe, Clock, Headphones, ArrowRight, CheckCircle2, ChevronDown, Settings } from "lucide-react";

interface HostingFeature {
  icon: React.ElementType;
  title: string;
  desc: string;
  details: { overview: string; includes: string[]; benefits: string[] };
}

const features: HostingFeature[] = [
  {
    icon: Zap, title: "Blazing Fast Performance", desc: "NVMe SSD storage with LiteSpeed servers for 10x faster loading speeds.",
    details: {
      overview: "Speed is critical — every second of delay reduces conversions by 7%. NIFTECH Hosting uses NVMe (Non-Volatile Memory Express) SSD drives, which are up to 6x faster than traditional SATA SSDs. Combined with LiteSpeed Enterprise web servers and built-in LSCache, your website loads in under 1 second for most visitors. Our infrastructure includes server-level caching, PHP OPcache, HTTP/3 with QUIC protocol, and Brotli compression — all configured out of the box to deliver maximum performance without any manual optimization.",
      includes: ["NVMe SSD storage with 3,500 MB/s read speeds — 6x faster than SATA SSD", "LiteSpeed Enterprise web server with built-in LSCache for WordPress", "HTTP/3 with QUIC protocol for faster, more reliable connections", "Brotli compression reducing page sizes by up to 25% compared to Gzip", "PHP OPcache pre-configured for optimal PHP application performance", "Server-side caching with configurable TTL for static and dynamic content", "Image optimization with WebP auto-conversion for faster loading", "Redis object caching available for database-intensive applications"],
      benefits: ["Pages load in under 1 second for most visitors", "Better Google rankings — Core Web Vitals optimized out of the box", "Higher conversion rates — faster sites mean more sales and signups", "No manual optimization needed — performance tuning is pre-configured", "Handle traffic spikes without slowdowns"],
    },
  },
  {
    icon: Shield, title: "Security by Default", desc: "Free SSL, DDoS protection, WAF, and malware scanning included.",
    details: {
      overview: "Every NIFTECH hosting plan includes enterprise-grade security at no extra cost. We believe security shouldn't be an add-on — it should be the default. Your website is protected by free SSL/TLS certificates (auto-renewed), a Web Application Firewall (WAF) blocking common attacks like SQL injection and XSS, DDoS protection mitigating volumetric attacks up to 10Gbps, and daily malware scanning with automatic removal. Our security stack operates at the server level, meaning your website is protected without installing any plugins or additional software.",
      includes: ["Free SSL/TLS certificates with automatic renewal for all domains", "Web Application Firewall (WAF) with OWASP rule sets blocking known attack patterns", "DDoS protection mitigating attacks up to 10Gbps at the network edge", "Daily malware scanning with automatic quarantine and notification", "Brute-force login protection with automatic IP blocking", "ModSecurity rules updated daily with latest threat signatures", "Hotlink protection preventing bandwidth theft from image leeching", "Directory listing protection and server header hardening"],
      benefits: ["Your site is secure from day one — no configuration needed", "SSL boosts Google rankings and shows the padlock icon to visitors", "WAF blocks 99% of common web attacks automatically", "Malware scanning catches infections before they affect your visitors", "DDoS protection keeps your site online during attacks"],
    },
  },
  {
    icon: Globe, title: "Global CDN", desc: "Content delivered from 50+ edge locations worldwide for low latency.",
    details: {
      overview: "A Content Delivery Network (CDN) caches your website's static files (images, CSS, JavaScript) on servers around the world, delivering them from the location nearest to each visitor. NIFTECH hosting includes a global CDN with 50+ Points of Presence (PoPs) across 6 continents, including multiple locations in Africa. This means a visitor in Lagos loads your site just as fast as someone in London. The CDN also provides an additional layer of DDoS protection and reduces load on your origin server, improving overall reliability.",
      includes: ["50+ CDN edge locations across 6 continents including Africa", "Automatic caching of static assets — images, CSS, JavaScript, and fonts", "Smart routing — each visitor is served from the nearest edge location", "Anycast DNS for faster domain resolution globally", "CDN-level DDoS protection as an additional security layer", "Cache purge API for instant content updates when you publish changes", "WebSocket support for real-time applications through the CDN", "Analytics showing traffic by country, cache hit ratio, and bandwidth savings"],
      benefits: ["Sub-100ms load times for visitors worldwide", "40-70% bandwidth savings through CDN caching", "Improved reliability — CDN serves cached content even during origin downtime", "Better experience for African visitors with local PoPs", "Reduced server load allowing you to host more on the same plan"],
    },
  },
  {
    icon: Clock, title: "99.99% Uptime Guarantee", desc: "Enterprise-grade infrastructure with guaranteed uptime SLA.",
    details: {
      overview: "Downtime costs money — an average of $5,600 per minute for businesses. NIFTECH guarantees 99.99% uptime, meaning your website will be down for no more than 52 minutes per year. We achieve this through redundant infrastructure at every level: N+1 power systems with diesel generator backup, redundant network connections from multiple ISPs, RAID storage arrays that continue operating even if a drive fails, and automated failover that migrates your site to a healthy server within seconds if an issue is detected.",
      includes: ["99.99% uptime SLA with service credits for any downtime below guarantee", "N+1 redundant power systems with UPS and diesel generator backup", "Redundant network connections from multiple Tier 1 ISPs", "RAID-10 NVMe storage arrays for data protection and performance", "Automated health monitoring checking your server every 30 seconds", "Automatic failover to standby servers within 60 seconds of detection", "Scheduled maintenance windows with advance notification and zero-downtime procedures", "Real-time status page showing current infrastructure health"],
      benefits: ["Maximum 52 minutes of downtime per year — guaranteed", "Automatic failover means most issues resolve without you even noticing", "Service credits if we ever fail to meet our SLA commitment", "Redundant infrastructure eliminates single points of failure", "Peace of mind knowing your business is always online"],
    },
  },
  {
    icon: Server, title: "Auto-Scaling Resources", desc: "Resources scale automatically to handle traffic spikes smoothly.",
    details: {
      overview: "Traffic spikes from viral content, marketing campaigns, or seasonal demand can crash a website on fixed resources. NIFTECH's auto-scaling infrastructure automatically allocates additional CPU, RAM, and bandwidth when your traffic increases — and scales back down when it normalizes. You only pay for the resources you actually use. This elastic infrastructure is powered by container orchestration and load balancing, distributing traffic across multiple server instances to maintain consistent performance regardless of load.",
      includes: ["Automatic CPU and RAM scaling during traffic spikes", "Horizontal scaling — additional server instances spun up under heavy load", "Load balancing distributing traffic across multiple backend servers", "Burst capacity for handling 10x normal traffic without pre-planning", "Auto-scaling policies configurable by CPU usage, memory, or request count", "Graceful scale-down after traffic normalizes to save costs", "Real-time resource monitoring dashboard showing current usage", "Alerting when resources approach configured thresholds"],
      benefits: ["Never crash during traffic spikes from viral content or promotions", "Pay only for resources you actually use — scale down saves money", "Handle Black Friday / holiday traffic without pre-planning", "Consistent performance regardless of traffic volume", "No manual intervention needed — scaling is fully automatic"],
    },
  },
  {
    icon: Headphones, title: "24/7 Expert Support", desc: "24/7 technical support from certified infrastructure engineers.",
    details: {
      overview: "When you have a hosting issue at 3 AM, you need real engineers — not chatbots reading scripts. NIFTECH's support team consists of certified Linux system administrators and cloud engineers available 24/7/365 via live chat, email, and phone. Average first response time is under 5 minutes for live chat and under 30 minutes for tickets. Our support team can help with server configuration, performance optimization, security issues, migration assistance, DNS setup, SSL installation, and application-specific troubleshooting for WordPress, Next.js, Laravel, and other frameworks.",
      includes: ["24/7/365 availability via live chat, email, and phone", "Average first response time under 5 minutes for live chat", "Certified Linux system administrators and cloud engineers", "Server-level troubleshooting — not just cPanel-level support", "Free website migration handled entirely by our team", "Performance optimization assistance and recommendations", "DNS configuration and domain setup help", "Application-specific support for WordPress, Laravel, Next.js, and more"],
      benefits: ["Real engineers available 24/7 — not outsourced call centers", "Issues resolved faster with server-level access and expertise", "Free migration means zero risk switching to NIFTECH", "Performance advice tailored to your specific application", "Peace of mind knowing expert help is always one message away"],
    },
  },
];

const plans = [
  { name: "Starter", price: "$9.99", period: "/mo", desc: "Perfect for personal sites & small projects", features: ["5GB NVMe Storage", "1 Website", "Free SSL Certificate", "Daily Backups", "10GB Bandwidth", "Email Support"], cta: "Get Started" },
  { name: "Business", price: "$29.99", period: "/mo", desc: "Ideal for growing businesses", features: ["50GB NVMe Storage", "10 Websites", "Free SSL + CDN", "Real-time Backups", "Unlimited Bandwidth", "Priority Support", "Staging Environment", "Free Domain"], cta: "Most Popular", popular: true },
  { name: "Enterprise", price: "$99.99", period: "/mo", desc: "For large organizations & high-traffic sites", features: ["Unlimited NVMe Storage", "Unlimited Websites", "Advanced Security Suite", "Geo-redundant Backups", "Dedicated Resources", "24/7 Phone Support", "Load Balancing", "Custom Infrastructure", "SLA Guarantee"], cta: "Contact Sales" },
  { name: "Managed", price: "Custom", period: "", desc: "Fully managed hosting with dedicated team", features: ["Custom Architecture", "Dedicated Server(s)", "Full Management", "Security Monitoring", "Performance Tuning", "Migration Support", "Monthly Reports", "Dedicated Account Manager"], cta: "Get Quote" },
];

export default function HostingPage() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-navy-950 via-navy-900 to-blue-900 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-10 right-20 w-80 h-80 bg-cyber-500 rounded-full blur-[150px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
              <Server className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-medium text-blue-300">NIFTECH Hosting Solutions</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Web Hosting That <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-400 to-blue-400">Scales</span>
            </h1>
            <p className="text-lg text-gray-300 mb-4">
              From personal blogs to enterprise applications — reliable, fast, and secure hosting powered by NIFTECH Cloud.
            </p>
            <p className="text-sm text-blue-200/60 mb-8">Click any feature below to learn more.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="#plans" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyber-500 to-blue-500 text-white font-semibold shadow-lg hover:shadow-xl transition-all">
                View Plans <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/consultation" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-white font-medium hover:bg-white/5 transition-all">
                Talk to an Expert
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Why NIFTECH Hosting?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Enterprise-grade infrastructure at affordable prices. Click any feature for full details.</p>
          </div>
          <div className="space-y-4">
            {features.map((f, i) => {
              const isOpen = expanded === f.title;
              return (
                <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className={`rounded-2xl border transition-all duration-300 ${isOpen ? "border-blue-300 shadow-xl shadow-blue-100/50" : "border-gray-100 hover:border-blue-200 hover:shadow-lg"}`}>
                  <button onClick={() => setExpanded(isOpen ? null : f.title)} className="w-full flex items-center gap-4 p-6 text-left cursor-pointer">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${isOpen ? "bg-blue-500" : "bg-blue-50"}`}>
                      <f.icon className={`w-6 h-6 ${isOpen ? "text-white" : "text-blue-500"}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-navy-900 text-lg">{f.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{f.desc}</p>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-blue-500" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }} className="overflow-hidden">
                        <div className="px-6 pb-8 border-t border-gray-100">
                          <div className="mt-6 mb-8">
                            <h4 className="text-sm font-bold uppercase tracking-wider text-blue-600 mb-3">Overview</h4>
                            <p className="text-gray-700 leading-relaxed">{f.details.overview}</p>
                          </div>
                          <div className="grid md:grid-cols-2 gap-8">
                            <div>
                              <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-4 flex items-center gap-2"><Settings className="w-4 h-4 text-blue-500" /> What&apos;s Included</h4>
                              <ul className="space-y-2.5">{f.details.includes.map((item) => (<li key={item} className="flex items-start gap-2.5 text-sm text-gray-700"><CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />{item}</li>))}</ul>
                            </div>
                            <div>
                              <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-4 flex items-center gap-2"><Zap className="w-4 h-4 text-gold-500" /> Key Benefits</h4>
                              <ul className="space-y-2.5">{f.details.benefits.map((b) => (<li key={b} className="flex items-start gap-2.5 text-sm text-gray-700"><CheckCircle2 className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />{b}</li>))}</ul>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="plans" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Hosting Plans</h2>
            <p className="text-gray-600">All plans include free migration, SSL, and 30-day money-back guarantee.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((plan, i) => (
              <motion.div key={plan.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className={`relative rounded-2xl p-6 ${plan.popular ? "bg-gradient-to-b from-navy-900 to-navy-800 text-white shadow-2xl border-2 border-gold-400 scale-105" : "bg-white border border-gray-200"}`}>
                {plan.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gold-400 text-navy-900 text-xs font-bold">POPULAR</div>}
                <h3 className={`text-lg font-bold ${plan.popular ? "text-white" : "text-navy-900"}`}>{plan.name}</h3>
                <p className={`text-xs mt-1 ${plan.popular ? "text-gray-300" : "text-gray-500"}`}>{plan.desc}</p>
                <div className="mt-4 mb-6">
                  <span className={`text-3xl font-bold ${plan.popular ? "text-white" : "text-navy-900"}`}>{plan.price}</span>
                  <span className={`text-sm ${plan.popular ? "text-gray-300" : "text-gray-500"}`}>{plan.period}</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <CheckCircle2 className={`w-4 h-4 shrink-0 ${plan.popular ? "text-gold-400" : "text-green-500"}`} />
                      <span className={`text-xs ${plan.popular ? "text-gray-200" : "text-gray-600"}`}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/consultation" className={`block text-center py-2.5 rounded-xl text-sm font-semibold transition-all ${plan.popular ? "bg-gold-400 text-navy-900 hover:bg-gold-300" : "bg-navy-900 text-white hover:bg-navy-800"}`}>{plan.cta}</Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-blue-600 to-navy-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Get Online?</h2>
          <p className="text-blue-100 mb-8">Free migration, 24/7 support, and 30-day money-back guarantee.</p>
          <Link href="/consultation" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-navy-900 font-bold hover:bg-gray-100 transition-all shadow-xl">Start Your Hosting <ArrowRight className="w-5 h-5" /></Link>
        </div>
      </section>
    </div>
  );
}
