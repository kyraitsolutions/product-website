import Link from "next/link";

import { cn } from "@/lib/utils";

/**
 * The Kyra "K" mark, drawn from the brand logo (public/brand/kyra-mark.svg) so it stays sharp
 * at any size. The pink is the logo's own; the grey leg turns light in dark mode.
 */
export function KyraMark({ className, tone = "auto" }: { className?: string; tone?: "auto" | "light" }) {
  return (
    <svg viewBox="340 220 690 706" aria-hidden className={cn("shrink-0", className)}>
      <g fill="#E0195A">
        <path d="M350 367H510V582C590 485 680 400 770 352C810 349 845 355 872 366C735 438 548 625 457 916H350Z" />
        <rect x="937" y="232" width="28" height="28" />
        <rect x="836" y="286" width="38" height="38" />
        <rect x="905" y="298" width="25" height="25" />
        <rect x="962" y="292" width="49" height="49" />
        <rect x="905" y="377" width="57" height="57" />
        <rect x="845" y="417" width="25" height="25" />
        <rect x="789" y="472" width="26" height="26" />
        <rect x="852" y="471" width="58" height="58" />
      </g>
      <path
        d="M648 628L884 916H708L571 745Z"
        className={tone === "light" ? "fill-slate-200" : "fill-[#4A4A4A] dark:fill-slate-200"}
      />
    </svg>
  );
}

/** Mark + wordmark, linking home. Used in the header, mobile menu and footer. */
export function Logo({ tone = "auto", className }: { tone?: "auto" | "light"; className?: string }) {
  return (
    <Link href="/" aria-label="Kyra — home" className={cn("flex items-center gap-2", className)}>
      <KyraMark tone={tone} className="h-8 w-auto" />
      <span className={cn("font-ky-heading text-[22px] font-bold tracking-tight", tone === "light" ? "text-white" : "text-ky-text")}>Kyra</span>
    </Link>
  );
}
