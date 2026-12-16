import type { LucideIcon } from "lucide-react";

import { Stagger, StaggerItem } from "@/components/motion/reveal";

export type StepItem = { icon: LucideIcon; title: string; subtitle?: string; description: string };

/** Numbered steps: a ruled row on wide screens, a list on phones. */
export function Steps({ items }: { items: StepItem[] }) {
  return (
    <Stagger gap={0.1} className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(({ icon: Icon, title, subtitle, description }, i) => (
        <StaggerItem key={title} className="border-t-2 border-ky-border pb-8 pt-5 first:border-ky-primary">
          <div className="flex items-center justify-between">
            <span className="font-ky-heading text-sm font-semibold tabular-nums text-ky-primary-text">{String(i + 1).padStart(2, "0")}</span>
            <Icon className="size-5 text-ky-text-secondary" aria-hidden />
          </div>
          <h3 className="mt-4 font-ky-heading text-base font-semibold text-ky-text">{title}</h3>
          {subtitle && <p className="mt-1 text-xs font-medium text-ky-text-secondary">{subtitle}</p>}
          <p className="mt-2 text-sm leading-6 text-ky-text-secondary">{description}</p>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
