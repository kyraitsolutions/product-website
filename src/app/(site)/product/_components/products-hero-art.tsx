import { Mail, MessageSquareText, Target, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa6";

import { KyraMark } from "@/components/brand/logo";
import { cn } from "@/lib/utils";

/**
 * All products hero picture: Kyra in the centre, the channels it runs circling it, and the teams it
 * is built for feeding leads in along the lines. Inline SVG + CSS, themed with tokens, no requests.
 * The picture's box uses the SVG's 480×420 grid, so lines, rings and cards stay lined up at any size.
 */

export type Audience = { icon: LucideIcon; title: string; note: string };

/** Where each audience card sits, and the line from it to the hub (in the 480×420 grid). */
const SLOTS = [
  { className: "left-0 top-[4%]", path: "M140 70 C 190 80, 205 150, 240 210" },
  { className: "right-0 top-[11%]", path: "M340 96 C 290 112, 278 160, 240 210" },
  { className: "left-[2%] bottom-[6%]", path: "M150 342 C 190 320, 212 270, 240 210" },
  { className: "right-0 bottom-[13%]", path: "M336 316 C 296 300, 270 262, 240 210" },
];

/** Channels on the orbit, clockwise from the top. */
const CHANNELS: { label: string; icon: ReactNode }[] = [
  { label: "WhatsApp", icon: <FaWhatsapp className="size-[18px] text-[#25D366]" /> },
  { label: "Instagram", icon: <FaInstagram className="size-[18px] text-[#E1306C]" /> },
  { label: "Facebook", icon: <FaFacebookF className="size-4 text-[#1877F2]" /> },
  { label: "Website chat", icon: <MessageSquareText className="size-[18px] text-ky-primary-text" /> },
  { label: "Email", icon: <Mail className="size-[18px] text-ky-info" /> },
  { label: "Meta ads", icon: <Target className="size-[18px] text-ky-warning" /> },
];

export function ProductsHeroArt({ audiences, className }: { audiences: Audience[]; className?: string }) {
  return (
    <div className={cn("relative mx-auto aspect-[480/420] w-full max-w-[520px]", className)}>
      <svg viewBox="0 0 480 420" aria-hidden className="absolute inset-0 size-full overflow-visible">
        {/* orbit rings */}
        <circle cx="240" cy="210" r="130" fill="none" strokeWidth="1.5" strokeDasharray="3 7" className="stroke-ky-border-strong" />
        <circle cx="240" cy="210" r="74" className="fill-ky-primary-subtle/50 stroke-ky-primary-subtle-border" strokeWidth="1" />
        {/* lead lines from each audience into the hub */}
        {SLOTS.slice(0, audiences.length).map((s) => (
          <path
            key={s.path}
            d={s.path}
            fill="none"
            strokeWidth="1.5"
            strokeDasharray="4 10"
            strokeLinecap="round"
            className="stroke-ky-brand-400/70 animate-[ky-flow_1.4s_linear_infinite] dark:stroke-ky-brand-500/60"
          />
        ))}
        {/* a lead travelling along each line (hidden when motion is reduced) */}
        <g className="motion-reduce:hidden">
          {SLOTS.slice(0, audiences.length).map((s, i) => (
            <circle key={s.path} r="4" className="fill-ky-primary">
              <animateMotion path={s.path} dur="3.6s" begin={`${i * 0.9}s`} repeatCount="indefinite" keyTimes="0;1" keySplines="0.4 0 0.6 1" calcMode="spline" />
            </circle>
          ))}
        </g>
      </svg>

      {/* channels circling the hub; each icon turns back so it stays upright */}
      <div className="absolute left-1/2 top-1/2 aspect-square h-[61.9%] -translate-x-1/2 -translate-y-1/2">
        <div className="size-full animate-[ky-orbit_60s_linear_infinite]">
          {CHANNELS.map((c, i) => {
            const angle = (i / CHANNELS.length) * 2 * Math.PI - Math.PI / 2;
            return (
              <div
                key={c.label}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${50 + 50 * Math.cos(angle)}%`, top: `${50 + 50 * Math.sin(angle)}%` }}
              >
                <span
                  title={c.label}
                  className="flex size-8 animate-[ky-orbit-reverse_60s_linear_infinite] items-center justify-center rounded-full border border-ky-border bg-ky-bg-surface shadow-ky-xs sm:size-10"
                >
                  {c.icon}
                  <span className="sr-only">{c.label}</span>
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* hub */}
      <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
        <span className="relative flex size-16 items-center sm:size-[84px] justify-center rounded-full border border-ky-border bg-ky-bg-surface shadow-ky-xl">
          <span className="absolute inset-[-10px] rounded-full border border-ky-primary-subtle-border animate-[ky-blink_3s_ease-in-out_infinite]" aria-hidden />
          <KyraMark className="h-7 w-auto sm:h-9" />
        </span>
      </div>

      {/* audiences */}
      {audiences.slice(0, SLOTS.length).map(({ icon: Icon, title, note }, i) => (
        <div
          key={title}
          className={cn(
            "absolute flex items-center gap-2 rounded-lg border border-ky-border bg-ky-bg-surface/90 px-2 py-1.5 shadow-ky-md backdrop-blur sm:gap-2.5 sm:rounded-xl sm:px-3 sm:py-2.5",
            SLOTS[i].className,
          )}
        >
          <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-ky-primary-subtle text-ky-primary-text sm:size-8 sm:rounded-lg">
            <Icon className="size-3.5 sm:size-4" aria-hidden />
          </span>
          <span className="leading-tight">
            <span className="block text-[11px] font-semibold text-ky-text sm:text-[13px]">{title}</span>
            <span className="mt-0.5 hidden text-[11px] text-ky-text-secondary sm:block">{note}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

/** All products hero background: soft concentric rings behind the picture and one brand glow. */
export function RingsBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [mask-image:linear-gradient(to_bottom,#000_60%,transparent)]">
      <div className="absolute -right-24 top-0 size-[560px] rounded-full bg-ky-brand-200/35 blur-3xl dark:bg-ky-brand-900/25" />
      <svg
        viewBox="0 0 1000 1000"
        className="absolute left-1/2 top-1/2 h-[170%] -translate-x-1/2 -translate-y-1/2 text-ky-border-strong/60 lg:left-[74%]"
      >
        {[120, 220, 320, 420, 500].map((r, i) => (
          <circle key={r} cx="500" cy="500" r={r} fill="none" stroke="currentColor" strokeWidth="1" opacity={1 - i * 0.18} />
        ))}
      </svg>
    </div>
  );
}
