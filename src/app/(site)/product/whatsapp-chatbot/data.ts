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
      { icon: Link2, title: "Connect your WhatsApp number", description: "Link your WhatsApp Business account to Kyra through Meta in a few clicks. Once connected, the overview shows your account health at a glance: message quality, daily messaging limit, display name approval and how many messages you send and receive.", points: ["Official WhatsApp Business Platform", "Quality rating and messaging limit at a glance", "Sent, delivered and read numbers"], image: img("step-1", "Connecting a WhatsApp Business number in Kyra") },
      { icon: Workflow, title: "Build the flow", description: "Design the chat on a visual canvas. Combine messages with images, quick-reply buttons, list menus and document attachments, and send customers to your team whenever they ask for a person.", points: ["Messages, images, buttons and list menus", "Send PDFs like price lists", "Hand off to your team at any step"], image: img("step-2", "Kyra chatflow builder with WhatsApp message blocks") },
      { icon: MessageCircle, title: "Choose what starts it", description: "Pick which published chatflow answers your WhatsApp chats, and when: during working hours, outside working hours or always. Chats your team takes over stay with your team.", points: ["Choose the chatflow that replies", "Working hours, off hours or always", "Chats your team takes over stay with your team"], image: img("step-3", "Choosing the chatflow that answers WhatsApp chats in Kyra") },
      { icon: Rocket, title: "Go live and watch the inbox", description: "The chatbot runs every conversation automatically, and each bot message is marked in the shared inbox. Your team can read along, see what the customer picked and step in at any moment.", points: ["Bot messages clearly marked", "Customer choices shown in the chat", "Take over the conversation any time"], image: img("step-4", "Kyra inbox showing an automated WhatsApp conversation") },
    ],
  },
  capabilities: {
    heading: { title: "Built for real WhatsApp conversations" },
    items: ["Quick-reply buttons", "List messages", "Images, video & documents", "Product carousels", "Questions with validation", "Conditions & branching", "Delays", "Working-hours rules", "Human hand-off"],
  },
  faq: [
    { question: "Do I need the WhatsApp Business API?", answer: "Yes. Kyra connects to the official WhatsApp Business Platform through Meta. We help you set it up during onboarding." },
    { question: "Can a person take over a chat?", answer: "Yes. Any teammate can join the conversation from the Kyra inbox, and the bot pauses for that chat." },
    { question: "Can the WhatsApp chatbot send buttons and menus?", answer: "Yes. Flows can send quick-reply buttons, list menus, images and documents such as price lists." },
    { question: "Can the chatbot run only outside working hours?", answer: "Yes. In Live chat rules, choose whether your chatflow answers during working hours, outside working hours or always." },
    { question: "Where do I see the chatbot’s conversations?", answer: "Every conversation appears in the shared Kyra inbox, with bot messages marked so your team can follow along." },
  ],
  cta: { title: "Put your WhatsApp on autopilot", description: "Reply instantly, capture every lead and let your team focus on closing." },
};
