import { ArrowRight, Briefcase, Clock, MapPin, Send } from "lucide-react";
import type { Metadata } from "next";

import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SectionHeading } from "@/components/sections/section-heading";
import { Button } from "@/components/ui/button";
import { contact } from "@/data/site";
import { careersData as d, jobs } from "./data";

export const metadata: Metadata = pageMetadata({ title: "Careers at Kyra IT Solutions, Noida", description: d.hero.description, path: "/careers" });

export default function CareersPage() {
  return (
    <>
      <PageHero {...d.hero}>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild size="lg"><Link href="#openings">View open positions <ArrowRight aria-hidden /></Link></Button>
          <Button asChild size="lg" variant="secondary"><Link href="#culture">Life at Kyra</Link></Button>
        </div>
      </PageHero>

      <Section id="culture" tone="muted">
        <SectionHeading {...d.benefits.heading} />
        <FeatureGrid items={d.benefits.items} columns={4} className="mt-12" />
      </Section>

      <Section id="openings">
        <SectionHeading title={d.openings.title} description={`${d.openings.description} ${jobs.length} open roles.`} />
        <Stagger gap={0.04} className="mx-auto mt-12 grid max-w-5xl gap-3">
          {jobs.map((job) => (
            <StaggerItem key={job.id}>
              <Link
                href={`/careers/${job.id}`}
                className="group flex flex-col gap-4 rounded-ky-xl border border-ky-border bg-ky-bg-surface p-5 transition-all duration-300 hover:border-ky-primary-subtle-border hover:shadow-ky-md sm:flex-row sm:items-center sm:justify-between sm:p-6"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ky-primary-text">{job.department}</p>
                  <h3 className="mt-1 font-ky-heading text-lg font-semibold text-ky-text">{job.title}</h3>
                  <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ky-text-secondary">
                    <li className="flex items-center gap-1.5"><Briefcase className="size-4" aria-hidden /> {job.type}</li>
                    <li className="flex items-center gap-1.5"><MapPin className="size-4" aria-hidden /> {job.location}</li>
                    <li className="flex items-center gap-1.5"><Clock className="size-4" aria-hidden /> {job.experience}</li>
                  </ul>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ky-primary-text">
                  View role <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section tone="muted">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-ky-heading text-2xl font-semibold text-ky-text sm:text-3xl">{d.noRole.title}</h2>
          <p className="mt-3 leading-7 text-ky-text-secondary">{d.noRole.description}</p>
          <Button asChild size="lg" className="mt-7">
            <a href={`mailto:${contact.careersEmail}?subject=${encodeURIComponent("Resume: general application")}`}><Send aria-hidden /> {d.noRole.cta}</a>
          </Button>
        </Reveal>
      </Section>
    </>
  );
}
