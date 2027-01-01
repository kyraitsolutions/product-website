import { NextResponse, type NextRequest } from "next/server";

// Only crawlers that bring visitors or run ads may read the website: Google (Search, Ads), Microsoft
// (Bing, Microsoft Ads, which also serves DuckDuckGo), DuckDuckGo, ChatGPT search and ChatGPT's
// browsing (OpenAI ads), Perplexity (ads), Meta (link previews, catalog) and LinkedIn (link cards).
// Crawlers that only collect pages to train AI (GPTBot, ClaudeBot, CCBot, Bytespider, Meta's and
// Apple's AI crawlers, …), headless browsers, scraping libraries and every other bot get 403.
// robots.ts says the same for bots that read it.
// Keep the lists in step with crm-frontend/middleware.ts.

const AI_AND_SCRAPERS = new RegExp(
  [
    // AI training crawlers and AI assistants that bring no visitors or ads.
    "GPTBot", "ClaudeBot", "Claude-User", "Claude-SearchBot", "Claude-Web", "anthropic", "CCBot", "Bytespider", "TikTokSpider", "meta-externalagent", "meta-externalfetcher", "FacebookBot",
    "Amazonbot", "Applebot", "cohere", "Diffbot", "YouBot", "MistralAI", "DuckAssistBot", "AI2Bot", "omgili", "webzio",
    "ImagesiftBot", "PetalBot", "Timpibot", "PanguBot", "Kangaroo Bot", "iaskspider", "ChatGLM", "PhindBot", "Brightbot",
    "Firecrawl", "Crawl4AI", "Tavily", "Scrapy", "img2dataset", "Novellum", "bigsur\\.ai", "Google-CloudVertexBot",
    // Headless browsers and scraping libraries (browser agents, scripts).
    "HeadlessChrome", "PhantomJS", "Puppeteer", "Playwright", "Selenium", "python-requests", "python-urllib", "aiohttp",
    "httpx", "Go-http-client", "Java/", "libwww-perl", "Wget", "node-fetch", "undici",
  ].join("|"),
  "i",
);

const ANY_BOT = /bot|crawl|spider|slurp|scrape|fetch|preview/i;
const ALLOWED = new RegExp(
  [
    // Google: Search, Ads, Shopping, site tools.
    "Googlebot", "AdsBot-Google", "Mediapartners-Google", "Google-InspectionTool", "Storebot-Google", "Google-Site-Verification", "APIs-Google", "FeedFetcher-Google",
    // Microsoft: Bing, Microsoft Ads landing-page checks.
    "bingbot", "BingPreview", "msnbot", "adidxbot",
    "DuckDuckBot",
    // OpenAI: ChatGPT search results and pages ChatGPT opens for a user (not GPTBot, the training crawler).
    "OAI-SearchBot", "ChatGPT-User",
    // Perplexity answers and the pages it opens for a user.
    "PerplexityBot", "Perplexity-User",
    // Meta link previews and catalog, LinkedIn link cards.
    "facebookexternalhit", "facebookcatalog", "Facebot", "LinkedInBot",
    "Chrome-Lighthouse",
  ].join("|"),
  "i",
);

export function isBlockedAgent(userAgent: string | null) {
  if (!userAgent) return false;
  if (/Chrome-Lighthouse/i.test(userAgent)) return false; // PageSpeed Insights runs headless Chrome
  if (AI_AND_SCRAPERS.test(userAgent)) return true;
  return ANY_BOT.test(userAgent) && !ALLOWED.test(userAgent);
}

export function proxy(request: NextRequest) {
  if (isBlockedAgent(request.headers.get("user-agent"))) {
    return new NextResponse("Forbidden", { status: 403, headers: { "Content-Type": "text/plain", "X-Robots-Tag": "noindex, nofollow" } });
  }
  return NextResponse.next();
}

// Pages, images and files; the hashed build files and optimised images are skipped.
export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
