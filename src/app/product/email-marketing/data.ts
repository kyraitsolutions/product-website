/** /product/email-marketing — edit the text here. Images: public/images/products/email-marketing/ */
import { BarChart3, ShieldCheck, Users, Workflow, LayoutTemplate, Send } from "lucide-react";

import { productImage, type ProductData } from "../_components/types";

const img = (name: string, alt: string) => productImage("email-marketing", name, alt);

export const data: ProductData = {
  seo: {
    title: "Email Marketing Software with CRM",
    description: "Design email campaigns, send to groups, automate follow-ups and protect deliverability, all inside the CRM that holds your leads.",
  },
  hero: {
    badge: "Campaigns, automations & newsletters",
    title: "Email marketing that lives next to your leads",
    highlight: "next to your leads",
    description:
      "Build beautiful emails, send them to the right groups, automate follow-ups and see who opened and clicked, without paying for another tool.",
    points: ["Templates & drag-and-drop editor", "Groups and automations", "Deliverability tools built in"],
    image: img("hero", "Kyra email campaign editor and performance report"),
  },
  benefits: {
    heading: { title: "Why send email from Kyra", highlight: "from Kyra" },
    items: [
      { icon: Users, title: "One list, no syncing", description: "Your CRM contacts are your email list, so it is always current." },
      { icon: Workflow, title: "Automate the follow-up", description: "Send the right email when a lead signs up, changes stage or goes quiet." },
      { icon: ShieldCheck, title: "Land in the inbox", description: "Domain checks, suppression lists and unsubscribe handling keep your sender name healthy." },
    ],
  },
  steps: {
    heading: { eyebrow: "How it works", title: "From draft to inbox in four steps" },
    items: [
      { icon: LayoutTemplate, title: "Design your email", description: "Start from a template or build your own, with your logo and signature.", image: img("step-1", "Kyra email template editor") },
      { icon: Users, title: "Choose a group", description: "Send to contact groups built from your CRM.", image: img("step-2", "Email groups in Kyra") },
      { icon: Send, title: "Send or schedule", description: "Send now or schedule for later.", image: img("step-3", "Scheduling an email campaign in Kyra") },
      { icon: BarChart3, title: "Measure results", description: "See delivered, opened, clicked and bounced for every campaign.", image: img("step-4", "Email campaign report in Kyra") },
    ],
  },
  capabilities: {
    heading: { title: "Built-in email essentials" },
    items: ["Template library", "Email signatures", "Contact groups", "Automations", "Scheduled sending", "Deliverability checks (SPF, DKIM)", "Suppression list", "Open & click tracking", "Pay per email, no monthly minimum"],
  },
  cta: { title: "Send your next campaign from Kyra", description: "Email, WhatsApp and your leads, in one place at last." },
};
