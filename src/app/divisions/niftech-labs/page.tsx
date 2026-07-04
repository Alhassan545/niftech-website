"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Brain, Shield, Cloud, Server, ShoppingBag, Cpu, ArrowRight, Lightbulb, Rocket, Microscope, ChevronDown, Settings, Zap, CheckCircle2 } from "lucide-react";

interface ResearchArea {
  icon: React.ElementType;
  title: string;
  desc: string;
  color: string;
  details: { overview: string; focus: string[]; outcomes: string[]; technologies: string[] };
}

const researchAreas: ResearchArea[] = [
  {
    icon: Brain, title: "Artificial Intelligence", desc: "Machine learning, NLP, computer vision, and AI-driven automation for enterprise applications.", color: "from-purple-500 to-blue-500",
    details: {
      overview: "NIFTECH Labs' AI research focuses on developing practical, deployable artificial intelligence solutions for African enterprises and institutions. Our AI team works on machine learning models for threat detection, natural language processing for multi-lingual African language support, computer vision for identity verification and document processing, and predictive analytics for business intelligence. We prioritize building AI systems that work reliably in African contexts — handling local languages, adapting to available infrastructure, and solving problems unique to the continent's rapidly digitizing economies.",
      focus: ["Machine learning models for cybersecurity threat detection and anomaly identification", "Natural language processing with support for African languages (Wolof, Mandinka, Fula, etc.)", "Computer vision for document processing, facial recognition, and quality inspection", "Predictive analytics for demand forecasting, risk assessment, and resource optimization", "Conversational AI — chatbots and virtual assistants for customer service automation", "Recommendation engines for ecommerce and content platforms", "Automated data extraction from unstructured documents (invoices, forms, reports)", "Edge AI models optimized for low-bandwidth and low-compute environments"],
      outcomes: ["AI-powered threat detection engine integrated into NIFTECH SOC services", "Multi-lingual chatbot supporting 4 African languages for government services", "Document OCR system processing 10,000+ forms per day for financial institutions", "Demand forecasting model reducing inventory waste by 30% for retail clients", "Real-time fraud detection system for mobile money transactions"],
      technologies: ["Python", "TensorFlow", "PyTorch", "Hugging Face", "OpenCV", "scikit-learn", "FastAPI", "ONNX Runtime"],
    },
  },
  {
    icon: Shield, title: "Cybersecurity Research", desc: "Threat intelligence, zero-day research, cryptography, and next-gen security protocols.", color: "from-red-500 to-pink-500",
    details: {
      overview: "Our cybersecurity research division investigates emerging threats, develops new defensive technologies, and contributes to the global security community. We maintain active threat intelligence feeds focused on threats targeting African organizations and infrastructure. Our research covers zero-day vulnerability discovery, malware analysis, cryptographic protocol design, and next-generation authentication systems. The findings from our research directly improve NIFTECH Secure's services and are shared with the broader security community through responsible disclosure and published advisories.",
      focus: ["Threat intelligence gathering and analysis focused on Africa-targeted attacks", "Zero-day vulnerability research and responsible disclosure", "Malware reverse engineering and behavioral analysis", "Cryptographic protocol research and post-quantum cryptography preparation", "Biometric authentication — fingerprint, facial, and voice recognition systems", "Network traffic analysis and anomaly detection algorithms", "Social engineering research — understanding attack patterns in African contexts", "IoT security — securing connected devices in smart city and industrial deployments"],
      outcomes: ["3 zero-day vulnerabilities responsibly disclosed to major software vendors", "Threat intelligence feed covering 500+ Africa-specific indicators of compromise", "NIFTECH SecureID biometric verification system used by 2 financial institutions", "Custom IDS/IPS rules detecting 15+ Africa-targeted malware families", "Published research papers on mobile money fraud patterns in West Africa"],
      technologies: ["YARA", "Ghidra", "IDA Pro", "Wireshark", "Suricata", "MITRE ATT&CK", "OpenSSL", "eBPF"],
    },
  },
  {
    icon: Cloud, title: "Cloud Systems", desc: "Distributed computing, edge infrastructure, serverless architectures, and multi-cloud optimization.", color: "from-blue-500 to-cyan-500",
    details: {
      overview: "NIFTECH Labs' cloud research focuses on solving the unique challenges of cloud computing in Africa — high latency to major cloud regions, intermittent connectivity, cost optimization for emerging markets, and data sovereignty requirements. We research edge computing architectures that bring computation closer to users, multi-cloud strategies that leverage the best of each provider, serverless patterns that minimize operational overhead, and hybrid cloud designs for organizations with strict data residency requirements. Our Africa Cloud Connect initiative aims to build a low-latency cloud network optimized for Sub-Saharan African markets.",
      focus: ["Edge computing — deploying computation nodes closer to African users for lower latency", "Multi-cloud orchestration — automated workload distribution across AWS, Azure, and GCP", "Serverless architecture patterns for cost-efficient, event-driven applications", "Hybrid cloud solutions for data sovereignty and regulatory compliance", "Cloud cost optimization — reducing cloud spend by 30-50% through right-sizing", "Container orchestration research — Kubernetes optimization for resource-constrained environments", "CDN and content delivery optimization for African network conditions", "Offline-first cloud architectures for intermittent connectivity environments"],
      outcomes: ["Africa Cloud Connect prototype achieving 40% latency reduction for West African users", "Multi-cloud deployment framework automating workload placement across 3 providers", "Serverless cost optimization toolkit saving clients average 35% on cloud spend", "Edge computing pilot serving 5,000 users with sub-50ms response times", "Published benchmark comparing cloud provider performance from African locations"],
      technologies: ["Kubernetes", "Terraform", "AWS Lambda", "Azure Functions", "Cloudflare Workers", "Docker Swarm", "Prometheus", "Istio"],
    },
  },
  {
    icon: Server, title: "Digital Infrastructure", desc: "Network optimization, data center design, IoT infrastructure, and connectivity solutions for Africa.", color: "from-green-500 to-emerald-500",
    details: {
      overview: "Africa's digital transformation requires innovative infrastructure solutions. NIFTECH Labs researches network optimization for African conditions, data center design for tropical climates, IoT infrastructure for smart cities and agriculture, and connectivity solutions for underserved areas. Our research addresses the practical challenges of building reliable digital infrastructure in environments with unreliable power, high temperatures, limited fiber connectivity, and rapidly growing user bases. We develop solutions that are resilient, energy-efficient, and economically viable for African markets.",
      focus: ["Network optimization — reducing latency and improving reliability on African networks", "Data center design for tropical climates — cooling efficiency and power optimization", "IoT infrastructure — sensor networks for agriculture, water, energy, and transportation", "Last-mile connectivity solutions — mesh networks, satellite, and TV white space", "Solar-powered infrastructure for off-grid and remote deployments", "Network monitoring and management tools for ISPs and enterprises", "SD-WAN research for optimizing multi-site connectivity", "5G and next-gen mobile network research for African deployments"],
      outcomes: ["Solar-powered micro data center prototype running 24/7 on renewable energy", "IoT water monitoring system deployed in 3 rural communities", "Network optimization toolkit reducing packet loss by 60% on African networks", "Mesh networking solution providing connectivity to 500+ users in underserved area", "Published research on energy-efficient data center cooling in tropical climates"],
      technologies: ["Raspberry Pi", "LoRaWAN", "MQTT", "Grafana", "pfSense", "OpenWrt", "Ansible", "Zabbix"],
    },
  },
  {
    icon: ShoppingBag, title: "Smart Commerce", desc: "AI-powered commerce, supply chain optimization, predictive analytics, and digital payments.", color: "from-gold-500 to-amber-500",
    details: {
      overview: "Smart Commerce research at NIFTECH Labs combines artificial intelligence with deep understanding of African trade patterns to build next-generation commerce solutions. We research AI-powered product recommendations that account for African purchasing behaviors, supply chain optimization for complex informal trade networks, predictive analytics for demand forecasting in volatile markets, and digital payment innovations including mobile money interoperability and blockchain-based trade finance. Our SmartCommerce AI product is a direct result of this research.",
      focus: ["AI product recommendation engines trained on African shopping behavior data", "Supply chain optimization for multi-modal logistics (road, rail, sea, air)", "Demand forecasting for seasonal and volatile African markets", "Mobile money interoperability — seamless payments across different providers", "Blockchain-based trade finance for cross-border African commerce", "Dynamic pricing algorithms considering market conditions and competition", "Customer segmentation using behavioral data and purchasing patterns", "Inventory optimization balancing stockout risk against carrying costs"],
      outcomes: ["SmartCommerce AI increasing average order value by 23% for pilot retailers", "Supply chain optimizer reducing delivery times by 35% for logistics clients", "Demand forecasting model with 85% accuracy for seasonal product categories", "Cross-border mobile money prototype enabling transfers between 3 countries", "Published analysis of informal trade patterns in West African markets"],
      technologies: ["Python", "TensorFlow", "Apache Kafka", "PostgreSQL", "Redis", "Solidity", "React Native", "Apache Spark"],
    },
  },
  {
    icon: Cpu, title: "Enterprise Automation", desc: "Workflow automation, RPA, intelligent document processing, and business process optimization.", color: "from-indigo-500 to-violet-500",
    details: {
      overview: "Enterprise Automation research at NIFTECH Labs focuses on eliminating repetitive, manual business processes through intelligent automation. We develop robotic process automation (RPA) bots, intelligent document processing systems, workflow engines, and AI-powered decision support tools. Our research pays special attention to automating processes common in African enterprises — government form processing, regulatory compliance documentation, multi-language document handling, and workflows that bridge digital and paper-based processes. The goal is to free human workers from routine tasks so they can focus on high-value activities.",
      focus: ["Robotic Process Automation (RPA) for repetitive data entry and form processing", "Intelligent Document Processing — OCR, classification, and data extraction", "Workflow automation engines with approval chains and escalation rules", "Business process mining — discovering optimization opportunities from system logs", "AI-powered decision support for loan approvals, claims processing, and resource allocation", "Email automation — intelligent routing, auto-responses, and follow-up scheduling", "Integration automation — connecting legacy systems with modern applications", "Report generation automation — scheduled, parameterized, and self-service reporting"],
      outcomes: ["RPA bots processing 50,000+ government forms per month with 99% accuracy", "Intelligent document system reducing loan application processing from 5 days to 4 hours", "Workflow engine automating procurement approval for a 500-person organization", "Process mining analysis identifying $200K in annual efficiency savings for a client", "Auto-generated compliance reports saving 40 hours per month for a financial institution"],
      technologies: ["UiPath", "Python", "Tesseract OCR", "Apache Airflow", "n8n", "Celery", "Power Automate", "Camunda"],
    },
  },
];

