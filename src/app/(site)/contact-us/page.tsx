import type { Metadata } from "next";

import { ContactSection } from "@/components/sections/contact-section";
import { HeroImage } from "@/components/sections/hero-image";
import { OfficeMap } from "@/components/sections/office-map";
import { PageHero } from "@/components/sections/page-hero";
import { pageMetadata } from "@/lib/seo";
import { contactData as d } from "./data";

export const metadata: Metadata = pageMetadata({ title: d.seo.title, description: d.seo.description, path: "/contact-us" });

export default function ContactPage() {
  return (
    <>
      <PageHero {...d.hero} className="pb-8 sm:pb-10" aside={<HeroImage image={d.hero.image} />} />
      <ContactSection showHeading={false} />
      <OfficeMap />
    </>
  );
}
