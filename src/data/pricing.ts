/** Plans: shown on the home page and on /pricing. Prices in ₹ per month. */
type PlanId = "free" | "professional" | "enterprise";

/**
 * Every plan card lists these rows in this order, so plans compare line by line.
 * Per plan: `true` = included (shows `label`), a string = included with that wording,
 * `false` = not included (shows `label` with a cross, so visitors see what an upgrade adds).
 */
const featureRows: { label: string; plans: Record<PlanId, boolean | string> }[] = [
  { label: "Accounts", plans: { free: "1 account", professional: "3 accounts", enterprise: "Unlimited accounts" } },
  { label: "Chatbots", plans: { free: "3 chatbots", professional: "3 chatbots per account", enterprise: "3 chatbots per account" } },
  { label: "CRM", plans: { free: "Basic CRM & contacts", professional: "Advanced CRM", enterprise: "Advanced CRM" } },
  { label: "Chatbot automation", plans: { free: "Limited chatbot automation", professional: "Full chatbot automation", enterprise: "Unlimited automation" } },
  { label: "Campaigns", plans: { free: "Manual campaigns", professional: "Campaign scheduler", enterprise: "Campaign scheduler" } },
  { label: "Dashboard", plans: { free: "Basic dashboard", professional: "Analytics dashboard", enterprise: "Analytics dashboard" } },
  { label: "Team access", plans: { free: false, professional: true, enterprise: true } },
  { label: "AI lead summary", plans: { free: false, professional: true, enterprise: true } },
  { label: "AI summary reports", plans: { free: false, professional: false, enterprise: true } },
  { label: "Monthly auto reports", plans: { free: false, professional: false, enterprise: true } },
  { label: "Revenue & data reports by email", plans: { free: false, professional: false, enterprise: true } },
  { label: "Priority support", plans: { free: false, professional: false, enterprise: true } },
  { label: "Dedicated account manager", plans: { free: false, professional: false, enterprise: true } },
];

export type PlanFeature = { text: string; included: boolean };

const featuresFor = (id: PlanId): PlanFeature[] =>
  featureRows.map(({ label, plans }) => {
    const value = plans[id];
    return { text: typeof value === "string" ? value : label, included: value !== false };
  });

export type Plan = {
  /** PlanId for the plans below; the plan code when the cards come from the dashboard. */
  id: string;
  name: string;
  description: string;
  price: { monthly: number; annually: number };
  cta: { label: string; href: "register" | "contact" };
  featured?: boolean;
  features: PlanFeature[];
  /** Listed under "Paid add-ons"; the block is hidden when empty. */
  addons: string[];
  /** A free trial card ("Free for 14 days"), not a priced plan. */
  trialDays?: number;
};

export const pricing = {
  heading: {
    eyebrow: "Plans & pricing",
    title: "Pay for growth, not software",
    highlight: "growth",
    description: "Start free and upgrade as your revenue grows.",
  },
  annualSaving: "Save 30%",
  plans: [
    {
      id: "free",
      name: "Free Forever",
      description: "Best to get started with CRM and chatbots",
      price: { monthly: 0, annually: 0 },
      cta: { label: "Start for free", href: "register" },
      features: featuresFor("free"),
      addons: ["Email marketing (pay per email)"],
    },
    {
      id: "professional",
      name: "Professional",
      description: "Perfect for growing teams & agencies",
      price: { monthly: 999, annually: 699 },
      cta: { label: "Get started", href: "register" },
      featured: true,
      features: featuresFor("professional"),
      addons: ["Email marketing (pay per email)"],
    },
    {
      id: "enterprise",
      name: "Enterprise",
      description: "Built for brands & high-volume businesses",
      price: { monthly: 1999, annually: 1499 },
      cta: { label: "Contact sales", href: "contact" },
      features: featuresFor("enterprise"),
      addons: ["Email marketing (pay per email)"],
    },
  ] satisfies Plan[],
};
