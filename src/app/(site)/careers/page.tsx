import { ArrowRight, Clock, MapPin, Send } from "lucide-react";
import type { Metadata } from "next";

import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { HeroImage } from "@/components/sections/hero-image";
import { JobApplicationForm } from "@/components/sections/job-application-form";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SectionHeading } from "@/components/sections/section-heading";
import { Button } from "@/components/ui/button";
import { contact } from "@/data/site";
import { applyUrl, getJobs } from "@/lib/careers";
import { env } from "@/lib/env";
import { careersData as d } from "./data";

export const metadata: Metadata = pageMetadata({ title: "Careers at Kyra IT Solutions, Noida", description: d.hero.description, path: "/careers" });

// Rebuilt every 5 minutes, or at once when a job changes in the dashboard.
export const revalidate = 300;

export default async function CareersPage() {
  const jobs = await getJobs();
  return (
    <>
      <PageHero {...d.hero} aside={<HeroImage image={d.hero.image} />}>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg"><Link href="#openings">View open positions <ArrowRight aria-hidden /></Link></Button>
          <Button asChild size="lg" variant="secondary"><Link href="#culture">Life at Kyra</Link></Button>
        </div>
      </PageHero>

      <Section id="culture" tone="muted">
        <SectionHeading {...d.benefits.heading} />
        <FeatureGrid items={d.benefits.items} columns={4} className="mt-12" />
      </Section>

      <Section id="openings">
        <SectionHeading title={d.openings.title} description={jobs.length ? `${d.openings.description} ${jobs.length} open ${jobs.length === 1 ? "role" : "roles"}.` : "No openings right now. New roles appear here first."} />
        {/* Card grid; each card opens the full role page with the description, requirements and apply button. */}
        <Stagger gap={0.04} className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job) => (
            <StaggerItem key={job.id} className="h-full">
              <Link
                href={`/careers/${job.id}`}
                aria-label={`${job.title}: view role details`}
                className="group flex h-full flex-col rounded-ky-xl border border-ky-border bg-ky-bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ky-primary-subtle-border hover:shadow-ky-md"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-ky-primary-subtle px-2.5 py-1 text-xs font-semibold text-ky-primary-text">{job.department}</span>
                  <span className="text-xs font-medium text-ky-text-secondary">{job.type}</span>
                </div>
                <h3 className="mt-4 font-ky-heading text-lg font-semibold text-ky-text">{job.title}</h3>
                <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-ky-text-secondary">{job.overview}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {job.skills.slice(0, 3).map((skill) => (
                    <li key={skill} className="rounded-full border border-ky-border px-2.5 py-0.5 text-xs text-ky-text">{skill}</li>
                  ))}
                </ul>
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-ky-border pt-4 text-sm text-ky-text-secondary">
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="flex items-center gap-1.5"><MapPin className="size-4" aria-hidden /> {job.location}</span>
                    <span className="flex items-center gap-1.5"><Clock className="size-4" aria-hidden /> {job.experience}</span>
                  </span>
                  <ArrowRight className="size-4 shrink-0 text-ky-primary-text transition-transform group-hover:translate-x-1" aria-hidden />
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
        {!jobs.length && (
          <p className="mx-auto mt-8 max-w-xl text-center leading-7 text-ky-text-secondary">
            We&apos;re not hiring for a specific role at the moment, but we&apos;re always glad to meet good people.{" "}
            <Link href="#apply" className="font-semibold text-ky-primary-text underline-offset-4 hover:underline">Send us your resume</Link>.
          </p>
        )}
      </Section>

      <Section tone="muted">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-ky-heading text-2xl font-semibold text-ky-text sm:text-3xl">{d.noRole.title}</h2>
          <p className="mt-3 leading-7 text-ky-text-secondary">{d.noRole.description}</p>
          {!env.careersFromDashboard && (
            <Button asChild size="lg" className="mt-7">
              <a href={`mailto:${contact.careersEmail}?subject=${encodeURIComponent("Resume: general application")}`}><Send aria-hidden /> {d.noRole.cta}</a>
            </Button>
          )}
        </Reveal>
        {env.careersFromDashboard && (
          <div id="apply" className="mx-auto mt-10 max-w-3xl scroll-mt-24">
            <JobApplicationForm applyUrl={applyUrl} />
          </div>
        )}
      </Section>
    </>
  );
}
