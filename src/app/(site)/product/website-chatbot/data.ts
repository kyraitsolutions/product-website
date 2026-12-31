/** /product/website-chatbot — edit the text here. Images: public/images/products/website-chatbot/ */
import { Clock, DollarSign, MessageSquare, MousePointerClick, Save, Sparkles, Target, Zap } from "lucide-react";

import { productImage, type ProductData } from "../_components/types";

const img = (name: string, alt: string) => productImage("website-chatbot", name, alt);

export const data: ProductData = {
  seo: {
    title: "No-code Website Chatbot Builder",
    description: "Build a website chatbot with a drag-and-drop flow builder. Capture leads, qualify prospects and support customers around the clock, with no code.",
  },
  hero: {
    badge: "No-code website chatbot",
    title: "Build no-code website chatbots in minutes",
    highlight: "website chatbots",
    description:
      "Build a smart website chatbot with a drag-and-drop flow builder. Capture leads, qualify prospects and answer customers around the clock, without writing any code.",
    points: ["Drag-and-drop flow builder", "Leads saved straight to your CRM", "One snippet to install"],
    image: img("hero", "Kyra website chatbot capturing a lead on a business website"),
  },
  benefits: {
    heading: {
      title: "Why build website chatbots with Kyra",
      highlight: "with Kyra",
      description: "Stop losing leads to slow replies. Anyone on your team can build it, not only developers, and it keeps qualifying leads after office hours.",
    },
    items: [
      { icon: MessageSquare, title: "Automate common questions", description: "Answer repeat visitor questions instantly and hand complex ones to your team." },
      { icon: DollarSign, title: "Qualify leads automatically", description: "Ask about need, budget and timeline in a short chat instead of a long form." },
      { icon: Clock, title: "Stay active 24×7", description: "Your chatbot replies at night and on weekends, so no visitor waits." },
    ],
  },
  steps: {
    heading: { eyebrow: "How it works", title: "Go live in five simple steps" },
    items: [
      { icon: Zap, title: "Create your Kyra account", description: "Sign up free and open Chatbots in your dashboard. You will see every chatbot you have built, with its status and how many chats it has handled, so you can manage several websites or campaigns from one place.", points: ["Free plan to get started", "All your chatbots in one list", "Status and chat counts at a glance"], image: img("step-1", "Kyra dashboard with the Chatbots page open"), cta: { label: "See plans & pricing", href: "/pricing" } },
      { icon: MousePointerClick, title: "Create a new chatbot", description: "Click New chatbot, give it a name and choose your brand colour. A live preview shows exactly how the chat window will look on your website while you set it up.", points: ["Name, colour and avatar", "Live preview as you type", "Ready in under a minute"], image: img("step-2", "Creating a new chatbot in Kyra") },
      { icon: Sparkles, title: "Design the conversation", description: "Build the conversation on a visual canvas. Drag in messages, quick-reply buttons and questions that validate names, emails and phone numbers, then connect them to guide each visitor to the right answer. Phone questions pick the visitor's country and dialling code automatically and check the number for that country.", points: ["Messages, buttons, questions and media", "Phone numbers with the right country code", "Branch the flow based on each answer"], image: img("step-3", "Kyra visual flow builder with connected chatbot steps") },
      { icon: Target, title: "Choose when it appears", description: "Decide where the chat button sits, how the window opens and what it says. Set the greeting, the label next to the button and the messages for when the bot does not understand, and see every change in the live preview.", points: ["Position, size and opening style", "Greeting and fallback messages", "Live preview of every change"], image: img("step-4", "Chatbot appearance and trigger settings in Kyra") },
      { icon: Save, title: "Publish and capture leads", description: "Paste one snippet on your website and the chatbot goes live. Every chat is saved, and when a visitor shares their details a lead appears in your Lead Centre a moment later, with its source, city, device and the page they chatted on. The chat in your inbox takes the visitor's name as soon as they share it.", points: ["One snippet for any website", "Leads created automatically", "Full chat saved on every lead"], image: img("step-5", "Website with the Kyra chatbot live and a new lead in the CRM") },
    ],
  },
  capabilities: {
    heading: { title: "Everything you need to build great chatbots" },
    items: ["Quick replies & buttons", "Questions that validate email & phone", "Country codes picked automatically", "Images, video & files", "Carousels", "Conditions & branching", "Delays", "Hand-off to a human", "Custom colours & greeting", "Leads synced to the CRM"],
  },
  faq: [
    { question: "Do I need a developer to install it?", answer: "No. Copy one line of code into your website (or ask whoever manages it). It works with WordPress, Shopify, Wix, Webflow and custom sites." },
    { question: "Where do the leads go?", answer: "Straight into your Kyra Lead Centre with the full conversation, so your team can follow up right away." },
    { question: "Can I use the same chatbot on WhatsApp?", answer: "Yes. The same flow builder runs both website and WhatsApp chatbots." },
    { question: "Do I need to code to add the chatbot to my website?", answer: "No. Copy one snippet from Kyra and paste it into your website or website builder. The chatbot appears straight away." },
  ],
  cta: { title: "Ready to launch your website chatbot?", description: "Capture and qualify leads from your website while your team gets on with selling." },
};
