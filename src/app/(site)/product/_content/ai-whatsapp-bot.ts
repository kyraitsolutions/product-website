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
      { icon: Link2, title: "Connect WhatsApp", description: "Link your WhatsApp Business number to Kyra through Meta’s official sign-up in five guided steps: authorise Meta, pick your business, connect your number, verify, and start messaging. No coding and no third-party app on your phone.", points: ["Official WhatsApp Business Platform (Cloud API)", "Guided five-step connection through Meta", "Your number, your brand name, your green tick journey"], image: img("step-1", "Connecting WhatsApp to Kyra") },
      { icon: FileUp, title: "Teach it your business", description: "Give the agent the answers your team gives every day. Paste FAQs, upload documents or add pages from your website. It replies to customers using only that knowledge, so prices, delivery areas and policies are always correct.", points: ["Paste FAQs or upload files in seconds", "Answers grounded in your own content", "Update knowledge any time, no retraining"], image: img("step-2", "Adding knowledge to the Kyra AI Agent") },
      { icon: Sparkles, title: "Set its profile and skills", description: "Skills are the jobs your agent can do on WhatsApp. Turn on answering questions, capturing leads or booking visits, then say when each one runs and which questions it should ask. Every answer is saved to the contact, ready for your team.", points: ["Answer questions, capture leads, book visits", "Choose the questions each skill asks", "Answers saved straight to the contact"], image: img("step-3", "AI Agent profile and skills in Kyra") },
      { icon: Rocket, title: "Test, then go live", description: "Chat with the agent in the test panel exactly as a customer would on WhatsApp, buttons and all. When the replies look right, press Go live and it starts handling chats on your number, around the clock.", points: ["WhatsApp-style preview with buttons and lists", "See which knowledge or skill answered", "Go live with one click, pause any time"], image: img("step-4", "Testing the AI agent before going live") },
    ],
  },
  faq: [
    { question: "How is this different from the WhatsApp chatbot?", answer: "The chatbot follows the flow you design. The AI agent writes its own replies from your knowledge. Many teams use both: a flow for the menu, AI for open questions." },
    { question: "Can I control what it says?", answer: "Yes. It only answers from the knowledge you give it, follows the tone you set, and hands over to your team when unsure." },
    { question: "Does the AI WhatsApp bot work on my existing number?", answer: "It works on a WhatsApp Business number connected to Kyra through Meta’s official WhatsApp Business Platform. Kyra guides you through the connection step by step." },
    { question: "Can the AI agent send WhatsApp buttons and lists?", answer: "Yes. Turn on WhatsApp buttons and lists in the agent’s voice settings and it can reply with quick-reply buttons, lists and links, as well as plain text." },
    { question: "How do I stop the AI from making things up?", answer: "Add ground rules such as “only quote prices from the price list”, and the agent answers only from the knowledge you give it. It can hand the chat to your team when it is unsure." },
    { question: "Can my team take over from the AI?", answer: "Yes. Any teammate can step into a chat from the shared inbox, and the conversation stays with your team from then on." },
  ],
  cta: { title: "Give every WhatsApp customer an instant, smart reply", description: "Set up your AI agent today. It's free to start." },
};