const pipeline = [
  { status: "Research", title: "AI-Powered Threat Detection Engine", desc: "ML-based system that detects and responds to cyber threats in real-time." },
  { status: "Development", title: "Africa Cloud Connect", desc: "Low-latency cloud network optimized for Sub-Saharan African markets." },
  { status: "Beta", title: "SmartCommerce AI", desc: "AI product recommendations and demand forecasting for African retailers." },
  { status: "Launching", title: "NIFTECH SecureID", desc: "Biometric identity verification system for financial and government services." },
];

export default function NiftechLabsPage() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-navy-950 via-indigo-900 to-navy-800 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-20 w-80 h-80 bg-indigo-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-purple-500 rounded-full blur-[150px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-6">
              <Microscope className="w-4 h-4 text-indigo-400" />
              <span className="text-sm font-medium text-indigo-300">NIFTECH Labs — R&D Division</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Research & <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Innovation</span>
            </h1>
            <p className="text-lg text-gray-300 mb-4 leading-relaxed">
              Pioneering the future of technology in Africa. NIFTECH Labs drives R&D in AI, cybersecurity, cloud systems, and digital infrastructure — turning research into real-world solutions.
            </p>
            <p className="text-sm text-indigo-200/60 mb-8">Click any research area below to explore the full details.</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/consultation" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold hover:from-indigo-600 hover:to-purple-600 transition-all shadow-lg">
                Partner With Us <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/careers" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-white font-medium hover:bg-white/5 transition-all">
                Join Our Research Team
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Research Areas</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Six core research pillars driving innovation. Click any area for full details.</p>
          </div>
          <div className="space-y-4">
            {researchAreas.map((s, i) => {
              const isOpen = expanded === s.title;
              return (
                <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className={`rounded-2xl border transition-all duration-300 ${isOpen ? "border-indigo-300 shadow-xl shadow-indigo-100/50" : "border-gray-100 hover:border-indigo-200 hover:shadow-lg"}`}>
                  <button onClick={() => setExpanded(isOpen ? null : s.title)} className="w-full flex items-center gap-4 p-6 text-left cursor-pointer">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-gradient-to-r ${s.color} shadow-lg`}>
                      <s.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-navy-900 text-lg">{s.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{s.desc}</p>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-indigo-500" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }} className="overflow-hidden">
                        <div className="px-6 pb-8 border-t border-gray-100">
                          <div className="mt-6 mb-8">
                            <h4 className="text-sm font-bold uppercase tracking-wider text-indigo-600 mb-3">Overview</h4>
                            <p className="text-gray-700 leading-relaxed">{s.details.overview}</p>
                          </div>
                          <div className="grid md:grid-cols-2 gap-8">
                            <div>
                              <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-4 flex items-center gap-2"><Settings className="w-4 h-4 text-indigo-500" /> Research Focus</h4>
                              <ul className="space-y-2.5">{s.details.focus.map((f) => (<li key={f} className="flex items-start gap-2.5 text-sm text-gray-700"><CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />{f}</li>))}</ul>
                            </div>
                            <div>
                              <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-4 flex items-center gap-2"><Zap className="w-4 h-4 text-gold-500" /> Key Outcomes</h4>
                              <ul className="space-y-2.5">{s.details.outcomes.map((o) => (<li key={o} className="flex items-start gap-2.5 text-sm text-gray-700"><CheckCircle2 className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />{o}</li>))}</ul>
                            </div>
                          </div>
                          <div className="mt-8 bg-indigo-50 rounded-xl p-5">
                            <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-3">Technologies & Tools</h4>
                            <div className="flex flex-wrap gap-2">{s.details.technologies.map((t) => (<span key={t} className="px-3 py-1.5 bg-white rounded-lg text-xs font-medium text-navy-700 border border-indigo-100">{t}</span>))}</div>
                          </div>
                          <div className="mt-6 flex flex-wrap gap-3">
                            <Link href="/consultation" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-500 text-white text-sm font-semibold hover:bg-indigo-600 transition-all">Partner on {s.title} <ArrowRight className="w-4 h-4" /></Link>
                            <Link href="/careers" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-all">Join This Team</Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Product Pipeline</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">What we&apos;re building next — from research to production.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {pipeline.map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase ${item.status === "Research" ? "bg-purple-100 text-purple-700" : item.status === "Development" ? "bg-blue-100 text-blue-700" : item.status === "Beta" ? "bg-amber-100 text-amber-700" : "bg-green-100 text-green-700"}`}>{item.status}</span>
                </div>
                <h3 className="text-lg font-bold text-navy-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {[
              { icon: Lightbulb, title: "Ideation", desc: "Continuous research into emerging technologies and their applications for African markets." },
              { icon: Rocket, title: "Incubation", desc: "Rapid prototyping and testing of new solutions with real-world partners and clients." },
              { icon: Microscope, title: "Publication", desc: "Contributing to global tech knowledge through papers, open-source tools, and partnerships." },
            ].map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="text-center p-8">
                <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8 text-indigo-500" />
                </div>
                <h3 className="text-lg font-bold text-navy-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-indigo-600 to-navy-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Collaborate With NIFTECH Labs</h2>
          <p className="text-lg text-indigo-100 mb-8">Partner with us on research, invest in innovation, or join our world-class team.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/investors" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-navy-900 font-bold hover:bg-gray-100 transition-all shadow-xl">Partnership Opportunities <ArrowRight className="w-5 h-5" /></Link>
            <Link href="/careers" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-white/20 text-white font-semibold hover:bg-white/5 transition-all">View Open Positions</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
