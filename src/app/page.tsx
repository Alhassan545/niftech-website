"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Shield,
  ArrowRight,
  CheckCircle2,
  Globe,
  Users,
  Award,
  Clock,
  ChevronRight,
  Star,
  Lock,
  Zap,
  Target,
  TrendingUp,
  Building2,
  Heart,
  GraduationCap,
  Landmark,
  Store,
  Send,
  Rocket,
  Download,
  Play,
  MessageSquare,
  Cloud,
  Server,
  Brain,
  ShoppingBag,
  Monitor,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { getFeaturedTestimonials } from "@/data/testimonials";
import { getFeaturedPosts } from "@/data/blog-posts";
import { getIcon } from "@/components/ui/icon-map";
import { serviceCategories, getFeaturedCategories } from "@/data/service-categories";
import { SolutionsPreview } from "@/components/sections/solutions-preview";
import { HowWeWork } from "@/components/sections/how-we-work";
import { TrustIndicators } from "@/components/sections/trust-indicators";
import { CTAStrip } from "@/components/sections/cta-strip";
import { HeroSlider } from "@/components/sections/hero-slider";
import { LabsPreview } from "@/components/sections/labs-preview";
import { FAQPreview } from "@/components/sections/faq-preview";
import { UseCasesPreview } from "@/components/sections/use-cases-preview";
import { TechNews } from "@/components/sections/tech-news";
import { StartYourProject } from "@/components/sections/start-your-project";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.4 },
  }),
};


const whyChooseUs = [
  {
    title: "Security-First Approach",
    description:
      "Every solution we deliver is built with security as the foundational principle, not an afterthought.",
    icon: Shield,
  },
  {
    title: "Proven Expertise",
    description:
      "Our team brings certified cybersecurity knowledge and hands-on experience across government, NGO, and private sectors.",
    icon: Award,
  },
  {
    title: "Global Standards, Local Understanding",
    description:
      "We deliver international-grade services with deep understanding of the African business context.",
    icon: Globe,
  },
  {
    title: "End-to-End Solutions",
    description:
      "From risk assessment to implementation and ongoing management, we cover your complete IT and security lifecycle.",
    icon: TrendingUp,
  },
];

const industriesPreview = [
  { name: "Government", icon: Building2 },
  { name: "NGOs", icon: Heart },
  { name: "Education", icon: GraduationCap },
  { name: "Banking & Finance", icon: Landmark },
  { name: "SMEs", icon: Store },
  { name: "Healthcare", icon: Heart },
];

