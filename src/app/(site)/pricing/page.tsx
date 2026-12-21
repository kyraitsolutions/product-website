import type { Metadata } from "next";

import { Reveal } from "@/components/motion/reveal";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Faq } from "@/components/sections/faq";
import { FaqSupportCard } from "@/components/sections/faq-support-card";
import { PageHero } from "@/components/sections/page-hero";
import { PricingPlans } from "@/components/sections/pricing-plans";
import { Section, SectionHeading } from "@/components/sections/section-heading";
import { pricing } from "@/data/pricing";
import { JsonLd } from "@/components/seo/json-ld";
import { faqLd, pageMetadata } from "@/lib/seo";
import { pricingPageData as d } from "./data";

export const metadata: Metadata = pageMetadata({ title: d.seo.title, description: d.seo.description, path: "/pricing" });

export default function PricingPage() {
  return (
    <>
      <JsonLd data={faqLd(d.faq)} />
      <PageHero {...pricing.heading} className="pb-6 sm:pb-8" />
      <section className="pb-20 pt-4">
        <div className="ky-container">
          <PricingPlans />
        </div>
      </section>
      <Section tone="muted">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading eyebrow="FAQ" title="Pricing questions" align="left" />
            <FaqSupportCard />
          </div>
          <Reveal delay={0.1}><Faq items={d.faq} /></Reveal>
        </div>
      </Section>
      <CtaBanner {...d.cta} />
    </>
  );
}
