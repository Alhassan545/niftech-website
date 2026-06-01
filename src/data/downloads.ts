export interface DownloadItem {
  id: string;
  title: string;
  description: string;
  fileType: "PDF" | "DOCX" | "XLSX" | "HTML";
  fileSize: string;
  category: "company" | "service" | "checklist";
  href: string;
  icon: string;
}

export const downloads: DownloadItem[] = [
  {
    id: "company-profile",
    title: "NIFTECH Company Profile",
    description: "Comprehensive overview of NIFTECH Digital Infrastructure — our divisions, services, capabilities, leadership, and track record.",
    fileType: "HTML",
    fileSize: "45 KB",
    category: "company",
    href: "/api/downloads/company-profile",
    icon: "Building2",
  },
  {
    id: "service-brochure",
    title: "Service Brochure",
    description: "Detailed brochure covering all 15+ service categories across cybersecurity, cloud, IT infrastructure, web, and enterprise solutions.",
    fileType: "HTML",
    fileSize: "60 KB",
    category: "service",
    href: "/api/downloads/service-brochure",
    icon: "FileText",
  },
  {
    id: "cybersecurity-checklist",
    title: "Cybersecurity Checklist",
    description: "Essential cybersecurity measures every organization should implement — a practical, actionable guide for businesses and institutions.",
    fileType: "HTML",
    fileSize: "35 KB",
    category: "checklist",
    href: "/api/downloads/cybersecurity-checklist",
    icon: "Shield",
  },
  {
    id: "consultation-guide",
    title: "Consultation Guide",
    description: "Prepare for your first consultation — a guide with key information and questions to help us serve you best.",
    fileType: "HTML",
    fileSize: "30 KB",
    category: "checklist",
    href: "/api/downloads/consultation-guide",
    icon: "ClipboardCheck",
  },
];

export function getDownloadsByCategory(category: DownloadItem["category"]): DownloadItem[] {
  return downloads.filter((d) => d.category === category);
}
