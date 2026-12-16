import type { Metadata } from "next";

import { ContactSection } from "@/components/sections/contact-section";
import { PageHero } from "@/components/sections/page-hero";
import { contactData as d } from "./data";

export const metadata: Metadata = { title: d.seo.title, description: d.seo.description, alternates: { canonical: "/contact" } };

export default function ContactPage() {
  return (
    <>
      <PageHero {...d.hero} className="pb-4 sm:pb-6" />
      <ContactSection showHeading={false} />
    </>
  );
}
