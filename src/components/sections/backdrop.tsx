import { useId } from "react";

import { cn } from "@/lib/utils";

/**
 * Decorative SVG background for heroes and feature sections: a faded dot grid, two soft
 * brand glows and a thin orbit line. Pure inline SVG + CSS, so it costs no request and no
 * layout shift. Colours come from theme tokens, so it works in light and dark mode. It fades out
 * towards the bottom, so the next section never starts at a hard edge.
 */
export function Backdrop({ variant = "dots", className }: { variant?: "dots" | "grid"; className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden [mask-image:linear-gradient(to_bottom,#000_55%,transparent)]", className)}>
      <div className="absolute -left-40 -top-40 size-[520px] rounded-full bg-ky-brand-200/40 blur-3xl dark:bg-ky-brand-900/25" />
      <div className="absolute -right-32 top-1/3 size-[440px] rounded-full bg-ky-info/10 blur-3xl" />
      <svg className="absolute inset-0 size-full text-ky-border-strong/70 mask-[radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]">
        <defs>
          {variant === "dots" ? (
            <pattern id={`p${id}`} width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.3" fill="currentColor" />
            </pattern>
          ) : (
            <pattern id={`p${id}`} width="44" height="44" patternUnits="userSpaceOnUse">
              <path d="M44 0H0V44" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          )}
        </defs>
        <rect width="100%" height="100%" fill={`url(#p${id})`} />
      </svg>
      <svg viewBox="0 0 1200 600" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-full w-full text-ky-brand-300/35 dark:text-ky-brand-800/30">
        <path d="M-50 420 C 250 300, 450 560, 760 380 S 1150 200, 1260 300" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 10" />
      </svg>
    </div>
  );
}
