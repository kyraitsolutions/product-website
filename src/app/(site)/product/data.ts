/** /product — the "All products" page. Edit the text here; the product cards come from productGroups in src/data/site.ts. */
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
  /** Short line under each group's heading, keyed by the group label in productGroups. */
  groupDescriptions: {
    Conversations: "Talk to customers on WhatsApp, Instagram, Facebook and your website, with AI and no-code bots doing the first reply.",
    "Grow & sell": "Capture, track and convert leads, and reach customers with WhatsApp, email and Meta ad campaigns.",
  } as Record<string, string>,
  freeTools: {
    title: "Free tools",
    description: "Free for everyone, no sign-up needed.",
  },
  cta: { title: "Not sure where to start?", description: "Tell us about your business and we'll show you the setup that fits. It's free to start." },
};
