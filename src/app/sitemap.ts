import type { MetadataRoute } from "next";

import { freeTools, legalLinks, productGroups } from "@/data/site";
import { env } from "@/lib/env";
import { jobs } from "./careers/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/pricing",
    "/about",
    "/contact",
    "/team",
    "/careers",
    ...productGroups.flatMap((g) => g.items.map((i) => i.href)),
    ...freeTools.map((t) => t.href),
    ...legalLinks.map((l) => l.href),
    ...jobs.map((j) => `/careers/${j.id}`),
  ];
  // The site is rebuilt whenever content changes, so the build time is the last-modified date.
  const lastModified = new Date();
  return paths.map((p) => ({
    url: `${env.siteUrl}${p === "/" ? "" : p}`,
    lastModified,
    changeFrequency: p === "/" || p.startsWith("/product") ? "weekly" : "monthly",
    priority: p === "/" ? 1 : p.startsWith("/product") || p === "/pricing" ? 0.8 : 0.5,
  }));
}
