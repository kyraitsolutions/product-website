import { CountUp } from "@/components/motion/count-up";
import { cn } from "@/lib/utils";

export type StatItem = { value: string; label: string };

export function Stats({ items, className }: { items: StatItem[]; className?: string }) {
  return (
    <dl className={cn("grid grid-cols-2 gap-6 sm:grid-cols-3", items.length === 4 && "lg:grid-cols-4", className)}>
      {items.map((s) => (
        <div key={s.label} className="text-center">
          <dt className="sr-only">{s.label}</dt>
          <dd className="font-ky-heading text-3xl font-semibold tracking-tight text-ky-text sm:text-4xl">
            <CountUp value={s.value} />
          </dd>
          <dd className="mt-1 text-sm text-ky-text-secondary">{s.label}</dd>
        </div>
      ))}
    </dl>
  );
}
