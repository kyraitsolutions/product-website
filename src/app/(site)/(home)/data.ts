/**
 * Home page content. Change any text here; the page reads everything from this file.
 * `highlight` = the part of a title shown in the brand colour (must appear in the title).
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
    title: "Kyra: WhatsApp CRM, Website Chatbot & Lead Management",
    description:
      "A WhatsApp CRM for Indian businesses. Capture leads with website and WhatsApp chatbots, reply from one inbox and track every deal. Free plan, no card.",
  },

  hero: {
    badge: "CRM for WhatsApp, Instagram and website leads",
    // Holds the page title's keywords (WhatsApp CRM, chatbot, leads) for search engines.
    title: "WhatsApp CRM & chatbot to capture, qualify and close leads",
    highlight: "close leads",
    description:
      "Kyra answers enquiries on your website, WhatsApp and Instagram, asks the questions your sales team would ask, and saves every answer as a lead. Your team picks up from there in one shared inbox.",
    primaryCta: "Start free",
    secondaryCta: "Book a live demo",
    note: ["Free plan, no card needed", "Live in about 10 minutes", "Made in India, priced in rupees"],
    stats: [
      { value: "3x", label: "Faster lead qualification" },
      { value: "30%", label: "More conversions" },
      { value: "5 min", label: "Setup time" },
    ],
  },

  /** Logos row under the hero: the channels Kyra connects. */
  channels: {
    label: "Works with the channels your customers already use",
    items: ["WhatsApp", "Instagram", "Facebook", "Telegram", "Website chat", "Email", "Lead forms", "Webhooks"],
  },

  problem: {
    heading: {
      eyebrow: "The problem",
      title: "Most leads go cold before anyone replies",
      highlight: "go cold",
      description: "A typical sales setup keeps chats in one app, leads in a spreadsheet and follow-ups in someone's head. Here is what that costs you.",
    },
    items: [
      { icon: FileQuestion, title: "Hours lost to copy and paste", description: "Your team copies names and numbers from chats into a sheet. That is an hour a day nobody spends selling." },
      { icon: Clock, title: "Slow lead follow-up", description: "An enquiry that waits until tomorrow has usually spoken to two other vendors by then." },
      { icon: AlertTriangle, title: "A number, but no story", description: "The lead record says Priya, 98xxx. It doesn't say what she wanted, her budget or when she plans to buy." },
      { icon: XCircle, title: "Leads split across tools", description: "Ads, forms, WhatsApp and Instagram each keep their own list, so some enquiries never reach sales at all." },
    ],
    closing: "Kyra puts all of it in one place, and keeps it up to date for you.",
  },

  solution: {
    heading: {
      eyebrow: "The solution",
      title: "A CRM that starts with the conversation",
      highlight: "the conversation",
      description: "Kyra reads each chat, fills in the lead for you and shows your team who to call first.",
    },
    items: [
      { icon: MessageSquare, title: "Conversational lead capture", description: "Put a chatbot on your website or WhatsApp number. It greets visitors, asks your questions and saves the answers." },
      { icon: Brain, title: "Qualified as they chat", description: "Budget, timeline and need are collected in the chat itself, so sales gets a filled-in lead instead of a bare number." },
      { icon: Zap, title: "Short lead summaries", description: "One click turns a long chat into a few lines: what they want, what they can spend and what to do next." },
      { icon: Target, title: "A pipeline you can trust", description: "Every lead has a stage, an owner and a timeline, so nobody has to ask where a deal stands." },
    ],
    benefitsTitle: "Included on every plan",
    benefits: [
      "Lead capture that runs day and night",
      "Questions that qualify leads for you",
      "Full chat history on every lead",
      "Shared inbox for your whole team",
      "Alerts when a new lead arrives",
      "Data stored securely in the cloud",
    ],
  },

  /** Product showcase: tabs that switch the screenshot. Add images at these paths. */
  showcase: {
    heading: {
      eyebrow: "The platform",
      title: "Chats, leads and campaigns in one dashboard",
      highlight: "one dashboard",
      description: "Your team works from one screen, so nothing gets lost between apps.",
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
        description: "Connect steps on a canvas to greet visitors, ask questions and book meetings. Publish the same bot to your website or WhatsApp.",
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
      title: "The features sales teams actually use",
      highlight: "actually use",
      description: "We kept the list short on purpose. Each of these saves your team time every day.",
    },
    items: [
      { icon: Workflow, title: "No-code chatbot builder", description: "Build chat flows on a visual canvas. No developer needed, and changes go live in seconds.", tag: "Visual editor" },
      { icon: Brain, title: "AI lead summaries", description: "Ask for a summary of any chat and get intent, budget, timeline and a suggested next step.", tag: "On-demand AI" },
      { icon: Kanban, title: "Pipeline & timeline", description: "See each lead's stage and every message, note and call in order.", tag: "Full visibility" },
      { icon: Building2, title: "Multi-account workspaces", description: "Agencies and enterprises manage many brands from one login. Data stays separate.", tag: "Scale ready" },
      { icon: Users, title: "Team access & roles", description: "Assign leads and chats to people. Roles decide who can see and change what.", tag: "Collaboration" },
      { icon: Bell, title: "Smart notifications", description: "Get told the moment a new lead or reply comes in, on the web or your phone.", tag: "Real-time" },
      { icon: IndianRupee, title: "Cost-controlled AI", description: "AI runs when you ask for it, not on every message. You control usage and spend.", tag: "Predictable" },
      { icon: Shield, title: "Secure & scalable", description: "Encrypted data, role-based access and servers sized for thousands of chats a day.", tag: "Enterprise grade" },
    ],
  },

  useCases: {
    heading: {
      eyebrow: "Use cases",
      title: "Built for how you work",
      description: "Who uses Kyra, and what they use it for.",
    },
    items: [
      {
        icon: Users,
        title: "Marketing teams",
        description: "Collect leads from every ad, landing page and form, and see which channel sends buyers rather than browsers.",
        benefits: ["Unified lead capture across channels", "Campaign performance by lead quality", "Automatic lead scoring"],
      },
      {
        icon: TrendingUp,
        title: "Sales teams",
        description: "Open a lead and see the whole chat, the answers and a short summary before you dial.",
        benefits: ["Lead summary before every call", "Pipeline visibility", "Follow-up reminders"],
      },
      {
        icon: Rocket,
        title: "Founders & startups",
        description: "Start collecting enquiries this week without hiring a developer or paying for five tools.",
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
      description: "Most teams finish setup in one sitting.",
    },
    steps: [
      { icon: MessageCircle, title: "Capture", subtitle: "Deploy in minutes", description: "Paste one line of code on your website or connect your WhatsApp number. The bot starts greeting visitors straight away." },
      { icon: Filter, title: "Qualify", subtitle: "Your questions", description: "The bot asks what you would ask: budget, timeline, what they need. It feels like a chat, not a form." },
      { icon: FileText, title: "Summarise", subtitle: "Read in seconds", description: "Each chat can be summed up in a few lines, with the main requirement and a suggested next step." },
      { icon: Trophy, title: "Convert", subtitle: "Close faster", description: "Sales gets a lead that already has the answers. They can skip the discovery call and talk about the offer." },
    ],
  },

  whyUs: {
    heading: {
      eyebrow: "Why Kyra",
      title: "Why teams switch to Kyra",
      description: "Most CRMs wait for you to type data in. Kyra fills it in from the chat.",
    },
    items: [
      { icon: Brain, title: "AI where it helps", description: "We use AI for three jobs: answering questions, qualifying leads and summarising chats. Nothing for show." },
      { icon: DollarSign, title: "Predictable costs", description: "AI summaries run when you request them, not on every message. No surprise bills." },
      { icon: Zap, title: "Built for speed", description: "Sign up and publish your first chatbot in about ten minutes. Summaries take a few seconds." },
      { icon: Shield, title: "Scale without worry", description: "Start on the free plan and keep the same account and data as your team grows." },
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
      description: "A fair comparison with the usual CRM setup.",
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
      title: "Questions people ask us",
      description: "Short answers about Kyra, WhatsApp and pricing. Ask us anything else on chat.",
    },
    items: [
      { question: "What is Kyra CRM?", answer: "Kyra CRM is lead management software built around chat. It collects enquiries from your website, WhatsApp and Instagram, saves them as leads and lets your team reply and follow up from one dashboard." },
      { question: "How do smart chatbots work in Kyra?", answer: "You set the questions in a visual builder. When someone starts a chat, the bot asks them in order, checks emails and phone numbers, and saves each answer to a lead in your CRM." },
      { question: "Do I need coding skills to build chatbots?", answer: "No. Kyra has a no-code visual chatbot builder, so you design flows with drag-and-drop steps without writing any code." },
      { question: "What information can Kyra chatbots capture?", answer: "Name, email, phone number, business name and any custom question you add, such as budget or city. The full chat is saved with the lead." },
      { question: "How is Kyra different from traditional chat tools?", answer: "A chat tool stops at the conversation. In Kyra, each chat becomes a lead with a stage and an owner, so you can see which chats turned into sales." },
      { question: "Can I track leads through different stages?", answer: "Yes. Leads move through stages such as Intake, Qualified and Converted, giving you full visibility from first conversation to final sale." },
      { question: "Is Kyra suitable for teams and agencies?", answer: "Yes. You can manage multiple workspaces, chatbots, leads and analytics from one login, with role-based access for admins, agents and viewers." },
      { question: "What are workspaces in Kyra?", answer: "A workspace is a separate account for one brand, team or client. Each has its own chatbots, leads, reports and users." },
      { question: "What kind of analytics does Kyra provide?", answer: "Live reports on chatbot conversations, leads by stage and source, and WhatsApp campaign delivery and read rates." },
      { question: "Does Kyra work with the WhatsApp Business API?", answer: "Yes. Kyra connects to the official WhatsApp Business API through Meta, so you can use chatbots, a shared inbox and approved template campaigns on your business number." },
      { question: "How much does Kyra cost?", answer: "There is a free plan. Paid plans start at ₹999 a month, billed in rupees, and you can save on annual billing. See the pricing page for what each plan includes." },
      { question: "Can I get started without a credit card?", answer: "Yes. The free plan needs no card. You can build a chatbot and collect leads on it before deciding to upgrade." },
    ],
  },

  cta: {
    title: "Reply to every lead, even after hours",
    description: "Set up your first chatbot today. If you get stuck, our team in Noida will help you on WhatsApp.",
  },
};
