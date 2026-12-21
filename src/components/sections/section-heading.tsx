import {
  Award, BadgeIndianRupee, BookOpen, Bot, CircleHelp, ClipboardList, Compass, LayoutGrid, Lightbulb, MapPin, Megaphone,
  MessageCircle, MessagesSquare, Puzzle, Scale, ShieldCheck, Sparkles, Target, TriangleAlert, Users, Workflow, Wrench,
  type LucideIcon,
} from "lucide-react";
import { createElement } from "react";

import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";
import { Highlight } from "./highlight";

export type HeadingData = { eyebrow?: string; title: string; highlight?: string; description?: string };

/** Icon for a small label, picked from its words (first match wins). Unknown labels get a sparkle. */
const EYEBROW_ICONS: [RegExp, LucideIcon][] = [
  [/how it works|steps?\b/i, Workflow],
  [/faq|question/i, CircleHelp],
  [/pric|plan/i, BadgeIndianRupee],
  [/visit|office|location|address/i, MapPin],
  [/contact|talk/i, MessagesSquare],
  [/team|join|career/i, Users],
  [/story|about/i, BookOpen],
  [/principle|value/i, Compass],
  [/problem/i, TriangleAlert],
  [/solution/i, Lightbulb],
  [/platform|features?/i, LayoutGrid],
  [/use case/i, Target],
  [/compar/i, Scale],
  [/why/i, Award],
  [/trust|secur|legal|privacy/i, ShieldCheck],
  [/together|explore|more/i, Puzzle],
  [/free tool|tool/i, Wrench],
  [/whatsapp|chat|inbox/i, MessageCircle],
  [/email|newsletter|campaign|broadcast/i, Megaphone],
  [/lead|crm|track/i, Users],
  [/ai\b|generative|agent/i, Bot],
  [/form|data/i, ClipboardList],
];

const iconFor = (text: string) => EYEBROW_ICONS.find(([re]) => re.test(text))?.[1] ?? Sparkles;

/** Small label above a heading: an icon that matches the words, then brand-coloured text. */
export function Eyebrow({ children, icon, className }: { children: React.ReactNode; icon?: LucideIcon; className?: string }) {
  const Icon = icon ?? iconFor(typeof children === "string" ? children : "");
  return (
    <span className={cn("inline-flex items-center gap-2 rounded-full border border-ky-primary-subtle-border bg-ky-primary-subtle/60 py-1 pl-1.5 pr-3 text-[13px] font-semibold text-ky-primary-text", className)}>
      <span className="flex size-5 items-center justify-center rounded-full bg-ky-bg-surface text-ky-primary-text shadow-ky-xs">
        {createElement(Icon, { className: "size-3", "aria-hidden": true })}
      </span>
      {children}
    </span>
  );
}

/**
 * Section heading. `split` (default) puts the title on the left and, on wide screens,
 * the description in a column beside it. `left` stacks them (for narrow columns);
 * `center` is kept for short, standalone blocks.
 */
export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "split",
  className,
}: HeadingData & { align?: "split" | "center" | "left"; className?: string }) {
  const titleEl = (
    <h2 className={cn("font-ky-heading text-[26px] font-semibold leading-[1.2] tracking-tight text-ky-text sm:text-[32px]", eyebrow && "mt-3")}>
      <Highlight text={title} highlight={highlight} />
    </h2>
  );

  if (align === "center") {
    return (
      <Reveal className={cn("mx-auto max-w-2xl text-center", className)}>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        {titleEl}
        {description && <p className="mt-4 text-base leading-7 text-ky-text-secondary">{description}</p>}
      </Reveal>
    );
  }

  if (align === "left" || !description) {
    return (
      <Reveal className={cn("max-w-2xl", className)}>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        {titleEl}
        {description && <p className="mt-4 text-base leading-7 text-ky-text-secondary">{description}</p>}
      </Reveal>
    );
  }

  return (
    <Reveal className={cn("grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-end lg:gap-16", className)}>
      <div className="max-w-2xl">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        {titleEl}
      </div>
      {description && <p className="max-w-xl text-base leading-7 text-ky-text-secondary lg:justify-self-end">{description}</p>}
    </Reveal>
  );
}

/** Vertical rhythm for page sections; `tone` alternates backgrounds. */
export function Section({
  id,
  tone = "plain",
  className,
  children,
}: {
  id?: string;
  tone?: "plain" | "muted" | "dark";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative py-20 sm:py-24",
        tone === "plain" && "border-t border-ky-border",
        tone === "muted" && "border-t border-ky-border bg-ky-bg-canvas",
        tone === "dark" && "dark bg-ky-bg-sidebar text-ky-text",
        className,
      )}
    >
      <div className="ky-container">{children}</div>
    </section>
  );
}
