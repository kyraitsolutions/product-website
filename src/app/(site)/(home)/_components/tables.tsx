import { Check, Minus, X } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";
import { homeData } from "../data";

/** Kyra vs traditional CRM, row by row. */
export function WhyUsTable() {
  const { columns, rows } = homeData.whyUs.table;
  return (
    <Reveal>
      {/* Phones: one card per row, so nothing is squeezed into three narrow columns. */}
      <ul className="grid gap-3 sm:hidden">
        {rows.map(([what, ours, theirs]) => (
          <li key={what} className="rounded-ky-lg border border-ky-border bg-ky-bg-surface p-4">
            <p className="font-ky-heading text-sm font-semibold text-ky-text">{what}</p>
            <dl className="mt-3 grid gap-2 text-sm">
              <div className="rounded-ky-md bg-ky-primary-subtle/50 px-3 py-2">
                <dt className="text-xs font-semibold text-ky-primary-text">{columns[1]}</dt>
                <dd className="mt-0.5 font-medium text-ky-text">{ours}</dd>
              </div>
              <div className="px-3 py-1">
                <dt className="text-xs font-semibold text-ky-text-secondary">{columns[2]}</dt>
                <dd className="mt-0.5 text-ky-text-secondary">{theirs}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
      <div className="hidden overflow-hidden rounded-ky-xl border border-ky-border bg-ky-bg-surface sm:block">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="bg-ky-bg-surface-sunken">
            {columns.map((c, i) => (
              <th key={i} scope="col" className={cn("px-4 py-4 font-ky-heading font-semibold sm:px-6", i === 1 ? "text-ky-primary-text" : "text-ky-text")}>
                {c || <span className="sr-only">Feature</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-ky-border">
          {rows.map(([what, ours, theirs]) => (
            <tr key={what} className="transition-colors hover:bg-ky-bg-canvas">
              <th scope="row" className="px-4 py-4 font-medium text-ky-text sm:px-6">{what}</th>
              <td className="bg-ky-primary-subtle/40 px-4 py-4 font-medium text-ky-text sm:px-6">{ours}</td>
              <td className="px-4 py-4 text-ky-text-secondary sm:px-6">{theirs}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </Reveal>
  );
}

function Status({ value }: { value: boolean | "partial" }) {
  if (value === true)
    return <span className="inline-flex size-7 items-center justify-center rounded-full bg-ky-success-bg text-ky-success"><Check className="size-4" aria-label="Included" /></span>;
  if (value === "partial")
    return <span className="inline-flex size-7 items-center justify-center rounded-full bg-ky-warning-bg text-ky-warning"><Minus className="size-4" aria-label="Partial" /></span>;
  return <span className="inline-flex size-7 items-center justify-center rounded-full bg-ky-bg-surface-sunken text-ky-text-disabled"><X className="size-4" aria-label="Not available" /></span>;
}

export function ComparisonTable() {
  const { columns, rows, legend } = homeData.comparison;
  return (
    <Reveal className="mx-auto mt-12 max-w-4xl">
      <div className="overflow-x-auto rounded-ky-xl border border-ky-border bg-ky-bg-surface">
        <table className="w-full min-w-[480px] text-sm">
          <thead>
            <tr className="border-b border-ky-border">
              <th scope="col" className="px-5 py-4 text-left font-ky-heading font-semibold text-ky-text sm:px-6">Feature</th>
              {columns.map((c, i) => (
                <th key={c} scope="col" className={cn("w-36 px-4 py-4 text-center font-ky-heading font-semibold", i === 0 ? "bg-ky-primary-subtle text-ky-primary-text" : "text-ky-text-secondary")}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-ky-border">
            {rows.map((row) => (
              <tr key={row.feature} className="transition-colors hover:bg-ky-bg-canvas">
                <th scope="row" className="px-5 py-3.5 text-left font-normal text-ky-text sm:px-6">{row.feature}</th>
                {row.values.map((v, i) => (
                  <td key={i} className={cn("px-4 py-3.5 text-center", i === 0 && "bg-ky-primary-subtle/40")}>
                    <Status value={v} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-ky-text-secondary">
        <li className="flex items-center gap-2"><Check className="size-4 text-ky-success" aria-hidden /> {legend.yes}</li>
        <li className="flex items-center gap-2"><Minus className="size-4 text-ky-warning" aria-hidden /> {legend.partial}</li>
        <li className="flex items-center gap-2"><X className="size-4 text-ky-text-disabled" aria-hidden /> {legend.no}</li>
      </ul>
    </Reveal>
  );
}
