"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Building2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getCaseStudyBySlug, caseStudies } from "@/data/case-studies";

export default function CaseStudyDetailPage() {
  const params = useParams();
  const study = getCaseStudyBySlug(params.slug as string);

  if (!study) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-navy-900 mb-4">Case Study Not Found</h1>
          <Link href="/case-studies"><Button variant="primary">View All Case Studies</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <section className="relative pt-32 pb-16 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/case-studies" className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Case Studies
          </Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-cyber-500/20 text-cyber-300 border border-cyber-500/30">{study.industry}</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight">{study.title}</h1>
            <div className="flex items-center gap-2 mt-4 text-sm text-gray-400">
              <Building2 className="w-4 h-4" /> {study.client}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto container-padding">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {study.metrics.map((metric) => (
              <div key={metric.label} className="p-6 rounded-xl bg-gradient-to-br from-navy-50 to-cyber-50 text-center">
                <div className="text-2xl font-bold text-navy-900">{metric.value}</div>
                <div className="text-sm text-gray-600 mt-1">{metric.label}</div>
              </div>
            ))}
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-bold text-navy-900 mb-3">The Challenge</h2>
              <p className="text-gray-600 leading-relaxed">{study.challenge}</p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-navy-900 mb-3">Our Solution</h2>
              <p className="text-gray-600 leading-relaxed">{study.solution}</p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-navy-900 mb-3">Results</h2>
              <p className="text-gray-600 leading-relaxed">{study.results}</p>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-gray-100 flex flex-wrap gap-2">
            {study.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 rounded-full text-xs bg-gray-100 text-gray-600">{tag}</span>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-gray-100">
            <h3 className="text-xl font-bold text-navy-900 mb-6">More Case Studies</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {caseStudies.filter((cs) => cs.slug !== study.slug).slice(0, 2).map((cs) => (
                <Link key={cs.slug} href={`/case-studies/${cs.slug}`} className="p-4 rounded-xl border border-gray-100 hover:border-cyber-200 hover:shadow-md transition-all">
                  <span className="text-xs text-cyber-600 font-medium">{cs.industry}</span>
                  <h4 className="text-base font-bold text-navy-900 mt-1 line-clamp-2">{cs.title}</h4>
                  <p className="text-sm text-gray-500 mt-1">{cs.client}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
