import { CountUp } from "@/components/motion/count-up";
import { cn } from "@/lib/utils";

export type StatItem = { value: string; label: string };

/** Key numbers in a ruled row. */
export function Stats({ items, className }: { items: StatItem[]; className?: string }) {
  return (
    <dl className={cn("grid grid-cols-2 border-t border-ky-border sm:grid-cols-3", items.length === 4 && "lg:grid-cols-4", className)}>
      {items.map((s) => (
        <div key={s.label} className="flex flex-col-reverse gap-1 py-6 pr-6">
          <dt className="text-sm text-ky-text-secondary">{s.label}</dt>
          <dd className="font-ky-heading text-3xl font-semibold tracking-tight text-ky-text">
            <CountUp value={s.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
