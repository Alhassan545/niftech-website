export interface ServiceItem {
  title: string;
  slug: string;
  description: string;
  icon: string;
  benefits: string[];
  idealFor: string[];
  featured?: boolean;
  subgroup?: string;
}

export interface ServiceCategory {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  overview: string;
  description: string;
  icon: string;
  color: string;
  featured: boolean;
  order: number;
  services: ServiceItem[];
  whyNeeded: string;
  cta: string;
}

// Import parts
import { categoriesPart1 } from "./service-categories-part1";
import { categoriesPart2 } from "./service-categories-part2";

export const serviceCategories: ServiceCategory[] = [
  ...categoriesPart1,
  ...categoriesPart2,
];

export function getCategoryBySlug(slug: string): ServiceCategory | undefined {
  return serviceCategories.find((c) => c.slug === slug);
}

export function getFeaturedCategories(): ServiceCategory[] {
  return serviceCategories.filter((c) => c.featured).sort((a, b) => a.order - b.order);
}

export function getAllServiceItems(): ServiceItem[] {
  return serviceCategories.flatMap((c) => c.services);
}

export function getServiceItemBySlug(slug: string): { service: ServiceItem; category: ServiceCategory } | undefined {
  for (const cat of serviceCategories) {
    const svc = cat.services.find((s) => s.slug === slug);
    if (svc) return { service: svc, category: cat };
  }
  return undefined;
}

export function getTotalServiceCount(): number {
  return serviceCategories.reduce((sum, c) => sum + c.services.length, 0);
}

export function getSubgroups(category: ServiceCategory): string[] {
  const groups = new Set<string>();
  category.services.forEach((s) => {
    if (s.subgroup) groups.add(s.subgroup);
  });
  return Array.from(groups);
}

export function getServicesBySubgroup(category: ServiceCategory, subgroup: string): ServiceItem[] {
  return category.services.filter((s) => s.subgroup === subgroup);
}
