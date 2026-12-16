import type { ReactNode } from "react";

import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";
import { Highlight } from "./highlight";
import { Eyebrow } from "./section-heading";

export type PageHeroData = { eyebrow?: string; title: string; highlight?: string; description?: string };

/** Top of inner pages (About, Careers, legal…): left-aligned, plain background. */
export function PageHero({ eyebrow, title, highlight, description, children, className }: PageHeroData & { children?: ReactNode; className?: string }) {
  return (
    <section className={cn("relative pb-14 pt-14 sm:pb-16 sm:pt-20", className)}>
      <div className="ky-container">
        <Reveal className="max-w-3xl">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="mt-4 font-ky-heading text-[34px] font-semibold leading-[1.15] tracking-tight text-ky-text sm:text-[44px]">
            <Highlight text={title} highlight={highlight} />
          </h1>
          {description && <p className="mt-5 max-w-2xl text-base leading-7 text-ky-text-secondary sm:text-lg">{description}</p>}
        </Reveal>
        {children && <Reveal delay={0.15} className="mt-8">{children}</Reveal>}
      </div>
    </section>
  );
}
