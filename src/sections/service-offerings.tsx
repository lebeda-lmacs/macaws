"use client";

import Image from "next/image";
import { useRef } from "react";
import { assets, serviceOfferings } from "@/lib/site-content";
import { Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";

export function ServiceOfferings() {
  const lightbox = useRef<HTMLDialogElement>(null);
  function close() { lightbox.current?.close(); document.body.style.overflow = ""; }
  return <>
    <Reveal className="feature-banner"><Image src={assets.featureBanner} alt="Why choose us — image placeholder" width={1980} height={990} sizes="100vw" /></Reveal>
    <section className="service-offerings section-spacing" id="service-offerings" aria-labelledby="offerings-title">
      <div className="site-container offerings-grid">
        <Reveal>
          <h2 className="section-tagline" id="offerings-title">Service Offerings</h2>
          <h3 className="section-title">An evolution of innovation driving technology excellence</h3>
          <ul className="offerings-list">{serviceOfferings.map((service) => <li key={service}><span aria-hidden="true">▸</span>{service}</li>)}</ul>
        </Reveal>
        <Reveal className="service-diagram">
          <button className="diagram-button" type="button" aria-label="Enlarge service offerings diagram" aria-haspopup="dialog" onClick={() => { lightbox.current?.showModal(); document.body.style.overflow = "hidden"; }}><Image src={assets.serviceDiagram} alt="Service offerings diagram — image placeholder" width={1080} height={608} sizes="(max-width: 991px) 100vw, 55vw" /><span className="diagram-zoom"><Icon name="search" /></span></button>
        </Reveal>
      </div>
    </section>
    <dialog ref={lightbox} className="image-lightbox" aria-label="Service offerings diagram" onCancel={close} onClose={() => { document.body.style.overflow = ""; }} onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
      <button className="lightbox-close" type="button" aria-label="Close image" onClick={close}><Icon name="close" /></button>
      <Image src={assets.serviceDiagram} alt="Service offerings diagram — image placeholder" width={1080} height={608} />
    </dialog>
  </>;
}
