import { ArrowRight, CalendarCheck, Check } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Highlight } from "@/components/sections/highlight";
import { Eyebrow } from "@/components/sections/section-heading";
import { Stats } from "@/components/sections/stats";
import { Button } from "@/components/ui/button";
import { appLinks } from "@/lib/env";
import { homeData } from "../data";
import { HeroMockup } from "./hero-mockup";
import { Backdrop } from "@/components/sections/backdrop";

export function Hero() {
  const { hero } = homeData;
  return (
    <section className="relative isolate overflow-hidden pt-12 sm:pt-16 lg:pt-20">
      <Backdrop variant="grid" />
      <div className="ky-container">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <div>
            <Reveal fade={false}>
              <Eyebrow>{hero.badge}</Eyebrow>
            </Reveal>
            <Reveal fade={false} delay={0.08}>
              <h1 className="mt-5 font-ky-heading text-[36px] font-semibold leading-[1.1] tracking-tight text-ky-text sm:text-[48px] lg:text-[56px]">
                <Highlight text={hero.title} highlight={hero.highlight} />
              </h1>
            </Reveal>
          </div>
          <div className="lg:pb-2">
            <Reveal fade={false} delay={0.16}>
              <p className="max-w-xl text-base leading-7 text-ky-text-secondary sm:text-lg">{hero.description}</p>
            </Reveal>
            <Reveal fade={false} delay={0.24} className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a href={appLinks.register}>
                  {hero.primaryCta} <ArrowRight className="transition-transform group-hover/btn:translate-x-0.5" aria-hidden />
                </a>
              </Button>
              <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto">
                <Link href="/contact-us">
                  <CalendarCheck aria-hidden /> {hero.secondaryCta}
                </Link>
              </Button>
            </Reveal>
            <Reveal fade={false} delay={0.3}>
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ky-text-secondary">
                {hero.note.map((n) => (
                  <li key={n} className="flex items-center gap-1.5">
                    <Check className="size-4 text-ky-success" aria-hidden /> {n}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>

      {/* The product preview sits on the boundary between the white top and a muted band. */}
      <div className="relative mt-12 sm:mt-16">
        <div aria-hidden className="absolute inset-x-0 bottom-0 top-1/2 border-t border-ky-border bg-ky-bg-canvas" />
        <div className="ky-container relative">
          <Reveal fade={false} delay={0.3} duration={0.8}>
            <HeroMockup />
          </Reveal>
        </div>
      </div>
      <div className="bg-ky-bg-canvas pb-4 pt-12">
        <div className="ky-container">
          <Stats items={hero.stats} />
        </div>
      </div>
    </section>
  );
}
