import type { LucideIcon } from "lucide-react";

import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export type FeatureItem = { icon: LucideIcon; title: string; description: string; tag?: string };

/** Icon cards. Used for features, benefits, principles, problems… Flat: a border, no glow. */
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
        "grid gap-4",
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
            "relative rounded-ky-lg transition-colors duration-200",
            variant !== "plain" && "border border-ky-border bg-ky-bg-surface p-6 hover:border-ky-border-strong",
            variant === "plain" && "py-1",
          )}
        >
          <div className="flex items-start justify-between gap-3">
            <span
              className={cn(
                "flex size-9 items-center justify-center rounded-ky-md border",
                variant === "problem"
                  ? "border-ky-danger/25 bg-ky-danger-bg text-ky-danger"
                  : "border-ky-primary-subtle-border bg-ky-primary-subtle text-ky-primary-text",
              )}
            >
              <Icon className="size-[18px]" aria-hidden />
            </span>
            {tag && (
              <span className="rounded-ky-sm border border-ky-border px-2 py-0.5 text-[11px] font-medium text-ky-text-secondary">{tag}</span>
            )}
          </div>
          <h3 className="mt-4 font-ky-heading text-[15px] font-semibold text-ky-text">{title}</h3>
          <p className="mt-1.5 text-sm leading-6 text-ky-text-secondary">{description}</p>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
