/** /terms: Terms of Service for the website and the Kyra CRM dashboard. */
import type { LegalData } from "@/components/sections/legal-document";

export const data: LegalData = {
  title: "Terms of Service",
  description: "The terms that apply when you use Kyra CRM, its chatbots and the kyraitsolutions.com website.",
  lastUpdated: "16 December 2026",
  intro: [
    'These Terms of Service ("Terms") are an agreement between you and Kyra IT Solutions Private Limited ("Kyra", "we", "us"), a company registered in India with its office at Sector 62, Noida, Uttar Pradesh. They apply to the kyraitsolutions.com website, the Kyra CRM dashboard and all related services (the "Services").',
    "By creating an account or using the Services, you accept these Terms. If you sign up for a business, you confirm you are allowed to accept them on its behalf.",
  ],
  sections: [
    {
      id: "accounts",
      title: "Your account",
      bullets: [
        "You must be at least 18 and give accurate information when you sign up.",
        "Keep your password safe. You are responsible for what happens under your account and your team members' accounts.",
        "Tell us straight away at support@kyraitsolutions.com if you think your account has been misused.",
      ],
    },
    {
      id: "the-service",
      title: "The Services",
      paragraphs: [
        "Kyra lets you manage leads and contacts, reply to customers on connected channels, build chatbots, use AI features and send campaigns. Features depend on your plan, as described on our pricing page. We may improve or change features over time; if we remove a major paid feature, we will give you notice.",
      ],
    },
    {
      id: "your-data",
      title: "Your data",
      paragraphs: [
        "You own the data you and your customers put into Kyra. You give us permission to store and process it only to provide the Services to you, as described in our Privacy Policy. You can export your data while your account is active.",
        "You are responsible for having a lawful basis, and any consent needed, to collect and message the people whose data you add to Kyra, including opt-in consent before sending WhatsApp marketing messages.",
      ],
    },
    {
      id: "third-party-platforms",
      title: "WhatsApp, Meta and other platforms",
      paragraphs: [
        "When you connect WhatsApp, Facebook, Instagram or another third-party platform, your use of that platform is also governed by its own terms, including the WhatsApp Business Terms of Service, WhatsApp Business Messaging Policy, WhatsApp Commerce Policy and Meta Platform Terms. You agree to follow them.",
        "Those platforms can approve, limit or reject your account, phone number or message templates at their own discretion, and they set their own conversation charges. Kyra is not responsible for their decisions, outages or price changes.",
      ],
    },
    {
      id: "acceptable-use",
      title: "Acceptable use",
      paragraphs: ["You must not use Kyra to:"],
      bullets: [
        "Send spam or messages to people who have not agreed to hear from you.",
        "Send anything illegal, fraudulent, misleading, hateful, harassing, sexually explicit, or that infringes someone else's rights.",
        "Promote products or services that WhatsApp or Meta policies prohibit, such as weapons, drugs, gambling or adult content.",
        "Collect sensitive data such as card numbers, passwords or government ID numbers through chats or forms without the safeguards the law requires.",
        "Impersonate a person or business, or hide who you are.",
        "Break, overload, probe or reverse-engineer the Services, or get around usage limits.",
      ],
    },
    {
      id: "enforcement",
      title: "Suspension",
      paragraphs: [
        "If you break these Terms or a platform policy, or your account puts other users or the Services at risk, we may suspend or limit your account. Where we can, we will tell you why and give you a chance to fix the problem first.",
      ],
    },
    {
      id: "billing",
      title: "Plans, billing and taxes",
      bullets: [
        "Paid plans are billed in advance, monthly or yearly, in Indian rupees, through Razorpay. Prices exclude GST, which is added to your invoice.",
        "Plans renew automatically until you cancel. You can cancel any time by emailing us; the cancellation takes effect at the end of the current billing period.",
        "WhatsApp conversation charges, email credits and other usage charges are billed separately, as shown in the dashboard.",
        "Refunds are covered by our Refund & Cancellation Policy.",
        "If a payment fails, we may pause paid features until it is settled.",
      ],
    },
    {
      id: "ip",
      title: "Our intellectual property",
      paragraphs: [
        "The Services, including the software, design, logo and the Kyra name, belong to Kyra IT Solutions Private Limited. We give you a limited, non-transferable right to use the Services during your subscription. If you send us feedback, we may use it without any obligation to you.",
      ],
    },
    {
      id: "availability",
      title: "Availability and support",
      paragraphs: [
        "We work to keep the Services available around the clock, but there may be planned maintenance or outages beyond our control. Support is available by email, chat and WhatsApp on working days.",
      ],
    },
    {
      id: "warranty",
      title: "Disclaimer",
      paragraphs: [
        'The Services are provided "as is". AI-generated replies and summaries can be wrong, so please check important information before relying on it. To the extent the law allows, we do not give warranties beyond those in these Terms.',
      ],
    },
    {
      id: "liability",
      title: "Limitation of liability",
      paragraphs: [
        "To the extent the law allows, Kyra is not liable for indirect or consequential losses, such as lost profits, revenue or data. Our total liability for any claim is limited to the amount you paid us in the 12 months before the claim.",
      ],
    },
    {
      id: "indemnity",
      title: "Indemnity",
      paragraphs: [
        "If someone makes a claim against Kyra because of content you sent, data you collected or your breach of these Terms or a platform policy, you agree to cover the reasonable costs of that claim.",
      ],
    },
    {
      id: "termination",
      title: "Closing your account",
      paragraphs: [
        "You can close your account at any time. We may end these Terms with 30 days' notice, or straight away for a serious breach. After closure, you have 30 days to export your data, after which we delete it as described in our Privacy Policy.",
      ],
    },
    {
      id: "law",
      title: "Governing law and disputes",
      paragraphs: [
        "These Terms are governed by the laws of India. We will first try to settle any dispute by talking to you. If that fails, the courts at Gautam Buddh Nagar (Noida), Uttar Pradesh, will have exclusive jurisdiction.",
      ],
    },
    {
      id: "changes",
      title: "Changes to these Terms",
      paragraphs: [
        "We may update these Terms. For material changes, we will tell account holders by email or in the dashboard at least 15 days before they take effect. Continuing to use the Services after that means you accept the new Terms.",
      ],
    },
    {
      id: "contact",
      title: "Contact",
      paragraphs: ["Kyra IT Solutions Private Limited, Sector 62, Noida, Uttar Pradesh, India. Email: support@kyraitsolutions.com. Phone: +91 80770 47639."],
    },
  ],
};
