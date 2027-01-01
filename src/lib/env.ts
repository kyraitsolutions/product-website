/**
 * Public settings, read at build time. Set them in Vercel (or .env.local) — see .env.example.
 * Defaults are the live production values, so the site works without any env file.
 */
export const env = {
  /** The dashboard (crm-frontend). "Log in" and "Start free" go here. */
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "https://crm.kyraitsolutions.com",
  /** This website's own address, for canonical links, sitemap and social cards. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.kyraitsolutions.com",
  // The lead webhook and its token are server-only now (LEAD_WEBHOOK_URL / LEAD_WEBHOOK_TOKEN,
  // read by src/app/api/lead/route.ts), so they never reach the browser.
  /** Kyra chatbot loader. Point it at a local chat-script (http://localhost:3000/widget/chatbot-script.js) to test. */
  chatbotScriptUrl:
    process.env.NEXT_PUBLIC_CHATBOT_SCRIPT_URL ?? "https://chatbot.kyraitsolutions.com/widget/chatbot-script.js",
  /** Kyra API (no /api at the end). The careers page reads jobs here and the job form sends applications here. */
  apiUrl: (process.env.NEXT_PUBLIC_API_URL ?? "https://api.v1.kyraitsolutions.com").replace(/\/+$/, ""),
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "G-9ZL99B2QL2",
  clarityId: process.env.NEXT_PUBLIC_CLARITY_ID ?? "xftnwo02br",
};

export const appLinks = {
  login: `${env.appUrl}/login`,
  register: `${env.appUrl}/register`,
};
