import type { LucideIcon } from "lucide-react";

import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export type FeatureItem = { icon: LucideIcon; title: string; description: string; tag?: string };

/** Icon cards. Used for features, benefits, principles, problems… */
export function FeatureGrid({
  items,
  columns = 3,
  variant = "card",
  className,
}: {
  items: FeatureItem[];
  columns?: 2 | 3 | 4;
  variant?: "card" | "plain" | "problem";
  className?: string;
}) {
  return (
    <Stagger
      className={cn(
        "grid gap-4 sm:gap-5",
        columns === 2 && "sm:grid-cols-2",
        columns === 3 && "sm:grid-cols-2 lg:grid-cols-3",
        columns === 4 && "sm:grid-cols-2 lg:grid-cols-4",
        className,
      )}
    >
      {items.map(({ icon: Icon, title, description, tag }) => (
        <StaggerItem
          key={title}
          className={cn(
            "group relative overflow-hidden rounded-ky-xl p-6 transition-all duration-300",
            variant === "card" &&
              "border border-ky-border bg-ky-bg-surface hover:-translate-y-1 hover:border-ky-primary-subtle-border hover:shadow-[0_20px_40px_-24px_color-mix(in_srgb,var(--ky-brand-700)_45%,transparent)]",
            variant === "plain" && "p-0 sm:p-2",
            variant === "problem" && "border border-ky-border bg-ky-bg-surface hover:border-ky-danger/40",
          )}
        >
          {variant === "card" && (
            <span aria-hidden className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-ky-primary-subtle opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
          )}
          <div className="relative flex items-start justify-between gap-3">
            <span
              className={cn(
                "flex size-11 items-center justify-center rounded-ky-md transition-transform duration-300 group-hover:scale-110",
                variant === "problem" ? "bg-ky-danger-bg text-ky-danger" : "bg-ky-primary-subtle text-ky-primary-text",
              )}
            >
              <Icon className="size-5" aria-hidden />
            </span>
            {tag && (
              <span className="rounded-full bg-ky-bg-surface-sunken px-2.5 py-1 text-[11px] font-medium text-ky-text-secondary">{tag}</span>
            )}
          </div>
          <h3 className="relative mt-5 font-ky-heading text-base font-semibold text-ky-text">{title}</h3>
          <p className="relative mt-2 text-sm leading-6 text-ky-text-secondary">{description}</p>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
