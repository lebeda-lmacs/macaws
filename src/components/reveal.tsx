"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function Reveal({ children, className = "", direction = "up" }: { children: ReactNode; className?: string; direction?: "left" | "right" | "up" }) {
  const element = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!element.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-revealed"); observer.disconnect(); }
    }, { threshold: 0.08 });
    observer.observe(element.current);
    return () => observer.disconnect();
  }, []);
  return <div ref={element} className={`reveal reveal-${direction} ${className}`}>{children}</div>;
}
