/** /product/whatsapp-forms — edit the text here. Images: public/images/products/whatsapp-forms/ */
import { ClipboardList, Database, FileText, MessageCircle, Share2, Smartphone } from "lucide-react";

import { productImage, type ProductData } from "../_components/types";

const img = (name: string, alt: string) => productImage("whatsapp-forms", name, alt);

export const data: ProductData = {
  seo: {
    title: "WhatsApp Forms & Lead Forms",
    description: "Collect names, emails, phone numbers, locations and files inside a WhatsApp chat or with a shareable lead form. Answers are saved straight to your CRM.",
  },
  hero: {
    badge: "Collect data via WhatsApp",
    title: "Forms people actually finish, right inside WhatsApp",
    highlight: "inside WhatsApp",
    description:
      "Ask one question at a time in a WhatsApp chat, or share a simple lead form link. Every answer is checked and saved to the right contact.",
    points: ["Email & phone validated as they type", "Location, address & file uploads", "Answers saved to the lead"],
    image: img("hero", "A WhatsApp chat collecting a customer's details step by step"),
  },
  benefits: {
    heading: { title: "Why collect data with Kyra", highlight: "with Kyra" },
    items: [
      { icon: Smartphone, title: "Made for phones", description: "There's no page to load. Customers answer right in WhatsApp." },
      { icon: ClipboardList, title: "Higher completion", description: "One question at a time feels like a chat, not paperwork." },
      { icon: Database, title: "Straight to your CRM", description: "No exports or spreadsheets. Answers land on the lead." },
    ],
  },
  steps: {
    heading: { eyebrow: "How it works", title: "Collect what you need in three steps" },
    items: [
      { icon: FileText, title: "Add your questions", description: "Use question steps for text, email, phone, location, address or files.", image: img("step-1", "Question steps in the Kyra chatflow builder") },
      { icon: Share2, title: "Share it", description: "Start the form from a keyword, a WhatsApp link, a QR code, or share a lead form link anywhere.", image: img("step-2", "Sharing a WhatsApp form link and QR code") },
      { icon: MessageCircle, title: "Review the answers", description: "See every response on the lead, ready for your team.", image: img("step-3", "Collected form answers on a lead in Kyra") },
    ],
  },
  capabilities: {
    heading: { title: "Question types" },
    items: ["Text", "Email (validated)", "Phone (validated)", "Location", "Address", "Files & photos"],
  },
  cta: { title: "Turn chats into complete lead details", description: "Build your first WhatsApp form in minutes." },
};
