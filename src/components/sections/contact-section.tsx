import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { contact } from "@/data/site";
import { ContactForm } from "./contact-form";
import { Section, SectionHeading, type HeadingData } from "./section-heading";

const defaultHeading: HeadingData = {
  eyebrow: "Contact",
  title: "Let's talk about your growth",
  highlight: "your growth",
  description: "Tell us what you need. A real person from our team will get back to you.",
};

/** Contact details + enquiry form. Used on Home, About and Contact. */
export function ContactSection({ heading = defaultHeading, showHeading = true }: { heading?: HeadingData; showHeading?: boolean }) {
  const cards = [
    { icon: Mail, label: "Email us", value: contact.email, href: `mailto:${contact.email}` },
    { icon: Phone, label: "Call us", value: contact.phone, href: contact.phoneHref },
    { icon: MapPin, label: "Visit us", value: contact.address.join(", ") },
    { icon: Clock, label: "Response time", value: contact.responseTime },
  ];
  return (
    <Section id="contact" tone="muted">
      {showHeading && <SectionHeading {...heading} />}
      <div className={`grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-12 ${showHeading ? "mt-14" : ""}`}>
        <Reveal direction="right" className="grid content-start gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {cards.map(({ icon: Icon, label, value, href }) => {
            const body = (
              <>
                <span className="flex size-11 shrink-0 items-center justify-center rounded-ky-md bg-ky-primary-subtle text-ky-primary-text transition-transform group-hover:scale-110">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-medium uppercase tracking-wider text-ky-text-secondary">{label}</span>
                  <span className="mt-1 block break-words text-sm font-medium text-ky-text">{value}</span>
                </span>
              </>
            );
            const cls = "group flex items-center gap-4 rounded-ky-xl border border-ky-border bg-ky-bg-surface p-5 transition-colors";
            return href ? (
              <a key={label} href={href} className={`${cls} hover:border-ky-primary-subtle-border`}>{body}</a>
            ) : (
              <div key={label} className={cls}>{body}</div>
            );
          })}
        </Reveal>
        <Reveal direction="left" delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
