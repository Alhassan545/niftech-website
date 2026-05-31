import type { MetadataRoute } from "next";

const BASE_URL = "https://niftech-website.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/solutions",
    "/industries",
    "/training",
    "/case-studies",
    "/blog",
    "/contact",
    "/careers",
    "/faq",
    "/cyber-health-check",
    "/emergency",
    "/packages",
    "/resources",
    "/privacy",
    "/terms",
    "/cookies",
    "/demo-center",
    "/demo-center/school-management",
    "/demo-center/hr-management",
    "/demo-center/inventory",
    "/demo-center/business-dashboard",
    "/demo-center/prison-management",
    "/demo-center/clinic-management",
    "/demo-center/customer-management",
    "/demo-center/booking-system",
    "/innovation-lab",
    "/why-niftech",
    "/consultation",
    "/request-demo",
    "/how-we-work",
    "/trust-center",
    "/team",
    "/downloads",
    "/use-cases",
    "/divisions/niftech-secure",
    "/divisions/niftech-cloud",
    "/divisions/niftech-systems",
    "/divisions/niftech-stylemart",
    "/divisions/niftech-labs",
    "/infrastructure",
    "/cloud-services",
    "/hosting",
    "/domain-email",
    "/managed-it",
    "/enterprise-solutions",
    "/ecosystem",
    "/investors",
    "/help-center",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/services" ? 0.9 : route === "/contact" ? 0.9 : 0.7,
  }));

  return staticEntries;
}
