"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { GraduationCap, ArrowRight, Users, Clock, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { trainingPrograms } from "@/data/training";
import { getIcon } from "@/components/ui/icon-map";

export default function TrainingPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-cyber-300 mb-6">
              <GraduationCap className="w-4 h-4" /> Training & Academy
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              Build <span className="gradient-text">Cyber Skills</span> That Matter
            </h1>
            <p className="mt-6 text-lg text-gray-300 max-w-2xl">
              Empower your team with practical cybersecurity knowledge and IT skills through our expert-led training programs, workshops, and seminars.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeading label="Programs" title="Our Training Programs" description="From beginner awareness to advanced ethical hacking, we offer training tailored to your team's needs." centered />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {trainingPrograms.map((program, i) => {
              const Icon = getIcon(program.icon);
              return (
                <motion.div key={program.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                  <div className="group h-full p-6 rounded-2xl border border-gray-100 bg-white hover:border-cyber-200 hover:shadow-xl transition-all duration-300">
                    <div className="w-12 h-12 rounded-xl bg-navy-50 flex items-center justify-center mb-4 group-hover:bg-cyber-50 transition-colors">
                      <Icon className="w-6 h-6 text-navy-600 group-hover:text-cyber-600 transition-colors" />
                    </div>
                    <h3 className="text-lg font-bold text-navy-900 mb-2">{program.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed mb-4">{program.description}</p>
                    <div className="flex flex-wrap gap-3 text-xs text-gray-500 mb-4">
                      <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{program.audience[0]}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{program.duration}</span>
                      <span className="flex items-center gap-1"><Award className="w-3.5 h-3.5" />{program.level}</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {program.topics.slice(0, 3).map((topic) => (
                        <span key={topic} className="px-2 py-0.5 rounded text-xs bg-gray-100 text-gray-600">{topic}</span>
                      ))}
                      {program.topics.length > 3 && (
                        <span className="px-2 py-0.5 rounded text-xs bg-gray-100 text-gray-500">+{program.topics.length - 3} more</span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Packaged Training Solutions */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeading
            label="Packaged Offerings"
            title="Ready-to-Deploy Training Packages"
            description="Pre-designed training packages for specific sectors. Book a session for your team with minimal setup."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
            {[
              { name: "Staff Cyber Awareness Workshop", target: "All organizations", duration: "Half-day / Full-day", desc: "Practical cybersecurity awareness training covering phishing, password safety, social engineering, and safe digital practices for all staff." },
              { name: "School Digital Safety Program", target: "Schools & universities", duration: "2-3 sessions", desc: "Age-appropriate digital safety training for students and educators covering online threats, safe browsing, and responsible digital citizenship." },
              { name: "NGO Digital Protection Orientation", target: "NGOs & INGOs", duration: "Half-day", desc: "Focused security orientation for NGO staff covering data protection, secure field operations, and beneficiary data handling best practices." },
              { name: "SME Security Awareness Session", target: "Small & medium businesses", duration: "Half-day", desc: "Practical security awareness session designed for SME teams covering the most common threats and affordable protective measures." },
            ].map((pkg, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="rounded-2xl border border-gray-200 bg-white p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-base font-bold text-navy-900 mb-1">{pkg.name}</h3>
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyber-50 text-cyber-700 font-semibold">{pkg.target}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-navy-50 text-navy-700 font-semibold">{pkg.duration}</span>
                </div>
                <p className="text-sm text-gray-600 mb-4">{pkg.desc}</p>
                <Link href="/consultation" className="text-sm font-semibold text-cyber-600 hover:text-cyber-700 inline-flex items-center gap-1">
                  Inquire <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 gradient-bg-navy relative overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-4xl mx-auto container-padding text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Custom Training for Your Organization</h2>
          <p className="text-lg text-gray-300 mb-8">Need a tailored training program? We design bespoke curricula based on your industry, team size, and skill requirements.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/consultation"><Button variant="primary" size="xl">Request Custom Training <ArrowRight className="ml-2 w-5 h-5" /></Button></Link>
            <Link href="/solutions"><Button variant="outlineLight" size="xl">View Solution Packages</Button></Link>
          </div>
        </div>
      </section>
    </>
  );
}
