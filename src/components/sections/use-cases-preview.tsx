"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, AlertTriangle, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { useCases } from "@/data/use-cases";
import { getIcon } from "@/components/ui/icon-map";

export function UseCasesPreview() {
  const featured = useCases.slice(0, 3);

  return (
    <section className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto container-padding">
        <SectionHeading
          label="Use Cases"
          title="Real-World Results"
          description="See how NIFTECH helps organizations solve cybersecurity, IT, and digital transformation challenges."
        />

        <div className="grid md:grid-cols-3 gap-6">
          {featured.map((uc, i) => {
            const Icon = getIcon(uc.icon);
            return (
              <motion.div
                key={uc.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative rounded-2xl bg-white border border-gray-100 p-6 hover:shadow-lg transition-shadow duration-300 flex flex-col"
              >
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${uc.color} flex items-center justify-center mb-4`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-base font-bold text-navy-900 mb-1">{uc.title}</h3>
                <p className="text-xs text-gray-500 mb-3">{uc.client} · {uc.industry}</p>

                <div className="flex items-start gap-2 mb-2">
                  <AlertTriangle className="w-3.5 h-3.5 text-red-400 mt-0.5 shrink-0" />
                  <p className="text-xs text-gray-600 line-clamp-2">{uc.challenge}</p>
                </div>
                <div className="flex items-start gap-2 mt-auto pt-2">
                  <TrendingUp className="w-3.5 h-3.5 text-green-500 mt-0.5 shrink-0" />
                  <p className="text-xs text-green-700 font-medium line-clamp-2">{uc.outcome}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link href="/use-cases">
            <Button variant="outline" size="lg">
              View All Use Cases <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