export default function HomePage() {
  const [nlState, setNlState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const testimonials = getFeaturedTestimonials().slice(0, 3);
  const blogPosts = getFeaturedPosts().slice(0, 3);

  async function handleNewsletter(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setNlState("loading");
    const email = new FormData(e.currentTarget).get("email");
    try {
      await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setNlState("success");
    } catch {
      setNlState("error");
    }
  }

  return (
    <>
      {/* ==================== HERO SLIDER ==================== */}
      <HeroSlider />

      {/* ==================== CLIENT TRUST STRIP ==================== */}
      <section className="relative z-10 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12">
            <p className="enterprise-label shrink-0">Trusted across industries</p>
            <div className="flex flex-wrap items-center justify-center gap-8 text-gray-300">
              {["Government Agencies", "Financial Institutions", "NGOs & Non-Profits", "Education", "Healthcare", "SMEs"].map((name) => (
                <span key={name} className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{name}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== NIFTECH ECOSYSTEM DIVISIONS ==================== */}
      <section className="section-padding bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeading
            label="Our Ecosystem"
            title="Five Divisions. One Digital Infrastructure Company."
            description="NIFTECH provides cybersecurity, cloud infrastructure, hosting, enterprise systems, digital commerce platforms, and technology solutions that power businesses across Africa."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
            {[
              { icon: Shield, name: "NIFTECH Secure", desc: "Cybersecurity", color: "from-red-500 to-red-600", href: "/divisions/niftech-secure" },
              { icon: Cloud, name: "NIFTECH Cloud", desc: "Hosting & Cloud", color: "from-blue-500 to-cyan-500", href: "/divisions/niftech-cloud" },
              { icon: Monitor, name: "NIFTECH Systems", desc: "Enterprise Software", color: "from-purple-500 to-indigo-500", href: "/divisions/niftech-systems" },
              { icon: ShoppingBag, name: "NIFTECH Style Mart", desc: "Digital Commerce", color: "from-gold-500 to-amber-500", href: "/divisions/niftech-stylemart" },
              { icon: Brain, name: "NIFTECH Labs", desc: "R&D & Innovation", color: "from-indigo-500 to-purple-500", href: "/divisions/niftech-labs" },
            ].map((div, i) => (
              <motion.div key={div.name} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <Link href={div.href} className="group block text-center p-6 rounded-2xl border border-gray-100 hover:border-gold-200 hover:shadow-xl transition-all duration-300 h-full">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${div.color} flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                    <div.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-sm font-bold text-navy-900 mb-1 group-hover:text-gold-700 transition-colors">{div.name}</h3>
                  <p className="text-xs text-gray-500">{div.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/ecosystem">
              <Button variant="outline" size="lg">
                Explore Full Ecosystem <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <TrustIndicators />

      {/* ==================== FEATURED SERVICES ==================== */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeading
            label="Our Services"
            title="16 Service Categories. 200+ Professional Services."
            description="From cybersecurity and managed IT to web development, systems development, cloud services, and digital innovation — we deliver everything your organization needs."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {getFeaturedCategories().map((category, i) => {
              const CatIcon = getIcon(category.icon);
              return (
                <motion.div
                  key={category.id}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                  variants={fadeUp}
                >
                  <Link href={`/services/category/${category.slug}`}>
                    <div className="enterprise-card group h-full p-6 lg:p-7">
                      <div className="flex items-start justify-between mb-5">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg`}>
                          <CatIcon className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-gray-300 mt-1">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-navy-900 mb-2 group-hover:text-cyber-600 transition-colors">
                        {category.shortTitle}
                      </h3>
                      <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2">
                        {category.overview}
                      </p>
                      <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                        <span className="text-xs font-semibold text-gray-400">{category.services.length} services</span>
                        <span className="flex items-center gap-1 text-sm font-semibold text-cyber-600 group-hover:gap-2 transition-all">
                          Explore <ChevronRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link href="/services">
              <Button variant="outline" size="lg">
                View All {serviceCategories.length} Service Categories
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== WHY CHOOSE US ==================== */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeading
            label="Why NIFTECH"
            title="Why Organizations Trust Us"
            description="We combine deep technical expertise with practical experience to deliver cybersecurity and IT solutions that actually work."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, i) => (
              <motion.div
                key={item.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="relative p-6 rounded-2xl bg-white border border-gray-100 hover:shadow-lg hover:border-gray-200 transition-all duration-300"
              >
                <div className="absolute top-0 left-6 w-8 h-1 rounded-b-full bg-gradient-to-r from-cyber-500 to-blue-600" />
                <div className="w-11 h-11 rounded-xl bg-navy-50 flex items-center justify-center mb-4 mt-2">
                  <item.icon className="w-5 h-5 text-cyber-600" />
                </div>
                <h3 className="text-base font-bold text-navy-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== DIGITAL SOLUTIONS SPOTLIGHT ==================== */}
      <section className="section-padding bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute top-10 right-0 w-96 h-96 bg-cyber-500/10 rounded-full blur-[100px]" />
        <div className="relative max-w-7xl mx-auto container-padding">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyber-500/15 border border-cyber-500/30 text-sm text-cyber-300 mb-6">
                <Rocket className="w-4 h-4" /> Flagship Capability
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Web Development, Custom Systems &{" "}
                <span className="bg-gradient-to-r from-cyber-400 to-blue-400 bg-clip-text text-transparent">
                  Digital Solutions
                </span>
              </h2>
              <p className="text-gray-300 leading-relaxed mb-6">
                We build production-ready websites, web applications, management systems, customer portals,
                dashboards, and automation tools that transform how organizations operate. From concept to
                production — purpose-built for your business.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {[
                  "Corporate Websites",
                  "E-commerce Platforms",
                  "School Management Systems",
                  "Custom CRM & ERP",
                  "Customer Portals",
                  "Process Automation",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-cyber-400 shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/services/category/custom-systems-digital-solutions">
                  <Button variant="primary" size="lg">
                    Explore Digital Solutions <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/consultation">
                  <Button variant="outlineLight" size="lg">Get a Free Quote</Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="hidden lg:grid grid-cols-2 gap-4"
            >
              {[
                { title: "29+", sub: "Digital Services", color: "from-cyber-500 to-blue-600" },
                { title: "5", sub: "Solution Groups", color: "from-violet-500 to-purple-600" },
                { title: "100%", sub: "Custom-Built", color: "from-emerald-500 to-teal-600" },
                { title: "48hr", sub: "Free Proposals", color: "from-orange-500 to-red-500" },
              ].map((card) => (
                <div key={card.title} className={`p-6 rounded-2xl bg-gradient-to-br ${card.color} text-white text-center`}>
                  <span className="block text-3xl font-black">
                    <AnimatedCounter value={card.title} />
                  </span>
                  <span className="block text-sm text-white/80 mt-1">{card.sub}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Solutions Preview */}
      <SolutionsPreview />

      {/* Cyber Health Check CTA */}
      <CTAStrip variant="health-check" />

      {/* ==================== ABOUT / FOUNDER TEASER ==================== */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="relative">
                <div className="w-full h-80 md:h-96 rounded-2xl overflow-hidden shadow-xl">
                  <Image
                    src="/images/alhassan.png"
                    alt="Engr. Alhassan Koroma - Founder"
                    width={600}
                    height={800}
                    className="w-full h-full object-cover object-[center_30%]"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 px-6 py-3 bg-navy-900 rounded-xl text-white text-sm font-medium shadow-xl">
                  Founded with Purpose & Vision
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block mb-3 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-gold-500/10 text-gold-700 border border-gold-500/20">
                About NIFTECH
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                Built on Experience,{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-500">Driven by Vision</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                NIFTECH was founded by{" "}
                <strong>Engr. Alhassan Koroma</strong>, a cybersecurity and ICT
                professional with hands-on experience across government agencies,
                international NGOs, and technology organizations. Holding an MSc in
                Information & Communication Engineering from HUST, China, and a
                B.Sc. in Computer Science, he created NIFTECH to build digital
                infrastructure that empowers organizations across Africa and
                internationally.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Today, NIFTECH is a full digital infrastructure company — providing
                cybersecurity, cloud hosting, enterprise systems, digital commerce,
                and technology solutions that power businesses and institutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/about">
                  <Button variant="primary">
                    Our Story
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/services">
                  <Button variant="ghost">Explore Our Services</Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How We Work */}
      <HowWeWork />

      {/* ==================== INDUSTRIES ==================== */}
      <section className="section-padding gradient-bg-navy relative overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-7xl mx-auto container-padding">
          <SectionHeading
            label="Industries We Serve"
            title="Trusted Across Sectors"
            description="We deliver tailored cybersecurity and IT solutions for organizations across diverse industries."
            light
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {industriesPreview.map((ind, i) => (
              <motion.div
                key={ind.name}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="text-center p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all"
              >
                <ind.icon className="w-8 h-8 text-cyber-400 mx-auto mb-3" />
                <p className="text-sm font-medium text-white">{ind.name}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link href="/industries">
              <Button variant="outlineLight" size="lg">
                View All Industries
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== MISSION & VISION ==================== */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 md:p-10 rounded-2xl bg-gradient-to-br from-navy-900 to-navy-800 text-white"
            >
              <Target className="w-10 h-10 text-gold-400 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Our Mission</h3>
              <p className="text-gray-300 leading-relaxed">
                To provide world-class digital infrastructure — cybersecurity,
                cloud, hosting, enterprise systems, and commerce platforms — that
                enables businesses and institutions across Africa to operate
                securely, scale efficiently, and compete globally.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-8 md:p-10 rounded-2xl bg-gradient-to-br from-cyber-600 to-blue-700 text-white"
            >
              <Globe className="w-10 h-10 text-white/80 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Our Vision</h3>
              <p className="text-white/80 leading-relaxed">
                To become Africa&apos;s leading digital infrastructure company —
                recognized globally for technical excellence, innovation, and
                building the technology backbone that powers the continent&apos;s
                digital transformation. We envision a connected Africa where
                every organization has access to world-class technology
                infrastructure.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==================== TESTIMONIALS ==================== */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeading
            label="Testimonials"
            title="What Our Clients Say"
            description="Organizations across sectors trust NIFTECH to protect their digital operations and strengthen their IT capabilities."
          />

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="relative p-6 lg:p-8 rounded-2xl bg-white border border-gray-100 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="absolute top-0 left-6 w-8 h-1 rounded-b-full bg-gradient-to-r from-amber-400 to-orange-400" />
                <div className="flex gap-0.5 mb-4 mt-1">
                  {Array.from({ length: t.rating }).map((_, si) => (
                    <Star
                      key={si}
                      className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  &ldquo;{t.content}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-navy-600 to-navy-800 flex items-center justify-center">
                    <span className="text-xs font-bold text-white">
                      {t.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy-900">
                      {t.name}
                    </p>
                    <p className="text-[11px] text-gray-400">
                      {t.title}, {t.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== BLOG PREVIEW ==================== */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeading
            label="Insights"
            title="Latest from Our Blog"
            description="Stay informed with expert insights on cybersecurity, IT trends, and digital transformation."
          />

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {blogPosts.map((post, i) => (
              <motion.div
                key={post.slug}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <Link href={`/blog/${post.slug}`}>
                  <div className="group h-full rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300">
                    <div className="h-48 bg-gradient-to-br from-navy-100 to-cyber-50 flex items-center justify-center">
                      <Shield className="w-12 h-12 text-navy-200" />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="px-2 py-1 rounded text-xs font-medium bg-cyber-50 text-cyber-700">
                          {post.category}
                        </span>
                        <span className="text-xs text-gray-400">
                          {post.readTime}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-navy-900 mb-2 group-hover:text-cyber-600 transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/blog">
              <Button variant="outline" size="lg">
                Read All Articles
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== USE CASES PREVIEW ==================== */}
      <UseCasesPreview />

      {/* ==================== NIFTECH LABS ==================== */}
      <LabsPreview />

      {/* ==================== FAQ PREVIEW ==================== */}
      <FAQPreview />

      {/* ==================== LATEST TECH NEWS ==================== */}
      <TechNews />

      {/* ==================== DOWNLOAD CTA ==================== */}
      <section className="py-14 bg-white border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-navy-50 flex items-center justify-center shrink-0">
              <Download className="w-6 h-6 text-navy-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-navy-900">Download Company Profile</h3>
              <p className="text-sm text-gray-500">Get our capability statement, service brochure, and checklists.</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Link href="/downloads">
              <Button variant="primary" size="lg">
                View Downloads <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="/consultation">
              <Button variant="outline" size="lg">
                Book Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Emergency CTA */}
      <CTAStrip variant="emergency" />

      {/* ==================== START YOUR PROJECT ==================== */}
      <StartYourProject />

      {/* ==================== CONSULTATION CTA ==================== */}
      <section className="py-20 gradient-bg-navy relative overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-4xl mx-auto container-padding text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Shield className="w-12 h-12 text-gold-400 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Ready to Transform Your Digital Infrastructure?
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Whether you need cybersecurity, cloud hosting, enterprise systems, or a full digital
              transformation — let&apos;s build the technology foundation for your growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/consultation">
                <Button variant="primary" size="xl">
                  Book Free Consultation
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/request-demo">
                <Button variant="outlineLight" size="xl">
                  Request a Demo
                  <Play className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ==================== NEWSLETTER ==================== */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-3xl mx-auto container-padding text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl md:text-3xl font-bold text-navy-900 mb-3">
              Stay Ahead in Technology
            </h3>
            <p className="text-gray-600 mb-6">
              Subscribe for insights on cybersecurity, cloud infrastructure,
              digital innovation, and technology updates delivered to your inbox.
            </p>
            {nlState === "success" ? (
              <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center gap-3 justify-center p-4 rounded-xl bg-green-50 border border-green-100 max-w-lg mx-auto">
                <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                <p className="text-sm text-green-700">You&apos;re subscribed! Check your inbox for a welcome message.</p>
              </motion.div>
            ) : (
              <>
                <form
                  onSubmit={handleNewsletter}
                  className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
                >
                  <input
                    name="email"
                    type="email"
                    placeholder="Enter your email address"
                    className="input-field flex-1"
                    required
                    aria-label="Email address for newsletter"
                  />
                  <Button variant="primary" type="submit" disabled={nlState === "loading"}>
                    {nlState === "loading" ? "Subscribing..." : "Subscribe"}
                    <Send className="ml-2 w-4 h-4" />
                  </Button>
                </form>
                {nlState === "error" ? (
                  <p className="text-xs text-red-500 mt-3">Something went wrong. Please try again.</p>
                ) : (
                  <p className="text-xs text-gray-400 mt-3">
                    No spam. Unsubscribe anytime. We respect your privacy.
                  </p>
                )}
              </>
            )}
          </motion.div>
        </div>
      </section>
    </>
  );
}
