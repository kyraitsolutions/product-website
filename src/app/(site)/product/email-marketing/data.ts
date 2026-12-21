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
      { icon: LayoutTemplate, title: "Design your email", description: "Start from a ready template or write your own email in the editor. Add your logo, images, buttons and signature, and preview it exactly as your customers will see it in their inbox, on desktop and mobile.", points: ["Templates or write from scratch", "Images, buttons and your signature", "Live inbox preview before sending"], image: img("step-1", "Kyra email template editor") },
      { icon: Users, title: "Choose a group", description: "Send to the right people, not everyone. Pick contact groups built from your CRM, such as new leads, past customers or event sign-ups, and Kyra shows how many people each group will reach before you send.", points: ["Groups built from your CRM contacts", "See the audience size up front"], image: img("step-2", "Email groups in Kyra") },
      { icon: Send, title: "Send or schedule", description: "Send your campaign right away or schedule it for the moment your audience is most likely to read it. Pick a date and time in a few clicks, with your time zone already set.", points: ["Send now or schedule for later", "Quick time picks like 9:00 AM"], image: img("step-3", "Scheduling an email campaign in Kyra") },
      { icon: BarChart3, title: "Measure results", description: "See how every campaign performed: delivered, opened, clicked and bounced, with a timeline of engagement. Use the numbers to plan your next email and follow up with the people who clicked.", points: ["Delivered, opened, clicked and bounced", "Engagement over time"], image: img("step-4", "Email campaign report in Kyra") },
    ],
  },
  capabilities: {
    heading: { title: "Built-in email essentials" },
    items: ["Template library", "Email signatures", "Contact groups", "Automations", "Scheduled sending", "Deliverability checks (SPF, DKIM)", "Suppression list", "Open & click tracking", "Pay per email, no monthly minimum"],
  },
  faq: [
    { question: "Do I need design skills to create an email?", answer: "No. Start from a template or write in the editor, add images and buttons, and preview the email before you send it." },
    { question: "Who can I send email campaigns to?", answer: "Send to contact groups built from your Kyra CRM, such as new leads, customers or event sign-ups." },
    { question: "Can I schedule an email campaign?", answer: "Yes. Send right away or pick a date and time with the built-in scheduler." },
    { question: "What results can I see after sending?", answer: "Each campaign report shows how many emails were delivered, opened, clicked and bounced." },
  ],
  cta: { title: "Send your next campaign from Kyra", description: "Email, WhatsApp and your leads, in one place at last." },
};
