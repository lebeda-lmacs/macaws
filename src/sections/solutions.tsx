"use client";

import { useRef, useState } from "react";
import { solutions } from "@/lib/home-content";
import { Icon, type IconName } from "@/components/icon";
import { Reveal } from "@/components/reveal";

const solutionIcons: Record<number, IconName> = {
  1: "shield",
  2: "monitor",
  3: "cloud",
  4: "key",
  5: "smartphone",
  6: "server",
  7: "wifi",
  8: "search",
  9: "globe",
  10: "share",
  11: "activity",
  12: "cpu",
  13: "mail",
  14: "lock",
  15: "file",
};

function SolutionCard({ solution }: { solution: (typeof solutions)[number] }) {
  const [expanded, setExpanded] = useState(false);
  return <article className={`solution-card ${expanded ? "is-expanded" : ""}`} style={{ backgroundImage: expanded ? "none" : `url(${solution.image})` }} aria-label={solution.title}>
    <div className="solution-front" hidden={expanded}>
      <div className="solution-icon"><Icon name={solutionIcons[solution.id]} className="solution-card-icon" /></div>
      <div className="solution-summary"><h3>{solution.title}</h3><p>{solution.description}</p></div>
    </div>
    <div className="solution-details" id={`solution-${solution.id}-details`} hidden={!expanded}>
      <h3 className="sr-only">{solution.title}</h3>
      {solution.details.map((group, index) => <div key={index}>{group.heading && <h4>{group.heading}</h4>}<ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></div>)}
    </div>
    <button type="button" className="solution-toggle" aria-expanded={expanded} aria-controls={`solution-${solution.id}-details`} onClick={() => setExpanded(!expanded)}>{expanded ? <><Icon name="left" />Go Back</> : <>View Complete Solution<Icon name="right" /></>}</button>
  </article>;
}

export function Solutions() {
  const [group, setGroup] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  function browse() {
    setGroup((current) => (current + 1) % 5);
    heading.current?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }
  return <section className="solutions-section section-spacing" id="services" aria-labelledby="allsolutions">
    <div className="site-container">
      <Reveal className="section-heading centered">
        <h2 className="section-tagline" id="allsolutions" ref={heading}>Solution &amp; Services Portfolio</h2>
        <p>Our offerings cover a broad spectrum of industries, ensuring secure, scalable, and efficient infrastructures that drive digital transformation. With Macaws, businesses can expect world-class solutions designed to meet the unique challenges of today’s dynamic market. With a focus on providing best-in-class IT, IoT, and OT solutions, we leverage premium technologies to transform your businesses. Our niche expertise ensures that companies benefit from tailored solutions, whether it&apos;s cybersecurity, cloud adoption, or infrastructure management.</p>
      </Reveal>
      <div className="solution-grid" key={group} aria-live="polite">{solutions.slice(group * 3, group * 3 + 3).map((solution) => <Reveal key={solution.id}><SolutionCard solution={solution} /></Reveal>)}</div>
      <div className="solution-navigation"><button className="button" type="button" onClick={browse}>Browse More Solutions</button><span className="sr-only" role="status">Solution group {group + 1} of 5</span></div>
    </div>
  </section>;
}
