// Used by server components only (pages, sitemap); the job form gets `applyUrl` as a prop.
import { jobs as fileJobs, type Job } from "@/app/(site)/careers/data";
import { env } from "@/lib/env";

/**
 * Job openings for the careers pages. With NEXT_PUBLIC_CAREERS_FROM_DASHBOARD on they come from
 * the Kyra dashboard (only open, unexpired jobs); otherwise from careers/data.ts.
 *
 * Pages using this rebuild at most every REVALIDATE seconds, and at once when the dashboard calls
 * /api/careers/refresh. If the API can't be reached, this throws: the build stops instead of
 * publishing an empty careers page, and an already-published page stays as it was.
 */
export const REVALIDATE = 300;

type ApiJob = Omit<Job, "id"> & { id: string; slug?: string; postedAt?: string | null; closesAt?: string | null };

async function fromApi<T>(path: string): Promise<T | null> {
  const res = await fetch(`${env.apiUrl}/api/public/careers${path}`, { next: { revalidate: REVALIDATE } });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Careers API ${path} replied ${res.status}`);
  const body = (await res.json()) as { result?: T };
  return body.result ?? null;
}

const toJob = (j: ApiJob): Job => ({ ...j, id: j.id, goodToHave: j.goodToHave ?? [], hiringProcess: j.hiringProcess ?? [] });

export async function getJobs(): Promise<Job[]> {
  if (!env.careersFromDashboard) return fileJobs;
  const result = await fromApi<{ docs: ApiJob[] }>("/jobs");
  return (result?.docs ?? []).map(toJob);
}

export async function getJob(id: string): Promise<Job | null> {
  if (!env.careersFromDashboard) return fileJobs.find((j) => j.id === id) ?? null;
  const result = await fromApi<{ doc: ApiJob }>(`/jobs/${encodeURIComponent(id)}`);
  return result?.doc ? toJob(result.doc) : null;
}

/** Where the job form sends applications (the browser posts there directly). */
export const applyUrl = `${env.apiUrl}/api/public/careers/apply`;
