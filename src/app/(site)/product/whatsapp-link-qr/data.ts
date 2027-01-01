/** /product/whatsapp-link-qr — free tool. Edit the text here. */
import { Check, Link2, QrCode } from "lucide-react";

export const data = {
  seo: {
    title: "Free WhatsApp Link & QR Code Generator",
    description: "Create a wa.me WhatsApp link and QR code for your business in seconds, with a pre-filled message. Free, no sign-up.",
  },
  hero: {
    eyebrow: "Free tool · No sign-up",
    title: "WhatsApp link & QR code generator",
    highlight: "QR code",
    description: "Create a WhatsApp chat link and QR code for your business in seconds. Put it on your website, ads, menus or visiting cards.",
    image: { src: "/images/banners/whatsapp-link-qr.webp", alt: "A QR code stand on a shop counter beside a phone that has opened a WhatsApp chat", width: 1200, height: 900 },
  },
  form: {
    title: "Create your WhatsApp link",
    phoneLabel: "WhatsApp number",
    phoneHint: "Choose the country and enter the number without the leading 0.",
    messageLabel: "Pre-filled message (optional)",
    messagePlaceholder: "Hi, I'd like to know more about your services.",
    button: "Generate link & QR",
  },
  preview: { business: "Your business", status: "Online", empty: "Your message preview appears here" },
  features: {
    heading: { title: "Everything you need", description: "Create, share and use your WhatsApp business link anywhere." },
    items: [
      { icon: Link2, title: "WhatsApp link", description: "A direct wa.me link that opens a chat with you." },
      { icon: QrCode, title: "QR code ready", description: "Download a high-resolution PNG for print and packaging." },
      { icon: Check, title: "Easy to share", description: "Add it to your website, ads, Instagram bio and email signature." },
    ],
  },
  cta: {
    title: "Want more than a WhatsApp link?",
    description: "Automate WhatsApp conversations, capture leads and manage customers with Kyra AI CRM.",
  },
};
