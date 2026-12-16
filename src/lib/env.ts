/**
 * Public settings, read at build time. Set them in Vercel (or .env.local) — see .env.example.
 * Defaults are the live production values, so the site works without any env file.
 */
export const env = {
  /** The dashboard (crm-frontend). "Log in" and "Start free" go here. */
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "https://crm.kyraitsolutions.com",
  /** This website's own address, for canonical links, sitemap and social cards. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://kyraitsolutions.com",
  /** Kyra webhook that turns the contact form into a lead in Kyra's own CRM. */
  leadWebhookUrl:
    process.env.NEXT_PUBLIC_LEAD_WEBHOOK_URL ??
    "https://api.v1.kyraitsolutions.com/api/webhook/6a7c854242116e6531df0bcb/lead",
  /** Webhook token. It is sent from the browser, so it only allows creating leads. */
  leadWebhookToken: process.env.NEXT_PUBLIC_LEAD_WEBHOOK_TOKEN ?? "",
  /** Kyra chatbot loader. Point it at a local chat-script (http://localhost:3000/widget/chatbot-script.js) to test. */
  chatbotScriptUrl:
    process.env.NEXT_PUBLIC_CHATBOT_SCRIPT_URL ?? "https://chatbot.kyraitsolutions.com/widget/chatbot-script.js",
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "G-9ZL99B2QL2",
  clarityId: process.env.NEXT_PUBLIC_CLARITY_ID ?? "xftnwo02br",
};

export const appLinks = {
  login: `${env.appUrl}/login`,
  register: `${env.appUrl}/register`,
};
