import Image from "next/image";
import { partners } from "@/lib/home-content";
import { assets } from "@/lib/site-content";
import { Reveal } from "@/components/reveal";

export function TechnologyPartners() {
  return <section className="partners-section section-spacing" id="technology-partners" aria-labelledby="partners-title">
    <div className="site-container">
      <Reveal className="centered"><h2 className="section-tagline" id="partners-title">TECHNOLOGY SOLUTIONS</h2></Reveal>
      <div className="partner-carousel" tabIndex={0} aria-label="Technology partner logos. Pause by hovering or focusing.">
        <div className="partner-track">{[0, 1].map((copy) => <div className="partner-set" key={copy} aria-hidden={copy === 1}>{partners.map((partner) => <div className="partner-placeholder" key={partner}><Image src={`${assets.partnerDirectory}/${partner}.svg`} alt={`${partner.replaceAll("-", " ")} — logo placeholder`} width={140} height={70} /></div>)}</div>)}</div>
      </div>
    </div>
  </section>;
}
