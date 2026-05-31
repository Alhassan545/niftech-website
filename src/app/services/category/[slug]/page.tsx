"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft, CheckCircle2, ChevronRight, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { getCategoryBySlug, serviceCategories } from "@/data/service-categories";
import { getIcon } from "@/components/ui/icon-map";
import { DigitalSolutionsShowcase } from "@/components/sections/digital-solutions-showcase";

const DIGITAL_SOLUTIONS_ID = "custom-development";

export default function ServiceCategoryPage() {
  const params = useParams();
  const category = getCategoryBySlug(params.slug as string);

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-navy-900 mb-4">Category Not Found</h1>
          <Link href="/services"><Button variant="primary">View All Services</Button></Link>
        </div>
      </div>
    );
  }

  if (category.id === DIGITAL_SOLUTIONS_ID) {
    return <DigitalSolutionsShowcase category={category} />;
  }

  const CatIcon = getIcon(category.icon);
  const otherCategories = serviceCategories.filter((c) => c.id !== category.id).slice(0, 6);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/services" className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> All Services
          </Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-6`}>
              <CatIcon className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">{category.title}</h1>
            <p className="mt-4 text-lg text-gray-300 max-w-2xl">{category.description}</p>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-gray-400">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                {category.services.length} Professional Services
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* All Services */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeading
            label={category.shortTitle}
            title={`${category.shortTitle} Services`}
            description={category.overview}
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {category.services.map((service, i) => {
              const SvcIcon = getIcon(service.icon);
              return (
                <motion.div
                  key={service.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.03 }}
                >
                  <Link href={`/services/${service.slug}`}>
                    <div className="group h-full p-6 rounded-2xl border border-gray-100 bg-white hover:border-cyber-200 hover:shadow-xl transition-all duration-300">
                      <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center mb-4 group-hover:bg-cyber-50 transition-colors">
                        <SvcIcon className="w-6 h-6 text-navy-600 group-hover:text-cyber-600 transition-colors" />
                      </div>
                      <h3 className="text-base font-bold text-navy-900 mb-2 group-hover:text-cyber-600 transition-colors">{service.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed mb-3 line-clamp-2">{service.description}</p>
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {service.idealFor.slice(0, 2).map((item) => (
                          <span key={item} className="text-[10px] px-2 py-0.5 rounded-full bg-navy-50 text-navy-600 font-medium">{item}</span>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-cyber-600 group-hover:gap-2 transition-all">
                        Learn More <ChevronRight className="w-4 h-4" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why You Need This */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-4xl mx-auto container-padding">
          <SectionHeading
            label="Why This Matters"
            title={`Why Your Organization Needs ${category.shortTitle}`}
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-lg text-gray-600 leading-relaxed text-center"
          >
            {category.whyNeeded}
          </motion.p>
        </div>
      </section>

      {/* Other Categories */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeading label="Explore More" title="Other Service Categories" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherCategories.map((cat) => {
              const OtherIcon = getIcon(cat.icon);
              return (
                <Link key={cat.id} href={`/services/category/${cat.slug}`}>
                  <div className="group flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:border-cyber-200 hover:shadow-md transition-all">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${cat.color} flex items-center justify-center shrink-0`}>
                      <OtherIcon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-bold text-navy-900 group-hover:text-cyber-600 transition-colors truncate">{cat.shortTitle}</h3>
                      <p className="text-xs text-gray-500">{cat.services.length} services</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-cyber-500 shrink-0" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 gradient-bg-navy relative overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-4xl mx-auto container-padding text-center">
          <Shield className="w-12 h-12 text-cyber-400 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">{category.cta}</h2>
          <p className="text-lg text-gray-300 mb-8">Let NIFTECH help your organization with professional {category.shortTitle.toLowerCase()} services tailored to your needs.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/consultation"><Button variant="primary" size="xl">Book Consultation <ArrowRight className="ml-2 w-5 h-5" /></Button></Link>
            <Link href="/services"><Button variant="outlineLight" size="xl">Browse All Services</Button></Link>
          </div>
        </div>
      </section>
    </>
  );
}
