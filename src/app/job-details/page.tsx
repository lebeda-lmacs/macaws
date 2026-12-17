import { redirect } from "next/navigation";

// Compatibility with the original ?job_id= links, without a PHP handler.
export default async function JobDetailsRedirect({ searchParams }: { searchParams: Promise<{ job_id?: string | string[] }> }) {
  const { job_id } = await searchParams;
  redirect(typeof job_id === "string" && job_id ? `/job-details/${encodeURIComponent(job_id)}` : "/career");
}
