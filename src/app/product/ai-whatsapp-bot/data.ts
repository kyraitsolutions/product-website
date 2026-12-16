/** /product/ai-whatsapp-bot — edit the text here. Images: public/images/products/ai-whatsapp-bot/ */
import { Brain, Clock, FileUp, ClipboardCheck, Link2, Rocket, Sparkles, UserCheck } from "lucide-react";

import { productImage, type ProductData } from "../_components/types";

const img = (name: string, alt: string) => productImage("ai-whatsapp-bot", name, alt);

export const data: ProductData = {
  seo: {
    title: "AI WhatsApp Chatbot for Business",
    description: "An AI agent on WhatsApp that answers from your own knowledge, qualifies leads and hands the chat to your team when needed, day or night.",
  },
  hero: {
    badge: "AI agent for WhatsApp",
    title: "An AI agent that answers every WhatsApp message",
    highlight: "AI agent",
    description:
      "Kyra's AI agent learns your products, prices and policies, then answers customers on WhatsApp the way your best salesperson would, at any hour.",
    points: ["Trained on your knowledge", "Natural, human-like replies", "Qualifies and saves every lead"],
    image: img("hero", "Kyra AI agent replying to a customer on WhatsApp"),
  },
  benefits: {
    heading: { title: "Why use AI on WhatsApp", highlight: "AI", description: "Flows handle the expected. AI handles everything else." },
    items: [
      { icon: Brain, title: "Understands any question", description: "You don't have to predict every question. It works out what the customer means." },
      { icon: Clock, title: "Never leaves a customer waiting", description: "Instant answers at 2 am, on Sundays and during sales rushes." },
      { icon: UserCheck, title: "Knows when to hand off", description: "Passes the chat to your team with a summary when a human is needed." },
      { icon: ClipboardCheck, title: "Saves every lead", description: "Name, need and budget from the chat are saved to your CRM automatically." },
    ],
  },
  steps: {
    heading: { eyebrow: "How it works", title: "Set up your AI agent in four steps" },
    items: [
      { icon: Link2, title: "Connect WhatsApp", description: "Link your WhatsApp Business number to Kyra through Meta.", image: img("step-1", "Connecting WhatsApp to Kyra") },
      { icon: FileUp, title: "Teach it your business", description: "Add documents, FAQs and website pages to the AI Agent's knowledge.", image: img("step-2", "Adding knowledge to the Kyra AI Agent") },
      { icon: Sparkles, title: "Set its profile and skills", description: "Give it a name, a tone and goals, such as collecting a budget or booking a demo.", image: img("step-3", "AI Agent profile and skills in Kyra") },
      { icon: Rocket, title: "Test, then go live", description: "Chat with it in the test panel, then switch it on for your number.", image: img("step-4", "Testing the AI agent before going live") },
    ],
  },
  faq: [
    { question: "How is this different from the WhatsApp chatbot?", answer: "The chatbot follows the flow you design. The AI agent writes its own replies from your knowledge. Many teams use both: a flow for the menu, AI for open questions." },
    { question: "Can I control what it says?", answer: "Yes. It only answers from the knowledge you give it, follows the tone you set, and hands over to your team when unsure." },
  ],
  cta: { title: "Give every WhatsApp customer an instant, smart reply", description: "Set up your AI agent today. It's free to start." },
};
