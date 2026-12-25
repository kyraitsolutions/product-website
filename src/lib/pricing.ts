// Used by server components only (home and /pricing pages).
import { pricing as filePricing, type Plan, type PlanFeature } from "@/data/pricing";
import { env } from "@/lib/env";

/**
 * Pricing cards. With NEXT_PUBLIC_PRICING_FROM_DASHBOARD=true they come from the admin dashboard
 * (Billing › Plans: every active, public plan, in its order, with the features switched on in
 * Billing › Features), so a new plan shows up here without a code change. Pages rebuild at most
 * every REVALIDATE seconds. Flag off, or the API unreachable / not deployed: src/data/pricing.ts,
 * so the pricing section is never empty and a build never fails because of it.
 */
export const REVALIDATE = 300;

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
  features: {
    key: string;
    label: string;
    included: boolean;
    comingSoon: boolean;
  }[];
};

export type Pricing = {
  fromDashboard: boolean;
  plans: Plan[];
  annualSaving: string | null;
};

const isContact = (label: string) => /contact|sales|talk|call/i.test(label);

function toPlan(p: ApiPlan): Plan {
  const features: PlanFeature[] = [
    ...p.limits.map((l) => ({ text: l.text, included: true })),
    ...p.features.map((f) => ({
      text: f.comingSoon ? `${f.label} (coming soon)` : f.label,
      included: f.included,
    })),
    ...p.highlights.map((text) => ({ text, included: true })),
  ];
  const cta = p.button || (p.price.monthly === 0 ? "Start for free" : "Get started");
  return {
    id: p.code,
    name: p.name,
    description: p.description,
    // The cards show a monthly figure; "annually" is the per-month price when billed yearly.
    price: {
      monthly: p.price.monthly,
      annually: p.price.annualPerMonth || p.price.monthly,
    },
    cta: { label: cta, href: isContact(cta) ? "contact" : "register" },
    featured: p.featured,
    features,
    addons: [],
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
      result?: { doc?: { plans?: ApiPlan[] } };
    };
    const plans = body.result?.doc?.plans ?? [];
    if (!plans.length) throw new Error("no public plans");
    const best = Math.max(0, ...plans.map((p) => p.yearlySavingPercent || 0));
    return {
      fromDashboard: true,
      plans: plans.map(toPlan),
      annualSaving: best > 0 ? `Save up to ${best}%` : null,
    };
  } catch (error) {
    console.warn(`[pricing] Using src/data/pricing.ts: plans API ${(error as Error).message}`);
    return fallback;
  }
}
