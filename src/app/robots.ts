import type { MetadataRoute } from "next";

import { env } from "@/lib/env";

export default function robots(): MetadataRoute.Robots {
  // /thank-you is kept out of search with its own noindex tag, not here: a Disallow would stop
  // crawlers from ever reading that tag.
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${env.siteUrl}/sitemap.xml`, host: env.siteUrl };
}
