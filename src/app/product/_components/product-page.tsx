import { ArrowRight, CalendarCheck, Check, CheckCircle2 } from "lucide-react";
import Link from "next/link";

import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Faq } from "@/components/sections/faq";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { Highlight } from "@/components/sections/highlight";
import { ImageSlot } from "@/components/sections/image-slot";
import { Eyebrow, Section, SectionHeading } from "@/components/sections/section-heading";
import { Button } from "@/components/ui/button";
import { productGroups } from "@/data/site";
import { appLinks } from "@/lib/env";
import { cn } from "@/lib/utils";
import type { ProductData } from "./types";

/** One layout for every product page; each page passes its own data.ts. */
export function ProductPage({ data, href }: { data: ProductData; href: string }) {
  const { hero, benefits, steps, capabilities, faq, cta } = data;
  const related = productGroups.flatMap((g) => g.items).filter((p) => p.href !== href).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden pb-16 pt-12 sm:pt-16 lg:pb-24">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="ky-grid-bg absolute inset-0" />
          <div className="absolute -right-40 top-0 h-[30rem] w-[40rem] rounded-full bg-ky-primary-subtle blur-3xl" />
        </div>
        <div className="ky-container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal><Eyebrow>{hero.badge}</Eyebrow></Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-5 font-ky-heading text-4xl font-semibold leading-[1.1] tracking-tight text-ky-text sm:text-5xl">
                <Highlight text={hero.title} highlight={hero.highlight} />
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-5 max-w-xl text-base leading-7 text-ky-text-secondary sm:text-lg">{hero.description}</p>
            </Reveal>
            {hero.points && (
              <Reveal delay={0.2}>
                <ul className="mt-6 space-y-2.5">
                  {hero.points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-sm text-ky-text">
                      <CheckCircle2 className="size-5 shrink-0 text-ky-success" aria-hidden /> {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
            <Reveal delay={0.26} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <a href={appLinks.register}>
                  {hero.primaryCta ?? "Start for free"} <ArrowRight className="transition-transform group-hover/btn:translate-x-0.5" aria-hidden />
                </a>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/contact"><CalendarCheck aria-hidden /> {hero.secondaryCta ?? "Book a demo"}</Link>
              </Button>
            </Reveal>
          </div>
          <Reveal direction="left" delay={0.2} duration={0.8} className="relative">
            <div aria-hidden className="absolute -inset-6 -z-10 rounded-[36px] bg-gradient-to-br from-ky-brand-300/35 via-transparent to-amber-200/30 blur-2xl" />
            <div className="overflow-hidden rounded-[22px] border border-ky-border bg-ky-bg-surface p-2 shadow-ky-xl">
              <ImageSlot image={hero.image} priority className="rounded-[16px]" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Benefits */}
      <Section tone="muted">
        <SectionHeading {...benefits.heading} />
        <FeatureGrid items={benefits.items} columns={benefits.items.length === 4 ? 4 : 3} className="mt-14" />
      </Section>

      {/* How it works: alternating rows */}
      <Section>
        <SectionHeading {...steps.heading} />
        <div className="mt-16 space-y-20 lg:space-y-28">
          {steps.items.map(({ icon: Icon, title, description, image, cta: stepCta }, i) => (
            <div key={title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal direction={i % 2 ? "left" : "right"} className={cn(i % 2 && "lg:order-2")}>
                <div className="overflow-hidden rounded-[22px] border border-ky-border bg-ky-bg-canvas p-2 shadow-ky-md">
                  <ImageSlot image={image} className="rounded-[16px]" />
                </div>
              </Reveal>
              <Reveal direction={i % 2 ? "right" : "left"} delay={0.1}>
                <span className="font-ky-heading text-sm font-semibold text-ky-primary-text">Step {String(i + 1).padStart(2, "0")}</span>
                <div className="mt-3 flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-ky-md bg-ky-primary-subtle text-ky-primary-text">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="font-ky-heading text-2xl font-semibold text-ky-text">{title}</h3>
                </div>
                <p className="mt-4 leading-7 text-ky-text-secondary">{description}</p>
                {stepCta && (
                  <Button asChild variant="link" className="mt-5">
                    <Link href={stepCta.href}>
                      {stepCta.label} <ArrowRight aria-hidden />
                    </Link>
                  </Button>
                )}
              </Reveal>
            </div>
          ))}
        </div>
      </Section>

      {capabilities && (
        <Section tone="muted">
          <SectionHeading {...capabilities.heading} />
          <Stagger gap={0.04} className="mx-auto mt-12 grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.items.map((item) => (
              <StaggerItem key={item} className="flex items-center gap-3 rounded-ky-lg border border-ky-border bg-ky-bg-surface px-4 py-3.5 text-sm text-ky-text">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-ky-primary-subtle text-ky-primary-text">
                  <Check className="size-3.5" aria-hidden />
                </span>
                {item}
              </StaggerItem>
            ))}
          </Stagger>
        </Section>
      )}

      {faq && (
        <Section>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
            <SectionHeading eyebrow="FAQ" title="Questions, answered" align="left" />
            <Reveal delay={0.1}><Faq items={faq} /></Reveal>
          </div>
        </Section>
      )}

      {/* Related products */}
      <Section tone="muted">
        <SectionHeading eyebrow="Works even better together" title="Explore more of Kyra" />
        <Stagger className="mt-12 grid gap-4 md:grid-cols-3">
          {related.map(({ icon: Icon, title, description, href: to, badge }) => (
            <StaggerItem key={to}>
              <Link href={to} className="group flex h-full flex-col rounded-ky-xl border border-ky-border bg-ky-bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ky-primary-subtle-border hover:shadow-ky-md">
                <span className="flex size-11 items-center justify-center rounded-ky-md bg-ky-primary-subtle text-ky-primary-text">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="mt-5 flex items-center gap-2 font-ky-heading font-semibold text-ky-text">
                  {title}
                  {badge && <span className="rounded-full bg-ky-primary-subtle px-1.5 text-[10px] uppercase text-ky-primary-text">{badge}</span>}
                </span>
                <span className="mt-2 flex-1 text-sm leading-6 text-ky-text-secondary">{description}</span>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ky-primary-text">
                  Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <CtaBanner {...cta} />
    </>
  );
}
