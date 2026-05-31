export interface HeroSlide {
  id: string;
  headline: string;
  subheadline: string;
  cta: { label: string; href: string };
  ctaSecondary?: { label: string; href: string };
  image: string;
}

export const heroSlides: HeroSlide[] = [
  {
    id: "infrastructure",
    headline: "Africa's Digital Infrastructure Company.",
    subheadline: "Cybersecurity, cloud hosting, enterprise systems, digital commerce, and technology solutions — powering businesses and institutions across Africa.",
    cta: { label: "Book Free Consultation", href: "/consultation" },
    ctaSecondary: { label: "Explore Ecosystem", href: "/ecosystem" },
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1920&q=80",
  },
  {
    id: "cloud",
    headline: "Cloud & Hosting. Enterprise-Grade.",
    subheadline: "From shared hosting to fully managed cloud — scalable infrastructure on AWS, Azure, and Google Cloud with 99.99% uptime guarantee.",
    cta: { label: "View Hosting Plans", href: "/hosting" },
    ctaSecondary: { label: "Cloud Services", href: "/cloud-services" },
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80",
  },
  {
    id: "secure",
    headline: "Cybersecurity That Protects.",
    subheadline: "24/7 SOC monitoring, penetration testing, incident response, and security awareness training. NIFTECH Secure guards your digital assets.",
    cta: { label: "Security Assessment", href: "/divisions/niftech-secure" },
    ctaSecondary: { label: "Emergency Response", href: "/emergency" },
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f2?w=1920&q=80",
  },
  {
    id: "systems",
    headline: "Enterprise Systems. Built for Scale.",
    subheadline: "Prison management, school systems, HR platforms, ERP solutions, and custom enterprise software — deployed in 6+ countries.",
    cta: { label: "View Live Demos", href: "/demo-center" },
    ctaSecondary: { label: "Request Custom System", href: "/consultation" },
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1920&q=80",
  },
  {
    id: "innovation",
    headline: "Innovation. Research. AI.",
    subheadline: "NIFTECH Labs drives R&D in artificial intelligence, cybersecurity, cloud systems, and smart commerce — turning research into real-world products.",
    cta: { label: "Explore NIFTECH Labs", href: "/divisions/niftech-labs" },
    ctaSecondary: { label: "Partner With Us", href: "/investors" },
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1920&q=80",
  },
];
