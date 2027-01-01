import type { ReactNode } from "react";

import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";
import { Highlight } from "./highlight";
import { Eyebrow } from "./section-heading";
import { Backdrop } from "./backdrop";

export type PageHeroData = { eyebrow?: string; title: string; highlight?: string; description?: string };

/** Top of inner pages (About, Careers, legal…): left-aligned, plain background. */
export function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  children,
  aside,
  backdrop,
  className,
}: PageHeroData & { children?: ReactNode; aside?: ReactNode; /** Replaces the default dot-grid background. */ backdrop?: ReactNode; className?: string }) {
  return (
    <section className={cn("relative isolate overflow-hidden pb-14 pt-14 sm:pb-16 sm:pt-20", className)}>
      {backdrop ?? <Backdrop />}
      <div className={cn("ky-container", aside && "grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-14")}>
        <div>
        <Reveal className="max-w-3xl">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="mt-4 font-ky-heading text-[34px] font-semibold leading-[1.15] tracking-tight text-ky-text sm:text-[44px]">
            <Highlight text={title} highlight={highlight} />
          </h1>
          {description && <p className="mt-5 max-w-2xl text-base leading-7 text-ky-text-secondary sm:text-lg">{description}</p>}
        </Reveal>
        {children && <Reveal delay={0.15} className="mt-8">{children}</Reveal>}
        </div>
        {aside && <Reveal direction="left" delay={0.15} duration={0.8}>{aside}</Reveal>}
      </div>
    </section>
  );
}
