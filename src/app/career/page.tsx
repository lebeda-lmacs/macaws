import type { Metadata } from "next";
import Link from "next/link";
import { FaPlus } from "react-icons/fa";
import { PageShell, careerDescription } from "@/components/remaining/page-shell";
import { Reveal } from "@/components/reveal";
import { getJobs } from "@/lib/remaining/jobs";
import { CareerForm } from "./career-form";
import styles from "@/components/remaining/pages.module.css";

export const metadata: Metadata = { title: "Macaws Infotech || Career" };

export default function CareerPage() {
  const jobs = getJobs();
  return <PageShell title="Career" banner="career-new-banner.jpg" description={careerDescription}>
    <section className={styles.section} id="contact"><div className={`site-container ${styles.twoColumns}`}>
      <Reveal direction="left">
        <div className={styles.careerHeading}><h2 className="section-tagline">Secure a Job, We’ve Got Openings!</h2></div>
        <p className={styles.careerIntro}>At Macaws Infotech, professionals in cybersecurity and networking find an unmatched environment for growth and innovation. Aspiring and experienced tech enthusiasts work on impactful projects, benefiting from mentorship and a culture of continuous learning. Join a company where your expertise thrives and your passion for security and networking shines. Make a real difference in a rapidly evolving industry.</p>
        <CareerForm />
      </Reveal>
      <Reveal direction="right">
        <div className={styles.careerHeading}><h2 className="section-tagline">LATEST LOB OPENINGS</h2></div>
        {jobs.length ? <ul className={styles.jobList}>{jobs.map((job) => <li key={job.id}><Link className={styles.jobCard} href={`/job-details/${encodeURIComponent(job.id)}`}>{job.title}<FaPlus aria-hidden="true" /></Link></li>)}</ul> : <p className={styles.jobCard}>No job openings are available at the moment. Please check back later.</p>}
      </Reveal>
    </div></section>
  </PageShell>;
}
