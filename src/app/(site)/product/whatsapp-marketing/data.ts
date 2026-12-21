/** /product/whatsapp-marketing — edit the text here. Images: public/images/products/whatsapp-marketing/ */
import { BarChart3, CalendarClock, FileCheck2, Megaphone, Send, UserCheck, UsersRound } from "lucide-react";

import { productImage, type ProductData } from "../_components/types";

const img = (name: string, alt: string) => productImage("whatsapp-marketing", name, alt);

export const data: ProductData = {
  seo: {
    title: "WhatsApp Marketing & Broadcast Software",
    description: "Send WhatsApp broadcast campaigns with Meta-approved templates, schedule them, and track delivery, reads and replies in Kyra.",
  },
  hero: {
    badge: "Broadcast, automate & grow",
    title: "WhatsApp campaigns your customers actually read",
    highlight: "actually read",
    description:
      "Send offers, reminders and updates to thousands of opted-in customers on WhatsApp using approved templates, scheduling and live reports.",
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
      { icon: FileCheck2, title: "Create a template", description: "Write your campaign message with text, images, buttons or carousels and submit it to Meta for approval from inside Kyra. A phone preview shows exactly how it will look on WhatsApp.", points: ["Text, images, buttons and carousels", "Submit to Meta for approval in-app", "Phone preview of the final message"], image: img("step-1", "WhatsApp template builder in Kyra") },
      { icon: UserCheck, title: "Pick your audience", description: "Choose who receives the campaign by group, tag or lead stage. Only contacts who opted in are included, which protects your number’s quality rating and keeps you within WhatsApp’s rules.", points: ["Target by group, tag or lead stage", "Opted-in contacts only", "Protects your number’s quality rating"], image: img("step-2", "Choosing campaign recipients in Kyra") },
      { icon: CalendarClock, title: "Send or schedule", description: "Send the campaign now or schedule it for the best date and time for your audience.", points: ["Send now or schedule", "Pick date and time in a few clicks"], image: img("step-3", "Scheduling a WhatsApp campaign with the Kyra date picker") },
      { icon: Send, title: "Track and follow up", description: "Watch delivery, read and reply numbers update live. Customers who reply land in the shared inbox, so your team can turn interest into sales while the conversation is fresh.", points: ["Live delivered, read and replied numbers", "Replies arrive in the shared inbox", "Follow up while interest is high"], image: img("step-4", "Live campaign report and replies in the Kyra inbox") },
    ],
  },
  capabilities: {
    heading: { title: "Everything for WhatsApp marketing" },
    items: ["Template builder with preview", "Image, video & document headers", "Call-to-action & quick-reply buttons", "Carousel templates", "Scheduled campaigns", "Opt-in management", "Canned messages", "Campaign reports", "Replies in the shared inbox"],
  },
  faq: [
    { question: "Do WhatsApp campaign messages need approval?", answer: "Yes. Marketing messages use templates that Meta approves. You can create and submit templates from inside Kyra." },
    { question: "Who can I send WhatsApp campaigns to?", answer: "Contacts who have opted in to hear from you. Choose them by group, tag or lead stage." },
    { question: "Can I schedule a WhatsApp campaign?", answer: "Yes. Send right away or choose a date and time." },
    { question: "What happens when customers reply to a campaign?", answer: "Replies arrive in the shared Kyra inbox, so your team can answer and follow up straight away." },
  ],
  cta: { title: "Start your first WhatsApp campaign", description: "Reach customers on the app they open every day." },
};
