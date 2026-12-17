"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FaAngleRight } from "react-icons/fa";
import { Reveal } from "@/components/reveal";
import { PageDialog } from "@/components/remaining/dialog";
import type { PageAsset } from "@/lib/remaining/assets";
import styles from "@/components/remaining/pages.module.css";

type Solution = { title: string; description: string; background: string; icon: PageAsset; href?: string };

export function PortfolioCard({ solution }: { solution: Solution }) {
  const [open, setOpen] = useState(false);
  return <Reveal>
    <article className={styles.portfolioCard} style={{ backgroundImage: `url("${solution.background}")` }}>
      <div className={styles.solutionIcon}><Image {...solution.icon} alt={solution.icon.alt} sizes="60px" /></div>
      <div className={styles.solutionSummary}>
        <h3>{solution.href ? <Link href={solution.href}>{solution.title}</Link> : <button type="button" aria-haspopup="dialog" onClick={() => setOpen(true)}>{solution.title}</button>}</h3>
        <p>{solution.description}</p>
      </div>
      {solution.href ? <Link className={styles.knowMore} href={solution.href}>Know More<FaAngleRight aria-hidden="true" /></Link> : <button type="button" className={styles.knowMore} aria-label={`Know more about ${solution.title}`} aria-haspopup="dialog" onClick={() => setOpen(true)}>Know More<FaAngleRight aria-hidden="true" /></button>}
    </article>
    {open && <PageDialog label={solution.title} onClose={() => setOpen(false)}>
      <h2>{solution.title}</h2><p>{solution.description}</p><p>Further details are not available yet.</p>
    </PageDialog>}
  </Reveal>;
}
