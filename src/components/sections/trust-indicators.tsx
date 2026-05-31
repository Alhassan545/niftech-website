"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Clock, Lock, Award, Users, HeartHandshake } from "lucide-react";

const indicators = [
  { icon: ShieldCheck, label: "Professional Security", value: "Enterprise-Grade" },
  { icon: Clock, label: "Response Time", value: "< 4 Hours" },
  { icon: Lock, label: "Confidentiality", value: "Guaranteed" },
  { icon: Award, label: "Certified Team", value: "Industry Trained" },
  { icon: Users, label: "Sectors Served", value: "10+ Industries" },
  { icon: HeartHandshake, label: "Client Approach", value: "Long-Term Partnership" },
];

export function TrustIndicators() {
  return (
    <section className="py-12 bg-navy-950 border-y border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {indicators.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="text-center"
            >
              <item.icon className="w-6 h-6 text-cyber-400 mx-auto mb-2" />
              <p className="text-sm font-bold text-white">{item.value}</p>
              <p className="text-xs text-gray-400">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
