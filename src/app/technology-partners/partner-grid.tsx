import Image from "next/image";
import { Reveal } from "@/components/reveal";
import type { PageAsset } from "@/lib/remaining/assets";
import styles from "@/components/remaining/pages.module.css";

type Partner = { name: string; image: PageAsset };

export function PartnerGrid({ partners }: { partners: Partner[] }) {
  return <div className={styles.partnerGrid}>{partners.map((partner) => <Reveal key={partner.name}>
    <div className={styles.partnerLogo}><Image {...partner.image} alt={partner.image.alt} sizes="125px" /></div>
  </Reveal>)}</div>;
}
