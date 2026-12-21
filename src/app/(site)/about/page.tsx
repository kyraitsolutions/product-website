import { Check } from "lucide-react";
import type { Metadata } from "next";

import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { ContactSection } from "@/components/sections/contact-section";
import { CtaBanner } from "@/components/sections/cta-banner";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { HeroImage } from "@/components/sections/hero-image";
import { ImageSlot } from "@/components/sections/image-slot";
import { PageHero } from "@/components/sections/page-hero";
import { Eyebrow, Section, SectionHeading } from "@/components/sections/section-heading";
import { Stats } from "@/components/sections/stats";
import { pageMetadata } from "@/lib/seo";
import { aboutData as d } from "./data";

export const metadata: Metadata = pageMetadata({ title: d.seo.title, description: d.seo.description, path: "/about" });

export default function AboutPage() {
  return (
    <>
      <PageHero {...d.hero} aside={<HeroImage image={d.hero.image} />}>
        <Stats items={d.stats} className="mt-4 max-w-3xl" />
      </PageHero>

      <Section tone="muted">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal direction="right">
            <Eyebrow>{d.story.eyebrow}</Eyebrow>
            <h2 className="mt-4 font-ky-heading text-[26px] font-semibold leading-tight text-ky-text sm:text-[32px]">{d.story.title}</h2>
            {d.story.paragraphs.map((p) => <p key={p} className="mt-5 leading-7 text-ky-text-secondary">{p}</p>)}
          </Reveal>
          <Reveal direction="left" delay={0.1}>
            <div className="overflow-hidden rounded-ky-xl border border-ky-border bg-ky-bg-surface p-2 shadow-ky-xl">
              <ImageSlot image={d.story.image} className="rounded-[16px]" />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <Stagger className="grid gap-5 md:grid-cols-2">
          {d.missionVision.map(({ icon: Icon, title, description, points }) => (
            <StaggerItem key={title} className="relative overflow-hidden rounded-ky-xl border border-ky-border bg-ky-bg-surface p-8 sm:p-10">
              <span className="relative flex size-12 items-center justify-center rounded-ky-lg bg-ky-primary text-ky-primary-foreground"><Icon className="size-5" aria-hidden /></span>
              <h2 className="relative mt-6 font-ky-heading text-2xl font-semibold text-ky-text">{title}</h2>
              <p className="relative mt-3 leading-7 text-ky-text-secondary">{description}</p>
              <ul className="relative mt-6 space-y-3">
                {points.map((p) => (
                  <li key={p} className="flex gap-3 text-sm text-ky-text"><Check className="mt-0.5 size-4 shrink-0 text-ky-primary-text" aria-hidden /> {p}</li>
                ))}
              </ul>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section tone="muted">
        <SectionHeading {...d.principles.heading} />
        <FeatureGrid items={d.principles.items} className="mt-12" />
      </Section>

      <CtaBanner {...d.cta} />
      <ContactSection />
    </>
  );
}
