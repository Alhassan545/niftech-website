"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";

const LABEL_MAP: Record<string, string> = {
  about: "About Us",
  services: "Services",
  category: "Category",
  solutions: "Solutions",
  industries: "Industries",
  training: "Training & Academy",
  "case-studies": "Case Studies",
  blog: "Blog",
  contact: "Contact",
  careers: "Careers",
  faq: "FAQ",
  "cyber-health-check": "Cyber Health Check",
  emergency: "Emergency",
  packages: "Packages",
  resources: "Resources",
  privacy: "Privacy Policy",
  terms: "Terms of Service",
};

function formatSegment(segment: string): string {
  if (LABEL_MAP[segment]) return LABEL_MAP[segment];
  return segment
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

interface BreadcrumbsProps {
  className?: string;
}

export function Breadcrumbs({ className = "" }: BreadcrumbsProps) {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) return null;
  if (segments[0] === "admin" || segments[0] === "portal" || segments[0] === "auth") return null;

  const crumbs = segments.map((segment, index) => {
    const href = "/" + segments.slice(0, index + 1).join("/");
    const isLast = index === segments.length - 1;
    return { label: formatSegment(segment), href, isLast };
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://niftech-website.vercel.app",
      },
      ...crumbs.map((crumb, i) => ({
        "@type": "ListItem",
        position: i + 2,
        name: crumb.label,
        ...(crumb.isLast
          ? {}
          : { item: `https://niftech-website.vercel.app${crumb.href}` }),
      })),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav
        aria-label="Breadcrumb"
        className={`flex items-center gap-1.5 text-sm ${className}`}
      >
        <Link
          href="/"
          className="text-gray-400 hover:text-white transition-colors shrink-0"
          aria-label="Home"
        >
          <Home className="w-3.5 h-3.5" />
        </Link>
        {crumbs.map((crumb) => (
          <span key={crumb.href} className="flex items-center gap-1.5">
            <ChevronRight className="w-3 h-3 text-gray-500 shrink-0" />
            {crumb.isLast ? (
              <span className="text-gray-300 font-medium truncate max-w-[200px]">
                {crumb.label}
              </span>
            ) : (
              <Link
                href={crumb.href}
                className="text-gray-400 hover:text-white transition-colors truncate max-w-[200px]"
              >
                {crumb.label}
              </Link>
            )}
          </span>
        ))}
      </nav>
    </>
  );
}
