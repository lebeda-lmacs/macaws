import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { pageAsset } from "@/lib/remaining/assets";
import styles from "./pages.module.css";

export const templateDescription = "Explore Macaws Infotech's technology solutions and IT service offerings.";
export const careerDescription = "Innovate and Inspire at Macaws Infotech! Join our team to connect with the finest tech-professionals and work on groundbreaking projects that challenge you.";

export function PageShell({ title, description = templateDescription, banner = "page-header-bg.jpg", parent, children }: {
  title: string; description?: string; banner?: string;
  parent?: { label: string; href: string }; children: ReactNode;
}) {
  const background = pageAsset(`assets/images/backgrounds/${banner}`, "");
  return <div className={styles.page}>
    <section className={styles.hero} style={{ backgroundImage: `url("${background.src}")` }}>
      <div className={`site-container ${styles.heroContent}`}>
        <h1>{title}</h1>
        <p>{description}</p>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb"><ol>
          <li><Link href="/">Home</Link></li><li aria-hidden="true">{"//"}</li>
          {parent && <><li><Link href={parent.href}>{parent.label}</Link></li><li aria-hidden="true">{"//"}</li></>}
          <li aria-current="page">{title}</li>
        </ol></nav>
      </div>
    </section>
    {children}
  </div>;
}

export function PatternSection({ children, className = "", tinted = false }: { children: ReactNode; className?: string; tinted?: boolean }) {
  const background = pageAsset("assets/images/backgrounds/two-section-bg.jpg", "");
  return <section className={`${styles.section} ${styles.pattern} ${tinted ? styles.tinted : ""} ${className}`} style={{ "--section-background": `url("${background.src}")` } as CSSProperties}>{children}</section>;
}
