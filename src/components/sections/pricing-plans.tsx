"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { pricing, type Plan } from "@/data/pricing";
import { appLinks } from "@/lib/env";
import { cn } from "@/lib/utils";

type Period = "monthly" | "annually";

/** Columns that suit the number of plans: 3 in a row, 4 in a row for 4 or 8, never one long row. */
const gridFor = (count: number) =>
  count <= 1
    ? "mx-auto max-w-md"
    : count === 2
      ? "mx-auto max-w-4xl md:grid-cols-2"
      : count === 3 || count === 5 || count === 6 || count === 9
        ? "md:grid-cols-2 lg:grid-cols-3"
        : "md:grid-cols-2 xl:grid-cols-4";

/** Plan cards. `plans` come from the dashboard (src/lib/pricing.ts) or default to src/data/pricing.ts. */
export function PricingPlans({ plans = pricing.plans, annualSaving = pricing.annualSaving }: { plans?: Plan[]; annualSaving?: string | null }) {
  const [period, setPeriod] = useState<Period>("monthly");
  const hasYearly = plans.some((p) => p.price.annually !== p.price.monthly);
  const shown: Period = hasYearly ? period : "monthly";

  return (
    <div>
      {hasYearly && (
        <div className="flex justify-center">
          <div role="radiogroup" aria-label="Billing period" className="relative inline-flex rounded-full border border-ky-border bg-ky-bg-surface-sunken p-1">
            {(["monthly", "annually"] as const).map((p) => (
              <button
                key={p}
                type="button"
                role="radio"
                aria-checked={period === p}
                onClick={() => setPeriod(p)}
                className={cn(
                  "relative z-10 flex h-10 items-center gap-2 rounded-full px-5 text-sm font-medium transition-colors",
                  period === p ? "text-ky-primary-foreground" : "text-ky-text-secondary hover:text-ky-text",
                )}
              >
                {period === p && <motion.span layoutId="billing-pill" className="absolute inset-0 -z-10 rounded-full bg-ky-primary" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
                {p === "monthly" ? "Monthly" : "Annually"}
                {p === "annually" && annualSaving && (
                  <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-semibold", period === p ? "bg-white/20" : "bg-ky-success-bg text-ky-success")}>{annualSaving}</span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      <Stagger className={cn("grid items-stretch gap-5", hasYearly && "mt-12", gridFor(plans.length))}>
        {plans.map((plan) => {
          const price = plan.price[shown];
          return (
            <StaggerItem
              key={plan.id}
              className={cn(
                "relative flex flex-col rounded-ky-xl border bg-ky-bg-surface p-7 transition-shadow duration-300 sm:p-8",
                plan.featured ? "border-ky-primary ring-1 ring-ky-primary" : "border-ky-border",
              )}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-7 inline-flex items-center rounded-ky-sm bg-ky-primary px-2.5 py-1 text-xs font-semibold text-ky-primary-foreground sm:left-8">Most popular</span>
              )}
              <p className="font-ky-heading text-lg font-semibold text-ky-text">{plan.name}</p>
              <p className="mt-1.5 text-sm text-ky-text-secondary">{plan.description}</p>
              <div className="mt-6 flex items-end gap-1.5">
                <span className="font-ky-heading text-4xl font-semibold tracking-tight text-ky-text">
                  ₹
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span key={price} initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -16, opacity: 0 }} transition={{ duration: 0.25 }} className="inline-block">
                      {price.toLocaleString("en-IN")}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <span className="pb-1.5 text-sm text-ky-text-secondary">
                  / month
                  {price > 0 && shown === "annually" ? ", billed yearly" : ""}
                </span>
              </div>
              <Button asChild variant={plan.featured ? "primary" : "secondary"} size="lg" className="mt-7 w-full">
                {plan.cta.href === "register" ? <a href={appLinks.register}>{plan.cta.label}</a> : <Link href="/contact">{plan.cta.label}</Link>}
              </Button>
              <ul className="mt-8 space-y-3 text-sm">
                {plan.features.map((f) =>
                  f.included ? (
                    <li key={f.text} className="flex gap-3 text-ky-text">
                      <Check className="mt-0.5 size-4 shrink-0 text-ky-primary-text" aria-hidden />
                      {f.text}
                    </li>
                  ) : (
                    <li key={f.text} className="flex gap-3 text-ky-text-secondary">
                      <X className="mt-0.5 size-4 shrink-0 text-ky-text-disabled" aria-hidden />
                      <span>
                        <span className="sr-only">Not included: </span>
                        {f.text}
                      </span>
                    </li>
                  ),
                )}
              </ul>
              {plan.addons.length > 0 && (
                <div className="mt-auto pt-8">
                  <p className="border-t border-ky-border pt-5 text-xs font-semibold uppercase tracking-wider text-ky-text-secondary">Paid add-ons</p>
                  <ul className="mt-3 space-y-2 text-sm text-ky-text-secondary">
                    {plan.addons.map((a) => (
                      <li key={a} className="flex gap-3">
                        <Check className="mt-0.5 size-4 shrink-0" aria-hidden />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </StaggerItem>
          );
        })}
      </Stagger>
    </div>
  );
}
