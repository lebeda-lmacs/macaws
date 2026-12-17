export type Job = {
  id: string;
  title: string;
  /** Original job_date, in YYYY-MM-DD format. */
  date: string;
  /** Plain text; line breaks are preserved as in PHP's nl2br output. */
  description: string;
  /** Original job_link: an HTTPS application URL or a site-relative route. */
  applicationUrl: string;
  /** Public asset URL, e.g. /uploads/job-images/example.jpg. */
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
};

// No database export or vacancy records accompanied career.php/job-details.php.
// Add verified jobs here. Both routes read this one source; no backend is used.
export const jobs: readonly Job[] = [];

export function getJobs(): Job[] {
  return [...jobs].sort((a, b) => b.id.localeCompare(a.id, "en", { numeric: true }));
}

export function getJob(id: string): Job | undefined {
  return jobs.find((job) => job.id === id);
}

export function applicationHref(job: Job): string {
  const url = job.applicationUrl.trim();
  return /^https?:\/\//i.test(url) || /^\/(?!\/)/.test(url) ? url : "/career#contact";
}

export function formatJobDate(date: string): string {
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return date;
  const day = String(parsed.getUTCDate()).padStart(2, "0");
  const month = parsed.toLocaleString("en-GB", { month: "long", timeZone: "UTC" });
  return `${day} ${month}, ${parsed.getUTCFullYear()}`;
}
