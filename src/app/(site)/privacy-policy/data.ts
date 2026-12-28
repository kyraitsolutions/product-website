/**
 * /privacy-policy: written to meet Google's OAuth verification, Meta App Review and India's
 * DPDP Act 2023. If the dashboard starts using a new Google scope or Meta permission, add it
 * to "Data from Google" or "Data from Meta" before submitting the app for review again.
 */
import type { LegalData } from "@/components/sections/legal-document";

export const data: LegalData = {
  title: "Privacy Policy",
  description:
    "How Kyra IT Solutions collects, uses, shares and protects personal data, including data received from Google and Meta (WhatsApp, Facebook and Instagram).",
  lastUpdated: "28 December 2026",
  intro: [
    'This Privacy Policy explains how Kyra IT Solutions Private Limited ("Kyra", "we", "us" or "our") handles personal data when you visit kyraitsolutions.com, use the Kyra CRM dashboard at crm.kyraitsolutions.com, use our chatbots, or contact us. Together these are our "Services".',
    "Kyra is a customer engagement platform. Businesses use it to manage leads, reply to customers on WhatsApp, Instagram, Facebook and website chat, run chatbots and send marketing messages.",
  ],
  introBullets: [
    "We do not sell personal data.",
    "We use data from Google and Meta only to provide the features you turn on, and never for advertising.",
    "You can ask us to delete your data at any time. See the Data Deletion page.",
  ],
  sections: [
    {
      id: "who-we-are",
      title: "Who we are",
      paragraphs: [
        "Kyra IT Solutions Private Limited is a company registered in India, with its office at Sector 62, Noida, Uttar Pradesh, India. You can reach us at support@kyraitsolutions.com or +91 80770 47639.",
        'For data about you as a Kyra account holder, we are the data fiduciary (controller). When a business uses Kyra to talk to its own customers, that business is the data fiduciary for its customers\' data and we process it on its behalf, as a data processor. If you are a customer of a business that uses Kyra, please contact that business first about your data.',
      ],
    },
    {
      id: "data-we-collect",
      title: "Data we collect",
      paragraphs: ["We collect only what we need to run the Services."],
      bullets: [
        "Account data: your name, email address, phone number, company name, password (stored as a one-way hash) and profile photo.",
        "Billing data: plan, invoices and payment status. Card and UPI details are handled by our payment partner Razorpay; we do not store full card numbers.",
        "Business content: contacts, leads, notes, messages, templates, chatbot flows, files and knowledge-base documents that you or your team add to Kyra.",
        "Conversation data: messages exchanged with your customers on connected channels, with names, phone numbers, profile names and any details they share in the chat.",
        "Website visitor data: when a visitor uses a Kyra chatbot, we store a random visitor ID in their browser, the chat messages and any details they enter, such as name, email or phone.",
        "Usage and device data: IP address, browser, device type, pages viewed and actions taken, used for security, troubleshooting and product improvement.",
        "Communications: emails, chats and calls with our support and sales teams.",
      ],
    },
    {
      id: "google-data",
      title: "Data from Google",
      paragraphs: [
        'If you choose "Sign in with Google", we receive your name, email address and profile picture from your Google account (the "profile" and "email" scopes). We use this only to create your Kyra account, sign you in and show your name and photo inside the dashboard.',
        "We do not read your Gmail, Google Drive, Calendar or Contacts. If we add a feature that needs more Google data, we will ask for your permission in the Google consent screen first and update this policy before the feature goes live.",
        "Kyra's use and transfer to any other app of information received from Google APIs will adhere to the Google API Services User Data Policy, including the Limited Use requirements.",
        "In line with the Limited Use requirements, we do not use Google user data for advertising, we do not sell it, we do not use it to train artificial intelligence or machine learning models, and our staff do not read it unless you ask us to for support, it is needed for security or to comply with law.",
        "You can remove Kyra's access at any time from your Google account at myaccount.google.com/permissions.",
      ],
    },
    {
      id: "meta-data",
      title: "Data from Meta (WhatsApp, Facebook and Instagram)",
      paragraphs: [
        "When you connect a WhatsApp Business account, Facebook Page or Instagram professional account to Kyra, you log in with Facebook and grant only the permissions the feature needs. Depending on the channels you connect, these are:",
      ],
      bullets: [
        "WhatsApp Business (business_management, whatsapp_business_management, whatsapp_business_messaging): your business account and phone number IDs, message templates, and messages sent and received on your WhatsApp Business number, so you can reply from the Kyra inbox and send approved templates.",
        "Facebook Pages (pages_show_list, pages_read_engagement, pages_manage_metadata): the list of Pages you manage and the ability to subscribe a Page to message and lead events, so those events reach Kyra.",
        "Page comments and insights (pages_read_user_content, read_insights): comments and posts by people on your connected Page, and Page performance statistics, shown to your team in Kyra so they can reply and view reports.",
        "Comment replies (pages_manage_engagement): replying to, hiding or deleting comments on your Page, only when someone on your team does so in Kyra.",
        "Lead Ads (leads_retrieval, pages_manage_ads): the answers people submit in your Facebook and Instagram lead forms, so each submission is saved as a lead in your Kyra account.",
        "Instagram (Instagram professional account linked to your Page): your account ID and direct messages, so you can reply from the Kyra inbox.",
      ],
    },
    {
      id: "meta-data-use",
      title: "How we use Meta data",
      paragraphs: [
        "We use data received from Meta only to provide the features you have connected: showing and sending messages, saving leads, showing and replying to comments on your Page, showing Page reports, and reporting on delivery and replies. We do not sell it, use it for advertising, share it with data brokers, or use it to build profiles of people across businesses.",
        "Each business's Meta data is kept separate and is visible only to that business's users in Kyra. You can disconnect a channel at any time from Settings in the dashboard, or remove Kyra from your Facebook Business Integrations settings. When you disconnect, we stop receiving new data, and you can ask us to delete what we already hold.",
      ],
    },
    {
      id: "how-we-use",
      title: "How we use personal data",
      bullets: [
        "To create and run your account and provide the features you use.",
        "To process payments and send invoices and service notices.",
        "To provide support and respond to your requests.",
        "To keep the Services secure, prevent fraud and abuse, and fix problems.",
        "To understand how the Services are used, in aggregate, and improve them.",
        "To send product updates and offers by email, if you have not opted out. Every marketing email has an unsubscribe link.",
        "To comply with law and respond to lawful requests from authorities.",
      ],
    },
    {
      id: "ai-features",
      title: "AI features",
      paragraphs: [
        "Some features, such as the AI chatbot, AI WhatsApp agent and lead summaries, send the relevant text (for example, a conversation or your knowledge-base documents) to an AI model provider to generate a reply or summary. We currently use OpenAI, Google Gemini and Groq.",
        "These providers process the text only to return the result to us, under terms that do not allow them to use it to train their models. We do not use your business content, or any data received from Google or Meta, to train AI models. AI features run only when you turn them on.",
      ],
    },
    {
      id: "sharing",
      title: "Who we share data with",
      paragraphs: ["We share personal data only with the service providers below, only as much as they need, and under written agreements that require them to protect it:"],
      table: {
        headers: ["Provider", "Purpose"],
        rows: [
          ["Amazon Web Services", "Hosting, file storage (S3) and email delivery (SES)"],
          ["Meta Platforms", "Sending and receiving WhatsApp, Facebook and Instagram messages you choose to connect"],
          ["Razorpay", "Payment processing"],
          ["OpenAI, Google (Gemini), Groq", "AI features, when you turn them on"],
          ["Google Analytics, Microsoft Clarity", "Website analytics on kyraitsolutions.com (see the Cookie Policy)"],
        ],
      },
    },
    {
      id: "legal-sharing",
      title: "Other disclosures",
      paragraphs: [
        "We may disclose data if required by law, court order or a government authority, to protect the rights and safety of our users or the public, or as part of a merger or sale of our business, in which case the buyer must honour this policy.",
      ],
    },
    {
      id: "retention",
      title: "How long we keep data",
      bullets: [
        "Account and business content: for as long as your account is active. After you close your account, we delete it within 30 days, except where the law requires us to keep it longer.",
        "Data from a disconnected Google or Meta connection: deleted within 30 days of your request.",
        "Billing records: kept for 8 years, as Indian tax law requires.",
        "Backups: overwritten within 30 days of deletion from the live system.",
        "Security logs: kept for up to 180 days.",
      ],
    },
    {
      id: "security",
      title: "How we protect data",
      paragraphs: [
        "Data is encrypted in transit (HTTPS/TLS) and at rest. Access inside Kyra is limited by role, and only staff who need data to do their job can reach production systems. Passwords are stored as one-way hashes. No system is perfectly secure; if we learn of a breach that affects your data, we will tell you and the authorities as the law requires.",
      ],
    },
    {
      id: "your-rights",
      title: "Your rights",
      paragraphs: ["Under India's Digital Personal Data Protection Act, 2023 and other laws that apply to you, you can:"],
      bullets: [
        "Ask for a summary of the personal data we hold about you and how we use it.",
        "Ask us to correct, complete or update it.",
        "Ask us to delete it, and withdraw any consent you have given.",
        "Nominate another person to exercise these rights on your behalf.",
        "Complain to our Grievance Officer, and then to the Data Protection Board of India.",
      ],
    },
    {
      id: "exercise-rights",
      title: "How to make a request",
      paragraphs: [
        "Email support@kyraitsolutions.com from the email address on your account, or follow the steps on our Data Deletion page. We will confirm your request within 72 hours and complete it within 30 days.",
      ],
    },
    {
      id: "children",
      title: "Children",
      paragraphs: ["Kyra is a business tool and is not meant for anyone under 18. We do not knowingly collect data from children. If you think a child has given us data, contact us and we will delete it."],
    },
    {
      id: "transfers",
      title: "Where data is stored",
      paragraphs: [
        "Data is stored on servers operated by our hosting providers. Some providers, such as Meta and AI model providers, may process data outside India. When they do, we rely on their contractual commitments to protect it to the standard of this policy and Indian law.",
      ],
    },
    {
      id: "cookies",
      title: "Cookies",
      paragraphs: ["We use cookies and similar technologies on our website and dashboard. Details and your choices are in our Cookie Policy at kyraitsolutions.com/cookies."],
    },
    {
      id: "grievance-officer",
      title: "Grievance Officer",
      paragraphs: [
        "Under the Information Technology Act, 2000 and the DPDP Act, 2023, you can contact our Grievance Officer about any concern with how we handle your data:",
        "Grievance Officer, Kyra IT Solutions Private Limited, Sector 62, Noida, Uttar Pradesh, India. Email: support@kyraitsolutions.com. Phone: +91 80770 47639. We acknowledge complaints within 24 hours and resolve them within 15 days.",
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      paragraphs: ["If we make a material change, we will update the date at the top and tell account holders by email or in the dashboard before it takes effect."],
    },
  ],
};
