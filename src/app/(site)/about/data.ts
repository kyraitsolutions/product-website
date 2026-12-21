/** /about — edit the text here. */
import { Code, DollarSign, Eye, Heart, Shield, Target, Users, Zap } from "lucide-react";

import type { ImageData } from "@/components/sections/image-slot";

export const aboutData = {
  seo: { title: "About Kyra IT Solutions", description: "Kyra IT Solutions is a Noida-based team building a WhatsApp CRM and chatbot platform for Indian businesses. Read our story and how we work." },
  hero: {
    eyebrow: "About Kyra",
    title: "We're building the future of lead intelligence",
    highlight: "lead intelligence",
    description: "Kyra was born from a simple frustration: traditional CRMs store data, but they don't understand it. We're changing that with AI that actually helps you sell.",
    image: { src: "/images/banners/about.webp", alt: "A laptop showing the Kyra dashboard beside a phone with a WhatsApp chat", width: 1200, height: 900 } satisfies ImageData,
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
      "Every conversation with a customer tells you something useful: what they need, what they can spend and when they want to buy. Most CRMs leave that buried in chat logs.",
      "We started Kyra to close the gap between capturing a lead and understanding it: one platform where chatbots, WhatsApp, Instagram and email feed a CRM that qualifies leads for you.",
    ],
    // No team photo yet, so this reuses the Careers banner (an AI scene, not the real team). When
    // you have a real team photo, save it as /images/about/team.webp and point src back at it.
    image: { src: "/images/banners/careers.webp", alt: "A small team working together around laptops in a bright office", width: 1200, height: 900 } satisfies ImageData,
  },
  missionVision: [
    {
      icon: Target,
      title: "Our mission",
      description: "To close the gap between collecting a lead and understanding it. The answers are already in the chat, and software should bring them out for you.",
      points: ["Make lead qualification instant, not manual", "Turn chats into actionable intelligence", "Help sales teams focus on closing, not researching"],
    },
    {
      icon: Eye,
      title: "Our vision",
      description: "Every business, from a one-person shop to a large sales team, should have lead management that used to be affordable only for big companies.",
      points: ["Democratise AI-powered sales intelligence", "Build tools that adapt to how you work", "A platform that scales with your growth"],
    },
  ],
  principles: {
    heading: { eyebrow: "Our principles", title: "How we build products", description: "We use these to decide what to build and how we support customers." },
    items: [
      { icon: Zap, title: "Speed over perfection", description: "We ship fast and iterate on real feedback. Every feature should make you faster." },
      { icon: Shield, title: "Privacy by design", description: "Your data is yours. Security and privacy are core requirements, not afterthoughts." },
      { icon: DollarSign, title: "Transparent pricing", description: "No hidden fees, no surprise charges. You control AI usage and cost." },
      { icon: Users, title: "Built for teams", description: "Sharing leads and chats is part of the product, not an add-on, whatever your team size." },
      { icon: Heart, title: "Customer-obsessed", description: "We talk to customers every day. Every request is read; every bug is investigated." },
      { icon: Code, title: "Developer-friendly", description: "Clean APIs, webhooks and integrations that just work." },
    ],
  },
  cta: { title: "Ready to join our journey?", description: "Whether you want to transform your lead management or join our team, we'd love to hear from you." },
};
