import Link from "next/link";
import { PageShell, PatternSection, careerDescription } from "@/components/remaining/page-shell";
import styles from "@/components/remaining/pages.module.css";

export default function JobNotFound() {
  return <PageShell title="Job Details" banner="career-banner.jpg" description={careerDescription} parent={{ label: "Career", href: "/career" }}>
    <PatternSection><div className="site-container"><div className={styles.unavailable}>
      <div className={styles.sectionHeading}><span className="section-tagline">Job Opening Details</span><h2>Job unavailable</h2></div>
      <p>This job opening is unavailable or no longer listed.</p>
      <Link href="/career" className={`button ${styles.jobAction}`}>Back to Career</Link>
    </div></div></PatternSection>
  </PageShell>;
}
