/** /product/ai-chatbot — edit the text here. Images: public/images/products/ai-chatbot/ */
import { Bot, Brain, Database, FileUp, Rocket, Sparkles, Upload, Zap } from "lucide-react";

import { productImage, type ProductData } from "../_components/types";

const img = (name: string, alt: string) => productImage("ai-chatbot", name, alt);

export const data: ProductData = {
  seo: {
    title: "AI Website Chatbot Trained on Your Docs",
    description: "Upload your PDFs, docs and FAQs. Kyra's AI chatbot answers customer questions from them, any time of day.",
  },
  hero: {
    badge: "Powered by generative AI",
    title: "AI-powered smart chatbots trained on your docs",
    highlight: "smart chatbots",
    description:
      "No flows and no scripts. Upload your PDFs, docs and help articles, and Kyra answers customer questions from them in seconds.",
    points: ["Trained on your own content", "Answers in real time", "Hands off to a human when needed"],
    image: img("hero", "Kyra AI chatbot answering a customer question from a knowledge base"),
  },
  benefits: {
    heading: {
      title: "Why build AI chatbots with Kyra",
      highlight: "AI chatbots",
      description: "Skip the flow building. Give Kyra your documents and it handles the common questions in your own tone.",
    },
    items: [
      { icon: Brain, title: "Instant answers, zero flows", description: "It reads your knowledge base and answers from it. There are no rules to write." },
      { icon: FileUp, title: "Upload & train in minutes", description: "Add PDFs, Word docs, FAQs or website pages. Kyra trains on them automatically." },
      { icon: Zap, title: "Fewer tickets for your team", description: "AI understands intent and context, and hands off only when a person is really needed." },
    ],
  },
  steps: {
    heading: { eyebrow: "How it works", title: "From documents to AI assistant in five steps" },
    items: [
      { icon: Sparkles, title: "Open the AI Agent", description: "Create your free Kyra account and open AI Agent from the dashboard. Give your agent a name and a short business profile: what you sell, who you help and where you deliver. A built-in test chat sits beside every setting, so you can try each change before customers ever see it.", points: ["Name, business profile and goals in one place", "Test chat beside every setting", "Drafts stay private until you go live"], image: img("step-1", "AI Agent settings page in Kyra"), cta: { label: "See plans & pricing", href: "/pricing" } },
      { icon: Upload, title: "Upload your knowledge", description: "Teach the agent with what you already have. Upload PDFs, Word files and price lists, crawl pages from your website, or paste FAQs as plain text. Kyra reads and organises it in seconds, so the answers come from your content, not guesswork.", points: ["Upload files, crawl a URL or paste text", "Price lists, policies and FAQs all work", "Re-crawl any time your site changes"], image: img("step-2", "Uploading knowledge files to the Kyra AI Agent") },
      { icon: Database, title: "Kyra learns your business", description: "Every source is split into knowledge sections and stored in a private knowledge base that only your account uses. Open Review content to read every page it learned, search them, and turn off pages it should not answer from. Type a customer question to see which sections Kyra would use. Remove or refresh a source whenever your prices or policies change.", points: ["Private to your account, never shared", "Review every page it learned and turn pages off", "Remove or refresh outdated content in a click"], image: img("step-3", "Kyra AI knowledge base with indexed documents") },
      { icon: Bot, title: "Set the persona", description: "Decide how the agent sounds and what it must never do. Pick a tone and reply length, write custom instructions, and add ground rules such as “only quote prices from the price list”. Set when it should hand the chat to a person, so tricky questions always reach your team.", points: ["Tone, reply length and language", "Ground rules the agent must follow", "Hand-off to a human when it matters"], image: img("step-4", "Configuring the AI chatbot's tone and hand-off rules") },
      { icon: Rocket, title: "Go live", description: "Paste one snippet on your website and the agent starts answering visitors straight away. When someone shares their details, Kyra creates a lead in your CRM with the full chat attached, so your sales team can follow up while interest is high.", points: ["One snippet for any website builder", "Leads created automatically with the chat", "Your team sees every conversation in the inbox"], image: img("step-5", "AI chatbot live on a website, capturing a lead") },
    ],
  },
  faq: [
    { question: "What can I train it on?", answer: "PDFs, Word documents, spreadsheets, FAQs and website pages. Update them any time and the AI uses the latest version." },
    { question: "Will it make things up?", answer: "It answers from your knowledge. When it isn't sure, it says so and offers to connect the visitor with your team." },
    { question: "Is my data shared with others?", answer: "No. Your knowledge base is private to your account. See our Trust & Security page for details." },
    { question: "What can I use to train the AI chatbot?", answer: "Upload PDFs, Word documents and price lists, crawl pages from your website, or paste FAQs as plain text. The chatbot answers from this knowledge, so replies stay accurate to your business." },
    { question: "Can I test the AI chatbot before it goes live?", answer: "Yes. A test chat sits beside every setting in the AI Agent studio. Changes stay in draft until you press Go live." },
    { question: "Does the AI chatbot capture leads?", answer: "Yes. When a visitor shares their name, email or phone number, Kyra creates a lead in your Lead Centre with the full conversation attached." },
  ],
  cta: { title: "Ready to launch your AI website chatbot?", description: "Let AI answer customers 24×7 while your team focuses on closing." },
};
