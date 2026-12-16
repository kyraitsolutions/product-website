/** /about — edit the text here. */
import { Code, DollarSign, Eye, Heart, Shield, Target, Users, Zap } from "lucide-react";

import type { ImageData } from "@/components/sections/image-slot";

export const aboutData = {
  seo: { title: "About Kyra", description: "Kyra builds an AI CRM that understands conversations, not just stores them." },
  hero: {
    eyebrow: "About Kyra",
    title: "We're building the future of lead intelligence",
    highlight: "lead intelligence",
    description: "Kyra was born from a simple frustration: traditional CRMs store data, but they don't understand it. We're changing that with AI that actually helps you sell.",
  },
  /** ⚠ Replace with real, verifiable numbers before going live. */
  stats: [
    { value: "10,000+", label: "Teams trust us" },
    { value: "50M+", label: "Leads qualified" },
    { value: "99.9%", label: "Uptime SLA" },
  ],
  story: {
    eyebrow: "Our story",
    title: "From frustration to a better CRM",
    paragraphs: [
      "Every conversation with a customer holds valuable insight — what they need, what they can spend and when they want to buy. Yet most CRMs leave that insight buried in chat logs.",
      "We started Kyra to close the gap between capturing a lead and understanding it: one platform where chatbots, WhatsApp, Instagram and email feed a CRM that qualifies leads for you.",
    ],
    image: { src: "/images/about/team.webp", alt: "The Kyra team working together in the office", width: 1280, height: 960 } satisfies ImageData,
  },
  missionVision: [
    {
      icon: Target,
      title: "Our mission",
      description: "To eliminate the gap between lead capture and lead understanding. Every conversation contains valuable insights — and AI should help you unlock them instantly.",
      points: ["Make lead qualification instant, not manual", "Turn chats into actionable intelligence", "Help sales teams focus on closing, not researching"],
    },
    {
      icon: Eye,
      title: "Our vision",
      description: "A world where every business — from solo founders to enterprise teams — has intelligent lead management that was once only available to the biggest players.",
      points: ["Democratise AI-powered sales intelligence", "Build tools that adapt to how you work", "A platform that scales with your growth"],
    },
  ],
  principles: {
    heading: { eyebrow: "Our principles", title: "How we build products", description: "These principles guide every decision — from product features to customer support." },
    items: [
      { icon: Zap, title: "Speed over perfection", description: "We ship fast and iterate on real feedback. Every feature should make you faster." },
      { icon: Shield, title: "Privacy by design", description: "Your data is yours. Security and privacy are core requirements, not afterthoughts." },
      { icon: DollarSign, title: "Transparent pricing", description: "No hidden fees, no surprise charges. You control AI usage and cost." },
      { icon: Users, title: "Built for teams", description: "Collaboration is native, not bolted on — for teams of every size." },
      { icon: Heart, title: "Customer-obsessed", description: "We talk to customers every day. Every request is read; every bug is investigated." },
      { icon: Code, title: "Developer-friendly", description: "Clean APIs, webhooks and integrations that just work." },
    ],
  },
  cta: { title: "Ready to join our journey?", description: "Whether you want to transform your lead management or join our team, we'd love to hear from you." },
};
