import { ArrowRight, CalendarCheck, Check, Sparkles } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Highlight } from "@/components/sections/highlight";
import { Stats } from "@/components/sections/stats";
import { Button } from "@/components/ui/button";
import { appLinks } from "@/lib/env";
import { homeData } from "../data";
import { HeroMockup } from "./hero-mockup";

export function Hero() {
  const { hero } = homeData;
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-12 sm:pt-16 lg:pb-24 lg:pt-20">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="ky-grid-bg absolute inset-0" />
        <div className="absolute left-1/2 top-[-12rem] h-[34rem] w-[60rem] -translate-x-1/2 rounded-full bg-ky-primary-subtle blur-3xl" />
      </div>
      <div className="ky-container">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-ky-primary-subtle-border bg-ky-bg-surface/70 px-3.5 py-1.5 text-xs font-semibold text-ky-primary-text shadow-ky-xs backdrop-blur">
              <Sparkles className="size-3.5" aria-hidden /> {hero.badge}
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 font-ky-heading text-[38px] font-semibold leading-[1.08] tracking-tight text-ky-text sm:text-5xl lg:text-[64px]">
              <span className="block text-ky-primary-text">{hero.titleLead}</span>
              <Highlight text={hero.title} highlight={hero.highlight} />
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-ky-text-secondary sm:text-lg">{hero.description}</p>
          </Reveal>
          <Reveal delay={0.24} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <a href={appLinks.register}>
                {hero.primaryCta} <ArrowRight className="transition-transform group-hover/btn:translate-x-0.5" aria-hidden />
              </a>
            </Button>
            <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto">
              <Link href="/contact">
                <CalendarCheck aria-hidden /> {hero.secondaryCta}
              </Link>
            </Button>
          </Reveal>
          <Reveal delay={0.3}>
            <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-ky-text-secondary">
              {hero.note.map((n) => (
                <li key={n} className="flex items-center gap-1.5">
                  <Check className="size-4 text-ky-success" aria-hidden /> {n}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.35} duration={0.9} className="mt-14 sm:mt-16">
          <HeroMockup />
        </Reveal>

        <Stats items={hero.stats} className="mx-auto mt-16 max-w-3xl" />
      </div>
    </section>
  );
}
