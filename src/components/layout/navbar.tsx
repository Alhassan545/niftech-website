"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "Divisions",
    href: "/about",
    children: [
      { label: "NIFTECH Secure", href: "/divisions/niftech-secure" },
      { label: "NIFTECH Cloud", href: "/divisions/niftech-cloud" },
      { label: "NIFTECH Systems", href: "/divisions/niftech-systems" },
      { label: "NIFTECH Style Mart", href: "/divisions/niftech-stylemart" },
      { label: "NIFTECH Labs", href: "/divisions/niftech-labs" },
    ],
  },
  {
    label: "Infrastructure",
    href: "/infrastructure",
    children: [
      { label: "Digital Infrastructure", href: "/infrastructure" },
      { label: "Cloud Services", href: "/cloud-services" },
      { label: "Hosting Solutions", href: "/hosting" },
      { label: "Domain & Email", href: "/domain-email" },
      { label: "Managed IT", href: "/managed-it" },
    ],
  },
  {
    label: "Solutions",
    href: "/solutions",
    children: [
      { label: "Enterprise Solutions", href: "/enterprise-solutions" },
      { label: "Cybersecurity", href: "/services/category/cybersecurity-services" },
      { label: "All Services", href: "/services" },
      { label: "Demo Center", href: "/demo-center" },
      { label: "Industries", href: "/industries" },
    ],
  },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About NIFTECH", href: "/about" },
      { label: "Our Team", href: "/team" },
      { label: "Why NIFTECH", href: "/why-niftech" },
      { label: "Ecosystem", href: "/ecosystem" },
      { label: "Trust Center", href: "/trust-center" },
      { label: "Investors & Partners", href: "/investors" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    children: [
      { label: "Blog & Insights", href: "/blog" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Help Center", href: "/help-center" },
      { label: "Training & Academy", href: "/training" },
      { label: "Downloads", href: "/downloads" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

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

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100"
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
                  scrolled ? "text-navy-900" : "text-white"
                }`}
              >
                NIFTECH
              </span>
              <span
                className={`text-[10px] font-medium leading-tight tracking-widest uppercase ${
                  scrolled ? "text-gold-600" : "text-gold-400"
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
                        ? "text-cyber-600 bg-cyber-50"
                        : "text-cyber-400"
                      : scrolled
                      ? "text-gray-700 hover:text-navy-600 hover:bg-gray-50"
                      : "text-gray-200 hover:text-white"
                  }`}
                >
                  {link.label}
                  {link.children && <ChevronDown className="w-3 h-3" />}
                </Link>
                {link.children && activeDropdown === link.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden py-2"
                  >
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-cyber-50 hover:text-cyber-600 transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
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
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-md ${
              scrolled ? "text-navy-900" : "text-white"
            }`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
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
            className="lg:hidden bg-white/98 backdrop-blur-xl border-t border-gray-100 shadow-2xl max-h-[calc(100vh-4rem)] overflow-y-auto"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <div key={link.href}>
                  <Link
                    href={link.href}
                    className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                      pathname === link.href
                        ? "text-cyber-600 bg-cyber-50"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {link.label}
                  </Link>
                  {link.children &&
                    link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block pl-8 pr-4 py-2 text-sm text-gray-500 hover:text-cyber-600"
                      >
                        {child.label}
                      </Link>
                    ))}
                </div>
              ))}
              <div className="pt-4 border-t border-gray-100 space-y-2">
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
