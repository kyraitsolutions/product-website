import { Activity, BadgeCheck, Bot, Bug, Database, FileText, HelpCircle, Lock, Mail, Server, ShieldCheck, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";

import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { Faq } from "@/components/sections/faq";
import { HeroImage } from "@/components/sections/hero-image";
import { PageHero } from "@/components/sections/page-hero";
import { cn } from "@/lib/utils";
import { data } from "./data";

const TRUST_IMAGE = { src: "/images/banners/trust.webp", alt: "A padlock and shield over a laptop, standing for data security", width: 1200, height: 900 };

export const metadata: Metadata = pageMetadata({ title: "Trust & Security", description: data.trustCenter.subtitle, path: "/trust-and-security" });

const ICONS: Record<string, LucideIcon> = { ShieldCheck, Lock, Bot, BadgeCheck, FileText, Server, Database, HelpCircle, Bug, Activity };

type TrustSection = {
  id: string;
  title: string;
  icon: string;
  description?: string;
  hero?: { title: string; subtitle: string };
  items?: { title: string; content: string }[];
  table?: { service: string; purpose: string }[];
  faq?: { question: string; answer: string }[];
  content?: Record<string, string>;
  services?: { name: string; status: string }[];
};

export default function TrustPage() {
  const { trustCenter } = data;
  const sections = trustCenter.sections as TrustSection[];

  return (
    <>
      <PageHero eyebrow="Trust Center" title={trustCenter.title} description={trustCenter.subtitle} aside={<HeroImage image={TRUST_IMAGE} />}>
        <nav aria-label="Trust Center sections" className="flex max-w-4xl flex-wrap gap-2">
          {sections.map((s) => {
            const Icon = ICONS[s.icon] ?? ShieldCheck;
            return (
              <Link key={s.id} href={`#${s.id}`} className="inline-flex items-center gap-2 rounded-full border border-ky-border bg-ky-bg-surface px-3.5 py-2 text-sm text-ky-text transition-colors hover:border-ky-primary-subtle-border hover:text-ky-primary-text">
                <Icon className="size-4" aria-hidden /> {s.title}
              </Link>
            );
          })}
        </nav>
      </PageHero>

      <div className="pb-16">
        {sections.map((s, i) => {
          const Icon = ICONS[s.icon] ?? ShieldCheck;
          return (
            <section key={s.id} id={s.id} className={cn("scroll-mt-20 py-16 sm:py-20", i % 2 === 0 && "bg-ky-bg-canvas")}>
              <div className="ky-container grid gap-10 lg:grid-cols-[340px_1fr] lg:gap-16">
                <Reveal className="lg:sticky lg:top-28 lg:self-start">
                  <span className="flex size-12 items-center justify-center rounded-ky-lg bg-ky-primary text-ky-primary-foreground">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-ky-primary-text">{s.title}</p>
                  <h2 className="mt-2 font-ky-heading text-2xl font-semibold text-ky-text sm:text-3xl">{s.hero?.title ?? s.title}</h2>
                  <p className="mt-3 leading-7 text-ky-text-secondary">{s.hero?.subtitle ?? s.description}</p>
                </Reveal>

                <div className="min-w-0">
                  {s.items && (
                    <Stagger className="grid gap-4 sm:grid-cols-2">
                      {s.items.map((item) => (
                        <StaggerItem key={item.title} className="rounded-ky-xl border border-ky-border bg-ky-bg-surface p-6 transition-shadow hover:shadow-ky-md">
                          <h3 className="font-ky-heading font-semibold text-ky-text">{item.title}</h3>
                          <p className="mt-2 text-sm leading-6 text-ky-text-secondary">{item.content}</p>
                        </StaggerItem>
                      ))}
                    </Stagger>
                  )}
                  {s.table && (
                    <Reveal className="overflow-x-auto rounded-ky-xl border border-ky-border bg-ky-bg-surface">
                      <table className="w-full min-w-[420px] text-left text-sm">
                        <thead className="bg-ky-bg-surface-sunken">
                          <tr>
                            <th scope="col" className="px-5 py-3.5 font-semibold text-ky-text">Service</th>
                            <th scope="col" className="px-5 py-3.5 font-semibold text-ky-text">Purpose</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-ky-border">
                          {s.table.map((row) => (
                            <tr key={row.service}>
                              <td className="px-5 py-3.5 font-medium text-ky-text">{row.service}</td>
                              <td className="px-5 py-3.5 text-ky-text-secondary">{row.purpose}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </Reveal>
                  )}
                  {s.faq && <Reveal><Faq items={s.faq} /></Reveal>}
                  {s.content && (
                    <Reveal className="rounded-ky-xl border border-ky-border bg-ky-bg-surface p-6 sm:p-8">
                      {s.content.email && (
                        <a href={`mailto:${s.content.email}`} className="inline-flex items-center gap-2 font-ky-heading text-lg font-semibold text-ky-primary-text hover:underline">
                          <Mail className="size-5" aria-hidden /> {s.content.email}
                        </a>
                      )}
                      {s.content.responseTime && <p className="mt-4 text-sm text-ky-text">{s.content.responseTime}</p>}
                      {s.content.note && <p className="mt-2 text-sm leading-6 text-ky-text-secondary">{s.content.note}</p>}
                    </Reveal>
                  )}
                  {s.services && (
                    <Stagger className="grid gap-3 sm:grid-cols-2">
                      {s.services.map((svc) => (
                        <StaggerItem key={svc.name} className="flex items-center justify-between rounded-ky-lg border border-ky-border bg-ky-bg-surface px-5 py-4">
                          <span className="text-sm font-medium text-ky-text">{svc.name}</span>
                          <span className="inline-flex items-center gap-2 text-xs font-medium text-ky-success">
                            <span className="relative flex size-2">
                              <span className="absolute inline-flex size-full animate-ping rounded-full bg-ky-success opacity-60" />
                              <span className="relative inline-flex size-2 rounded-full bg-ky-success" />
                            </span>
                            {svc.status}
                          </span>
                        </StaggerItem>
                      ))}
                    </Stagger>
                  )}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
