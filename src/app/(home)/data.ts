/**
 * Home page content. Change any text here; the page reads everything from this file.
 * `highlight` = the part of a title shown in the brand gradient (must appear in the title).
 */
import {
  AlertTriangle,
  Bell,
  Brain,
  Building2,
  Clock,
  DollarSign,
  FileQuestion,
  FileText,
  Filter,
  IndianRupee,
  Kanban,
  MessageCircle,
  MessageSquare,
  Rocket,
  Shield,
  Target,
  TrendingUp,
  Trophy,
  Users,
  Workflow,
  XCircle,
  Zap,
} from "lucide-react";

import type { ImageData } from "@/components/sections/image-slot";

export const homeData = {
  seo: {
    title: "Kyra IT Solutions | AI CRM, WhatsApp Business API, AI Chatbots & Business Automation",
    description:
      "Convert up to 30% more leads with AI chatbots, a unified WhatsApp & Instagram inbox, and a CRM that qualifies every lead for you. Start free.",
  },

  hero: {
    badge: "AI-powered lead intelligence",
    titleLead: "3X your revenue.",
    title: "Convert up to 30% more leads automatically with AI chatbots",
    highlight: "AI chatbots",
    description:
      "Build intelligent chatbots that capture leads, qualify prospects and turn conversations into revenue — on your website, WhatsApp and Instagram, all from one CRM dashboard.",
    primaryCta: "Try Kyra for free",
    secondaryCta: "Book a live demo",
    note: ["No credit card required", "Setup in minutes", "Built for modern teams"],
    stats: [
      { value: "3x", label: "Faster lead qualification" },
      { value: "30%", label: "More conversions" },
      { value: "5 min", label: "Setup time" },
    ],
  },

  /** Logos row under the hero: the channels Kyra connects. */
  channels: {
    label: "One inbox for every channel your customers use",
    items: ["WhatsApp", "Instagram", "Facebook", "Telegram", "Website chat", "Email", "Lead forms", "Webhooks"],
  },

  problem: {
    heading: {
      eyebrow: "The problem",
      title: "Your CRM is quietly killing your deals",
      highlight: "quietly killing",
      description: "Traditional CRMs were built to store data — not to understand your customers or help you sell faster.",
    },
    items: [
      { icon: FileQuestion, title: "Data entry, not insights", description: "Traditional CRMs are glorified databases. You spend hours logging data instead of acting on it." },
      { icon: Clock, title: "Slow lead follow-up", description: "By the time you manually qualify a lead, they've already moved on to your competitor." },
      { icon: AlertTriangle, title: "No context, no action", description: "Your team opens a lead and sees… a phone number. Where's the intent? The budget? The timeline?" },
      { icon: XCircle, title: "Lost in spreadsheets", description: "Marketing captures leads in one tool, sales uses another. Leads fall through the cracks daily." },
    ],
    closing: "Sound familiar? There's a better way.",
  },

  solution: {
    heading: {
      eyebrow: "The solution",
      title: "A smart AI CRM that understands your sales workflow",
      highlight: "understands",
      description: "Kyra doesn't just store conversations — it reads them, qualifies them and tells you exactly what to do next.",
    },
    items: [
      { icon: MessageSquare, title: "Conversational lead capture", description: "Deploy an AI chatbot on any page or WhatsApp number in minutes. It asks the right questions, at the right time, naturally." },
      { icon: Brain, title: "Instant AI qualification", description: "Every lead is scored on intent, budget, timeline and fit — no manual work required." },
      { icon: Zap, title: "Actionable summaries", description: "Your team gets structured lead briefs with clear next steps, not raw chat logs to decode." },
      { icon: Target, title: "A pipeline that works", description: "A visual pipeline with timeline tracking. Know exactly where every lead stands and what's next." },
    ],
    benefitsTitle: "What you get",
    benefits: [
      "24/7 automated lead capture",
      "Instant AI-powered qualification",
      "Clear, actionable next steps",
      "Full conversation history",
      "Team collaboration tools",
      "Real-time notifications",
    ],
  },

  /** Product showcase: tabs that switch the screenshot. Add images at these paths. */
  showcase: {
    heading: {
      eyebrow: "The platform",
      title: "Everything your team needs, in one dashboard",
      highlight: "one dashboard",
      description: "Conversations, leads and campaigns live together — so nothing falls between tools.",
    },
    tabs: [
      {
        id: "inbox",
        label: "Unified inbox",
        title: "Every conversation in one place",
        description: "WhatsApp, Instagram, Telegram and website chats land in one shared inbox. Assign, reply with templates, and see the lead's full history beside the chat.",
        points: ["Assign chats to teammates", "Canned replies & templates", "Lead details next to every chat"],
        href: "/product/unified-inbox",
        image: { src: "/images/home/showcase-inbox.webp", alt: "Kyra unified inbox with a WhatsApp conversation and lead details", width: 1600, height: 1000 },
      },
      {
        id: "leads",
        label: "Lead Centre",
        title: "Know every lead, and what to do next",
        description: "Leads from chatbots, forms, Meta ads and webhooks arrive with their source, stage and an AI summary of what they want.",
        points: ["Pipeline stages & timeline", "AI lead summary on demand", "Import contacts from CSV"],
        href: "/product/lead-centre",
        image: { src: "/images/home/showcase-leads.webp", alt: "Kyra Lead Centre showing leads by stage with an AI summary", width: 1600, height: 1000 },
      },
      {
        id: "chatbots",
        label: "Chatbot builder",
        title: "Build chatbots without code",
        description: "Drag, drop and connect steps to qualify visitors, answer questions and book meetings — then publish to your website or WhatsApp.",
        points: ["Visual flow builder", "AI answers from your knowledge", "Publish to web & WhatsApp"],
        href: "/product/whatsapp-chatbot",
        image: { src: "/images/home/showcase-chatbot.webp", alt: "Kyra visual chatbot flow builder", width: 1600, height: 1000 },
      },
      {
        id: "campaigns",
        label: "Campaigns",
        title: "Broadcast on WhatsApp and email",
        description: "Send approved WhatsApp templates and email campaigns to the right groups, then track delivery, reads and replies.",
        points: ["Meta-approved templates", "Groups & opt-in management", "Delivery & read reports"],
        href: "/product/whatsapp-marketing",
        image: { src: "/images/home/showcase-campaigns.webp", alt: "Kyra WhatsApp campaign report with delivery and read rates", width: 1600, height: 1000 },
      },
    ] satisfies { id: string; label: string; title: string; description: string; points: string[]; href: string; image: ImageData }[],
  },

  features: {
    heading: {
      eyebrow: "Features",
      title: "Everything you need to convert more leads",
      highlight: "convert more leads",
      description: "Powerful features designed for speed, clarity and results. No bloat — just what works.",
    },
    items: [
      { icon: Workflow, title: "No-code chatbot builder", description: "Create conversation flows visually. Drag, drop and deploy — no developers needed.", tag: "Visual editor" },
      { icon: Brain, title: "AI lead summaries", description: "Every conversation analysed for intent, budget, timeline and the best next action.", tag: "On-demand AI" },
      { icon: Kanban, title: "Pipeline & timeline", description: "See every lead's stage and every interaction. Never lose context on a deal.", tag: "Full visibility" },
      { icon: Building2, title: "Multi-account workspaces", description: "Agencies and enterprises manage many brands from one login. Data stays separate.", tag: "Scale ready" },
      { icon: Users, title: "Team access & roles", description: "Assign leads and chats. Set permissions by role — everyone sees what they need.", tag: "Collaboration" },
      { icon: Bell, title: "Smart notifications", description: "Instant alerts for new leads, replies and high-value prospects. Never miss a hot lead.", tag: "Real-time" },
      { icon: IndianRupee, title: "Cost-controlled AI", description: "AI runs when you ask for it, not on every message. You control usage and spend.", tag: "Predictable" },
      { icon: Shield, title: "Secure & scalable", description: "Encrypted data, role-based access and infrastructure that handles thousands of chats.", tag: "Enterprise grade" },
    ],
  },

  useCases: {
    heading: {
      eyebrow: "Use cases",
      title: "Built for how you work",
      description: "Different teams, same goal: convert more leads with less effort.",
    },
    items: [
      {
        icon: Users,
        title: "Marketing teams",
        description: "Capture leads from every campaign, landing page and ad. See which channels bring the highest-intent prospects.",
        benefits: ["Unified lead capture across channels", "Campaign performance by lead quality", "Automatic lead scoring"],
      },
      {
        icon: TrendingUp,
        title: "Sales teams",
        description: "Get pre-qualified leads with full context. Every lead comes with an AI brief so you can personalise your pitch.",
        benefits: ["Pre-call intelligence on every lead", "Pipeline visibility", "Follow-up reminders"],
      },
      {
        icon: Rocket,
        title: "Founders & startups",
        description: "Validate your market faster. Capture early interest without building complex systems.",
        benefits: ["Quick setup, no technical skills", "Learn what customers actually want", "Scale lead capture as you grow"],
      },
      {
        icon: Building2,
        title: "Agencies",
        description: "Run lead generation for many clients from one platform, with separate workspaces and team permissions.",
        benefits: ["Multi-client workspaces", "Chatbots per client", "Client-specific reporting"],
      },
    ],
  },

  howItWorks: {
    heading: {
      eyebrow: "How it works",
      title: "From visitor to qualified lead in 4 steps",
      description: "Simple setup, powerful results.",
    },
    steps: [
      { icon: MessageCircle, title: "Capture", subtitle: "Deploy in minutes", description: "Add the chatbot to your website or WhatsApp. It starts engaging visitors immediately with natural questions." },
      { icon: Filter, title: "Qualify", subtitle: "Smart questions", description: "Your flow asks about budget, timeline and needs. Visitors answer naturally — no boring forms." },
      { icon: FileText, title: "Summarise", subtitle: "AI intelligence", description: "AI turns each conversation into a summary with intent, key requirements and the recommended next step." },
      { icon: Trophy, title: "Convert", subtitle: "Close faster", description: "Your team gets pre-qualified leads with full context. No more research — just pick up the phone." },
    ],
  },

  whyUs: {
    heading: {
      eyebrow: "Why Kyra",
      title: "Not another CRM. A different approach.",
      description: "Traditional CRMs store data. Kyra understands conversations and turns them into action.",
    },
    items: [
      { icon: Brain, title: "AI with purpose", description: "Every AI feature solves a real problem — qualifying leads, summarising conversations, recommending actions." },
      { icon: DollarSign, title: "Predictable costs", description: "AI summaries run when you request them, not on every message. No surprise bills." },
      { icon: Zap, title: "Built for speed", description: "From sign-up to first chatbot: 5 minutes. From lead to AI summary: seconds." },
      { icon: Shield, title: "Scale without worry", description: "Grow from startup to enterprise on the same platform, with the same data." },
    ],
    /** [what, Kyra, traditional CRM] */
    table: {
      columns: ["", "Kyra AI CRM", "Traditional CRM"],
      rows: [
        ["Lead capture", "AI chatbot on web & WhatsApp", "Manual forms"],
        ["Qualification", "Automatic, with AI", "Manual scoring"],
        ["Lead context", "Full conversation + AI summary", "Basic fields"],
        ["Next actions", "AI recommended", "You figure it out"],
        ["Setup time", "Minutes", "Days to weeks"],
      ],
    },
  },

  comparison: {
    heading: {
      eyebrow: "Comparison",
      title: "How we stack up",
      description: "See why teams are switching from traditional CRMs to Kyra.",
    },
    columns: ["Kyra AI CRM", "Other CRMs"],
    /** true = included, "partial" = partial or paid add-on, false = not available */
    rows: [
      { feature: "AI-powered lead qualification", values: [true, "partial"] },
      { feature: "No-code chatbot builder", values: [true, false] },
      { feature: "AI lead summaries", values: [true, false] },
      { feature: "WhatsApp, Instagram & web chat in one inbox", values: [true, "partial"] },
      { feature: "Real-time conversation analytics", values: [true, true] },
      { feature: "5-minute setup", values: [true, false] },
      { feature: "On-demand AI (cost control)", values: [true, false] },
      { feature: "Multi-account support", values: [true, true] },
      { feature: "Team collaboration", values: [true, true] },
      { feature: "Free plan available", values: [true, true] },
      { feature: "Transparent pricing", values: [true, false] },
    ] as { feature: string; values: (boolean | "partial")[] }[],
    legend: { yes: "Included", partial: "Partial / paid add-on", no: "Not available" },
  },

  faq: {
    heading: {
      eyebrow: "FAQ",
      title: "Frequently asked questions",
      description: "Everything you need to know about Kyra CRM and how it turns conversations into revenue.",
    },
    items: [
      { question: "What is Kyra CRM?", answer: "Kyra CRM is a chatbot-driven CRM that helps businesses turn website, WhatsApp and Instagram conversations into qualified leads through intelligent conversations, automated workflows and real-time analytics — all from one dashboard." },
      { question: "How do smart chatbots work in Kyra?", answer: "Kyra's chatbots engage visitors in real time, ask the right questions, capture details like name, email, phone and intent, and automatically turn conversations into CRM leads." },
      { question: "Do I need coding skills to build chatbots?", answer: "No. Kyra has a no-code visual chatbot builder, so you design flows with drag-and-drop steps without writing any code." },
      { question: "What information can Kyra chatbots capture?", answer: "Name, email, phone number, intent and the conversation's context — every interaction becomes a structured lead in your CRM." },
      { question: "How is Kyra different from traditional chat tools?", answer: "Kyra is CRM-first: every conversation becomes a lead, moves through pipeline stages and is measured for performance and conversions." },
      { question: "Can I track leads through different stages?", answer: "Yes. Leads move through stages such as Intake, Qualified and Converted, giving you full visibility from first conversation to final sale." },
      { question: "Is Kyra suitable for teams and agencies?", answer: "Yes. You can manage multiple workspaces, chatbots, leads and analytics from one login, with role-based access for admins, agents and viewers." },
      { question: "What are workspaces in Kyra?", answer: "Workspaces are separate environments for different teams, departments or clients — each with its own chatbots, leads, analytics and access controls." },
      { question: "What kind of analytics does Kyra provide?", answer: "Real-time dashboards for chatbot performance, lead stages, campaign delivery and conversions, so you can make data-driven decisions." },
      { question: "Can I get started without a credit card?", answer: "Yes. Create your first chatbot and start using Kyra without a credit card. Setup takes only a few minutes." },
    ],
  },

  cta: {
    title: "Ready to transform your business?",
    description: "Join businesses capturing leads, automating conversations and growing revenue with Kyra CRM.",
  },
};
