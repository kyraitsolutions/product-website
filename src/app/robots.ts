import type { MetadataRoute } from "next";

import { env } from "@/lib/env";

/** Crawlers that bring visitors or run ads (kept in step with src/proxy.ts). */
const ALLOWED_CRAWLERS = [
  // Google: Search, Images, Video, News, Shopping, Ads.
  "Googlebot",
  "Googlebot-Image",
  "Googlebot-Video",
  "Googlebot-News",
  "Google-InspectionTool",
  "Storebot-Google",
  "AdsBot-Google",
  "AdsBot-Google-Mobile",
  "Mediapartners-Google",
  // Microsoft: Bing (also behind DuckDuckGo, Yahoo, Ecosia) and Microsoft Ads.
  "bingbot",
  "msnbot",
  "adidxbot",
  "DuckDuckBot",
  // ChatGPT search and ChatGPT opening a page for a user (GPTBot, the training crawler, stays out).
  "OAI-SearchBot",
  "ChatGPT-User",
  // Perplexity answers and pages it opens for a user.
  "PerplexityBot",
  "Perplexity-User",
  // Meta link previews and catalog, LinkedIn link cards.
  "facebookexternalhit",
  "facebookcatalog",
  "LinkedInBot",
];

export default function robots(): MetadataRoute.Robots {
  // Every other crawler falls under "*" and is refused, AI training crawlers included (GPTBot,
  // ClaudeBot, CCBot, Google-Extended, Applebot-Extended, meta-externalagent, Bytespider, …).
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
