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
  return paths.map((p) => ({
    url: `${env.siteUrl}${p === "/" ? "" : p}`,
    changeFrequency: p === "/" || p.startsWith("/product") ? "weekly" : "monthly",
    priority: p === "/" ? 1 : p.startsWith("/product") || p === "/pricing" ? 0.8 : 0.5,
  }));
}
