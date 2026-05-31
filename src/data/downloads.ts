export interface DownloadItem {
  id: string;
  title: string;
  description: string;
  fileType: "PDF" | "DOCX" | "XLSX";
  fileSize: string;
  category: "company" | "service" | "checklist";
  href: string;
  icon: string;
}

export const downloads: DownloadItem[] = [
  {
    id: "company-profile",
    title: "NIFTECH Company Profile",
    description: "Comprehensive overview of NIFTECH Cyber Security Firm — our services, capabilities, team, and track record.",
    fileType: "PDF",
    fileSize: "2.4 MB",
    category: "company",
    href: "/downloads/company-profile.pdf",
    icon: "Building2",
  },
  {
    id: "service-brochure",
    title: "Service Brochure",
    description: "Detailed brochure covering all 15+ service categories across cybersecurity, IT, web, cloud, and digital solutions.",
    fileType: "PDF",
    fileSize: "3.1 MB",
    category: "service",
    href: "/downloads/service-brochure.pdf",
    icon: "FileText",
  },
  {
    id: "cybersecurity-checklist",
    title: "Cybersecurity Checklist",
    description: "Essential cybersecurity measures every organization should implement — a practical, actionable guide for businesses and institutions.",
    fileType: "PDF",
    fileSize: "640 KB",
    category: "checklist",
    href: "/downloads/cybersecurity-checklist.pdf",
    icon: "Shield",
  },
  {
    id: "consultation-guide",
    title: "Consultation Guide",
    description: "Prepare for your first consultation — a guide with key information and questions to help us serve you best.",
    fileType: "PDF",
    fileSize: "420 KB",
    category: "checklist",
    href: "/downloads/consultation-guide.pdf",
    icon: "ClipboardCheck",
  },
];

export function getDownloadsByCategory(category: DownloadItem["category"]): DownloadItem[] {
  return downloads.filter((d) => d.category === category);
}
