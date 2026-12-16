import Link from "next/link";

import { cn } from "@/lib/utils";

/** Same "K" tile + wordmark as the dashboard's KyraLogo. */
export function Logo({ tone = "auto", className }: { tone?: "auto" | "light"; className?: string }) {
  return (
    <Link href="/" aria-label="Kyra — home" className={cn("group flex items-center gap-2.5", className)}>
      <span className="flex size-9 items-center justify-center rounded-[10px] bg-ky-primary font-ky-heading text-xl font-semibold text-ky-primary-foreground shadow-[0_6px_16px_-6px_var(--ky-brand-700)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
        K
      </span>
      <span className={cn("font-ky-heading text-xl font-semibold", tone === "light" ? "text-white" : "text-ky-text")}>Kyra</span>
    </Link>
  );
}
