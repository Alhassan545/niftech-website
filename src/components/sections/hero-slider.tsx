"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { heroSlides } from "@/data/hero-slides";

export function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [progress, setProgress] = useState(0);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % heroSlides.length);
    setProgress(0);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
    setProgress(0);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  useEffect(() => {
    const tick = setInterval(() => setProgress((p) => Math.min(p + 2, 100)), 100);
    return () => clearInterval(tick);
  }, [current]);

  const slide = heroSlides[current];

  return (
    <section className="relative min-h-[92vh] lg:min-h-screen flex items-center overflow-hidden" aria-roledescription="carousel" aria-label="Homepage hero slideshow">
      {/* Background with Ken Burns effect */}
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={slide.id}
          custom={direction}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1] }}
          className="absolute inset-0"
        >
          <motion.div
            initial={{ scale: 1.05 }}
            animate={{ scale: 1.15 }}
            transition={{ duration: 10, ease: "linear" }}
            className="absolute inset-0 bg-cover bg-center will-change-transform"
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          {/* Multi-layer overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/85 to-navy-950/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-navy-950/40" />
          {/* Vignette */}
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, transparent 40%, rgba(2,6,23,0.5) 100%)" }} />
        </motion.div>
      </AnimatePresence>

      {/* Subtle grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-60 z-[1]" />

      {/* Content */}
      <div className="relative z-[2] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40 w-full">
        <div className="max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/[0.08] text-xs font-medium text-cyber-300 mb-8">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyber-400" />
                </span>
                Trusted Cybersecurity & IT Solutions Provider
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] xl:text-[3.75rem] font-bold text-white leading-[1.08] tracking-tight drop-shadow-lg">
                {slide.headline.split(".").map((part, i) => {
                  if (i === 0 && slide.headline.includes(".")) {
                    return (
                      <span key={i}>
                        {part}.{" "}
                        <span className="gradient-text drop-shadow-none">{slide.headline.split(". ")[1]}</span>
                      </span>
                    );
                  }
                  if (i === 0) {
                    const words = part.split(" ");
                    const lastTwo = words.slice(-2).join(" ");
                    const rest = words.slice(0, -2).join(" ");
                    return (
                      <span key={i}>
                        {rest}{" "}
                        <span className="gradient-text drop-shadow-none">{lastTwo}</span>
                      </span>
                    );
                  }
                  return null;
                })}
              </h1>

              <p className="mt-6 text-base md:text-lg text-gray-300/90 max-w-xl leading-relaxed drop-shadow-sm">
                {slide.subheadline}
              </p>

              <div className="mt-10 flex flex-col sm:flex-row gap-3">
                <Link href={slide.cta.href}>
                  <Button variant="primary" size="xl">
                    {slide.cta.label}
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                {slide.ctaSecondary && (
                  <Link href={slide.ctaSecondary.href}>
                    <Button variant="outlineLight" size="xl">
                      {slide.ctaSecondary.label}
                    </Button>
                  </Link>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Stats bar */}
          <div className="mt-14 pt-8 border-t border-white/[0.08] grid grid-cols-3 gap-8">
            {[
              { value: "50+", label: "Projects Delivered" },
              { value: "99.9%", label: "Uptime Guarantee" },
              { value: "24/7", label: "Security Monitoring" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl lg:text-3xl font-bold text-white tracking-tight">
                  <AnimatedCounter value={stat.value} />
                </p>
                <p className="text-[11px] text-gray-400 mt-1 tracking-wide uppercase">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Controls — bottom center on mobile, bottom right on desktop */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-8 z-[3] flex items-center gap-3">
        <button
          onClick={prev}
          className="w-10 h-10 rounded-full bg-white/[0.08] backdrop-blur-md border border-white/[0.12] flex items-center justify-center text-white/80 hover:bg-white/[0.15] hover:text-white transition-all duration-200"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="flex gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); setProgress(0); }}
              className="relative h-1.5 rounded-full overflow-hidden transition-all duration-500"
              style={{ width: i === current ? 40 : 12 }}
              aria-label={`Go to slide ${i + 1}`}
            >
              <span className="absolute inset-0 bg-white/20 rounded-full" />
              {i === current && (
                <motion.span
                  className="absolute inset-y-0 left-0 bg-cyber-400 rounded-full"
                  style={{ width: `${progress}%` }}
                />
              )}
            </button>
          ))}
        </div>
        <button
          onClick={next}
          className="w-10 h-10 rounded-full bg-white/[0.08] backdrop-blur-md border border-white/[0.12] flex items-center justify-center text-white/80 hover:bg-white/[0.15] hover:text-white transition-all duration-200"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Slide counter */}
      <div className="absolute bottom-6 left-4 sm:left-8 z-[3]">
        <span className="text-xs font-mono text-white/40 tracking-widest">
          {String(current + 1).padStart(2, "0")} / {String(heroSlides.length).padStart(2, "0")}
        </span>
      </div>
    </section>
  );
}
