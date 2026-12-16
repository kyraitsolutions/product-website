/** /ai-sales-agent — coming-soon page. Edit the text here. */
import { Bot, BrainCircuit, PhoneCall, PhoneIncoming, RefreshCcw, ShieldCheck, Sparkles, UserCheck, Workflow } from "lucide-react";

export const salesAgentData = {
  seo: { title: "AI Voice Sales Agent (Coming Soon)", description: "An AI voice agent that answers calls, qualifies leads, handles objections and books appointments, then saves everything to your Kyra CRM." },
  hero: {
    badge: "Coming soon",
    title: "An AI sales agent that answers calls, qualifies leads & books meetings",
    highlight: "answers calls",
    description: "Kyra's AI Sales Agent answers customer calls in real time, understands the conversation, handles objections, qualifies leads, books appointments and updates your CRM.",
    note: "Join the early-access programme.",
    chips: [
      { icon: PhoneCall, title: "Real-time voice calls" },
      { icon: BrainCircuit, title: "LLM-powered conversations" },
      { icon: Workflow, title: "CRM integration" },
      { icon: ShieldCheck, title: "Enterprise security" },
    ],
  },
  features: {
    heading: { title: "Why businesses will love it", description: "Built to automate sales conversations from the first hello." },
    items: [
      { icon: PhoneCall, title: "24×7 voice agent", description: "Never miss an inbound customer call." },
      { icon: BrainCircuit, title: "Natural conversations", description: "Human-like conversations powered by large language models." },
      { icon: Workflow, title: "Lead qualification", description: "Automatically qualify and score every caller." },
      { icon: ShieldCheck, title: "CRM sync", description: "Calls, summaries and next steps go straight into Kyra." },
      { icon: Sparkles, title: "Objection handling", description: "Responds intelligently to price and timing objections." },
      { icon: Bot, title: "Human hand-off", description: "Transfers the call to your team whenever needed." },
    ],
  },
  steps: {
    heading: { eyebrow: "How it works", title: "From ring to CRM in four steps" },
    items: [
      { icon: PhoneIncoming, title: "Customer calls", description: "Your number rings and the AI agent answers instantly." },
      { icon: Bot, title: "AI answers", description: "It understands questions and replies naturally, in your brand voice." },
      { icon: UserCheck, title: "Lead qualified", description: "It asks about need, budget and timing, and books a slot if they're ready." },
      { icon: RefreshCcw, title: "CRM updated", description: "A summary, recording and next step appear on the lead in Kyra." },
    ],
  },
  waitlist: { title: "Join the waitlist", description: "Be among the first businesses to experience AI-powered voice sales." },
};
