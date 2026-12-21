import { CalendarDays, ChevronDown, FileText } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { HeroImage } from "./hero-image";
import { PageHero } from "./page-hero";

/** One banner for every legal page (privacy, terms, cookies, refunds, data deletion). */
const LEGAL_IMAGE = { src: "/images/banners/legal.webp", alt: "Documents with a seal of approval", width: 1200, height: 900 };

export type LegalSection = {
  id: string;
  title: string;
  description?: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: { headers: string[]; rows: string[][] };
};

export type LegalData = {
  title: string;
  description?: string;
  lastUpdated: string;
  intro?: string[];
  introBullets?: string[];
  sections: LegalSection[];
};

/** Privacy, terms and cookie pages: contents on the left (folding on phones), text on the right. */
export function LegalDocument({ data }: { data: LegalData }) {
  const toc = (
    <ol className="space-y-1 text-sm">
      {data.sections.map((s, i) => (
        <li key={s.id}>
          <Link href={`#${s.id}`} className="flex gap-2.5 rounded-lg px-3 py-2 text-ky-text-secondary transition-colors hover:bg-ky-bg-surface-sunken hover:text-ky-text">
            <span className="tabular-nums text-ky-text-disabled">{String(i + 1).padStart(2, "0")}</span>
            {s.title}
          </Link>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <PageHero eyebrow="Legal" title={data.title} description={data.description} className="pb-10 sm:pb-12" aside={<HeroImage image={LEGAL_IMAGE} className="max-w-[440px]" />}>
        <p className="inline-flex items-center gap-2 rounded-full border border-ky-border bg-ky-bg-surface px-3.5 py-1.5 text-xs text-ky-text-secondary">
          <CalendarDays className="size-3.5" aria-hidden /> Last updated: {data.lastUpdated}
        </p>
      </PageHero>
      <div className="ky-container grid gap-10 pb-24 lg:grid-cols-[280px_1fr] lg:gap-16">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <details className="group rounded-ky-xl border border-ky-border bg-ky-bg-surface p-2 lg:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between px-3 py-2 text-sm font-semibold text-ky-text">
              <span className="flex items-center gap-2"><FileText className="size-4" aria-hidden /> Contents</span>
              <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden />
            </summary>
            <div className="pt-1">{toc}</div>
          </details>
          <nav aria-label="Contents" className="hidden lg:block">
            <p className="px-3 pb-3 text-xs font-semibold uppercase tracking-wider text-ky-text-secondary">Contents</p>
            {toc}
          </nav>
        </aside>

        <article className="min-w-0 max-w-3xl">
          {(data.intro || data.introBullets) && (
            <Reveal className="space-y-4 leading-7 text-ky-text-secondary">
              {data.intro?.map((p) => <p key={p}>{p}</p>)}
              {data.introBullets && (
                <ul className="list-disc space-y-2 pl-5">
                  {data.introBullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              )}
            </Reveal>
          )}
          {data.sections.map((s, i) => (
            <Reveal as="section" key={s.id} id={s.id} className="scroll-mt-28 border-b border-ky-border py-10 last:border-0">
              <h2 className="font-ky-heading text-xl font-semibold text-ky-text">
                <span className="mr-2 text-ky-primary-text">{i + 1}.</span>
                {s.title}
              </h2>
              {s.description && <p className="mt-4 leading-7 text-ky-text-secondary">{s.description}</p>}
              {s.paragraphs?.map((p) => <p key={p} className="mt-4 leading-7 text-ky-text-secondary">{p}</p>)}
              {s.bullets && (
                <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-ky-text-secondary marker:text-ky-primary-text">
                  {s.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              )}
              {s.table && (
                <div className="mt-6 overflow-x-auto rounded-ky-lg border border-ky-border">
                  <table className="w-full min-w-[520px] text-left text-sm">
                    <thead className="bg-ky-bg-surface-sunken">
                      <tr>{s.table.headers.map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold text-ky-text">{h}</th>)}</tr>
                    </thead>
                    <tbody className="divide-y divide-ky-border">
                      {s.table.rows.map((row, r) => (
                        <tr key={r}>{row.map((cell, c) => <td key={c} className="px-4 py-3 text-ky-text-secondary">{cell}</td>)}</tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </Reveal>
          ))}
        </article>
      </div>
    </>
  );
}
