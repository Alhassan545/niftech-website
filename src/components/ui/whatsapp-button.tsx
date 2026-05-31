"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const WHATSAPP_NUMBER = "23276646665";

const pageMessages: Record<string, string> = {
  "/consultation": "Hello NIFTECH, I'd like to book a consultation.",
  "/request-demo": "Hello NIFTECH, I'd like to request a product demo.",
  "/services": "Hello NIFTECH, I'd like to learn about your services.",
  "/demo-center": "Hello NIFTECH, I'm interested in your demo systems.",
  "/packages": "Hello NIFTECH, I'd like to discuss your pricing packages.",
  "/emergency": "Hello NIFTECH, I have an urgent cybersecurity issue.",
  "/contact": "Hello NIFTECH, I'd like to get in touch with your team.",
  "/hosting": "Hello NIFTECH, I'm interested in your hosting plans.",
  "/cloud-services": "Hello NIFTECH, I'd like to learn about your cloud services.",
  "/domain-email": "Hello NIFTECH, I need domain and email hosting services.",
  "/managed-it": "Hello NIFTECH, I'm interested in managed IT support.",
  "/infrastructure": "Hello NIFTECH, I'd like to discuss digital infrastructure solutions.",
  "/enterprise-solutions": "Hello NIFTECH, I need an enterprise solution for my organization.",
  "/investors": "Hello NIFTECH, I'm interested in partnership/investment opportunities.",
  "/divisions/niftech-secure": "Hello NIFTECH, I'd like to learn about your cybersecurity services.",
  "/divisions/niftech-cloud": "Hello NIFTECH, I'm interested in NIFTECH Cloud hosting.",
  "/divisions/niftech-systems": "Hello NIFTECH, I need a custom enterprise system.",
  "/divisions/niftech-stylemart": "Hello NIFTECH, I'm interested in your ecommerce platform.",
  "/divisions/niftech-labs": "Hello NIFTECH, I'd like to explore R&D collaboration.",
};

const DEFAULT_MESSAGE = "Hello NIFTECH, I'd like to inquire about your digital infrastructure and technology services.";

export function WhatsAppButton() {
  const [isTooltipVisible, setIsTooltipVisible] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 200);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Show tooltip after 6 seconds, auto-dismiss after 14 seconds
  useEffect(() => {
    const show = setTimeout(() => setIsTooltipVisible(true), 6000);
    const hide = setTimeout(() => setIsTooltipVisible(false), 14000);
    return () => { clearTimeout(show); clearTimeout(hide); };
  }, []);

  const message = pageMessages[pathname] || DEFAULT_MESSAGE;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3"
        >
          {/* Tooltip */}
          <AnimatePresence>
            {isTooltipVisible && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="relative bg-white rounded-xl shadow-xl border border-gray-100 p-4 max-w-[220px]"
              >
                <button
                  onClick={() => setIsTooltipVisible(false)}
                  className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label="Close tooltip"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
                <p className="text-sm text-navy-900 font-medium pr-4">
                  Chat with us on WhatsApp
                </p>
                <p className="text-[11px] text-gray-500 mt-1">We typically reply within an hour</p>
                <div className="absolute bottom-0 right-6 translate-y-1/2 rotate-45 w-2.5 h-2.5 bg-white border-r border-b border-gray-100" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Button */}
          <div className="relative group">
            <span className="absolute inset-0 rounded-full bg-[#25D366]/20 animate-pulse" />
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:shadow-xl hover:bg-[#22c55e] active:scale-95 transition-all duration-200"
              aria-label="Chat on WhatsApp"
              onClick={() => setIsTooltipVisible(false)}
            >
              <MessageCircle className="w-6 h-6" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
