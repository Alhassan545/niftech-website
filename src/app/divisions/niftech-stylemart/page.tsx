"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ShoppingBag, Truck, Store, Globe, CreditCard, BarChart3, ArrowRight, CheckCircle2, Package, ChevronDown, Settings, Zap } from "lucide-react";

interface CommerceService {
  icon: React.ElementType;
  title: string;
  desc: string;
  details: { overview: string; features: string[]; benefits: string[]; technologies: string[] };
}

const services: CommerceService[] = [
  {
    icon: ShoppingBag, title: "Ecommerce Platform", desc: "Full-featured online stores with payment integration, inventory management, and customer analytics.",
    details: {
      overview: "NIFTECH's Ecommerce Platform provides businesses with everything they need to sell products and services online. From beautiful, mobile-responsive storefronts to secure checkout, inventory management, and customer analytics — we build complete online stores that convert visitors into customers. Our platform supports both B2C (business-to-consumer) and B2B (business-to-business) commerce models with customizable catalogs, flexible pricing, discount engines, and multi-currency support. Whether you're a small retailer launching your first online store or an enterprise brand scaling digital sales, our ecommerce solutions are built to grow with you.",
      features: ["Custom storefront design — mobile-responsive, SEO-optimized, and brand-aligned", "Product catalog with variants, categories, filters, and search", "Shopping cart with abandoned cart recovery emails", "Secure checkout with multiple payment methods (cards, mobile money, bank transfer)", "Inventory management with automatic stock level tracking", "Order management — processing, fulfillment, shipping, and returns", "Customer accounts with order history, wishlists, and saved addresses", "Marketing tools — discount codes, flash sales, email campaigns, and referrals"],
      benefits: ["Sell products 24/7 without geographical limitations", "Reduce overhead compared to physical retail locations", "Reach new customers through SEO and social media integrations", "Automate order processing and inventory management", "Get actionable insights from sales analytics and customer behavior data"],
      technologies: ["Next.js", "React", "Shopify", "WooCommerce", "Stripe", "PayPal", "Flutterwave", "PostgreSQL"],
    },
  },
  {
    icon: Globe, title: "Sourcing Platform", desc: "Connect buyers with verified suppliers globally. Product sourcing, quality control, and trade facilitation.",
    details: {
      overview: "The NIFTECH Sourcing Platform connects African businesses with verified suppliers locally and internationally. The platform facilitates the entire sourcing lifecycle — from product discovery and supplier verification to sample requests, negotiations, quality inspections, and order placement. We build trust in B2B transactions with supplier verification badges, transaction history, and escrow payment protection. For African importers, the platform simplifies the process of sourcing goods from China, India, Turkey, and other manufacturing hubs while ensuring quality standards are met.",
      features: ["Supplier directory with verification badges and trust scores", "Product catalog with bulk pricing, minimum order quantities, and specifications", "RFQ (Request for Quote) system for custom sourcing needs", "Sample request and tracking workflow", "Quality inspection integration with third-party inspectors", "Escrow payment protection for secure transactions", "Shipping and logistics coordination with freight forwarders", "Communication tools — messaging, video calls, and document sharing"],
      benefits: ["Access verified suppliers without traveling internationally", "Reduce sourcing risk with escrow payments and quality inspections", "Compare prices across multiple suppliers instantly", "Streamline the import process with integrated logistics", "Build long-term supplier relationships with transaction history"],
      technologies: ["React", "Node.js", "PostgreSQL", "Elasticsearch", "Stripe Escrow", "WebRTC", "AWS S3", "Redis"],
    },
  },
  {
    icon: Truck, title: "Logistics Ecosystem", desc: "End-to-end logistics management — shipping, tracking, warehousing, and last-mile delivery integration.",
    details: {
      overview: "NIFTECH's Logistics Ecosystem digitizes the entire supply chain — from warehouse management and order fulfillment to shipping, real-time tracking, and last-mile delivery. Our logistics platform integrates with multiple shipping carriers, provides real-time GPS tracking for deliveries, and optimizes routes for efficient delivery operations. For businesses operating across multiple African cities or countries, the platform handles multi-warehouse inventory, cross-border shipping documentation, and delivery zone pricing. We serve retailers, distributors, food delivery companies, and any business that moves physical goods.",
      features: ["Multi-warehouse management with stock transfer between locations", "Order fulfillment — pick, pack, and ship workflows", "Real-time GPS tracking for all deliveries", "Route optimization for efficient delivery scheduling", "Last-mile delivery management with driver assignment and proof of delivery", "Shipping rate calculator with multiple carrier integration", "Cross-border shipping documentation and customs support", "Delivery notifications via SMS and email to customers"],
      benefits: ["Reduce delivery costs with route optimization", "Improve customer satisfaction with real-time tracking", "Scale delivery operations without proportionally increasing staff", "Manage multiple warehouses from a single dashboard", "Reduce delivery errors with proof-of-delivery confirmation"],
      technologies: ["React Native", "Google Maps API", "Node.js", "MongoDB", "Socket.io", "Firebase", "Twilio SMS", "Redis"],
    },
  },
  {
    icon: Store, title: "Vendor Marketplace", desc: "Multi-vendor marketplace platform where sellers list products and buyers purchase securely.",
    details: {
      overview: "NIFTECH builds multi-vendor marketplace platforms that allow multiple independent sellers to list and sell their products through a single platform — similar to Amazon or Jumia. As the marketplace operator, you earn commission on every sale while vendors manage their own inventory, pricing, and order fulfillment. Our marketplace platform includes vendor onboarding, product listing management, order splitting (when a customer buys from multiple vendors), commission tracking, and payout management. We handle the technical complexity so you can focus on growing your marketplace ecosystem.",
      features: ["Vendor registration with verification and approval workflow", "Individual vendor dashboards with sales, inventory, and order management", "Automatic order splitting when customers buy from multiple vendors", "Commission engine — configurable rates per vendor, category, or product", "Automated vendor payouts with commission deduction", "Customer reviews and ratings per vendor and product", "Dispute resolution workflow for buyer-seller conflicts", "Admin dashboard with marketplace analytics and vendor performance metrics"],
      benefits: ["Build a revenue-generating platform without holding inventory", "Earn commission on every transaction across your marketplace", "Scale by adding more vendors — each brings their own products and customers", "Create a trusted shopping destination with vendor verification", "Leverage network effects — more vendors attract more buyers, and vice versa"],
      technologies: ["Next.js", "Stripe Connect", "PostgreSQL", "Redis", "Elasticsearch", "AWS", "SendGrid", "Cloudflare"],
    },
  },
  {
    icon: CreditCard, title: "Payment Solutions", desc: "Integrated payment gateways supporting mobile money, cards, bank transfers, and crypto payments.",
    details: {
      overview: "Payment processing in Africa is uniquely complex — customers pay via mobile money (Orange Money, Africell Money, M-Pesa), bank cards, bank transfers, USSD, and increasingly cryptocurrency. NIFTECH's Payment Solutions integrate all these methods into a unified payment experience for your platform. We work with leading payment providers (Flutterwave, Paystack, Stripe) and build custom payment integrations for local providers. Our payment solutions include recurring billing, subscription management, split payments for marketplaces, and comprehensive transaction reporting with fraud detection.",
      features: ["Multi-gateway integration — Flutterwave, Paystack, Stripe, and local providers", "Mobile money support — Orange Money, Africell Money, M-Pesa, MTN MoMo", "Card payments — Visa, Mastercard, and local debit cards", "Bank transfer and USSD payment channels", "Recurring billing and subscription management", "Split payments for marketplaces with automatic commission deduction", "Transaction dashboard with real-time reporting and export", "Fraud detection with suspicious transaction flagging and blocking"],
      benefits: ["Accept payments from any customer, anywhere, via any method", "Increase conversion rates by offering preferred payment methods", "Automate recurring billing for subscription-based businesses", "Reduce payment fraud with built-in detection and prevention", "Simplify financial reconciliation with unified transaction reporting"],
      technologies: ["Flutterwave", "Paystack", "Stripe", "Orange Money API", "M-Pesa API", "Webhook Handlers", "PCI-DSS Compliance", "Node.js"],
    },
  },
  {
    icon: BarChart3, title: "Commerce Analytics", desc: "Real-time sales analytics, customer insights, inventory forecasting, and revenue optimization.",
    details: {
      overview: "Data-driven decisions separate thriving commerce businesses from struggling ones. NIFTECH's Commerce Analytics platform transforms your raw transaction data into actionable business intelligence. We build custom analytics dashboards that show real-time sales performance, customer behavior patterns, product performance, inventory turnover, and revenue trends. Our analytics platform integrates with your ecommerce store, marketplace, or POS system to provide a unified view of your commerce operations. Advanced features include demand forecasting using machine learning, customer segmentation, and automated alerting for anomalies.",
      features: ["Real-time sales dashboard — revenue, orders, AOV, and conversion rates", "Customer analytics — acquisition, retention, lifetime value, and segmentation", "Product performance — best sellers, slow movers, and dead stock identification", "Inventory analytics — turnover rates, reorder timing, and demand forecasting", "Marketing analytics — campaign ROI, channel attribution, and referral tracking", "Geographic analytics — sales by region, city, and delivery zone", "Custom report builder with scheduled email delivery", "AI-powered demand forecasting for inventory optimization"],
      benefits: ["Make data-driven decisions instead of relying on gut feelings", "Identify best-selling products and optimize your catalog", "Reduce excess inventory and stockouts with demand forecasting", "Understand customer segments and tailor marketing accordingly", "Track marketing ROI and double down on channels that work"],
      technologies: ["Python", "Pandas", "TensorFlow", "PostgreSQL", "Grafana", "Metabase", "Apache Superset", "Recharts"],
    },
  },
];

