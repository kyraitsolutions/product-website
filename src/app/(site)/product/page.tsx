import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { CtaBanner } from "@/components/sections/cta-banner";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SectionHeading } from "@/components/sections/section-heading";
import { JsonLd } from "@/components/seo/json-ld";
import { freeToolsGroup, productGroups, type NavItem } from "@/data/site";
import { env } from "@/lib/env";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { ProductsHeroArt, RingsBackdrop } from "./_components/products-hero-art";
import { productsData as d } from "./data";

export const metadata: Metadata = pageMetadata({ title: d.seo.title, description: d.seo.description, path: "/product" });

const groups = [...productGroups, freeToolsGroup].map((g) => ({ id: slugify(g.label), label: g.label, description: g.description, items: g.items }));

function slugify(text: string) {
  return text.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default function ProductsPage() {
  const all = groups.flatMap((g) => g.items);
  const ld = [
    breadcrumbLd(env.siteUrl, [
      { name: "Home", path: "/" },
      { name: "Products", path: "/product" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Kyra products",
      itemListElement: all.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.title, url: `${env.siteUrl}${p.href}` })),
    },
  ];

  return (
    <>
      <JsonLd data={ld} />
      <PageHero {...d.hero} className="pb-8 sm:pb-10" backdrop={<RingsBackdrop />} aside={<ProductsHeroArt audiences={d.audiences} />}>
        {/* Jump links to each group: plain anchors, so they work without JavaScript. */}
        <nav aria-label="Product groups" className="flex flex-wrap gap-2">
          {groups.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              className="inline-flex h-9 items-center gap-2 rounded-full border border-ky-border bg-ky-bg-surface px-4 text-sm font-medium text-ky-text transition-colors hover:border-ky-primary-subtle-border hover:text-ky-primary-text"
            >
              {g.label}
              <span className="rounded-full bg-ky-bg-surface-sunken px-1.5 text-xs text-ky-text-secondary">{g.items.length}</span>
            </a>
          ))}
        </nav>
      </PageHero>

      {groups.map((g, i) => (
        <Section key={g.id} id={g.id} tone={i % 2 ? "plain" : "muted"} className="scroll-mt-24">
          <SectionHeading title={g.label} description={g.description} align="left" />
          <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {g.items.map((item) => (
              <StaggerItem key={item.href}>
                <ProductCard item={item} />
              </StaggerItem>
            ))}
          </Stagger>
        </Section>
      ))}

      <CtaBanner {...d.cta} />
    </>
  );
}

function ProductCard({ item: { icon: Icon, title, description, href, badge } }: { item: NavItem }) {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col rounded-ky-xl border border-ky-border bg-ky-bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ky-primary-subtle-border hover:shadow-ky-md"
    >
      <span className="flex size-11 items-center justify-center rounded-ky-md bg-ky-primary-subtle text-ky-primary-text">
        <Icon className="size-5" aria-hidden />
      </span>
      <span className="mt-5 flex items-center gap-2 font-ky-heading font-semibold text-ky-text">
        {title}
        {badge && <span className="rounded-full bg-ky-primary-subtle px-1.5 text-[10px] uppercase text-ky-primary-text">{badge}</span>}
      </span>
      <span className="mt-2 flex-1 text-sm leading-6 text-ky-text-secondary">{description}</span>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ky-primary-text">
        Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
      </span>
    </Link>
  );
}
