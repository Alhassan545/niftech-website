"use client";

import { useEffect, useState, useCallback } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export function RouteProgress() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  const start = useCallback(() => {
    setProgress(0);
    setVisible(true);
    // Quickly jump to 30%
    setTimeout(() => setProgress(30), 50);
    // Then slowly crawl to 80%
    setTimeout(() => setProgress(60), 300);
    setTimeout(() => setProgress(80), 600);
  }, []);

  const done = useCallback(() => {
    setProgress(100);
    setTimeout(() => {
      setVisible(false);
      setProgress(0);
    }, 300);
  }, []);

  useEffect(() => {
    done();
  }, [pathname, searchParams, done]);

  // Intercept link clicks to start progress
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      const target = e.target as HTMLElement;
      const anchor = target.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("http") || href.startsWith("mailto") || href.startsWith("tel")) return;
      if (href === pathname) return;
      start();
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [pathname, start]);

  if (!visible && progress === 0) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[9999] h-[3px] pointer-events-none">
      <div
        className="h-full bg-gradient-to-r from-cyber-400 via-cyber-500 to-blue-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]"
        style={{
          width: `${progress}%`,
          transition: progress === 0 ? "none" : progress === 100 ? "width 200ms ease-out" : "width 600ms cubic-bezier(0.4, 0, 0.2, 1)",
          opacity: visible ? 1 : 0,
        }}
      />
    </div>
  );
}
