"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { processSteps } from "@/data/process";
import { getIcon } from "@/components/ui/icon-map";

export function HowWeWork() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto container-padding">
        <SectionHeading
          label="Our Process"
          title="How We Work"
          description="A structured, professional approach to securing your organization and supporting your technology operations."
        />

        <div className="relative mt-12">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-cyber-200 via-cyber-400 to-cyber-200 -translate-y-1/2" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4">
            {processSteps.map((step, i) => {
              const Icon = getIcon(step.icon);
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative bg-white rounded-2xl border border-gray-200 p-6 text-center hover:shadow-lg transition-shadow"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyber-500 to-blue-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-cyber-500/20">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-navy-100 text-navy-700 text-xs font-bold mb-2">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-bold text-navy-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
