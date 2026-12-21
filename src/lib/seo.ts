import type { Metadata } from "next";

import { brand } from "@/data/site";

/**
 * Metadata for one page: its own canonical URL, Open Graph and Twitter card.
 * Without this, a page shared on WhatsApp or LinkedIn would show the home page's title.
 * `title` is the short page title; the layout adds " | Kyra" in the browser tab.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle,
}: {
  title: string;
  description?: string;
  path: string;
  /** Use the title as-is, without " | Kyra" (the home page). */
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${brand.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: brand.company,
      locale: "en_IN",
      url: path,
      title: fullTitle,
      description,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: ["/opengraph-image"] },
  };
}

/** schema.org BreadcrumbList for a page, e.g. Home › Products › Lead Centre. */
export function breadcrumbLd(siteUrl: string, trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: `${siteUrl}${t.path === "/" ? "" : t.path}` })),
  };
}

/** schema.org FAQPage, so questions can show as rich results in Google. */
export function faqLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((q) => ({ "@type": "Question", name: q.question, acceptedAnswer: { "@type": "Answer", text: q.answer } })),
  };
}

/** schema.org JobPosting, so open roles can appear in Google's job search. */
export function jobPostingLd(
  siteUrl: string,
  org: { name: string; legalName: string; logo: string },
  job: { id: string; title: string; overview: string; responsibilities: string[]; requirements: string[]; type: string; location: string; postedAt?: string | null; closesAt?: string | null },
) {
  const remote = /remote/i.test(job.location);
  const employment: Record<string, string> = { "Full Time": "FULL_TIME", "Part Time": "PART_TIME", Internship: "INTERN", Contract: "CONTRACTOR", Freelance: "CONTRACTOR" };
  const list = (title: string, items: string[]) => (items.length ? `<p><strong>${title}</strong></p><ul>${items.map((i) => `<li>${i.replace(/</g, "&lt;")}</li>`).join("")}</ul>` : "");
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: `<p>${job.overview.replace(/</g, "&lt;")}</p>${list("Responsibilities", job.responsibilities)}${list("Requirements", job.requirements)}`,
    datePosted: (job.postedAt ?? new Date().toISOString()).slice(0, 10),
    ...(job.closesAt ? { validThrough: job.closesAt } : {}),
    employmentType: employment[job.type] ?? "OTHER",
    hiringOrganization: { "@type": "Organization", name: org.legalName, sameAs: siteUrl, logo: org.logo },
    ...(remote
      ? { jobLocationType: "TELECOMMUTE", applicantLocationRequirements: { "@type": "Country", name: "India" } }
      : { jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: job.location, addressCountry: "IN" } } }),
    directApply: true,
    url: `${siteUrl}/careers/${job.id}`,
  };
}