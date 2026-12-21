import { ArrowRight, Mail } from "lucide-react";
import type { Metadata } from "next";

import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { existsSync } from "node:fs";
import path from "node:path";

import { SocialIcon } from "@/components/brand/social-icon";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/sections/section-heading";
import { Button } from "@/components/ui/button";
import { teamData as d } from "./data";

export const metadata: Metadata = pageMetadata({ title: d.seo.title, description: d.seo.description, path: "/team" });

/** Hidden for now: the page 404s and is out of the menu and sitemap. Set to true to bring it back. */
const TEAM_PAGE_LIVE = false;

export default function TeamPage() {
  if (!TEAM_PAGE_LIVE) notFound();
  return (
    <>
      <PageHero {...d.hero} />
      <section className="pb-20">
        <div className="ky-container">
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {d.members.map((m) => {
              const src = `/images/team/${m.photo}.webp`;
              const hasPhoto = existsSync(path.join(process.cwd(), "public", src));
              return (
                <StaggerItem key={m.name} className="group overflow-hidden rounded-ky-xl border border-ky-border bg-ky-bg-surface">
                  <div className="relative aspect-square overflow-hidden bg-ky-bg-surface-sunken">
                    {hasPhoto ? (
                      <Image src={src} alt={m.name} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    ) : (
                      <span className="absolute inset-0 flex items-center justify-center font-ky-heading text-6xl font-semibold text-ky-primary-text/60">
                        {m.name.split(" ").map((p) => p[0]).join("")}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-3 p-5">
                    <div>
                      <h2 className="font-ky-heading font-semibold text-ky-text">{m.name}</h2>
                      <p className="text-sm text-ky-text-secondary">{m.role}</p>
                    </div>
                    <div className="flex gap-1.5">
                      {m.linkedin && (
                        <Button asChild variant="secondary" size="icon" className="size-9"><a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`}><SocialIcon name="linkedin" /></a></Button>
                      )}
                      {m.email && (
                        <Button asChild variant="secondary" size="icon" className="size-9"><a href={`mailto:${m.email}`} aria-label={`Email ${m.name}`}><Mail aria-hidden /></a></Button>
                      )}
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>
      <Section tone="muted">
        <Reveal className="text-center">
          <h2 className="font-ky-heading text-2xl font-semibold text-ky-text sm:text-3xl">{d.cta.title}</h2>
          <p className="mt-3 text-ky-text-secondary">{d.cta.description}</p>
          <Button asChild size="lg" className="mt-7"><Link href="/careers">{d.cta.button} <ArrowRight aria-hidden /></Link></Button>
        </Reveal>
      </Section>
    </>
  );
}
