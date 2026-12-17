"use client";

import { useEffect, useRef, useState } from "react";
import { assets } from "@/lib/site-content";
import { Icon } from "@/components/icon";
import { FiPause, FiPlay } from "react-icons/fi";
import { useMotionControl } from "@/lib/use-motion-control";

const slides = [
  { title: ["Spot, Stop, Secure"], text: ["Engineering seamless, end-to-end IT, IoT,", "OT solutions for today and tomorrow."] },
  { title: ["Navigate modern-day", "digital complexities"], text: ["Delivering comprehensive, scalable, and secure IT", "services purpose-built for your IT infrastructure."] },
  { title: ["Redefining enterprise-grade", "IT solutions"], text: ["Transforms your IT infrastructure into a powerhouse of", "agility and performance."] },
];

export function HeroSlider() {
  const [active, setActive] = useState(0);
  const [interactionPaused, setInteractionPaused] = useState(false);
  const { paused: motionPaused, toggle: toggleMotion } = useMotionControl();
  const video = useRef<HTMLVideoElement>(null);
  const touchStart = useRef<number | null>(null);
  useEffect(() => {
    if (motionPaused || interactionPaused) return;
    const timer = window.setInterval(() => { if (!document.hidden) setActive((value) => (value + 1) % slides.length); }, 5000);
    return () => window.clearInterval(timer);
  }, [motionPaused, interactionPaused]);
  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (motionPaused || active !== 0) element.pause();
    else void element.play().catch(() => element.pause());
    return () => element.pause();
  }, [motionPaused, active]);
  function move(direction: number) { setActive((value) => (value + direction + slides.length) % slides.length); }
  return <section className={`hero-slider ${motionPaused ? "is-motion-paused" : ""}`} aria-label="Macaws Infotech highlights" aria-roledescription="carousel" onMouseEnter={() => setInteractionPaused(true)} onMouseLeave={() => setInteractionPaused(false)} onFocus={() => setInteractionPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setInteractionPaused(false); }} onKeyDown={(event) => { if (event.key === "ArrowRight") move(1); if (event.key === "ArrowLeft") move(-1); }} onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }} onTouchEnd={(event) => { if (touchStart.current !== null) { const delta = event.changedTouches[0].clientX - touchStart.current; if (Math.abs(delta) > 50) move(delta < 0 ? 1 : -1); touchStart.current = null; } }}>
    {slides.map((slide, index) => <div key={slide.title[0]} className={`hero-slide hero-slide-${index + 1} ${index === active ? "is-active" : ""}`} aria-hidden={active !== index} inert={active !== index} aria-roledescription="slide" aria-label={`${index + 1} of ${slides.length}`}>
      <div className="hero-media" style={{ backgroundImage: assets.heroSlides[index] ? `url(${assets.heroSlides[index]})` : undefined }}>
        {index === 0 && <video ref={video} className="hero-video" src={assets.heroVideo} preload="metadata" muted loop playsInline aria-hidden="true" />}
      </div>
      <div className="site-container hero-content">
        <h1>{slide.title.map((line, lineIndex) => <span key={line}>{lineIndex > 0 && <> <br /></>}{line}</span>)}</h1>
        <p>{slide.text.map((line, lineIndex) => <span key={line}>{lineIndex > 0 && <> <br /></>}{line}</span>)}</p>
        <div className="hero-cta"><a className="button" href="/downloads/corporate-profile.pdf" target="_blank" rel="noopener noreferrer">Downlaod Profile</a></div>
      </div>
    </div>)}
    <div className="hero-navigation site-container"><button type="button" aria-label="Previous slide" onClick={() => move(-1)}><Icon name="left" /></button><button type="button" aria-label="Next slide" onClick={() => move(1)}><Icon name="right" /></button><button type="button" className="hero-motion-control" aria-label={motionPaused ? "Resume hero motion" : "Pause hero motion"} aria-describedby="hero-motion-help" onClick={toggleMotion}>{motionPaused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}</button></div>
    <span className="sr-only" id="hero-motion-help">Automatic motion starts paused when reduced motion is requested. Resume starts it only at your request.</span>
    <span className="sr-only" aria-live={motionPaused || interactionPaused ? "polite" : "off"}>Slide {active + 1}: {slides[active].title.join(" ")}</span>
  </section>;
}
