"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const position = `translate(calc(${event.clientX}px - 50%), calc(${event.clientY}px - 50%))`;
      for (const element of [ring.current, dot.current]) {
        if (element) { element.style.transform = position; element.style.visibility = "visible"; }
      }
      ring.current?.classList.toggle("is-hovering", Boolean((event.target as Element).closest("a, button")));
    };
    const down = () => dot.current?.classList.add("is-pressed");
    const up = () => dot.current?.classList.remove("is-pressed");
    const leave = () => { for (const element of [ring.current, dot.current]) if (element) element.style.visibility = "hidden"; };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerdown", down);
    document.addEventListener("pointerup", up);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerdown", down);
      document.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);
  return <><div ref={ring} className="cursor-ring" aria-hidden="true" /><div ref={dot} className="cursor-dot" aria-hidden="true" /></>;
}
