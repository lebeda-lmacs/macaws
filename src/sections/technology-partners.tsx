"use client";

import Image from "next/image";
import { FiPause, FiPlay } from "react-icons/fi";
import { partners } from "@/lib/home-content";
import { assets } from "@/lib/site-content";
import { Reveal } from "@/components/reveal";
import { useMotionControl } from "@/lib/use-motion-control";

export function TechnologyPartners() {
  const { paused, toggle } = useMotionControl();
  return <section className="partners-section section-spacing" id="technology-partners" aria-labelledby="partners-title">
    <div className="site-container">
      <Reveal className="centered"><h2 className="section-tagline" id="partners-title">TECHNOLOGY SOLUTIONS</h2></Reveal>
      <div className="partner-carousel" tabIndex={0} aria-label="Technology partner logos" aria-describedby="partner-motion-help">
        <div className={`partner-track ${paused ? "is-motion-paused" : ""}`}>{[0, 1].map((copy) => <div className="partner-set" key={copy} aria-hidden={copy === 1}>{partners.map((partner) => <div className="partner-placeholder" key={partner}><Image src={`${assets.partnerDirectory}/${partner}.png`} alt={`${partner.replaceAll("-", " ")} logo`} width={140} height={70} /></div>)}</div>)}</div>
      </div>
      <div className="partner-motion-controls"><button type="button" className="motion-toggle" aria-label={paused ? "Resume partner animation" : "Pause partner animation"} onClick={toggle}>{paused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}{paused ? "Resume" : "Pause"}</button></div>
      <p className="sr-only" id="partner-motion-help">Pause keeps the logos still while you use the rest of the page. Reduced motion pauses them automatically; you can resume them if you choose.</p>
    </div>
  </section>;
}
