/** /product/ai-chatbot — edit the text here. Images: public/images/products/ai-chatbot/ */
import { Bot, Brain, Database, FileUp, Rocket, Sparkles, Upload, Zap } from "lucide-react";

import { productImage, type ProductData } from "../_components/types";

const img = (name: string, alt: string) => productImage("ai-chatbot", name, alt);

export const data: ProductData = {
  seo: {
    title: "AI Website Chatbot Trained on Your Docs",
    description: "Upload your PDFs, docs and FAQs — Kyra's AI chatbot learns your business and answers customers instantly, 24×7.",
  },
  hero: {
    badge: "Powered by generative AI",
    title: "AI-powered smart chatbots trained on your docs",
    highlight: "smart chatbots",
    description:
      "No flows. No scripts. Upload your PDFs, docs and knowledge files — Kyra's AI learns your business and resolves customer questions in seconds.",
    points: ["Trained on your own content", "Answers in real time", "Hands off to a human when needed"],
    image: img("hero", "Kyra AI chatbot answering a customer question from a knowledge base"),
  },
  benefits: {
    heading: {
      title: "Why build AI chatbots with Kyra",
      highlight: "AI chatbots",
      description: "Skip the flow building. Feed Kyra your documents and let AI handle conversations — instant, accurate and on-brand.",
    },
    items: [
      { icon: Brain, title: "Instant answers, zero flows", description: "AI reads your knowledge base and answers questions — no rules to write." },
      { icon: FileUp, title: "Upload & train in minutes", description: "Add PDFs, Word docs, FAQs or website pages. Kyra trains on them automatically." },
      { icon: Zap, title: "Fewer tickets for your team", description: "AI understands intent and context, and hands off only when a person is really needed." },
    ],
  },
  steps: {
    heading: { eyebrow: "How it works", title: "From documents to AI assistant in five steps" },
    items: [
      { icon: Sparkles, title: "Open the AI Agent", description: "Create your Kyra account and open AI Agent in the dashboard.", image: img("step-1", "AI Agent settings page in Kyra"), cta: { label: "See plans & pricing", href: "/pricing" } },
      { icon: Upload, title: "Upload your knowledge", description: "Add PDFs, docs, spreadsheets or website links. Kyra reads everything in seconds.", image: img("step-2", "Uploading knowledge files to the Kyra AI Agent") },
      { icon: Database, title: "Kyra learns your business", description: "Your content is indexed into a private knowledge base used only for your account.", image: img("step-3", "Kyra AI knowledge base with indexed documents") },
      { icon: Bot, title: "Set the persona", description: "Choose the tone, language, fallback replies and when AI should hand over to a person.", image: img("step-4", "Configuring the AI chatbot's tone and hand-off rules") },
      { icon: Rocket, title: "Go live", description: "Add the chatbot to your website with one snippet and watch it answer, capture leads and help customers.", image: img("step-5", "AI chatbot live on a website, capturing a lead") },
    ],
  },
  faq: [
    { question: "What can I train it on?", answer: "PDFs, Word documents, spreadsheets, FAQs and website pages. Update them any time and the AI uses the latest version." },
    { question: "Will it make things up?", answer: "It answers from your knowledge. When it isn't sure, it says so and offers to connect the visitor with your team." },
    { question: "Is my data shared with others?", answer: "No. Your knowledge base is private to your account. See our Trust & Security page for details." },
  ],
  cta: { title: "Ready to launch your AI website chatbot?", description: "Let AI answer customers 24×7 while your team focuses on closing." },
};
