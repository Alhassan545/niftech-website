export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const faqs: FAQ[] = [
  {
    id: "1",
    question: "What cybersecurity services does NIFTECH provide?",
    answer:
      "NIFTECH provides a comprehensive range of cybersecurity services including penetration testing, vulnerability assessments, network security, security monitoring, incident response, risk assessments, cloud security, compliance support, email security, and endpoint protection. Our services are designed for organizations of all sizes, from SMEs to government agencies and international NGOs.",
    category: "Cybersecurity",
  },
  {
    id: "2",
    question: "How much do your cybersecurity services cost?",
    answer:
      "Our pricing is tailored to each organization's specific needs, size, and risk profile. We offer flexible engagement models including project-based pricing, monthly retainer agreements, and managed service packages. Contact us for a free initial consultation where we can understand your requirements and provide a transparent quote.",
    category: "Pricing",
  },
  {
    id: "3",
    question: "How do I request a consultation with NIFTECH?",
    answer:
      "You can request a consultation through our website's consultation form, by emailing us at alhassankoroma54@gmail.com, or by calling our office during business hours. We also offer WhatsApp support for quick inquiries. Initial consultations are free and carry no obligation.",
    category: "Consultation",
  },
  {
    id: "4",
    question: "Do you offer cybersecurity training for organizations?",
    answer:
      "Yes, we offer comprehensive cybersecurity awareness training programs tailored for organizations. Our training covers phishing awareness, password security, social engineering defense, data protection, and safe internet practices. We provide both in-person and remote training options, with customizable content for different audience levels from executive briefings to technical deep-dives.",
    category: "Training",
  },
  {
    id: "5",
    question: "What is your response time for security incidents?",
    answer:
      "For clients on our managed security services or incident response retainer, we guarantee initial response within 1 hour for critical incidents and 4 hours for non-critical incidents. For emergency engagements without a retainer, we aim to respond within 24 hours. Our incident response team is available around the clock for active retainer clients.",
    category: "Support",
  },
  {
    id: "6",
    question: "What are managed IT services and how can they benefit my business?",
    answer:
      "Managed IT services provide comprehensive, outsourced IT management for your organization under a predictable monthly fee. This includes help desk support, infrastructure monitoring, security management, backup management, patch management, and strategic IT planning. The primary benefits are reduced IT costs, access to a full team of specialists, proactive issue prevention, and the freedom to focus on your core business.",
    category: "Managed Services",
  },
  {
    id: "7",
    question: "How do I onboard my business with NIFTECH?",
    answer:
      "Our onboarding process begins with an initial consultation to understand your needs and environment. We then conduct a baseline assessment of your current IT and security posture, develop a tailored service proposal, and upon agreement, begin a structured onboarding process that includes documentation, system access setup, and initial service activation. The entire onboarding typically takes 2 to 4 weeks depending on scope.",
    category: "Onboarding",
  },
  {
    id: "8",
    question: "Does NIFTECH serve clients outside Sierra Leone?",
    answer:
      "Yes, NIFTECH serves clients internationally. While our primary operations are based in Sierra Leone and we have strong roots across West Africa, we provide remote cybersecurity services, consulting, and managed IT support to organizations globally. Our founder's international exposure and training ensure we operate at global standards.",
    category: "General",
  },
  {
    id: "9",
    question: "Can NIFTECH help with regulatory compliance?",
    answer:
      "Absolutely. We help organizations achieve and maintain compliance with various regulatory frameworks and standards including ISO 27001, GDPR, PCI DSS, and regional data protection regulations. Our services include gap analysis, policy development, control implementation, audit preparation, and ongoing compliance monitoring.",
    category: "Cybersecurity",
  },
  {
    id: "10",
    question: "What industries does NIFTECH specialize in?",
    answer:
      "We serve a diverse range of industries including government agencies, NGOs, education, healthcare, banking and finance, SMEs, startups, telecommunications, e-commerce, and private enterprises. Our team's broad experience across sectors allows us to understand industry-specific challenges and deliver tailored solutions.",
    category: "General",
  },
  {
    id: "11",
    question: "Do you offer internship or career opportunities?",
    answer:
      "Yes, NIFTECH is committed to developing the next generation of cybersecurity and IT professionals. We offer internship programs, graduate trainee positions, and full-time roles as they become available. Visit our Careers page for current opportunities and to submit your application to our talent pipeline.",
    category: "Careers",
  },
  {
    id: "12",
    question: "What makes NIFTECH different from other IT service providers?",
    answer:
      "NIFTECH combines deep cybersecurity expertise with practical IT service delivery experience. Founded by a professional with hands-on experience across government, NGOs, and private sector, we understand the real-world challenges organizations face. Our differentiators include our security-first approach to all IT services, our commitment to knowledge transfer, our understanding of the African business context, and our international standards of service delivery.",
    category: "General",
  },
];

export function getFAQsByCategory(category: string): FAQ[] {
  return faqs.filter((f) => f.category === category);
}

export function getFAQCategories(): string[] {
  return Array.from(new Set(faqs.map((f) => f.category)));
}
