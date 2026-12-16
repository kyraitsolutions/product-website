/** Plans: shown on the home page and on /pricing. Prices in ₹ per month. */
export type Plan = {
  id: string;
  name: string;
  description: string;
  price: { monthly: number; annually: number };
  cta: { label: string; href: "register" | "contact" };
  featured?: boolean;
  features: string[];
  addons: string[];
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
      features: ["1 account", "3 chatbots", "Basic CRM & contacts", "Limited chatbot automation", "Manual campaigns", "Basic dashboard"],
      addons: ["Email marketing (pay per email)"],
    },
    {
      id: "professional",
      name: "Professional",
      description: "Perfect for growing teams & agencies",
      price: { monthly: 999, annually: 699 },
      cta: { label: "Get started", href: "register" },
      featured: true,
      features: [
        "3 accounts",
        "3 chatbots per account",
        "Advanced CRM",
        "Full chatbot automation",
        "Campaign scheduler",
        "Team access",
        "Analytics dashboard",
        "AI lead summary",
      ],
      addons: ["Email marketing (pay per email)"],
    },
    {
      id: "enterprise",
      name: "Enterprise",
      description: "Built for brands & high-volume businesses",
      price: { monthly: 1999, annually: 1499 },
      cta: { label: "Contact sales", href: "contact" },
      features: [
        "Unlimited accounts",
        "3 chatbots per account",
        "Advanced CRM",
        "Campaign scheduler",
        "Team access",
        "Analytics dashboard",
        "Unlimited automation",
        "Monthly auto reports",
        "Revenue & data reports by email",
        "Priority support",
        "Dedicated account manager",
        "AI lead summary & AI summary reports",
      ],
      addons: ["Email marketing (pay per email)"],
    },
  ] satisfies Plan[],
};
