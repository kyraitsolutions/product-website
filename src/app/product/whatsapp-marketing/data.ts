/** /product/whatsapp-marketing — edit the text here. Images: public/images/products/whatsapp-marketing/ */
import { BarChart3, CalendarClock, FileCheck2, Megaphone, Send, UserCheck, UsersRound } from "lucide-react";

import { productImage, type ProductData } from "../_components/types";

const img = (name: string, alt: string) => productImage("whatsapp-marketing", name, alt);

export const data: ProductData = {
  seo: {
    title: "WhatsApp Marketing — Broadcast Campaigns",
    description: "Send WhatsApp broadcast campaigns with Meta-approved templates, schedule them, and track delivery, reads and replies in Kyra.",
  },
  hero: {
    badge: "Broadcast, automate & grow",
    title: "WhatsApp campaigns your customers actually read",
    highlight: "actually read",
    description:
      "Send offers, reminders and updates to thousands of opted-in customers on WhatsApp — with approved templates, scheduling and live reports.",
    points: ["Meta-approved message templates", "Schedule or send now", "Delivery, read & reply reports"],
    image: img("hero", "Kyra WhatsApp campaign report showing delivered, read and replied counts"),
  },
  benefits: {
    heading: { title: "Why market on WhatsApp with Kyra", highlight: "WhatsApp" },
    items: [
      { icon: Megaphone, title: "Reach customers where they are", description: "WhatsApp messages are opened far more than email or SMS." },
      { icon: UsersRound, title: "Target the right people", description: "Send to contact groups, tags or lead stages from your CRM." },
      { icon: BarChart3, title: "See what works", description: "Track sent, delivered, read and replied for every campaign." },
    ],
  },
  steps: {
    heading: { eyebrow: "How it works", title: "Your first campaign in four steps" },
    items: [
      { icon: FileCheck2, title: "Create a template", description: "Write your message with text, images, buttons or carousels and submit it to Meta for approval.", image: img("step-1", "WhatsApp template builder in Kyra") },
      { icon: UserCheck, title: "Pick your audience", description: "Choose opted-in contacts by group, tag or lead stage.", image: img("step-2", "Choosing campaign recipients in Kyra") },
      { icon: CalendarClock, title: "Send or schedule", description: "Send right away or pick the best date and time.", image: img("step-3", "Scheduling a WhatsApp campaign with the Kyra date picker") },
      { icon: Send, title: "Track and follow up", description: "Watch results live and reply to customers from the inbox.", image: img("step-4", "Live campaign report and replies in the Kyra inbox") },
    ],
  },
  capabilities: {
    heading: { title: "Everything for WhatsApp marketing" },
    items: ["Template builder with preview", "Image, video & document headers", "Call-to-action & quick-reply buttons", "Carousel templates", "Scheduled campaigns", "Opt-in management", "Canned messages", "Campaign reports", "Replies in the shared inbox"],
  },
  cta: { title: "Start your first WhatsApp campaign", description: "Reach customers on the app they open every day." },
};
