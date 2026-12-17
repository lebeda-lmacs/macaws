"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/components/reveal";
import { PageDialog } from "@/components/remaining/dialog";
import type { PageAsset } from "@/lib/remaining/assets";
import styles from "@/components/remaining/pages.module.css";

type Partner = { name: string; image: PageAsset; details: string[] };

export function PartnerGrid({ partners }: { partners: Partner[] }) {
  const [active, setActive] = useState<Partner | null>(null);
  return <>
    <div className={styles.partnerGrid}>{partners.map((partner) => <Reveal key={partner.name}>
      <button className={styles.partnerButton} type="button" aria-label={`About ${partner.name}`} aria-haspopup="dialog" onClick={() => setActive(partner)}><Image {...partner.image} alt={partner.image.alt} sizes="125px" /></button>
    </Reveal>)}</div>
    {active && <PageDialog label={active.name} onClose={() => setActive(null)}>
      <h2>{active.name}</h2><ul>{active.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
    </PageDialog>}
  </>;
}
