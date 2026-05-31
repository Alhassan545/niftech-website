"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { solutions } from "@/data/solutions";
import { getIcon } from "@/components/ui/icon-map";

export function SolutionsPreview() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto container-padding">
        <SectionHeading
          label="Branded Solutions"
          title="Purpose-Built Solution Packages"
          description="Productized cybersecurity and IT solutions designed for the specific challenges of your sector. Strategic protection, not generic services."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {solutions.map((sol, i) => {
            const Icon = getIcon(sol.icon);
            return (
              <motion.div
                key={sol.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group rounded-2xl border border-gray-200 bg-white p-6 hover:shadow-xl hover:border-cyber-200 transition-all"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${sol.color} flex items-center justify-center mb-4 shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-navy-900 mb-1">{sol.name}</h3>
                <p className="text-sm text-gray-500 mb-3">{sol.tagline}</p>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">{sol.description}</p>
                <Link
                  href={`/solutions#${sol.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyber-600 group-hover:text-cyber-700 transition-colors"
                >
                  Learn More <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <Link href="/solutions">
            <Button variant="primary" size="lg">
              Explore All Solutions <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
