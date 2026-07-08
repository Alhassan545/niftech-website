"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  Sun,
  Moon,
  Shield,
  Cloud,
  Server,
  ShoppingBag,
  FlaskConical,
  Globe2,
  Lock,
  Layers,
  LayoutGrid,
  Building2,
  Users,
  Heart,
  Sparkles,
  ShieldCheck,
  Briefcase,
  Newspaper,
  BookOpenCheck,
  LifeBuoy,
  GraduationCap,
  Download,
  HelpCircle,
  Mail,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";

interface NavChild {
  label: string;
  href: string;
  description?: string;
  icon?: LucideIcon;
}

interface NavLink {
  label: string;
  href: string;
  children?: NavChild[];
}

const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  {
    label: "Divisions",
    href: "/about",
    children: [
      { label: "NIFTECH Secure", href: "/divisions/niftech-secure", description: "Cybersecurity & managed defense", icon: Shield },
      { label: "NIFTECH Cloud", href: "/divisions/niftech-cloud", description: "Cloud & hosting infrastructure", icon: Cloud },
      { label: "NIFTECH Systems", href: "/divisions/niftech-systems", description: "Enterprise software & platforms", icon: Server },
      { label: "NIFTECH Style Mart", href: "/divisions/niftech-stylemart", description: "Digital commerce ecosystem", icon: ShoppingBag },
      { label: "NIFTECH Labs", href: "/divisions/niftech-labs", description: "R&D and innovation division", icon: FlaskConical },
    ],
  },
  {
    label: "Infrastructure",
    href: "/infrastructure",
    children: [
      { label: "Digital Infrastructure", href: "/infrastructure", description: "Overview of our infrastructure stack", icon: Layers },
      { label: "Cloud Services", href: "/cloud-services", description: "Scalable cloud compute & storage", icon: Cloud },
      { label: "Hosting Solutions", href: "/hosting", description: "Web hosting for every scale", icon: Server },
      { label: "Domain & Email", href: "/domain-email", description: "Domains & business email hosting", icon: Mail },
      { label: "Managed IT", href: "/managed-it", description: "Ongoing IT support & monitoring", icon: LifeBuoy },
    ],
  },
  {
    label: "Solutions",
    href: "/solutions",
    children: [
      { label: "Enterprise Solutions", href: "/enterprise-solutions", description: "Industry-specific solutions", icon: Building2 },
      { label: "Cybersecurity", href: "/services/category/cybersecurity-services", description: "Threat protection & compliance", icon: Lock },
      { label: "All Services", href: "/services", description: "Full service catalog", icon: LayoutGrid },
      { label: "Demo Center", href: "/demo-center", description: "Try live product demos", icon: Sparkles },
      { label: "Industries", href: "/industries", description: "Solutions by sector", icon: Globe2 },
    ],
  },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About NIFTECH", href: "/about", description: "Our story, mission & leadership", icon: Users },
      { label: "Our Team", href: "/team", description: "Meet the people behind NIFTECH", icon: Users },
      { label: "Why NIFTECH", href: "/why-niftech", description: "Trust pillars & commitments", icon: ShieldCheck },
      { label: "Ecosystem", href: "/ecosystem", description: "How our divisions connect", icon: Layers },
      { label: "Trust Center", href: "/trust-center", description: "Security & compliance posture", icon: Lock },
      { label: "Investors & Partners", href: "/investors", description: "Partnership & investment relations", icon: Heart },
      { label: "Careers", href: "/careers", description: "Join the NIFTECH team", icon: Briefcase },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    children: [
      { label: "Blog & Insights", href: "/blog", description: "Latest articles & updates", icon: Newspaper },
      { label: "Case Studies", href: "/case-studies", description: "Real client success stories", icon: BookOpenCheck },
      { label: "Help Center", href: "/help-center", description: "Support & documentation", icon: HelpCircle },
      { label: "Training & Academy", href: "/training", description: "Professional ICT training", icon: GraduationCap },
      { label: "Downloads", href: "/downloads", description: "Guides & technical resources", icon: Download },
      { label: "FAQ", href: "/faq", description: "Frequently asked questions", icon: HelpCircle },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const { setTheme, resolvedTheme } = useTheme();

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const isDark = mounted && resolvedTheme === "dark";
  const toggleTheme = () => setTheme(isDark ? "light" : "dark");

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 dark:bg-navy-950/80 backdrop-blur-xl shadow-lg border-b border-gray-100 dark:border-white/10"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <Image
              src="/images/logo.png"
              alt="NIFTECH Logo"
              width={40}
              height={40}
              className="w-10 h-10 object-contain transition-all duration-300 group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span
                className={`text-lg font-bold leading-tight tracking-tight ${
                  scrolled ? "text-navy-900 dark:text-white" : "text-white"
                }`}
              >
                NIFTECH
              </span>
              <span
                className={`text-[10px] font-medium leading-tight tracking-widest uppercase ${
                  scrolled ? "text-gold-600 dark:text-gold-400" : "text-gold-400"
                }`}
              >
                Digital Infrastructure
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() =>
                  link.children && setActiveDropdown(link.label)
                }
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={link.href}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors inline-flex items-center gap-1 ${
                    pathname === link.href
                      ? scrolled
                        ? "text-cyber-600 bg-cyber-50 dark:bg-cyber-500/10"
                        : "text-cyber-400"
                      : scrolled
                      ? "text-gray-700 dark:text-gray-300 hover:text-navy-600 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-white/5"
                      : "text-gray-200 hover:text-white"
                  }`}
                >
                  {link.label}
                  {link.children && (
                    <ChevronDown
                      className={`w-3 h-3 transition-transform duration-200 ${
                        activeDropdown === link.label ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </Link>
                <AnimatePresence>
                  {link.children && activeDropdown === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: "easeOut" }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[560px] max-w-[90vw] rounded-2xl border border-white/20 dark:border-white/10 bg-white/90 dark:bg-navy-900/90 backdrop-blur-2xl shadow-2xl shadow-navy-900/10 overflow-hidden"
                    >
                      <div className="grid grid-cols-2 gap-1 p-3">
                        {link.children.map((child) => {
                          const Icon = child.icon;
                          return (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="group/item flex items-start gap-3 rounded-xl px-3 py-3 hover:bg-cyber-50 dark:hover:bg-white/5 transition-colors"
                            >
                              {Icon && (
                                <span className="mt-0.5 w-9 h-9 shrink-0 rounded-lg bg-navy-50 dark:bg-white/5 flex items-center justify-center text-cyber-600 dark:text-cyber-400 group-hover/item:bg-cyber-100 dark:group-hover/item:bg-cyber-500/10 transition-colors">
                                  <Icon className="w-4.5 h-4.5" />
                                </span>
                              )}
                              <span>
                                <span className="block text-sm font-semibold text-navy-900 dark:text-white group-hover/item:text-cyber-600 dark:group-hover/item:text-cyber-400 transition-colors">
                                  {child.label}
                                </span>
                                {child.description && (
                                  <span className="block text-xs text-gray-500 dark:text-gray-400 mt-0.5 leading-snug">
                                    {child.description}
                                  </span>
                                )}
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
                scrolled
                  ? "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5"
                  : "text-gray-200 hover:bg-white/10"
              }`}
            >
              {mounted && isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <Link href="/consultation">
              <Button
                variant={scrolled ? "primary" : "outlineLight"}
                size="sm"
              >
                Book Consultation
              </Button>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <div className="flex items-center gap-1 lg:hidden">
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className={`p-2 rounded-md ${scrolled ? "text-navy-900 dark:text-white" : "text-white"}`}
            >
              {mounted && isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md ${
                scrolled ? "text-navy-900 dark:text-white" : "text-white"
              }`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="lg:hidden bg-white/98 dark:bg-navy-950/98 backdrop-blur-xl border-t border-gray-100 dark:border-white/10 shadow-2xl max-h-[calc(100vh-4rem)] overflow-y-auto"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <div key={link.href}>
                  <Link
                    href={link.href}
                    className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                      pathname === link.href
                        ? "text-cyber-600 bg-cyber-50 dark:bg-cyber-500/10"
                        : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5"
                    }`}
                  >
                    {link.label}
                  </Link>
                  {link.children &&
                    link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block pl-8 pr-4 py-2 text-sm text-gray-500 dark:text-gray-400 hover:text-cyber-600 dark:hover:text-cyber-400"
                      >
                        {child.label}
                      </Link>
                    ))}
                </div>
              ))}
              <div className="pt-4 border-t border-gray-100 dark:border-white/10 space-y-2">
                <Link href="/consultation" className="block">
                  <Button variant="primary" className="w-full">
                    Book Consultation
                  </Button>
                </Link>
                <Link href="/request-demo" className="block">
                  <Button variant="outline" className="w-full">
                    Request a Demo
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
