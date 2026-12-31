/** /product/lead-centre — edit the text here. Images: public/images/products/lead-centre/ */
import { Brain, Filter, History, Inbox, Kanban, Sparkles, UserPlus } from "lucide-react";

import { productImage, type ProductData } from "../_components/types";

const img = (name: string, alt: string) => productImage("lead-centre", name, alt);

export const data: ProductData = {
  seo: {
    title: "Lead Management Software: Kyra Lead Centre",
    description: "Every lead from chatbots, WhatsApp, Meta ads, forms and webhooks in one list, with stages, history and AI summaries.",
  },
  hero: {
    badge: "Manage, track & organise",
    title: "Every lead, its stage and its story in one place",
    highlight: "in one place",
    description:
      "Leads from your chatbots, WhatsApp, Instagram, Facebook lead ads, forms and website arrive in one Lead Centre, ready for your team to follow up.",
    points: ["Leads from every channel", "Stages, owners & timeline", "AI summary on demand"],
    image: img("hero", "Kyra Lead Centre listing leads with source, stage and owner"),
  },
  benefits: {
    heading: { title: "Why teams run their pipeline in Kyra", highlight: "pipeline" },
    items: [
      { icon: Inbox, title: "Nothing slips through", description: "Every channel feeds the same list, so no lead is stuck in a spreadsheet." },
      { icon: Brain, title: "Context before the call", description: "AI summarises the conversation: need, budget, timeline and next step." },
      { icon: Kanban, title: "Clear next steps", description: "Stages, owners and follow-ups show who does what, and when." },
    ],
  },
  steps: {
    heading: { eyebrow: "How it works", title: "From first message to closed deal" },
    items: [
      { icon: UserPlus, title: "Leads arrive automatically", description: "Every enquiry lands in one list, whatever the channel: website chatbots, WhatsApp, Instagram, Meta lead ads, lead forms and webhooks. Each lead shows where it came from: the city, the device, the page the form was sent from, the ad or campaign that brought them and how many times they visited, so you know which channels bring real business.", points: ["Chatbots, WhatsApp, Instagram, Meta ads, forms", "City, device, page and campaign on every lead", "No copy-paste or spreadsheets"], image: img("step-1", "Where a lead came from in Kyra: Pune, an iPhone, the contact page and a Google Ads campaign") },
      { icon: Filter, title: "Sort and assign", description: "Filter leads by source, stage, date or owner and save the views your team uses most. Tag leads (hot, site visit, 3BHK…) right under their name. Assign leads to the right person in a click, so every enquiry has an owner and nothing slips through the cracks.", points: ["Filter by source, stage, date or owner", "Assign leads to teammates in a click", "Follow-up reminders so no lead goes cold"], image: img("step-2", "Filtering and assigning leads in Kyra") },
      { icon: Sparkles, title: "Understand each lead", description: "Open a lead to see everything in one place: contact details, the full conversation, a timeline of every touchpoint and an AI summary of what the customer wants. Your team gets context in seconds before they call.", points: ["Full chat history on the lead", "Timeline of every touchpoint", "AI summary of the customer’s needs"], image: img("step-3", "Lead details with timeline and AI summary") },
      { icon: History, title: "Move it forward", description: "Update the stage as the deal progresses, add notes and schedule follow-ups. Everyone on the team sees the same up-to-date picture, from new enquiry to won customer.", points: ["Custom stages from New to Won", "Notes and follow-ups on every lead", "The whole team stays in sync"], image: img("step-4", "Updating a lead's stage in Kyra") },
    ],
  },
  capabilities: {
    heading: { title: "Lead management essentials" },
    items: ["Leads from every channel", "City, device & campaign on every lead", "Lead channel & location reports", "Tags under the lead name", "Stages & pipeline", "Owner assignment", "Lead timeline", "AI lead summary", "Filters & search", "CSV import with field mapping", "Export to CSV & PDF", "Role-based access"],
  },
  faq: [
    { question: "Where do leads in Kyra come from?", answer: "From your website chatbots, WhatsApp, Instagram, Meta lead ads, lead forms and webhooks. Each lead records its source." },
    { question: "Can I assign leads to my sales team?", answer: "Yes. Assign any lead to a teammate in a click and filter the list by owner to see each person’s pipeline." },
    { question: "Can I see the conversation that created a lead?", answer: "Yes. Open the lead to see the full chat, a timeline of every touchpoint and an AI summary of what the customer wants." },
    { question: "Can I set follow-up reminders?", answer: "Yes. Add follow-ups with a date and time to any lead so your team knows who to contact next." },
  ],
  cta: { title: "Bring all your leads together", description: "Set up your Lead Centre in minutes. It's free to start." },
};
