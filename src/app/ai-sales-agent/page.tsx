import { Mail } from "lucide-react";
import type { Metadata } from "next";

import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { Highlight } from "@/components/sections/highlight";
import { Eyebrow, Section, SectionHeading } from "@/components/sections/section-heading";
import { Steps } from "@/components/sections/steps";
import { WaitlistForm } from "@/components/sections/waitlist-form";
import { salesAgentData as d } from "./data";
import { VoiceOrb } from "./_components/voice-orb";

export const metadata: Metadata = { title: d.seo.title, description: d.seo.description, alternates: { canonical: "/ai-sales-agent" } };

export default function SalesAgentPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden pb-20 pt-12 sm:pt-16">
        <div aria-hidden className="absolute inset-0 -z-10"><div className="ky-grid-bg absolute inset-0" /></div>
        <div className="ky-container grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Reveal><Eyebrow>{d.hero.badge}</Eyebrow></Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-5 font-ky-heading text-4xl font-semibold leading-[1.1] tracking-tight text-ky-text sm:text-5xl">
                <Highlight text={d.hero.title} highlight={d.hero.highlight} />
              </h1>
            </Reveal>
            <Reveal delay={0.16}><p className="mt-5 max-w-xl text-base leading-7 text-ky-text-secondary sm:text-lg">{d.hero.description}</p></Reveal>
            <Reveal delay={0.24} className="mt-8">
              <WaitlistForm interest="AI Sales Agent" placeholder="Enter your work email" />
              <p className="mt-3 text-sm text-ky-text-secondary">{d.hero.note}</p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={0.2}>
            <VoiceOrb />
            <Stagger delay={0.6} className="mt-8 grid grid-cols-2 gap-3">
              {d.hero.chips.map(({ icon: Icon, title }) => (
                <StaggerItem key={title} className="flex items-center gap-2.5 rounded-ky-lg border border-ky-border bg-ky-bg-surface px-4 py-3 text-sm font-medium text-ky-text">
                  <Icon className="size-4 shrink-0 text-ky-primary-text" aria-hidden /> {title}
                </StaggerItem>
              ))}
            </Stagger>
          </Reveal>
        </div>
      </section>

      <Section tone="muted">
        <SectionHeading {...d.features.heading} />
        <FeatureGrid items={d.features.items} className="mt-12" />
      </Section>

      <Section>
        <SectionHeading {...d.steps.heading} />
        <div className="mt-16"><Steps items={d.steps.items} /></div>
      </Section>

      <section className="pb-24">
        <div className="ky-container">
          <Reveal className="relative isolate overflow-hidden rounded-[28px] bg-ky-bg-sidebar px-6 py-14 text-center sm:px-12 sm:py-20">
            <div aria-hidden className="absolute -left-24 -top-24 -z-10 size-96 rounded-full bg-ky-brand-700/40 blur-3xl" />
            <span className="mx-auto flex size-14 items-center justify-center rounded-ky-lg bg-white/10 text-ky-brand-300"><Mail className="size-6" aria-hidden /></span>
            <h2 className="mt-6 font-ky-heading text-[28px] font-semibold text-white sm:text-4xl">{d.waitlist.title}</h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-300">{d.waitlist.description}</p>
            <div className="mt-8 flex justify-center"><WaitlistForm interest="AI Sales Agent" tone="dark" /></div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
