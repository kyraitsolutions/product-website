/** /product/unified-inbox — edit the text here. Images: public/images/products/unified-inbox/ */
import { Bot, Inbox, MessageSquareText, Plug, StickyNote, UserCheck, Users } from "lucide-react";

import { productImage, type ProductData } from "../_components/types";

const img = (name: string, alt: string) => productImage("unified-inbox", name, alt);

export const data: ProductData = {
  seo: {
    title: "Unified Inbox for WhatsApp, Instagram & Telegram",
    description: "Reply to WhatsApp, Instagram, Telegram and website chats from one shared team inbox, with the lead's details beside every conversation.",
  },
  hero: {
    badge: "One inbox for every channel",
    title: "WhatsApp, Instagram and Telegram in one shared inbox",
    highlight: "one shared inbox",
    description:
      "Stop switching apps. Your whole team answers every channel from one inbox, with the customer's lead details and history right beside the chat.",
    points: ["WhatsApp, Instagram, Telegram & web chat", "Assign chats to teammates", "Bots and humans working together"],
    image: img("hero", "Kyra unified inbox with WhatsApp and Instagram conversations"),
  },
  benefits: {
    heading: { title: "Why teams switch to Kyra's inbox", highlight: "Kyra's inbox" },
    items: [
      { icon: Inbox, title: "Every channel, one view", description: "No more missed DMs across phones and apps." },
      { icon: Users, title: "Built for teams", description: "Assign chats, see who's replying and avoid double answers." },
      { icon: Bot, title: "Automation included", description: "Chatbots and AI reply first; your team takes over when needed." },
      { icon: UserCheck, title: "Context in every chat", description: "Lead stage, notes and history sit beside the conversation." },
    ],
  },
  steps: {
    heading: { eyebrow: "How it works", title: "Set up your inbox in three steps" },
    items: [
      { icon: Plug, title: "Connect your channels", description: "Connect WhatsApp, Instagram and Telegram in Settings → Channels.", image: img("step-1", "Connecting channels in Kyra settings") },
      { icon: MessageSquareText, title: "Reply faster", description: "Use canned replies, templates and attachments to answer in seconds.", image: img("step-2", "Replying with a canned message in the Kyra inbox") },
      { icon: StickyNote, title: "Work as a team", description: "Assign chats, leave notes and get notified about new messages.", image: img("step-3", "Assigning a chat to a teammate in Kyra") },
    ],
  },
  capabilities: {
    heading: { title: "Inbox essentials" },
    items: ["WhatsApp Business API", "Instagram DMs", "Telegram", "Website chat", "Chat assignment", "Canned replies", "Template messages", "Lead details panel", "Real-time notifications"],
  },
  cta: { title: "Answer every customer from one place", description: "Connect your channels and start replying in minutes." },
};
