import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageShell, PatternSection, careerDescription } from "@/components/remaining/page-shell";
import { Reveal } from "@/components/reveal";
import { applicationHref, formatJobDate, getJob } from "@/lib/remaining/jobs";
import styles from "@/components/remaining/pages.module.css";

export const metadata: Metadata = { title: "Macaws Infotech || Job Details" };

export default async function JobDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const job = getJob(id);
  if (!job) notFound();
  const href = applicationHref(job);
  const external = /^https?:\/\//i.test(href);
  return <PageShell title="Job Details" banner="career-banner.jpg" description={careerDescription} parent={{ label: "Career", href: "/career" }}>
    <PatternSection><div className={`site-container ${styles.twoColumns}`}>
      <div><div className={styles.sectionHeading}>
        <span className="section-tagline">Job Opening Details</span><h2>{job.title}</h2>
        <p className={styles.jobDate}>Date: <time dateTime={job.date}>{formatJobDate(job.date)}</time></p>
      </div><p className={styles.jobDescription}>{job.description}</p>
        <a className={`button ${styles.jobAction}`} href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>Click here to Apply</a>
      </div>
      <Reveal direction="right" className={styles.rightImage}>{job.image ? <Image src={job.image} alt={job.title} width={job.imageWidth ?? 1080} height={job.imageHeight ?? 608} sizes="(min-width: 992px) 50vw, 100vw" /> : <div className={styles.jobCard}>Job image unavailable</div>}</Reveal>
    </div></PatternSection>
  </PageShell>;
}
