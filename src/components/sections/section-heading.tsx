import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";
import { Highlight } from "./highlight";

export type HeadingData = { eyebrow?: string; title: string; highlight?: string; description?: string };

/** Small label above a heading: plain brand-coloured text with a short rule, no pill. */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 text-[13px] font-semibold text-ky-primary-text", className)}>
      <span aria-hidden className="h-px w-5 bg-current" />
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
