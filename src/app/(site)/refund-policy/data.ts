/** /refund-policy: refunds, cancellations and service delivery (needed by payment gateways). */
import type { LegalData } from "@/components/sections/legal-document";

export const data: LegalData = {
  title: "Refund & Cancellation Policy",
  description: "How cancellations, refunds and service delivery work for Kyra CRM subscriptions and usage charges.",
  lastUpdated: "16 December 2026",
  intro: [
    "This policy applies to payments made to Kyra IT Solutions Private Limited for Kyra CRM plans and add-ons. You can try Kyra on the free plan before you pay, so you know what you are buying.",
  ],
  sections: [
    {
      id: "delivery",
      title: "Service delivery",
      paragraphs: [
        "Kyra is online software. Nothing is shipped. Your paid plan is active in your account as soon as the payment succeeds, and we email you a GST invoice. If a paid feature is not active within 2 hours of payment, contact us and we will fix it or refund you in full.",
      ],
    },
    {
      id: "cancellation",
      title: "Cancelling a plan",
      bullets: [
        "You can cancel at any time by emailing support@kyraitsolutions.com from your account email, or from the billing page in the dashboard where available.",
        "Cancellation stops the next renewal. You keep paid features until the end of the period you have paid for, and then move to the free plan.",
        "Your data is not deleted when you cancel. To delete it, see our Data Deletion page.",
      ],
    },
    {
      id: "refunds",
      title: "Refunds",
      bullets: [
        "First payment: if Kyra doesn't work for you, ask for a refund within 7 days of your first paid subscription payment and we will refund it in full.",
        "Renewals and later payments are not refundable, and we do not give refunds for part of a month or year.",
        "Duplicate or wrong charges are always refunded in full.",
        "If we end your service for reasons that are not your fault, we refund the unused part of your plan.",
      ],
    },
    {
      id: "usage-charges",
      title: "Usage charges and credits",
      paragraphs: [
        "WhatsApp conversation charges are set by Meta and passed on to you, so they cannot be refunded once a message is sent. Unused prepaid credits for WhatsApp or email can be refunded within 30 days of purchase if you have not used any of them.",
      ],
    },
    {
      id: "how-to-ask",
      title: "How to ask for a refund",
      paragraphs: [
        "Email support@kyraitsolutions.com from your account email with your invoice number and the reason. We reply within 2 working days. Approved refunds go back to the original payment method within 5 to 7 working days, depending on your bank.",
      ],
    },
    {
      id: "contact",
      title: "Contact",
      paragraphs: ["Kyra IT Solutions Private Limited, Sector 62, Noida, Uttar Pradesh, India. Email: support@kyraitsolutions.com. Phone: +91 80770 47639."],
    },
  ],
};
