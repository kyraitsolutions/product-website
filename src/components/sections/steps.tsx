import type { LucideIcon } from "lucide-react";

import { Stagger, StaggerItem } from "@/components/motion/reveal";

export type StepItem = { icon: LucideIcon; title: string; subtitle?: string; description: string };

/** Numbered steps joined by a line (a timeline on phones). */
export function Steps({ items }: { items: StepItem[] }) {
  return (
    <Stagger gap={0.12} className="relative grid gap-6 lg:grid-cols-4 lg:gap-5">
      <div aria-hidden className="absolute left-[23px] top-6 bottom-6 w-px bg-gradient-to-b from-ky-primary via-ky-primary-subtle-border to-transparent lg:left-6 lg:right-6 lg:top-[23px] lg:bottom-auto lg:h-px lg:w-auto lg:bg-gradient-to-r" />
      {items.map(({ icon: Icon, title, subtitle, description }, i) => (
        <StaggerItem key={title} className="relative flex gap-5 lg:flex-col lg:gap-0">
          <span className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border-4 border-ky-bg-surface bg-ky-primary text-ky-primary-foreground shadow-[0_8px_20px_-8px_var(--ky-brand-700)]">
            <Icon className="size-5" aria-hidden />
          </span>
          <div className="lg:mt-6">
            <p className="font-ky-heading text-xs font-semibold uppercase tracking-wider text-ky-primary-text">
              Step {String(i + 1).padStart(2, "0")}
              {subtitle && <span className="text-ky-text-secondary"> · {subtitle}</span>}
            </p>
            <h3 className="mt-2 font-ky-heading text-lg font-semibold text-ky-text">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-ky-text-secondary">{description}</p>
          </div>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
