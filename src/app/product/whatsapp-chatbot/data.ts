/** /product/whatsapp-chatbot — edit the text here. Images: public/images/products/whatsapp-chatbot/ */
import { Clock, GitBranch, Link2, MessageCircle, Rocket, ShoppingBag, Users, Workflow } from "lucide-react";

import { productImage, type ProductData } from "../_components/types";

const img = (name: string, alt: string) => productImage("whatsapp-chatbot", name, alt);

export const data: ProductData = {
  seo: {
    title: "No-Code WhatsApp Chatbot Builder",
    description: "Automate WhatsApp conversations with a no-code flow builder on the official WhatsApp Business API. Qualify leads, share catalogues and book meetings 24×7.",
  },
  hero: {
    badge: "Official WhatsApp Business API",
    title: "Automate WhatsApp chats with no-code chatbots",
    highlight: "no-code chatbots",
    description:
      "Design WhatsApp conversations on a visual canvas. The bot greets customers, answers FAQs, collects details and qualifies leads while your team is offline.",
    points: ["Visual drag-and-drop flows", "Buttons, lists, media & carousels", "Hand-off to your team in the inbox"],
    image: img("hero", "WhatsApp chatbot conversation built with Kyra's flow builder"),
  },
  benefits: {
    heading: { title: "Why automate WhatsApp with Kyra", highlight: "WhatsApp", description: "Your customers are already on WhatsApp. Reply instantly, every time." },
    items: [
      { icon: Clock, title: "Instant replies, 24×7", description: "Customers get an answer in seconds, even outside working hours." },
      { icon: Users, title: "Leads captured automatically", description: "Every chat becomes a contact and a lead in your CRM, with no copy-paste." },
      { icon: ShoppingBag, title: "Sell inside the chat", description: "Share products in carousels, send brochures and guide buyers to the next step." },
      { icon: GitBranch, title: "Smart branching", description: "Show different answers based on what each customer says or chooses." },
    ],
  },
  steps: {
    heading: { eyebrow: "How it works", title: "Launch your WhatsApp chatbot in four steps" },
    items: [
      { icon: Link2, title: "Connect your WhatsApp number", description: "Link your WhatsApp Business account to Kyra through Meta in a few clicks.", image: img("step-1", "Connecting a WhatsApp Business number in Kyra") },
      { icon: Workflow, title: "Build the flow", description: "Drag in messages, quick replies, questions, media, carousels, delays and conditions.", image: img("step-2", "Kyra chatflow builder with WhatsApp message blocks") },
      { icon: MessageCircle, title: "Choose what starts it", description: "Start the flow from keywords, a first message, an ad click or a QR code.", image: img("step-3", "Setting keyword triggers for a WhatsApp chatbot") },
      { icon: Rocket, title: "Go live and watch the inbox", description: "Chats run automatically; your team steps in from the shared inbox whenever needed.", image: img("step-4", "Kyra inbox showing an automated WhatsApp conversation") },
    ],
  },
  capabilities: {
    heading: { title: "Built for real WhatsApp conversations" },
    items: ["Quick-reply buttons", "List messages", "Images, video & documents", "Product carousels", "Questions with validation", "Conditions & branching", "Delays", "Keyword triggers", "Human hand-off"],
  },
  faq: [
    { question: "Do I need the WhatsApp Business API?", answer: "Yes. Kyra connects to the official WhatsApp Business Platform through Meta. We help you set it up during onboarding." },
    { question: "Can a person take over a chat?", answer: "Yes. Any teammate can join the conversation from the Kyra inbox, and the bot pauses for that chat." },
  ],
  cta: { title: "Put your WhatsApp on autopilot", description: "Reply instantly, capture every lead and let your team focus on closing." },
};
