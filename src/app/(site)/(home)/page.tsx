import { CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/json-ld";
import { faqLd, pageMetadata } from "@/lib/seo";

import { Reveal } from "@/components/motion/reveal";
import { ContactSection } from "@/components/sections/contact-section";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Faq } from "@/components/sections/faq";
import { FaqSupportCard } from "@/components/sections/faq-support-card";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { ImageSlot } from "@/components/sections/image-slot";
import { PricingPlans } from "@/components/sections/pricing-plans";
import { Section, SectionHeading } from "@/components/sections/section-heading";
import { Steps } from "@/components/sections/steps";
import { pricing } from "@/data/pricing";
import { getPricing } from "@/lib/pricing";
import { ChannelMarquee } from "./_components/channel-marquee";
import { Hero } from "./_components/hero";
import { ShowcaseTabs } from "./_components/showcase-tabs";
import { ComparisonTable, WhyUsTable } from "./_components/tables";
import { UseCases } from "./_components/use-cases";
import { homeData as d } from "./data";

export const metadata: Metadata = pageMetadata({ title: d.seo.title, description: d.seo.description, path: "/", absoluteTitle: true });

// Plan cards can come from the dashboard (src/lib/pricing.ts): rebuild at most every 5 minutes.
export const revalidate = 300;

export default async function HomePage() {
  const { plans, annualSaving } = await getPricing();
  return (
    <>
      <JsonLd data={faqLd(d.faq.items)} />
      <Hero />
      <ChannelMarquee />

      <Section>
        <SectionHeading {...d.problem.heading} />
        <FeatureGrid items={d.problem.items} columns={4} variant="problem" className="mt-14" />
        <Reveal className="mt-10 text-center font-ky-heading text-lg font-semibold text-ky-primary-text">{d.problem.closing}</Reveal>
      </Section>

      <Section tone="muted">
        <SectionHeading {...d.solution.heading} />
        <FeatureGrid items={d.solution.items} columns={4} className="mt-14" />
        <Reveal className="mx-auto mt-10 max-w-4xl rounded-ky-xl border border-ky-primary-subtle-border bg-ky-bg-surface p-7 sm:p-9">
          <h3 className="text-center font-ky-heading text-lg font-semibold text-ky-text">{d.solution.benefitsTitle}</h3>
          <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {d.solution.benefits.map((b) => (
              <li key={b} className="flex items-center gap-2.5 text-sm text-ky-text">
                <CheckCircle2 className="size-5 shrink-0 text-ky-success" aria-hidden /> {b}
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section>
        <SectionHeading {...d.showcase.heading} />
        <ShowcaseTabs
          tabs={d.showcase.tabs}
          images={d.showcase.tabs.map((t) => <ImageSlot key={t.id} image={t.image} sizes="(min-width: 1024px) 60vw, 100vw" />)}
        />
      </Section>

      <Section id="features" tone="muted">
        <SectionHeading {...d.features.heading} />
        <FeatureGrid items={d.features.items} columns={4} className="mt-14" />
      </Section>

      <Section id="use-cases">
        <SectionHeading {...d.useCases.heading} />
        <UseCases />
      </Section>

      <Section id="how-it-works" tone="muted">
        <SectionHeading {...d.howItWorks.heading} />
        <div className="mt-16">
          <Steps items={d.howItWorks.steps} />
        </div>
      </Section>

      <Section>
        <SectionHeading {...d.whyUs.heading} />
        <div className="mt-14 grid items-start gap-10 lg:grid-cols-2">
          <FeatureGrid items={d.whyUs.items} columns={2} variant="plain" />
          <WhyUsTable />
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading {...d.comparison.heading} />
        <ComparisonTable />
      </Section>

      <Section id="pricing">
        <SectionHeading {...pricing.heading} />
        <div className="mt-10">
          <PricingPlans plans={plans} annualSaving={annualSaving} />
        </div>
      </Section>

      <Section tone="muted">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading {...d.faq.heading} align="left" />
            <FaqSupportCard />
          </div>
          <Reveal delay={0.1}>
            <Faq items={d.faq.items} />
          </Reveal>
        </div>
      </Section>

      <CtaBanner {...d.cta} />
      <ContactSection />
    </>
  );
}
