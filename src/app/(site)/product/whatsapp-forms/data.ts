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
      { icon: FileText, title: "Add your questions", description: "Ask for details one question at a time, right inside WhatsApp. Use question steps for names, emails, phone numbers, dates and choices; each answer is checked and saved to the right field on the contact.", points: ["Text, email, phone, date and choice questions", "Answers validated as they arrive", "Each answer saved to a contact field"], image: img("step-1", "Question steps in the Kyra chatflow builder") },
      { icon: Share2, title: "Share it", description: "Start the WhatsApp form from a chatflow, or share a lead form anywhere: copy its link into ads, emails and social posts, or embed it on your website with one line of code.", points: ["Copy a shareable form link", "Embed on any website", "Use the same form in ads and emails"], image: img("step-2", "Sharing a lead form link and embed code") },
      { icon: MessageCircle, title: "Review the answers", description: "Every response appears on the lead with each answer in its own labelled field, ready for your team to call back. No exports, no spreadsheets, no retyping.", points: ["Answers as labelled fields on the lead", "Source and time of every submission", "Ready for follow-up straight away"], image: img("step-3", "Collected form answers on a lead in Kyra") },
    ],
  },
  capabilities: {
    heading: { title: "Question types" },
    items: ["Text", "Email (validated)", "Phone (validated)", "Location", "Address", "Files & photos"],
  },
  faq: [
    { question: "What is a WhatsApp form?", answer: "A WhatsApp form asks customers for their details one question at a time inside a WhatsApp chat, instead of sending them to a web page." },
    { question: "What kind of questions can I ask?", answer: "Text, email, phone number, date and choice questions, among others. Answers are checked as they arrive." },
    { question: "Where are the answers saved?", answer: "On the contact and lead in Kyra, each in its own labelled field, ready for your team." },
    { question: "Can I share a form outside WhatsApp?", answer: "Yes. Copy a lead form link to share anywhere, or embed the form on your website." },
  ],
  cta: { title: "Turn chats into complete lead details", description: "Build your first WhatsApp form in minutes." },
};
