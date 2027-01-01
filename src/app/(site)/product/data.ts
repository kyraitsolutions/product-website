/**
 * /product — the "All products" page. Edit the text here. The product cards, group names and group
 * descriptions come from productGroups and freeToolsGroup in src/data/site.ts.
 */
import { Building2, Rocket, TrendingUp, Users } from "lucide-react";

import type { Audience } from "./_components/products-hero-art";

export const productsData = {
  seo: {
    title: "All Products: WhatsApp, AI Chatbots, Lead CRM & Marketing",
    description:
      "Every Kyra product in one place: unified inbox, AI WhatsApp and website chatbots, lead management, WhatsApp and email marketing, Meta ads and free tools.",
  },
  hero: {
    eyebrow: "All products",
    title: "One CRM for every conversation and every lead",
    highlight: "every lead",
    description:
      "Pick what you need today and add more as you grow. Every Kyra product shares the same contacts, leads and team, so nothing lives in a separate tool.",
  },
  /** The cards around the hero picture: who Kyra is built for (same teams as the home page's use cases). Up to four. */
  audiences: [
    { icon: Users, title: "Marketing teams", note: "Leads from every ad and form" },
    { icon: TrendingUp, title: "Sales teams", note: "The whole chat before the call" },
    { icon: Rocket, title: "Founders", note: "Live this week, no developer" },
    { icon: Building2, title: "Agencies", note: "Many clients, one platform" },
  ] satisfies Audience[],
  cta: { title: "Not sure where to start?", description: "Tell us about your business and we'll show you the setup that fits. It's free to start." },
};
