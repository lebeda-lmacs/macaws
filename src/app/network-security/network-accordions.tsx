"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";
import { Reveal } from "@/components/reveal";
import type { PageAsset } from "@/lib/remaining/assets";
import styles from "@/components/remaining/pages.module.css";

const sections = [
  { title: "Used Cases", text: "Since our inception in 1998, Macaws Infotech has been a leader in delivering innovative technology solutions across Eastern India. We safeguard the data and business reputations of 150+ clients by delivering innovative IT, IoT, and OT Security and networking solutions focusing on technical excellence." },
  { title: "Benefits/Advantages", text: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by words which don't look even slightly believable." },
  { title: "Technology Partners", text: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by words which don't look even slightly believable." },
];

export function NetworkAccordions({ image, background }: { image: PageAsset; background: string }) {
  // All twelve source groups share a group name: initially every first panel is
  // open; selecting a new panel closes the other panels across all groups.
  const [opened, setOpened] = useState(() => Array.from({ length: 12 }, () => 0));
  return Array.from({ length: 12 }, (_, group) => {
    const picture = <Reveal direction={group % 2 ? "left" : "right"} className={styles.networkImage}><Image {...image} alt={image.alt} sizes="(min-width: 768px) 50vw, 100vw" /></Reveal>;
    const content = <div><div className={styles.networkHeading}><h2 className="section-tagline">Network Security</h2></div>
      {sections.map((section, index) => {
        const open = opened[group] === index;
        return <div key={section.title} className={`${styles.accordion} ${open ? styles.accordionOpen : ""}`}>
          <h3><button type="button" id={`network-${group}-${index}-trigger`} aria-expanded={open} aria-controls={`network-${group}-${index}`} onClick={() => { if (!open) setOpened(opened.map((_, position) => position === group ? index : -1)); }}>{section.title}{open ? <FaMinus aria-hidden="true" /> : <FaPlus aria-hidden="true" />}</button></h3>
          <div id={`network-${group}-${index}`} className={styles.accordionBody} aria-hidden={!open} role="region" aria-labelledby={`network-${group}-${index}-trigger`}><div><p>{section.text}</p></div></div>
        </div>;
      })}
    </div>;
    return <section key={group} className={`${styles.section} ${group % 2 ? `${styles.pattern} ${styles.tinted}` : ""}`} style={{ "--section-background": `url("${background}")` } as CSSProperties}>
      <div className={`site-container ${styles.networkColumns}`}>{group % 2 ? <>{picture}{content}</> : <>{content}{picture}</>}</div>
    </section>;
  });
}
