"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Users, ArrowRight, Linkedin, Mail, Shield, Briefcase, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { teamMembers, departments } from "@/data/team";

const deptColors: Record<string, { bg: string; border: string; accent: string; icon: string }> = {
  leadership: { bg: "from-amber-500 to-orange-600", border: "border-amber-200", accent: "bg-amber-50", icon: "text-amber-600" },
  technical: { bg: "from-cyber-500 to-blue-600", border: "border-cyber-200", accent: "bg-cyber-50", icon: "text-cyber-600" },
  operations: { bg: "from-emerald-500 to-teal-600", border: "border-emerald-200", accent: "bg-emerald-50", icon: "text-emerald-600" },
  creative: { bg: "from-violet-500 to-purple-600", border: "border-violet-200", accent: "bg-violet-50", icon: "text-violet-600" },
};

export default function TeamPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-cyber-300 mb-6">
              <Users className="w-4 h-4" /> Our People
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              Meet the <span className="gradient-text">NIFTECH Team</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300 max-w-2xl">
              A dedicated team of cybersecurity professionals, engineers, developers, and operations specialists committed to protecting your digital operations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="py-8 bg-navy-950 border-y border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: Users, value: `${teamMembers.length}+`, label: "Team Members" },
              { icon: Briefcase, value: "4", label: "Departments" },
              { icon: Award, value: "50+", label: "Projects Delivered" },
              { icon: Shield, value: "100%", label: "Security Focused" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <stat.icon className="w-5 h-5 text-cyber-400 mx-auto mb-2" />
                <p className="text-xl font-bold text-white">{stat.value}</p>
                <p className="text-[11px] text-gray-400 uppercase tracking-wider">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Sections by Department */}
      {departments.map((dept, deptIndex) => {
        const members = teamMembers.filter((m) => m.department === dept.id);
        if (members.length === 0) return null;
        const colors = deptColors[dept.id] || deptColors.technical;
        return (
          <section key={dept.id} className={`section-padding ${deptIndex % 2 === 0 ? "bg-white" : "bg-gray-50/80"}`}>
            <div className="max-w-7xl mx-auto container-padding">
              {/* Department header */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-12"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-1 h-8 rounded-full bg-gradient-to-b ${colors.bg}`} />
                  <span className={`text-[11px] font-bold uppercase tracking-[0.15em] ${colors.icon}`}>
                    {dept.label}
                  </span>
                </div>
                <p className="text-sm text-gray-500 max-w-lg">{dept.description}</p>
              </motion.div>

              <div className={`grid gap-8 ${members.length === 1 ? "max-w-md mx-auto" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
                {members.map((member, i) => (
                  <motion.div
                    key={member.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="group relative rounded-2xl border border-gray-100 bg-white overflow-hidden hover:shadow-xl hover:border-gray-200 transition-all duration-300"
                  >
                    {/* Top accent bar */}
                    <div className={`h-1 bg-gradient-to-r ${colors.bg}`} />

                    {/* Photo area */}
                    <div className="relative h-72 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center overflow-hidden">
                      {member.image ? (
                        <Image
                          src={member.image}
                          alt={member.imageAlt || member.name}
                          width={400}
                          height={500}
                          style={{ objectPosition: member.imagePosition || "center 30%" }}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="flex flex-col items-center gap-3">
                          <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${colors.bg} flex items-center justify-center shadow-lg`}>
                            <span className="text-2xl font-bold text-white">
                              {member.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                            </span>
                          </div>
                          <span className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">
                            {dept.label}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="p-6">
                      <h3 className="text-lg font-bold text-navy-900 group-hover:text-cyber-600 transition-colors">{member.name}</h3>
                      <p className={`text-sm font-semibold mb-3 ${colors.icon}`}>{member.title}</p>
                      <p className="text-sm text-gray-600 leading-relaxed mb-5">{member.bio}</p>

                      {/* Skills */}
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {member.skills.map((skill) => (
                          <span key={skill} className={`px-2.5 py-1 rounded-md text-[11px] font-medium ${colors.accent} ${colors.icon}`}>
                            {skill}
                          </span>
                        ))}
                      </div>

                      {/* Social */}
                      {(member.linkedin || member.email) && (
                        <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
                          {member.linkedin && (
                            <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 transition-all text-gray-400" aria-label={`${member.name} LinkedIn`}>
                              <Linkedin className="w-4 h-4" />
                            </a>
                          )}
                          {member.email && (
                            <a href={`mailto:${member.email}`} className="w-9 h-9 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center hover:bg-cyber-50 hover:border-cyber-200 hover:text-cyber-600 transition-all text-gray-400" aria-label={`Email ${member.name}`}>
                              <Mail className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* Join CTA */}
      <section className="py-20 gradient-bg-navy relative overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-4xl mx-auto container-padding text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <Shield className="w-12 h-12 text-cyber-400 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Join Our Team
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              We&apos;re always looking for talented cybersecurity professionals, developers, and IT specialists who share our mission.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/careers">
                <Button variant="primary" size="xl">
                  View Open Positions <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/consultation">
                <Button variant="outlineLight" size="xl">
                  Work With NIFTECH
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
