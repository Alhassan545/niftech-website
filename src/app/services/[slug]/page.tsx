"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ArrowLeft, Shield, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getServiceItemBySlug } from "@/data/service-categories";
import { getIcon } from "@/components/ui/icon-map";

export default function ServiceDetailPage() {
  const params = useParams();
  const result = getServiceItemBySlug(params.slug as string);

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-navy-900 mb-4">Service Not Found</h1>
          <Link href="/services"><Button variant="primary">View All Services</Button></Link>
        </div>
      </div>
    );
  }

  const { service, category } = result;
  const Icon = getIcon(service.icon);
  const relatedServices = category.services.filter((s) => s.slug !== service.slug).slice(0, 5);

  return (
    <>
      <section className="relative pt-32 pb-16 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 mb-6">
            <Link href="/services" className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors">
              <ArrowLeft className="w-4 h-4" /> All Services
            </Link>
            <Link href={`/services/category/${category.slug}`} className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors">
              / {category.shortTitle}
            </Link>
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center mb-6">
              <Icon className="w-8 h-8 text-cyber-400" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">{service.title}</h1>
            <p className="mt-4 text-lg text-gray-300">{service.description}</p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-navy-900 mb-4">Key Benefits</h2>
                <ul className="space-y-3">
                  {service.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                      <span className="text-gray-600">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-navy-900 mb-4">Ideal For</h2>
                <div className="flex flex-wrap gap-2">
                  {service.idealFor.map((item) => (
                    <span key={item} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-navy-50 text-navy-700 text-sm font-medium">
                      <Users className="w-3.5 h-3.5" /> {item}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-navy-900 mb-4">Part of: {category.title}</h2>
                <p className="text-gray-600 leading-relaxed">{category.whyNeeded}</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-gradient-to-br from-navy-900 to-navy-800 text-white">
                <Shield className="w-8 h-8 text-cyber-400 mb-4" />
                <h3 className="text-lg font-bold mb-2">Ready to Get Started?</h3>
                <p className="text-gray-300 text-sm mb-4">Contact us to discuss how {service.title.toLowerCase()} can benefit your organization.</p>
                <Link href="/consultation"><Button variant="primary" className="w-full">Book Consultation</Button></Link>
              </div>
              <div className="p-6 rounded-2xl border border-gray-100">
                <h3 className="text-lg font-bold text-navy-900 mb-4">Related Services</h3>
                <ul className="space-y-3">
                  {relatedServices.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`} className="text-sm text-gray-600 hover:text-cyber-600 transition-colors">{s.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-6 rounded-2xl border border-gray-100">
                <h3 className="text-sm font-bold text-navy-900 mb-3">Browse Categories</h3>
                <Link href={`/services/category/${category.slug}`} className="text-sm text-cyber-600 hover:text-cyber-700 font-semibold inline-flex items-center gap-1">
                  {category.shortTitle} ({category.services.length} services) <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
