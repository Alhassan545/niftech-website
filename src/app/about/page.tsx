"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Shield,
  Target,
  Globe,
  Award,
  BookOpen,
  Briefcase,
  GraduationCap,
  Heart,
  ArrowRight,
  CheckCircle2,
  Users,
  MapPin,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { HowWeWork } from "@/components/sections/how-we-work";
import { CTAStrip } from "@/components/sections/cta-strip";
import { teamMembers } from "@/data/team";
import { boardMembers } from "@/data/board";

const coreValues = [
  {
    title: "Integrity",
    description:
      "We operate with complete transparency, honesty, and ethical standards in every engagement.",
    icon: Shield,
  },
  {
    title: "Excellence",
    description:
      "We deliver world-class cybersecurity and IT solutions that meet and exceed international standards.",
    icon: Award,
  },
  {
    title: "Innovation",
    description:
      "We continuously adopt and adapt cutting-edge technologies to stay ahead of evolving threats.",
    icon: Target,
  },
  {
    title: "Commitment",
    description:
      "We are dedicated to the success of our clients and the security of the communities we serve.",
    icon: Heart,
  },
  {
    title: "Knowledge Sharing",
    description:
      "We believe in empowering organizations through training, mentorship, and knowledge transfer.",
    icon: BookOpen,
  },
  {
    title: "Global Perspective",
    description:
      "We combine international expertise with local understanding to serve clients across borders.",
    icon: Globe,
  },
];

