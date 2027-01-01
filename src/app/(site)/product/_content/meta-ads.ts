/** /product/meta-ads — edit the text here. Images: public/images/products/meta-ads/ */
import { BellRing, Gauge, Megaphone, PiggyBank, Target, Wand2 } from "lucide-react";

import { productImage, type ProductData } from "../_components/types";

const img = (name: string, alt: string) => productImage("meta-ads", name, alt);

export const data: ProductData = {
  seo: {
    title: "Run Facebook & Instagram Ads from Your CRM: Kyra Meta Ads",
    description: "Create Meta ads, watch spend and leads, change budgets and get budget alerts without opening Ads Manager. Leads land straight in Kyra.",
  },
  hero: {
    badge: "Meta Ads, inside Kyra",
    title: "Run your Facebook and Instagram ads from your CRM",
    highlight: "from your CRM",
    description:
      "Create ads, see what you spent and how many leads it brought, and change budgets in a click. Kyra warns you before a budget runs out, and every lead from your ads lands in your Lead Centre.",
    points: ["Create ads in five steps", "Spend, leads and cost per lead", "Alerts before budgets run out"],
    image: img("hero", "Kyra Ads overview with spend, leads from ads and spend per day"),
  },
  benefits: {
    heading: { title: "Why run Meta ads from Kyra", highlight: "Meta ads" },
    items: [
      { icon: Target, title: "Ads and leads in one place", description: "See what each campaign cost next to the leads it brought, without exporting reports." },
      { icon: Wand2, title: "No Ads Manager maze", description: "A short guided wizard sets up the right campaign for lead forms, website visits, chats or a boosted post." },
      { icon: BellRing, title: "No surprise stops", description: "Kyra checks your budgets every hour and tells your team before ads pause." },
    ],
  },
  steps: {
    heading: { eyebrow: "How it works", title: "From first ad to steady leads" },
    items: [
      { icon: Megaphone, title: "Create an ad in five steps", description: "Pick what the ad should do: get leads with a form, send people to your website, start WhatsApp or Messenger chats, or boost a post. Then choose the audience (places, age, interests), the budget and dates, and the ad itself, with a live preview as you go.", points: ["Lead forms, website visits, chats or a boosted post", "Audience by city and radius, age and interests", "Live preview before you publish"], image: img("step-1", "Creating a Meta ad in Kyra: choosing what the ad should do") },
      { icon: Gauge, title: "Watch every campaign", description: "See every campaign with its status, budget left today, spend, results and cost per result. Switch a campaign on or off, change its budget or rename it in a click, and spot the ones that need attention.", points: ["Spend, results and cost per result", "Switch on, pause or change budget in a click", "Rejected or stuck campaigns flagged"], image: img("step-2", "Kyra campaign list with status, budget, spend and results") },
      { icon: BellRing, title: "Get told before budgets run out", description: "Choose when to be warned: when the ad account's spending limit or a campaign's budget is nearly used up, and when Meta disables the account or a payment fails. Alerts reach the right people by email or in Kyra.", points: ["Spending limit and campaign budget alerts", "Payment and account problems", "Checked every hour"], image: img("step-3", "Budget alert settings in Kyra") },
      { icon: PiggyBank, title: "Keep spend under control", description: "Set or change the ad account's spending limit, see what you have spent all time and your current bill, and open Meta billing when you need to add a card.", points: ["Spending limit with money left", "Bill so far and payment method", "Switch ad account any time"], image: img("step-4", "Ad account spending limit and payments in Kyra") },
    ],
  },
  capabilities: {
    heading: { title: "Meta Ads essentials" },
    items: ["Lead form ads", "Website visit ads", "WhatsApp & Messenger chat ads", "Boost a Page post", "Audience by place, age & interests", "Daily or total budgets", "Spending limit", "Budget alerts", "Leads straight into the CRM"],
  },
  faq: [
    { question: "Do I still need Facebook Ads Manager?", answer: "Not for everyday work. You can create ads, change budgets, pause campaigns and see results in Kyra. Adding a payment card is still done on Meta, and Kyra links you there." },
    { question: "Where do leads from my ads go?", answer: "Leads from lead form ads arrive in your Lead Centre within seconds, with the form and campaign they came from." },
    { question: "Who on my team can spend money?", answer: "Meta Ads has its own permissions: view, create, edit and publish. Only people with publish permission can switch ads on or change budgets and the spending limit." },
    { question: "Which accounts do I need?", answer: "A Facebook Page and a Meta ad account. Connect Facebook in Kyra, allow ads, and choose the ad account to use." },
  ],
  cta: { title: "Run your ads where your leads are", description: "Connect Facebook and launch your first ad from Kyra today." },
};
