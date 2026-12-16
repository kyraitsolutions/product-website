import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";
import { Highlight } from "./highlight";

export type HeadingData = { eyebrow?: string; title: string; highlight?: string; description?: string };

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 rounded-full border border-ky-primary-subtle-border bg-ky-primary-subtle px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ky-primary-text", className)}>
      <span aria-hidden className="size-1.5 rounded-full bg-ky-primary" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
  className,
}: HeadingData & { align?: "center" | "left"; className?: string }) {
  return (
    <Reveal className={cn("max-w-3xl", align === "center" ? "mx-auto text-center" : "text-left", className)}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className={cn("font-ky-heading text-[28px] font-semibold leading-tight tracking-tight text-ky-text sm:text-4xl", eyebrow && "mt-4")}>
        <Highlight text={title} highlight={highlight} />
      </h2>
      {description && <p className="mt-4 text-base leading-7 text-ky-text-secondary sm:text-lg">{description}</p>}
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
        "relative py-20 sm:py-24 lg:py-28",
        tone === "muted" && "bg-ky-bg-canvas",
        tone === "dark" && "dark bg-ky-bg-sidebar text-ky-text",
        className,
      )}
    >
      <div className="ky-container">{children}</div>
    </section>
  );
}
