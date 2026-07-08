"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  centered?: boolean;
  light?: boolean;
}

export function SectionHeading({
  label,
  title,
  description,
  centered = true,
  light = false,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.4 }}
      className={`mb-12 md:mb-16 ${centered ? "text-center" : ""}`}
    >
      {label && (
        <span className={`inline-block mb-3 text-[11px] font-bold uppercase tracking-[0.15em] ${
          light ? "text-cyber-400" : "text-cyber-600 dark:text-cyber-400"
        }`}>
          {label}
        </span>
      )}
      <h2
        className={`text-3xl md:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-tight ${
          light ? "text-white" : "text-navy-900 dark:text-white"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base md:text-lg max-w-2xl leading-relaxed ${
            centered ? "mx-auto" : ""
          } ${light ? "text-gray-400" : "text-gray-500 dark:text-gray-400"}`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
