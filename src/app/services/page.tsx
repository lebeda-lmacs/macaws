import type { Metadata } from "next";
import { FaCaretRight } from "react-icons/fa";
import { Reveal } from "@/components/reveal";
import { PageShell, PatternSection } from "@/components/remaining/page-shell";
import { ImageGallery } from "@/components/remaining/image-gallery";
import { pageAsset } from "@/lib/remaining/assets";
import styles from "@/components/remaining/pages.module.css";

export const metadata: Metadata = { title: "Macaws Infotech || Services" };

export default function ServicesPage() {
  return <PageShell title="Services">
    <PatternSection><div className={`site-container ${styles.serviceColumns}`}>
      <Reveal><div className={styles.sectionHeading}>
        <span className="section-tagline">Services we offered</span>
        <h2>A Legacy of Innovation Leading the Way in Technology Excellence</h2>
      </div><ul className={styles.serviceList}>
        {["Cybersecurity Facility Management", "24x7 On Call Services", "Rservices, phpoutine Assessment and Monitoring", "Reducing Attack Surface"].map((service) => <li key={service}><FaCaretRight aria-hidden="true" /><span>{service}</span></li>)}
      </ul></Reveal>
      <div className={styles.rightImage}><ImageGallery single items={[{
        thumbnail: pageAsset("assets/images/resources/welcome-one-img-1.png", "Services offered by Macaws Infotech"),
        full: pageAsset("assets/images/resources/welcome-one-img-1.jpg", "Services offered by Macaws Infotech"),
      }]} /></div>
    </div></PatternSection>
  </PageShell>;
}
