/**
 * Site-wide content: brand, contact details, products, header menus and footer.
 * Used by the header, footer and any page that lists products or contact details.
 * Page-only text lives next to each page in `src/app/<route>/data.ts`.
 */
import {
  BookOpen,
  Bot,
  Brain,
  FileText,
  Inbox,
  LayoutGrid,
  Link2,
  Mail,
  Megaphone,
  MessageCircle,
  MessagesSquare,
  Mic,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Webhook,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";

/** Kyra's own workspace in the Kyra dashboard: its chatbot, lead form and careers. */
export const kyraWorkspaceId = "6a7c854242116e6531df0bcb";

export const brand = {
  name: "Kyra",
  legalName: "Kyra IT Solutions Private Limited",
  company: "Kyra IT Solutions",
  product: "Kyra CRM",
  tagline:
    "Capture leads, talk to customers on WhatsApp, Instagram and your website, and turn those conversations into sales from one CRM.",
};

export const contact = {
  email: "support@kyraitsolutions.com",
  careersEmail: "support@kyraitsolutions.com",
  phone: "+91 80770 47639",
  phoneHref: "tel:+918077047639",
  whatsappNumber: "918077047639",
  whatsappMessage: "Hi, I'd like to know more about Kyra CRM.",
  address: ["Noida Sector 62, Delhi NCR", "Uttar Pradesh, India"],
  /** What the Contact page map searches for. Put the full office address (building, street) here to pin the exact door. */
  mapQuery: "Sector 62, Noida, Uttar Pradesh 201309, India",
  responseTime: "Our team replies within 24 hours.",
};

export const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(contact.whatsappMessage)}`;

export const social = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/kyraitsolutions/", icon: "linkedin" },
  { label: "Instagram", href: "https://www.instagram.com/kyraitsolutions", icon: "instagram" },
  { label: "Facebook", href: "https://www.facebook.com/kyraitsolutions", icon: "facebook" },
  { label: "X", href: "https://x.com/kyraitsolutions", icon: "x" },
] as const;

export type NavItem = {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
  external?: boolean;
};

/** A product group: its label, a one-line description and icon (Product menu rail, All products page). */
export type NavGroup = { label: string; description?: string; icon?: LucideIcon; items: NavItem[] };

/** Every product page. The header's Product menu, the footer and the All products page are built from this list.
 *  Each /product/<slug> page's own text is in src/app/(site)/product/_content/<slug>.ts. */
export const productGroups: NavGroup[] = [
  {
    label: "Conversations",
    description: "Talk to customers on WhatsApp, Instagram, Facebook and your website, with AI and no-code bots doing the first reply.",
    icon: MessageCircle,
    items: [
      { title: "Unified Inbox", description: "WhatsApp, Instagram, Telegram & web chat in one inbox", href: "/product/unified-inbox", icon: Inbox, badge: "New" },
      { title: "AI WhatsApp Chatbot", description: "GPT-powered replies on WhatsApp, 24×7", href: "/product/ai-whatsapp-bot", icon: Brain },
      { title: "WhatsApp Chatbot", description: "No-code flows that automate WhatsApp chats", href: "/product/whatsapp-chatbot", icon: Bot },
      { title: "Website Chatbot", description: "Flow-based chatbot that captures leads", href: "/product/website-chatbot", icon: Workflow },
      { title: "AI Website Chatbot", description: "Answers from your own knowledge base", href: "/product/ai-chatbot", icon: Sparkles },
      { title: "Facebook Pages", description: "Reply to comments and see Page insights", href: "/product/facebook-pages", icon: MessagesSquare, badge: "New" },
    ],
  },
  {
    label: "Grow & sell",
    description: "Capture, track and convert leads, and reach customers with WhatsApp, email and Meta ad campaigns.",
    icon: TrendingUp,
    items: [
      { title: "Lead Centre", description: "Every lead, its stage and its history in one place", href: "/product/lead-centre", icon: Users },
      { title: "WhatsApp Marketing", description: "Broadcast campaigns, templates & opt-ins", href: "/product/whatsapp-marketing", icon: Megaphone },
      { title: "Email Marketing", description: "Campaigns, automations & deliverability", href: "/product/email-marketing", icon: Mail },
      { title: "WhatsApp Forms", description: "Collect details inside a WhatsApp chat", href: "/product/whatsapp-forms", icon: FileText },
      { title: "Meta Ads", description: "Create Facebook & Instagram ads, track spend", href: "/product/meta-ads", icon: Target, badge: "New" },
      // Careers & Hiring (/product/careers-hiring) is hidden for now; see hiddenProducts in src/app/(site)/product/_content/index.ts.
      { title: "AI Sales Agent", description: "Answers calls and qualifies leads", href: "/ai-sales-agent", icon: Mic, badge: "Soon" },
    ],
  },
];

/** The All products page: the "Products" button in the header links here, and so do the mobile menu and footer. */
export const allProductsLink = { title: "All products", href: "/product" };

export const freeTools: NavItem[] = [
  { title: "WhatsApp Link & QR", description: "Free wa.me link and QR code generator", href: "/product/whatsapp-link-qr", icon: Link2, badge: "Free" },
];

/** Free tools as a group, for the Product menu rail and the All products page. */
export const freeToolsGroup: NavGroup = { label: "Free tools", description: "Free for everyone, no sign-up needed.", icon: Wrench, items: freeTools };

export const resourceItems: NavItem[] = [
  { title: "All features", description: "Everything Kyra does, at a glance", href: "/#features", icon: LayoutGrid },
  { title: "API & webhooks", description: "Send leads to Kyra from any website", href: "https://api.v1.kyraitsolutions.com/api/docs", icon: Webhook, external: true },
  { title: "Trust & Security", description: "How we protect your data", href: "/trust-and-security", icon: BookOpen },
];

export const companyLinks = [
  { title: "About", href: "/about" },
  // Team page is hidden for now (the route 404s); add this link back with it.
  // { title: "Team", href: "/team" },
  { title: "Careers", href: "/careers" },
  { title: "Contact", href: "/contact-us" },
];

export const legalLinks = [
  { title: "Trust & Security", href: "/trust-and-security" },
  { title: "Privacy Policy", href: "/privacy-policy" },
  { title: "Terms of Service", href: "/terms" },
  { title: "Cookie Policy", href: "/cookies" },
  { title: "Refund & Cancellation", href: "/refund-policy" },
  { title: "Data Deletion", href: "/data-deletion" },
];

export const footerColumns = [
  { title: "Products", links: [allProductsLink, ...[...productGroups.flatMap((g) => g.items), ...freeTools].map(({ title, href }) => ({ title, href }))] },
  { title: "Company", links: [...companyLinks, { title: "Pricing", href: "/pricing" }] },
  { title: "Trust & Legal", links: legalLinks },
];

/** Contact form choices. */
export const services = [
  "WhatsApp Automation",
  "AI Chatbot",
  "CRM Software",
  "WhatsApp & Email Marketing",
  "Website",
  "Mobile Apps",
  "Other",
];