const timeline = [
  {
    year: "Academic Foundation",
    title: "B.Sc. (Hons) Computer Science — Njala University",
    description:
      "Built a solid academic foundation in computer science, gaining core knowledge in programming, networking, systems architecture, and data management.",
  },
  {
    year: "Professional Service",
    title: "Data Entry Officer Electoral Commission of Sierra Leone",
    description:
      "Contributed to national democratic processes through precise data management and technical support during electoral operations.",
  },
  {
    year: "International NGO",
    title: "IT Officer — Cap Anamur German Emergency Doctors",
    description:
      "Managed IT infrastructure for an international humanitarian organization, ensuring reliable systems for critical healthcare delivery operations.",
  },
  {
    year: "Government Service",
    title: "ICT Officer / Network Administrator — Ministry of Agriculture",
    description:
      "Led network administration and ICT operations for a key government ministry, managing infrastructure, supporting digital initiatives, and ensuring secure communications.",
  },
  {
    year: "Certifications",
    title: "CompTIA A+ & Network+ | Cybersecurity & Ethical Hacking Training",
    description:
      "Achieved industry-recognized certifications in IT fundamentals, networking, and cybersecurity, complementing practical experience with formal technical validation.",
  },
  {
    year: "Advanced Studies",
    title:
      "MSc Information & Communication Engineering — Huazhong University of Science and Technology",
    description:
      "Pursuing advanced studies in ICE at one of China's top universities, deepening expertise in network engineering, cybersecurity, and emerging ICT technologies.",
  },
  {
    year: "NIFTECH Founded",
    title: "NIFTECH Cyber Security Firm Established",
    description:
      "Founded NIFTECH to deliver professional cybersecurity and IT solutions to organizations in Sierra Leone, across Africa, and internationally — combining academic rigor with real-world experience.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-cyber-300 mb-6">
              <Users className="w-4 h-4" />
              About NIFTECH
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              Your Trusted{" "}
              <span className="gradient-text">Technology</span>{" "}
              Partner
            </h1>
            <p className="mt-6 text-lg text-gray-300 max-w-2xl">
              NIFTECH Cyber Security Firm is a full-service technology company delivering cybersecurity, managed IT services, web development, systems development, cloud solutions, and digital innovation for SMEs, NGOs, schools, institutions, startups, and enterprises across Sierra Leone, Africa, and globally.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeading
                label="Who We Are"
                title="About NIFTECH"
                centered={false}
              />
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  NIFTECH Cyber Security Firm is a leading technology and
                  cybersecurity company committed to providing innovative,
                  secure, and scalable digital solutions. We specialize in
                  cybersecurity, research and development, managed IT services,
                  software and systems development, Agtech, web and mobile
                  application development, cloud computing, HealthTech, digital
                  transformation, and professional ICT training.
                </p>
                <p>
                  We serve small and medium-sized enterprises, government
                  institutions, non-governmental organizations, educational
                  institutions, startups, and large enterprises. By combining
                  technical expertise with industry best practices, we help
                  clients strengthen cyber resilience, optimize operations,
                  drive digital innovation, and achieve sustainable growth.
                </p>
                <p>
                  Headquartered in Sierra Leone, NIFTECH serves clients across
                  Africa and globally, delivering reliable, high-quality
                  technology solutions that address current challenges and
                  prepare organizations for future opportunities.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="w-full aspect-[3/4] max-h-[550px] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="/images/niftech-office.png"
                  alt="NIFTECH Digital Solutions office building at 190G Wilkinson Road, Freetown"
                  width={1086}
                  height={1448}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Founder Profile */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeading
            label="Leadership"
            title="Meet Our Founder"
            description="The vision and expertise behind NIFTECH Cyber Security Firm."
          />

          <div className="grid lg:grid-cols-5 gap-10 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="w-full aspect-[3/4] rounded-2xl overflow-hidden mb-6 shadow-xl">
                <Image
                  src="/images/alhassan.png"
                  alt="Engr. Alhassan Koroma - Founder & Principal Consultant"
                  width={600}
                  height={800}
                  className="w-full h-full object-cover object-[center_30%]"
                  priority
                />
              </div>
              <h3 className="text-2xl font-bold text-navy-900">
                Engr. Alhassan Koroma
              </h3>
              <p className="text-cyber-600 font-medium">
                Founder & Principal Consultant
              </p>
              <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
                <MapPin className="w-4 h-4" />
                Sierra Leone | China
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-3 space-y-6"
            >
              <div>
                <h4 className="text-lg font-bold text-navy-900 mb-3">
                  Professional Summary
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  Engr. Alhassan Koroma is an emerging cybersecurity and ICT
                  professional with a proven track record across government
                  institutions, international humanitarian organizations, and
                  technology services. He combines a strong academic foundation
                  with practical, hands-on experience in network administration,
                  system management, cybersecurity operations, and ICT support.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-bold text-navy-900 mb-3">
                  Academic Background
                </h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <GraduationCap className="w-5 h-5 text-cyber-500 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-navy-900">
                        MSc Information & Communication Engineering
                      </p>
                      <p className="text-sm text-gray-500">
                        Huazhong University of Science and Technology (HUST), China
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <GraduationCap className="w-5 h-5 text-cyber-500 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-navy-900">
                        B.Sc. (Hons) Computer Science
                      </p>
                      <p className="text-sm text-gray-500">
                        Njala University, Sierra Leone
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-bold text-navy-900 mb-3">
                  Professional Experience
                </h4>
                <ul className="space-y-3">
                  {[
                    {
                      role: "ICT Officer / Network Administrator",
                      org: "Ministry of Agriculture and Food Security",
                    },
                    {
                      role: "IT Officer",
                      org: "Cap Anamur German Emergency Doctors",
                    },
                    {
                      role: "Data Entry Officer",
                      org: "Electoral Commission of Sierra Leone",
                    },
                    {
                      role: "Enumerator and Data Entry Officer",
                      org: "Helen Keller International",
                    },
                  ].map((exp) => (
                    <li key={exp.role} className="flex items-start gap-3">
                      <Briefcase className="w-5 h-5 text-cyber-500 mt-0.5 shrink-0" />
                      <div>
                        <p className="font-semibold text-navy-900">{exp.role}</p>
                        <p className="text-sm text-gray-500">{exp.org}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-bold text-navy-900 mb-3">
                  Certifications & Training
                </h4>
                <ul className="space-y-2">
                  {[
                    "Cyber Security and Ethical Hacking Training",
                    "CompTIA A+",
                    "CompTIA Network+ Certified",
                  ].map((cert) => (
                    <li key={cert} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                      <span className="text-gray-700">{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-bold text-navy-900 mb-3">
                  Core Competencies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Cybersecurity",
                    "Network Administration",
                    "Systems Installation & Configuration",
                    "ICT Support",
                    "Infrastructure Support",
                    "Technical Problem-Solving",
                    "Documentation & Reporting",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-full bg-navy-50 text-navy-700 text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

            </motion.div>
          </div>
        </div>
      </section>

      {/* Board of Directors */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeading
            label="Governance"
            title="Board of Directors & Strategic Leadership"
            description="Distinguished leaders providing strategic direction, governance, and international vision for NIFTECH."
          />

          <div className="space-y-10">
            {boardMembers.map((member) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="grid lg:grid-cols-5 gap-8 lg:gap-10 items-start rounded-3xl border border-gray-100 bg-gradient-to-br from-white to-gray-50 p-6 md:p-10 shadow-sm"
              >
                <div className="lg:col-span-2">
                  <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-xl">
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={600}
                      height={800}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500 text-white text-xs font-semibold shadow-lg">
                      <Award className="w-3.5 h-3.5" />
                      {member.role}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-3 space-y-5">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-navy-900">
                      {member.name}
                    </h3>
                    <p className="text-cyber-600 font-semibold mt-1">
                      {member.title}
                    </p>
                  </div>

                  <p className="text-gray-600 leading-relaxed">
                    {member.summary}
                  </p>

                  <div>
                    <h4 className="text-sm font-bold text-navy-900 uppercase tracking-wider mb-3">
                      Key Highlights
                    </h4>
                    <ul className="space-y-2">
                      {member.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-3">
                          <CheckCircle2 className="w-4 h-4 text-green-500 mt-1 shrink-0" />
                          <span className="text-sm text-gray-700">{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-navy-900 uppercase tracking-wider mb-3">
                      Areas of Expertise
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {member.expertise.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1.5 rounded-full bg-navy-50 text-navy-700 text-sm font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {member.cvUrl && (
                    <a
                      href={member.cvUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex"
                    >
                      <Button variant="outline" size="sm">
                        <Download className="mr-2 w-4 h-4" /> View Full Profile (CV)
                      </Button>
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeading
            label="Our Team"
            title="The People Behind NIFTECH"
            description="Meet the professionals driving our cybersecurity and IT solutions."
          />
          <div className="grid md:grid-cols-2 gap-8">
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border border-gray-100 bg-white overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-72 bg-gradient-to-br from-navy-100 to-cyber-50 overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.imageAlt || member.name}
                    width={600}
                    height={500}
                    style={{ objectPosition: member.imagePosition || "center 30%" }}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-navy-900">{member.name}</h3>
                  <p className="text-sm font-semibold text-cyber-600 mb-3">{member.title}</p>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-4">{member.bio}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {member.skills.slice(0, 4).map((skill) => (
                      <span key={skill} className="px-2.5 py-1 rounded-full bg-navy-50 text-navy-700 text-[11px] font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/team">
              <Button variant="outline" size="lg">
                View Full Team Page <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 md:p-10 rounded-2xl bg-gradient-to-br from-navy-900 to-navy-800 text-white"
            >
              <Target className="w-10 h-10 text-cyber-400 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Our Mission</h3>
              <p className="text-gray-300 leading-relaxed">
                To protect digital assets, strengthen business infrastructure,
                improve cyber resilience, and deliver trusted technical services
                for institutions, enterprises, SMEs, NGOs, schools, and
                government agencies. We are committed to making
                professional-grade cybersecurity accessible to organizations
                that need it most.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-8 md:p-10 rounded-2xl bg-gradient-to-br from-cyber-600 to-blue-700 text-white"
            >
              <Globe className="w-10 h-10 text-white/80 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Our Vision</h3>
              <p className="text-white/80 leading-relaxed">
                To become a leading cybersecurity and IT solutions provider
                recognized across Africa and internationally for technical
                excellence, trusted service delivery, and meaningful
                contribution to digital security and technology empowerment.
                We envision a future where every organization has access to
                world-class cybersecurity protection.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeading
            label="Core Values"
            title="What Drives Us"
            description="Our values are the foundation of every engagement, every solution, and every relationship we build."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {coreValues.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-white border border-gray-100"
              >
                <div className="w-12 h-12 rounded-xl bg-navy-50 flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-navy-600" />
                </div>
                <h3 className="text-lg font-bold text-navy-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto container-padding">
          <SectionHeading
            label="Journey"
            title="The Path to NIFTECH"
            description="A timeline of the academic, professional, and entrepreneurial journey that led to the founding of NIFTECH."
          />

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-navy-200 md:-translate-x-px" />

            {timeline.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`relative flex items-start gap-6 mb-10 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="hidden md:block flex-1" />
                <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-cyber-500 border-4 border-white shadow -translate-x-1.5 md:-translate-x-1.5 mt-2" />
                <div className="flex-1 ml-10 md:ml-0 p-6 rounded-xl bg-gray-50 border border-gray-100">
                  <span className="text-xs font-semibold uppercase tracking-wider text-cyber-600">
                    {item.year}
                  </span>
                  <h4 className="text-base font-bold text-navy-900 mt-1 mb-2">
                    {item.title}
                  </h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <HowWeWork />

      {/* CTA */}
      <section className="py-20 gradient-bg-navy relative overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-4xl mx-auto container-padding text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Partner With Us?
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Whether you need cybersecurity assessment, managed IT support, digital resilience planning, or technical consulting, NIFTECH is your trusted partner.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/consultation">
                <Button variant="primary" size="xl">
                  Book Free Consultation
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/solutions">
                <Button variant="outlineLight" size="xl">
                  Explore Solutions
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Emergency CTA */}
      <CTAStrip variant="emergency" />
    </>
  );
}
