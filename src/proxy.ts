import { NextResponse, type NextRequest } from "next/server";

// Only Google (Search, Ads) and Meta (link previews, catalog) may crawl the website; LinkedIn's link
// preview is let in so shared job posts show their card. AI crawlers, headless browsers, scraping
// libraries and every other bot get 403. robots.ts says the same for bots that read it.
// Keep the lists in step with crm-frontend/middleware.ts.

const AI_AND_SCRAPERS = new RegExp(
  [
    "GPTBot", "ChatGPT", "OAI-SearchBot", "OpenAI", "ClaudeBot", "Claude-User", "Claude-SearchBot", "Claude-Web", "anthropic",
    "Perplexity", "CCBot", "Bytespider", "TikTokSpider", "meta-externalagent", "meta-externalfetcher", "FacebookBot",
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
const ALLOWED = /Googlebot|AdsBot-Google|Mediapartners-Google|Google-InspectionTool|Storebot-Google|Google-Site-Verification|APIs-Google|FeedFetcher-Google|GoogleOther|facebookexternalhit|facebookcatalog|Facebot|LinkedInBot|Chrome-Lighthouse/i;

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