const stats = [
  { value: "$2M+", label: "Transactions Processed" },
  { value: "500+", label: "Vendors Onboarded" },
  { value: "15+", label: "Payment Methods" },
  { value: "3", label: "Countries Active" },
];

export default function NiftechStyleMartPage() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-navy-950 via-amber-900/20 to-navy-800 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-gold-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-500 rounded-full blur-[150px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/10 border border-gold-500/20 mb-6">
              <Package className="w-4 h-4 text-gold-400" />
              <span className="text-sm font-medium text-gold-300">NIFTECH Style Mart Division</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-400">Commerce</span> Ecosystem
            </h1>
            <p className="text-lg text-gray-300 mb-4 leading-relaxed">
              Powering African commerce with ecommerce platforms, product sourcing, logistics management, and vendor marketplaces. Building the digital trade infrastructure of tomorrow.
            </p>
            <p className="text-sm text-gold-200/60 mb-8">Click any service below to read the full details.</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/consultation" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-gold-500 to-amber-500 text-navy-900 font-semibold hover:from-gold-600 hover:to-amber-600 transition-all shadow-lg">
                Launch Your Store <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/request-demo" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-white font-medium hover:bg-white/5 transition-all">
                Request Demo
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-navy-900 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-gold-400">{stat.value}</p>
                <p className="text-sm text-gray-400 mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Commerce Solutions</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">End-to-end digital commerce infrastructure. Click any service for comprehensive details.</p>
          </div>
          <div className="space-y-4">
            {services.map((s, i) => {
              const isOpen = expanded === s.title;
              return (
                <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className={`rounded-2xl border transition-all duration-300 ${isOpen ? "border-gold-300 shadow-xl shadow-gold-100/50" : "border-gray-100 hover:border-gold-200 hover:shadow-lg"}`}>
                  <button onClick={() => setExpanded(isOpen ? null : s.title)} className="w-full flex items-center gap-4 p-6 text-left cursor-pointer">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${isOpen ? "bg-gold-500" : "bg-gold-50"}`}>
                      <s.icon className={`w-6 h-6 ${isOpen ? "text-white" : "text-gold-600"}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-navy-900 text-lg">{s.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{s.desc}</p>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-gold-500" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }} className="overflow-hidden">
                        <div className="px-6 pb-8 border-t border-gray-100">
                          <div className="mt-6 mb-8">
                            <h4 className="text-sm font-bold uppercase tracking-wider text-gold-600 mb-3">Overview</h4>
                            <p className="text-gray-700 leading-relaxed">{s.details.overview}</p>
                          </div>
                          <div className="grid md:grid-cols-2 gap-8">
                            <div>
                              <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-4 flex items-center gap-2"><Settings className="w-4 h-4 text-gold-500" /> What&apos;s Included</h4>
                              <ul className="space-y-2.5">{s.details.features.map((f) => (<li key={f} className="flex items-start gap-2.5 text-sm text-gray-700"><CheckCircle2 className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />{f}</li>))}</ul>
                            </div>
                            <div>
                              <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-4 flex items-center gap-2"><Zap className="w-4 h-4 text-amber-500" /> Key Benefits</h4>
                              <ul className="space-y-2.5">{s.details.benefits.map((b) => (<li key={b} className="flex items-start gap-2.5 text-sm text-gray-700"><CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />{b}</li>))}</ul>
                            </div>
                          </div>
                          <div className="mt-8 bg-gold-50 rounded-xl p-5">
                            <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-3">Technologies</h4>
                            <div className="flex flex-wrap gap-2">{s.details.technologies.map((t) => (<span key={t} className="px-3 py-1.5 bg-white rounded-lg text-xs font-medium text-navy-700 border border-gold-100">{t}</span>))}</div>
                          </div>
                          <div className="mt-6 flex flex-wrap gap-3">
                            <Link href="/consultation" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold-500 text-navy-900 text-sm font-semibold hover:bg-gold-600 transition-all">Discuss {s.title} <ArrowRight className="w-4 h-4" /></Link>
                            <Link href="/request-demo" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-all">Request Demo</Link>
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

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-6">Platform Features</h2>
              <div className="space-y-4">
                {["Multi-vendor marketplace with individual seller dashboards", "Mobile money integration (Orange Money, Africell Money)", "Real-time inventory and order management", "AI-powered product recommendations", "Cross-border shipping and logistics tracking", "Secure escrow payment system", "Multi-language and multi-currency support", "Vendor verification and trust scoring"].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-navy-900 to-navy-800 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-white mb-4">Ready to Go Digital?</h3>
              <p className="text-gray-300 text-sm mb-6">Whether you&apos;re a small retailer or an enterprise distributor, Style Mart gives you the tools to sell online — fast.</p>
              <div className="grid grid-cols-2 gap-3">
                {["Fashion", "Electronics", "Food & Agri", "Services", "Health", "Construction"].map((cat) => (
                  <div key={cat} className="bg-white/10 rounded-lg px-3 py-2 text-center">
                    <span className="text-xs font-medium text-gold-300">{cat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-gold-600 to-navy-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Start Selling Online Today</h2>
          <p className="text-lg text-gold-100 mb-8">Join the NIFTECH Style Mart ecosystem and reach customers across Africa.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/consultation" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-navy-900 font-bold hover:bg-gray-100 transition-all shadow-xl">Get Started <ArrowRight className="w-5 h-5" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
