import { MapPin, Navigation } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { contact } from "@/data/site";
import { Section, SectionHeading } from "./section-heading";

/**
 * Office location: a Google Maps embed (no API key needed) beside the address.
 * The iframe is lazy, so it loads only when scrolled near and never slows the first paint.
 */
export function OfficeMap() {
  const q = encodeURIComponent(contact.mapQuery);
  return (
    <Section>
      <SectionHeading eyebrow="Visit us" title="Find our office" highlight="office" description="Meetings at our Noida office are by appointment. Message us first and we'll share the exact directions." />
      <Reveal className="mt-12 grid overflow-hidden rounded-ky-xl border border-ky-border bg-ky-bg-surface shadow-ky-md lg:grid-cols-[minmax(0,1fr)_340px]">
        <iframe
          title={`Map showing ${contact.address.join(", ")}`}
          src={`https://www.google.com/maps?q=${q}&z=15&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-[320px] w-full border-0 sm:h-[400px] dark:[filter:invert(0.9)_hue-rotate(180deg)_saturate(0.6)]"
        />
        <div className="flex flex-col justify-center gap-5 border-t border-ky-border p-6 sm:p-8 lg:border-l lg:border-t-0">
          <span className="flex size-12 items-center justify-center rounded-ky-lg bg-ky-primary-subtle text-ky-primary-text">
            <MapPin className="size-6" aria-hidden />
          </span>
          <div>
            <h3 className="font-ky-heading text-lg font-semibold text-ky-text">Kyra IT Solutions</h3>
            <address className="mt-2 not-italic leading-7 text-ky-text-secondary">
              {contact.address.map((line) => <span key={line} className="block">{line}</span>)}
            </address>
          </div>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${q}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-ky-primary px-5 py-2.5 text-sm font-semibold text-ky-primary-foreground transition-colors hover:bg-ky-primary-hover"
          >
            <Navigation className="size-4" aria-hidden /> Get directions
          </a>
        </div>
      </Reveal>
    </Section>
  );
}
