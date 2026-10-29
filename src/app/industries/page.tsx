import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { industriesContent as content } from "./content";
import styles from "./industries.module.css";

export const metadata: Metadata = {
  title: "Macaws Infotech || Industries",
};

export default function IndustriesPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="industries-title">
        <div className="site-container">
          <div className={styles.heroContent}>
            <h1 id="industries-title">{content.title}</h1>
            <p>
              {content.subtitle.map((line, index) => (
                <span key={line}>{index > 0 && <> <br /></>}{line}</span>
              ))}
            </p>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <ol>
                <li><Link href="/">Home</Link></li>
                <li aria-hidden="true">{"//"}</li>
                <li aria-current="page">Industries</li>
              </ol>
            </nav>
          </div>
        </div>
      </section>

      <section className={styles.industries} aria-label="Industries">
        <div className="site-container">
          <ul className={styles.grid}>
            {content.cards.map((industry) => (
              <li key={industry.name} style={{ "--entrance-delay": `${industry.delay}ms` } as CSSProperties}>
                <Reveal className={styles.entrance}>
                  <article className={styles.card}>
                    <div className={styles.icon}>
                      <Image src={industry.icon} alt="" width={65} height={65} unoptimized />
                    </div>
                    <h2 className={`${styles.title} ${industry.compact ? styles.compactTitle : ""}`}>
                      {industry.name}
                    </h2>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
