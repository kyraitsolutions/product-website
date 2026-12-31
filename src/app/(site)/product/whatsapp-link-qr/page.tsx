import type { Metadata } from "next";

import { CtaBanner } from "@/components/sections/cta-banner";
import { HeroImage } from "@/components/sections/hero-image";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SectionHeading } from "@/components/sections/section-heading";
import { pageMetadata } from "@/lib/seo";
import { LinkGenerator } from "./_components/link-generator";
import { data } from "./data";

export const metadata: Metadata = pageMetadata({ title: data.seo.title, description: data.seo.description, path: "/product/whatsapp-link-qr" });

export default function WhatsappLinkQrPage() {
  return (
    <>
      <PageHero {...data.hero} aside={<HeroImage image={data.hero.image} />} />
      <section className="pb-20 pt-4 sm:pt-6">
        <div className="ky-container">
          <LinkGenerator />
        </div>
      </section>
      <Section tone="muted">
        <SectionHeading {...data.features.heading} />
        <FeatureGrid items={data.features.items} className="mt-12" />
      </Section>
      <CtaBanner title={data.cta.title} description={data.cta.description} primary="Explore Kyra AI CRM" />
    </>
  );
}
