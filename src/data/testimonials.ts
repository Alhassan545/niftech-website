export interface Testimonial {
  id: string;
  name: string;
  title: string;
  company: string;
  content: string;
  rating: number;
  avatar: string;
  featured: boolean;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Ibrahim Sesay",
    title: "Director of IT",
    company: "Freetown Municipal Council",
    content:
      "NIFTECH transformed our approach to cybersecurity. Their team conducted a thorough vulnerability assessment and implemented security measures that have significantly reduced our exposure to threats. Professional, knowledgeable, and reliable.",
    rating: 5,
    avatar: "/images/testimonials/avatar-1.jpg",
    featured: true,
  },
  {
    id: "2",
    name: "Dr. Aminata Kamara",
    title: "Executive Director",
    company: "West Africa Health Initiative",
    content:
      "As an NGO handling sensitive health data, we needed a cybersecurity partner who understood our unique challenges. NIFTECH delivered a comprehensive security framework that protects our data while remaining practical for our team to maintain.",
    rating: 5,
    avatar: "/images/testimonials/avatar-2.jpg",
    featured: true,
  },
  {
    id: "3",
    name: "Mohamed Bangura",
    title: "Managing Director",
    company: "SierraConnect Technologies",
    content:
      "The network infrastructure NIFTECH designed and deployed for our organization is robust and secure. Their ongoing managed IT services have reduced our downtime by over 80%. Highly recommended for any business serious about IT reliability.",
    rating: 5,
    avatar: "/images/testimonials/avatar-3.jpg",
    featured: true,
  },
  {
    id: "4",
    name: "Fatmata Conteh",
    title: "Head of Operations",
    company: "Freetown Commerce Bank",
    content:
      "NIFTECH's compliance support service helped us navigate complex regulatory requirements with confidence. Their team's expertise in both technical security and regulatory frameworks made the entire process smooth and effective.",
    rating: 5,
    avatar: "/images/testimonials/avatar-4.jpg",
    featured: false,
  },
  {
    id: "5",
    name: "David Chen",
    title: "Regional IT Manager",
    company: "Pacific Bridge Consulting",
    content:
      "Working with NIFTECH on our cross-border cybersecurity needs has been excellent. Their understanding of both African and international cybersecurity landscapes brings a unique perspective that's invaluable for organizations operating across regions.",
    rating: 5,
    avatar: "/images/testimonials/avatar-5.jpg",
    featured: true,
  },
  {
    id: "6",
    name: "Mariama Jalloh",
    title: "Principal",
    company: "Freetown International Academy",
    content:
      "NIFTECH's cybersecurity awareness training for our staff was exceptional. The sessions were engaging, practical, and directly relevant to the threats we face as an educational institution. Our team is now significantly more security-conscious.",
    rating: 5,
    avatar: "/images/testimonials/avatar-6.jpg",
    featured: false,
  },
];

export function getFeaturedTestimonials(): Testimonial[] {
  return testimonials.filter((t) => t.featured);
}
