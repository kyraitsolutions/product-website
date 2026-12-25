"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, X } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";

import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { pricing, type Plan } from "@/data/pricing";
import { appLinks } from "@/lib/env";
import { cn } from "@/lib/utils";

type Period = "monthly" | "annually";

/** Features shown before "Show all features", so 6+ plans don't make a wall of text. */
const FEATURES_SHOWN = 8;

/**
 * Card widths for the number of plans (gap-5 = 1.25rem between cards). Rows are centred, so a
 * leftover row (5 = 3 + 2, 7 = 4 + 3) sits in the middle instead of hanging on the left.
 * Below md the cards are a swipe row instead (see `scroller`).
 */
function layoutFor(count: number) {
  const half = "md:w-[calc((100%_-_1.25rem)/2)]";
  const third = "lg:w-[calc((100%_-_2.5rem)/3)]";
  const quarter = "xl:w-[calc((100%_-_3.75rem)/4)]";
  if (count <= 1) return { container: "mx-auto max-w-md", card: "w-full" };
  if (count === 2) return { container: "mx-auto max-w-4xl", card: half };
  if (count === 3 || count === 5 || count === 6 || count === 9) return { container: "", card: cn(half, third) };
  if (count === 4 || count === 7 || count === 8) return { container: "", card: cn(half, quarter) };
  return { container: "", card: cn(half, third, quarter) };
}

/** Plan cards. `plans` come from the dashboard (src/lib/pricing.ts) or default to src/data/pricing.ts. */
export function PricingPlans({ plans = pricing.plans, annualSaving = pricing.annualSaving }: { plans?: Plan[]; annualSaving?: string | null }) {
  const [period, setPeriod] = useState<Period>("monthly");
  const [showAll, setShowAll] = useState(false);
  const [current, setCurrent] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);
  const hasYearly = plans.some((p) => p.price.annually !== p.price.monthly);
  const shown: Period = hasYearly ? period : "monthly";
  const layout = layoutFor(plans.length);
  const swipe = plans.length > 1;
  const longest = Math.max(0, ...plans.map((p) => p.features.length));

  // Phones: which card is in view, for the dots.
  const onScroll = () => {
    const el = scroller.current;
    if (!el || !swipe) return;
    const cards = Array.from(el.children) as HTMLElement[];
    const middle = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    cards.forEach((card, i) => {
      if (Math.abs(card.offsetLeft + card.offsetWidth / 2 - middle) < Math.abs(cards[best].offsetLeft + cards[best].offsetWidth / 2 - middle)) best = i;
    });
    setCurrent(best);
  };
  const goTo = (index: number) => {
    const card = scroller.current?.children[index] as HTMLElement | undefined;
    card?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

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
                  "relative z-10 flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors sm:px-5",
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

      <Stagger
        ref={scroller}
        onScroll={onScroll}
        aria-label={swipe ? `${plans.length} plans` : undefined}
        className={cn(
          // Phones: one card at a time with the next one peeking in, swiped sideways (snaps to a card).
          // pt-4 leaves room for the "Most popular" tag.
          "flex items-stretch gap-5 pt-4",
          swipe && "-mx-5 snap-x snap-mandatory scroll-px-5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 [&::-webkit-scrollbar]:hidden",
          // Tablet and up: wrapped rows, centred.
          "md:mx-0 md:flex-wrap md:justify-center md:overflow-visible md:px-0 md:pb-0",
          hasYearly ? "mt-8" : "",
          layout.container,
        )}
      >
        {plans.map((plan) => {
          const price = plan.price[shown];
          const features = showAll ? plan.features : plan.features.slice(0, FEATURES_SHOWN);
          return (
            <StaggerItem
              key={plan.id}
              className={cn(
                "relative flex flex-col rounded-ky-xl border bg-ky-bg-surface p-6 transition-shadow duration-300 sm:p-8",
                swipe && "w-[86%] max-w-[380px] shrink-0 snap-center md:max-w-none md:shrink",
                layout.card,
                plan.featured ? "border-ky-primary ring-1 ring-ky-primary" : "border-ky-border",
              )}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-6 inline-flex items-center rounded-ky-sm bg-ky-primary px-2.5 py-1 text-xs font-semibold text-ky-primary-foreground sm:left-8">Most popular</span>
              )}
              <p className="font-ky-heading text-lg font-semibold text-ky-text">{plan.name}</p>
              {plan.description && <p className="mt-1.5 text-sm text-ky-text-secondary">{plan.description}</p>}
              {plan.trialDays ? (
                <div className="mt-6 flex flex-wrap items-end gap-x-1.5">
                  <span className="font-ky-heading text-3xl font-semibold tracking-tight text-ky-text sm:text-4xl">Free</span>
                  <span className="pb-1 text-sm text-ky-text-secondary sm:pb-1.5">for {plan.trialDays} days, no card needed</span>
                </div>
              ) : (
                <div className="mt-6 flex flex-wrap items-end gap-x-1.5">
                  <span className="font-ky-heading text-3xl font-semibold tracking-tight text-ky-text sm:text-4xl">
                    ₹
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span key={price} initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -16, opacity: 0 }} transition={{ duration: 0.25 }} className="inline-block">
                        {price.toLocaleString("en-IN")}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  <span className="pb-1 text-sm text-ky-text-secondary sm:pb-1.5">
                    / month
                    {price > 0 && shown === "annually" ? ", billed yearly" : ""}
                  </span>
                </div>
              )}
              <Button asChild variant={plan.featured ? "primary" : "secondary"} size="lg" className="mt-7 w-full">
                {plan.cta.href === "register" ? <a href={appLinks.register}>{plan.cta.label}</a> : <Link href="/contact">{plan.cta.label}</Link>}
              </Button>
              <ul className="mt-8 space-y-3 text-sm">
                {features.map((f) =>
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
              {!showAll && plan.features.length > FEATURES_SHOWN && (
                <p className="mt-3 pl-7 text-xs text-ky-text-secondary">+{plan.features.length - FEATURES_SHOWN} more</p>
              )}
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

      {swipe && (
        <div className="mt-5 flex items-center justify-center gap-2 md:hidden" aria-label="Choose a plan">
          {plans.map((plan, i) => (
            <button
              key={plan.id}
              type="button"
              aria-label={`Show ${plan.name}`}
              aria-current={current === i || undefined}
              onClick={() => goTo(i)}
              className="grid size-6 place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ky-primary"
            >
              <span className={cn("block h-2 rounded-full transition-all", current === i ? "w-5 bg-ky-primary" : "w-2 bg-ky-border-strong")} />
            </button>
          ))}
        </div>
      )}

      {longest > FEATURES_SHOWN && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            aria-expanded={showAll}
            onClick={() => setShowAll((v) => !v)}
            className="inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-sm font-medium text-ky-primary-text outline-none hover:bg-ky-bg-surface-sunken focus-visible:ring-2 focus-visible:ring-ky-primary"
          >
            {showAll ? "Show fewer features" : "Show all features"}
            <ChevronDown className={cn("size-4 transition-transform", showAll && "rotate-180")} aria-hidden />
          </button>
        </div>
      )}
    </div>
  );
}
