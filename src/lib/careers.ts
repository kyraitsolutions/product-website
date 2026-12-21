// Used by server components only (pages, sitemap); the job form gets `applyUrl` as a prop.
import { jobs as fileJobs, type Job } from "@/app/(site)/careers/data";
import { kyraWorkspaceId } from "@/data/site";
import { env } from "@/lib/env";

/**
 * Job openings for the careers pages, from Kyra's workspace in the dashboard (Company › Careers;
 * only open, unexpired jobs). No setting to switch: while careers isn't live for the workspace
 * (backend not deployed yet, or Kyra switched it off) the API answers 404, and the pages fall
 * back to careers/data.ts with "apply by email", so the careers page is never empty.
 *
 * Pages using this rebuild at most every REVALIDATE seconds. If the API can't be reached at all,
 * this throws: the build stops instead of publishing a broken page, and a published page stays.
 */
export const REVALIDATE = 300;

const base = `${env.apiUrl}/api/public/careers/${kyraWorkspaceId}`;

type ApiJob = Omit<Job, "id"> & { id: string; slug?: string; postedAt?: string | null; closesAt?: string | null };

async function fromApi<T>(path: string): Promise<T | null> {
  const res = await fetch(`${base}${path}`, { next: { revalidate: REVALIDATE } });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Careers API ${path} replied ${res.status}`);
  const body = (await res.json()) as { result?: T };
  return body.result ?? null;
}

const toJob = (j: ApiJob): Job => ({ ...j, id: j.id, goodToHave: j.goodToHave ?? [], hiringProcess: j.hiringProcess ?? [] });

/** fromDashboard: jobs come from the dashboard and people apply with the form on the site. */
export async function getCareers(): Promise<{ fromDashboard: boolean; jobs: Job[] }> {
  const result = await fromApi<{ docs: ApiJob[] }>("/jobs");
  if (!result) return { fromDashboard: false, jobs: fileJobs };
  return { fromDashboard: true, jobs: result.docs.map(toJob) };
}

export async function getJob(id: string): Promise<Job | null> {
  const { fromDashboard, jobs } = await getCareers();
  if (!fromDashboard) return jobs.find((j) => j.id === id) ?? null;
  const result = await fromApi<{ doc: ApiJob }>(`/jobs/${encodeURIComponent(id)}`);
  return result?.doc ? toJob(result.doc) : null;
}

/** Where the job form sends applications (the browser posts there directly). */
export const applyUrl = `${base}/apply`;
