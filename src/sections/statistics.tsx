"use client";

import { useEffect, useRef, useState } from "react";

const statistics = [
  { value: 26, suffix: "+", label: "Glorious Years" },
  { value: 200, suffix: "+", label: "Happy Customers" },
  { value: 99, suffix: "%", label: "Satisfied Customers" },
  { value: 10, suffix: "M", label: "IT Devices Serviced" },
];

export function Statistics() {
  const root = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState(1);
  useEffect(() => {
    if (!root.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const started = performance.now();
      const tick = (now: number) => {
        const elapsed = Math.min((now - started) / 1600, 1);
        setProgress(1 - (1 - elapsed) ** 3);
        if (elapsed < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
      observer.disconnect();
    }, { threshold: 0.4 });
    observer.observe(root.current);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, []);
  // Expose each final value once; the animated visual copy stays out of the accessibility tree.
  return <div className="site-container statistics"><ul ref={root}>{statistics.map((stat) => <li key={stat.label}><div className="stat-value"><span className="sr-only">{stat.value}{stat.suffix}</span><span aria-hidden="true">{Math.round(stat.value * progress)}{stat.suffix}</span></div><p>{stat.label}</p></li>)}</ul></div>;
}
