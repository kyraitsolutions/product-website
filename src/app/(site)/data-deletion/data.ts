/**
 * /data-deletion: user data deletion instructions. Give this URL to Meta as the
 * "User data deletion instructions URL" in the app's Basic settings.
 */
import type { LegalData } from "@/components/sections/legal-document";

export const data: LegalData = {
  title: "Data Deletion",
  description: "How to delete your Kyra account and data, disconnect Facebook, Instagram, WhatsApp or Google, and ask us to erase data about you.",
  lastUpdated: "16 December 2026",
  intro: [
    "You can ask Kyra IT Solutions Private Limited to delete your data at any time. This page explains how, for each kind of user. We complete every request within 30 days and confirm by email when it is done.",
  ],
  sections: [
    {
      id: "account-holders",
      title: "If you have a Kyra account",
      paragraphs: ["To delete your whole account and everything in it:"],
      bullets: [
        "Email support@kyraitsolutions.com from the email address on your account, with the subject \"Delete my account\". We will reply to confirm it is you.",
        "To delete only one business workspace, sign in at crm.kyraitsolutions.com, open Accounts and delete that workspace.",
        "We delete your account, contacts, leads, conversations, chatbots, files and connected-channel data within 30 days. Billing records are kept for 8 years because Indian tax law requires it.",
      ],
    },
    {
      id: "facebook-instagram",
      title: "If you connected Facebook or Instagram",
      paragraphs: ["To remove Kyra's access and the data it received from Facebook or Instagram:"],
      bullets: [
        "In the Kyra dashboard, open the Facebook or Instagram channel settings and choose Disconnect.",
        "Or, on Facebook, go to Settings & privacy, then Settings, then Business integrations. Select Kyra and click Remove.",
        "Then email support@kyraitsolutions.com with the subject \"Delete my Meta data\" and the Page or account name. We delete the messages, lead form entries and IDs we received from Meta for that account within 30 days.",
      ],
    },
    {
      id: "whatsapp",
      title: "If you connected WhatsApp Business",
      bullets: [
        "In the Kyra dashboard, open the WhatsApp channel settings and disconnect the number. You can also remove Kyra in Meta Business Suite under Business settings, then Integrations.",
        "Email support@kyraitsolutions.com with the subject \"Delete my WhatsApp data\" and the phone number. We delete stored messages, templates and contacts for that number within 30 days.",
      ],
    },
    {
      id: "google",
      title: "If you signed in with Google",
      bullets: [
        "Remove Kyra from your Google account at myaccount.google.com/permissions. This stops Kyra from receiving any more data from Google.",
        "To delete the name, email and photo we received, delete your Kyra account as described above, or email us.",
      ],
    },
    {
      id: "customers",
      title: "If you chatted with a business that uses Kyra",
      paragraphs: [
        "If you messaged a business on WhatsApp, Instagram, Facebook or a website chatbot powered by Kyra, that business controls your data. Please ask the business to delete it; they can do so from their Kyra dashboard.",
        "If you can't reach the business, email support@kyraitsolutions.com with the business name and the phone number or email you used. We will pass your request to the business and help make sure it is completed.",
      ],
    },
    {
      id: "what-happens",
      title: "What happens after you ask",
      bullets: [
        "We confirm we have your request within 72 hours.",
        "We may ask you to prove the data is yours, so nobody else can delete it.",
        "We delete the data from our live systems within 30 days. Copies in backups are overwritten within a further 30 days.",
        "We email you a confirmation with a reference number when the deletion is complete.",
      ],
    },
    {
      id: "contact",
      title: "Contact",
      paragraphs: ["Grievance Officer, Kyra IT Solutions Private Limited, Sector 62, Noida, Uttar Pradesh, India. Email: support@kyraitsolutions.com. Phone: +91 80770 47639."],
    },
  ],
};
