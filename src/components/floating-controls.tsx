"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Icon } from "./icon";

export function FloatingControls() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const update = () => setShowTop(window.scrollY > 100);
    const frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", update); };
  }, []);
  return <div className="floating-controls">
    <button className={`back-to-top ${showTop ? "is-visible" : ""}`} type="button" aria-label="Back to top" aria-hidden={!showTop} tabIndex={showTop ? 0 : -1} onClick={(event) => { event.currentTarget.blur(); window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }); }}><Icon name="up" /></button>
    <a className="whatsapp-button" href="https://wa.me/+919830060984" target="_blank" rel="noopener noreferrer" aria-label="Chat with Macaws Infotech on WhatsApp"><Image src="/assets/images/icon/whatsapp.png" alt="" width={36} height={36} /></a>
  </div>;
}
