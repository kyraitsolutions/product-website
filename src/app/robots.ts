import type { MetadataRoute } from "next";

import { env } from "@/lib/env";

/** Google (Search, Ads, Shopping) and Meta (link previews, catalog) may crawl; LinkedIn for job post cards. */
const ALLOWED_CRAWLERS = [
  "Googlebot",
  "Googlebot-Image",
  "Googlebot-Video",
  "Googlebot-News",
  "Google-InspectionTool",
  "Storebot-Google",
  "AdsBot-Google",
  "AdsBot-Google-Mobile",
  "Mediapartners-Google",
  "facebookexternalhit",
  "facebookcatalog",
  "LinkedInBot",
];

export default function robots(): MetadataRoute.Robots {
  // Every other crawler, AI crawlers included (GPTBot, ClaudeBot, PerplexityBot, CCBot,
  // Google-Extended, Applebot-Extended, meta-externalagent, …), falls under "*" and is refused.
  // src/proxy.ts also answers them 403. /thank-you keeps its own noindex tag (not a Disallow,
  // or Google could never read that tag).
  return {
    rules: [
      { userAgent: ALLOWED_CRAWLERS, allow: "/" },
      { userAgent: "*", disallow: "/" },
    ],
    sitemap: `${env.siteUrl}/sitemap.xml`,
    host: env.siteUrl,
  };
}
