import { ArrowLeft, Briefcase, Building2, CalendarClock, CheckCircle2, Clock, IndianRupee, MapPin, Send } from "lucide-react";
import type { Metadata } from "next";

import { jobPostingLd, pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Reveal } from "@/components/motion/reveal";
import { JobApplicationForm } from "@/components/sections/job-application-form";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { brand, contact } from "@/data/site";
import { applyUrl, getCareers, getJob } from "@/lib/careers";
import { env } from "@/lib/env";

// One static page per open role, rebuilt every 5 minutes (or at once when the dashboard asks).
// A job opened after the last build is built on its first visit; a closed one becomes a 404.
export const revalidate = 300;
export const dynamicParams = true;
export async function generateStaticParams() {
  return (await getCareers()).jobs.map((job) => ({ jobId: job.id }));
}

export async function generateMetadata({ params }: PageProps<"/careers/[jobId]">): Promise<Metadata> {
  const { jobId } = await params;
  const job = await getJob(jobId);
  if (!job) return {};
  // Overviews are often short; add the job facts so each page has a full, unique description.
  const facts = `${job.type} ${job.title} job at Kyra IT Solutions, ${job.location}. ${job.experience} experience. Apply online.`;
  const overview = job.overview.trim().replace(/\.?$/, ".");
  const description = overview.length >= 110 ? overview : `${overview} ${facts}`;
  return pageMetadata({ title: `${job.title} | Careers`, description: description.length <= 160 ? description : `${description.slice(0, 157).replace(/\s+\S*$/, "")}…`, path: `/careers/${job.id}` });
}

export default async function JobPage({ params }: PageProps<"/careers/[jobId]">) {
  const { jobId } = await params;
  const job = await getJob(jobId);
  if (!job) notFound();

  // Jobs from the dashboard take applications with the form below; the built-in list, by email.
  const withForm = (await getCareers()).fromDashboard;
  const applyHref = withForm ? "#apply" : `mailto:${contact.careersEmail}?subject=${encodeURIComponent(`Application: ${job.title}`)}`;
  const closes = job.closesAt ? new Date(job.closesAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : null;
  const lists = [
    { title: "Responsibilities", items: job.responsibilities },
    { title: "Requirements", items: job.requirements },
  ];

  return (
    <div className="ky-container pb-24 pt-10 sm:pt-14">
      <JsonLd data={jobPostingLd(env.siteUrl, { name: brand.name, legalName: brand.legalName, logo: `${env.siteUrl}/favicon.png` }, job)} />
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
                ...(job.salary ? [[IndianRupee, job.salary]] : []),
              ].filter(([, text]) => text).map(([Icon, text]) => {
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
                ...(job.salary ? [[IndianRupee, "Salary", job.salary]] : []),
                ...(closes ? [[CalendarClock, "Apply by", closes]] : []),
              ].filter(([, , v]) => v).map(([Icon, k, v]) => {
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
            <p className="mt-3 text-center text-xs text-ky-text-secondary">{withForm ? "Takes about 3 minutes. Have your resume ready." : `Email your resume to ${contact.careersEmail}`}</p>
          </Reveal>
        </aside>
      </div>

      {withForm && (
        <section id="apply" aria-labelledby="apply-title" className="mt-16 scroll-mt-24 border-t border-ky-border pt-14">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <p className="text-sm font-semibold text-ky-primary-text">Apply</p>
              <h2 id="apply-title" className="mt-2 font-ky-heading text-2xl font-semibold text-ky-text sm:text-3xl">Apply for {job.title}</h2>
              <p className="mt-3 leading-7 text-ky-text-secondary">Fill in the form and attach your resume. It goes straight to our hiring team.</p>
            </Reveal>
            <div className="mt-8">
              <JobApplicationForm applyUrl={applyUrl} jobId={job.id} jobTitle={job.title} />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
