// Used by server components only (home and /pricing pages).
import { pricing as filePricing, type Plan, type PlanFeature } from "@/data/pricing";
import { env } from "@/lib/env";

/**
 * Pricing cards. They come from the admin dashboard (unless NEXT_PUBLIC_PRICING_FROM_DASHBOARD=false)
 * (Billing › Plans: every active, public plan, in its order, with the features switched on in
 * Billing › Features, and the add-ons marked "Show on pricing"), so a new plan shows up here without
 * a code change, within REVALIDATE seconds. Flag "false", or the API unreachable / not deployed: src/data/pricing.ts,
 * so the pricing section is never empty and a build never fails because of it.
 */
export const REVALIDATE = 60;

type ApiPlan = {
  code: string;
  name: string;
  description: string;
  featured: boolean;
  button: string;
  price: { monthly: number; annually: number; annualPerMonth: number };
  yearlySavingPercent: number;
  highlights: string[];
  limits: { key: string; text: string }[];
  /** The admin's trial plan, when marked Public: a free-trial card. */
  trial?: { days: number } | null;
  features: {
    key: string;
    label: string;
    included: boolean;
    comingSoon: boolean;
  }[];
};

type ApiAddon = {
  code: string;
  name: string;
  description: string;
  type: "recurring" | "one_time";
  unitLabel: string;
  price: { monthly: number; yearly: number; oneTime: number };
};

const inr = (n: number) => `₹${new Intl.NumberFormat("en-IN").format(n)}`;

/** "Extra seat · ₹299/month per seat", "Setup · ₹4,999 one-time", "Email marketing (pay per email)". */
export function addonLine(a: ApiAddon): string {
  const per = a.unitLabel ? ` per ${a.unitLabel}` : "";
  if (a.type === "one_time" && a.price.oneTime > 0) return `${a.name} · ${inr(a.price.oneTime)} one-time`;
  if (a.type !== "one_time" && a.price.monthly > 0) return `${a.name} · ${inr(a.price.monthly)}/month${per}`;
  if (a.type !== "one_time" && a.price.yearly > 0) return `${a.name} · ${inr(a.price.yearly)}/year${per}`;
  return a.description ? `${a.name} (${a.description})` : a.name;
}

export type Pricing = {
  fromDashboard: boolean;
  plans: Plan[];
  annualSaving: string | null;
};

const isContact = (label: string) => /contact|sales|talk|call/i.test(label);

function toPlan(p: ApiPlan, addons: string[]): Plan {
  const features: PlanFeature[] = [
    ...p.limits.map((l) => ({ text: l.text, included: true })),
    ...p.features.map((f) => ({
      text: f.comingSoon ? `${f.label} (coming soon)` : f.label,
      included: f.included,
    })),
    ...p.highlights.map((text) => ({ text, included: true })),
  ];
  const cta = p.button || (p.trial ? "Start free trial" : p.price.monthly === 0 ? "Start for free" : "Get started");
  return {
    id: p.code,
    name: p.name,
    description: p.description,
    // The cards show a monthly figure; "annually" is the per-month price when billed yearly.
    price: {
      monthly: p.price.monthly,
      annually: p.price.annualPerMonth || p.price.monthly,
    },
    cta: { label: cta, href: !p.trial && isContact(cta) ? "contact" : "register" },
    featured: p.featured,
    features,
    // Add-ons marked "Show on pricing" in the admin (Billing › Add-ons), on every paid card.
    addons: p.trial ? [] : addons,
    trialDays: p.trial ? p.trial.days : undefined,
  };
}

const fallback: Pricing = {
  fromDashboard: false,
  plans: filePricing.plans,
  annualSaving: filePricing.annualSaving,
};

export async function getPricing(): Promise<Pricing> {
  if (!env.pricingFromDashboard) return fallback;
  try {
    const res = await fetch(`${env.apiUrl}/api/public/plans`, {
      next: { revalidate: REVALIDATE },
    });
    if (!res.ok) throw new Error(`replied ${res.status}`);
    const body = (await res.json()) as {
      result?: { doc?: { plans?: ApiPlan[]; addons?: ApiAddon[] } };
    };
    const plans = body.result?.doc?.plans ?? [];
    const addons = (body.result?.doc?.addons ?? []).map(addonLine);
    if (!plans.length) throw new Error("no public plans");
    const best = Math.max(0, ...plans.map((p) => p.yearlySavingPercent || 0));
    return {
      fromDashboard: true,
      plans: plans.map((p) => toPlan(p, addons)),
      annualSaving: best > 0 ? `Save up to ${best}%` : null,
    };
  } catch (error) {
    console.warn(`[pricing] Using src/data/pricing.ts: plans API ${(error as Error).message}`);
    return fallback;
  }
}
