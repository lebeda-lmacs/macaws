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
  const [visualReady, setVisualReady] = useState(false);
  const { paused: motionPaused, toggle: toggleMotion } = useMotionControl();
  const video = useRef<HTMLVideoElement>(null);
  const touchStart = useRef<number | null>(null);
  useEffect(() => {
    let cancelled = false;
    let firstFrame = 0;
    let secondFrame = 0;
    const poster = new window.Image();
    poster.src = assets.heroPoster;
    // Reuse the server-preloaded poster, then allow it to paint before other media.
    void poster.decode().catch(() => undefined).then(() => {
      if (cancelled) return;
      firstFrame = window.requestAnimationFrame(() => {
        secondFrame = window.requestAnimationFrame(() => {
          if (!cancelled) setVisualReady(true);
        });
      });
    });
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
    };
  }, []);
  useEffect(() => {
    if (motionPaused || interactionPaused) return;
    const timer = window.setInterval(() => { if (!document.hidden) setActive((value) => (value + 1) % slides.length); }, 5000);
    return () => window.clearInterval(timer);
  }, [motionPaused, interactionPaused]);
  useEffect(() => {
    const element = video.current;
    if (!element) return;
    element.pause();

    let cancelled = false;
    let visible = false;
    let playAttempt = 0;
    const canPlay = () => !cancelled && visualReady && !motionPaused && active === 0 && visible && !document.hidden;
    const syncPlayback = () => {
      const attempt = ++playAttempt;
      if (!canPlay()) {
        element.pause();
        return;
      }
      const source = element.getAttribute("src");
      // Retain inactive-slide errors and recover once playback is allowed again.
      if (source === assets.heroMobileVideo && element.error) {
        element.src = assets.heroVideo;
      } else if (!source) {
        element.src = window.matchMedia("(max-width: 767px)").matches ? assets.heroMobileVideo : assets.heroVideo;
      }
      void element.play().catch(() => { if (!cancelled && attempt === playAttempt) element.pause(); });
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    const handleVideoError = () => {
      if (element.getAttribute("src") === assets.heroMobileVideo) {
        syncPlayback();
      }
    };
    observer.observe(element);
    element.addEventListener("error", handleVideoError);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      cancelled = true;
      observer.disconnect();
      element.removeEventListener("error", handleVideoError);
      document.removeEventListener("visibilitychange", syncPlayback);
      element.pause();
    };
  }, [visualReady, motionPaused, active]);
  function move(direction: number) { setActive((value) => (value + direction + slides.length) % slides.length); }
  return <section className={`hero-slider ${motionPaused ? "is-motion-paused" : ""}`} aria-label="Macaws Infotech highlights" aria-roledescription="carousel" onMouseEnter={() => setInteractionPaused(true)} onMouseLeave={() => setInteractionPaused(false)} onFocus={() => setInteractionPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setInteractionPaused(false); }} onKeyDown={(event) => { if (event.key === "ArrowRight") move(1); if (event.key === "ArrowLeft") move(-1); }} onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }} onTouchEnd={(event) => { if (touchStart.current !== null) { const delta = event.changedTouches[0].clientX - touchStart.current; if (Math.abs(delta) > 50) move(delta < 0 ? 1 : -1); touchStart.current = null; } }}>
    <link rel="preload" as="image" href={assets.heroPoster} fetchPriority="high" />
    <link rel="preload" as="font" href="/fonts/nunito-sans.woff2" type="font/woff2" crossOrigin="anonymous" />
    <link rel="preload" as="font" href="/fonts/saira.woff2" type="font/woff2" crossOrigin="anonymous" />
    {slides.map((slide, index) => <div key={slide.title[0]} className={`hero-slide hero-slide-${index + 1} ${index === active ? "is-active" : ""}`} aria-hidden={active !== index} inert={active !== index} aria-roledescription="slide" aria-label={`${index + 1} of ${slides.length}`}>
      <div className="hero-media" style={{ backgroundImage: assets.heroSlides[index] && (visualReady || active === index) ? `url(${assets.heroSlides[index]})` : undefined }}>
        {index === 0 && <video ref={video} className="hero-video" poster={assets.heroPoster} width={900} height={500} preload="none" muted loop playsInline aria-hidden="true" />}
      </div>
      <div className="site-container hero-content">
        <h1>{slide.title.map((line, lineIndex) => <span key={line}>{lineIndex > 0 && <> <br /></>}{line}</span>)}</h1>
        <p>{slide.text.map((line, lineIndex) => <span key={line}>{lineIndex > 0 && <> <br /></>}{line}</span>)}</p>
        <div className="hero-cta"><a className="button" href="/downloads/corporate-profile.pdf" target="_blank" rel="noopener noreferrer">Download Profile</a></div>
      </div>
    </div>)}
    <div className="hero-navigation site-container"><button type="button" aria-label="Previous slide" onClick={() => move(-1)}><Icon name="left" /></button><button type="button" aria-label="Next slide" onClick={() => move(1)}><Icon name="right" /></button><button type="button" className="hero-motion-control" aria-label={motionPaused ? "Resume hero motion" : "Pause hero motion"} aria-describedby="hero-motion-help" onClick={toggleMotion}>{motionPaused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}</button></div>
    <span className="sr-only" id="hero-motion-help">Automatic motion starts paused when reduced motion is requested. Resume starts it only at your request.</span>
    <span className="sr-only" aria-live={motionPaused || interactionPaused ? "polite" : "off"}>Slide {active + 1}: {slides[active].title.join(" ")}</span>
  </section>;
}
