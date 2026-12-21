import { ArrowLeft, Briefcase, Building2, CheckCircle2, Clock, MapPin, Send } from "lucide-react";
import type { Metadata } from "next";

import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { contact } from "@/data/site";
import { jobs } from "../data";

// One static page per role; unknown ids are a 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return jobs.map((job) => ({ jobId: job.id }));
}

export async function generateMetadata({ params }: PageProps<"/careers/[jobId]">): Promise<Metadata> {
  const { jobId } = await params;
  const job = jobs.find((j) => j.id === jobId);
  if (!job) return {};
  return pageMetadata({ title: `${job.title} | Careers`, description: job.overview, path: `/careers/${job.id}` });
}

export default async function JobPage({ params }: PageProps<"/careers/[jobId]">) {
  const { jobId } = await params;
  const job = jobs.find((j) => j.id === jobId);
  if (!job) notFound();

  const applyHref = `mailto:${contact.careersEmail}?subject=${encodeURIComponent(`Application: ${job.title}`)}`;
  const lists = [
    { title: "Responsibilities", items: job.responsibilities },
    { title: "Requirements", items: job.requirements },
  ];

  return (
    <div className="ky-container pb-24 pt-10 sm:pt-14">
      <Button asChild variant="ghost" size="sm" className="-ml-3">
        <Link href="/careers#openings"><ArrowLeft aria-hidden /> All roles</Link>
      </Button>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-14">
        <article className="min-w-0">
          <Reveal>
            <p className="text-sm font-semibold text-ky-primary-text">{job.department}</p>
            <h1 className="mt-2 font-ky-heading text-3xl font-semibold tracking-tight text-ky-text sm:text-4xl">{job.title}</h1>
            <ul className="mt-5 flex flex-wrap gap-2 text-sm">
              {[
                [Briefcase, job.type],
                [MapPin, job.location],
                [Clock, job.experience],
              ].map(([Icon, text]) => {
                const I = Icon as typeof Briefcase;
                return (
                  <li key={text as string} className="inline-flex items-center gap-1.5 rounded-full border border-ky-border bg-ky-bg-surface px-3 py-1.5 text-ky-text">
                    <I className="size-4 text-ky-text-secondary" aria-hidden /> {text as string}
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className="font-ky-heading text-xl font-semibold text-ky-text">About the role</h2>
            <p className="mt-3 leading-7 text-ky-text-secondary">{job.overview}</p>
          </Reveal>

          {lists.map((list) => (
            <Reveal key={list.title} className="mt-10">
              <h2 className="font-ky-heading text-xl font-semibold text-ky-text">{list.title}</h2>
              <ul className="mt-4 space-y-3">
                {list.items.map((item) => (
                  <li key={item} className="flex gap-3 leading-7 text-ky-text-secondary">
                    <CheckCircle2 className="mt-1 size-5 shrink-0 text-ky-primary-text" aria-hidden /> {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}

          <Reveal className="mt-10">
            <h2 className="font-ky-heading text-xl font-semibold text-ky-text">Skills</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {job.skills.map((s) => <li key={s} className="rounded-full bg-ky-primary-subtle px-3 py-1 text-sm text-ky-primary-text">{s}</li>)}
              {job.goodToHave?.map((s) => <li key={s} className="rounded-full border border-dashed border-ky-border-strong px-3 py-1 text-sm text-ky-text-secondary" title="Good to have">{s}</li>)}
            </ul>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className="font-ky-heading text-xl font-semibold text-ky-text">Benefits</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {job.benefits.map((b) => <li key={b} className="rounded-ky-lg border border-ky-border bg-ky-bg-surface px-4 py-3 text-sm text-ky-text">{b}</li>)}
            </ul>
          </Reveal>

          {job.hiringProcess && (
            <Reveal className="mt-10">
              <h2 className="font-ky-heading text-xl font-semibold text-ky-text">Hiring process</h2>
              <ol className="mt-4 flex flex-wrap gap-2">
                {job.hiringProcess.map((step, i) => (
                  <li key={step} className="inline-flex items-center gap-2 rounded-full bg-ky-bg-surface-sunken px-3 py-1.5 text-sm text-ky-text">
                    <span className="flex size-5 items-center justify-center rounded-full bg-ky-primary text-[11px] font-semibold text-ky-primary-foreground">{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </Reveal>
          )}
        </article>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Reveal direction="left" className="rounded-ky-xl border border-ky-border bg-ky-bg-surface p-6 shadow-ky-md">
            <h2 className="font-ky-heading font-semibold text-ky-text">Job overview</h2>
            <dl className="mt-5 space-y-4 text-sm">
              {[
                [Building2, "Department", job.department],
                [Briefcase, "Employment", job.type],
                [Clock, "Experience", job.experience],
                [MapPin, "Location", job.location],
              ].map(([Icon, k, v]) => {
                const I = Icon as typeof Briefcase;
                return (
                  <div key={k as string} className="flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-ky-md bg-ky-primary-subtle text-ky-primary-text"><I className="size-4" aria-hidden /></span>
                    <div>
                      <dt className="text-xs text-ky-text-secondary">{k as string}</dt>
                      <dd className="font-medium text-ky-text">{v as string}</dd>
                    </div>
                  </div>
                );
              })}
            </dl>
            <Button asChild size="lg" className="mt-6 w-full">
              <a href={applyHref}><Send aria-hidden /> Apply now</a>
            </Button>
            <p className="mt-3 text-center text-xs text-ky-text-secondary">Email your resume to {contact.careersEmail}</p>
          </Reveal>
        </aside>
      </div>
    </div>
  );
}
