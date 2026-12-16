import type { ReactNode } from "react";

import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";
import { Highlight } from "./highlight";
import { Eyebrow } from "./section-heading";

export type PageHeroData = { eyebrow?: string; title: string; highlight?: string; description?: string };

/** Top of inner pages (About, Careers, legal…). */
export function PageHero({ eyebrow, title, highlight, description, children, className }: PageHeroData & { children?: ReactNode; className?: string }) {
  return (
    <section className={cn("relative isolate overflow-hidden pb-16 pt-14 sm:pb-20 sm:pt-20", className)}>
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="ky-grid-bg absolute inset-0" />
        <div className="absolute left-1/2 top-0 h-72 w-[48rem] -translate-x-1/2 rounded-full bg-ky-primary-subtle blur-3xl" />
      </div>
      <div className="ky-container text-center">
        <Reveal>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="mx-auto mt-5 max-w-4xl font-ky-heading text-4xl font-semibold leading-[1.1] tracking-tight text-ky-text sm:text-5xl">
            <Highlight text={title} highlight={highlight} />
          </h1>
          {description && <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-ky-text-secondary sm:text-lg">{description}</p>}
        </Reveal>
        {children && <Reveal delay={0.15} className="mt-8">{children}</Reveal>}
      </div>
    </section>
  );
}
