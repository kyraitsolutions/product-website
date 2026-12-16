import { ArrowRight, Home } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { productGroups } from "@/data/site";

export default function NotFound() {
  const popular = productGroups.flatMap((g) => g.items).slice(0, 4);
  return (
    <section className="relative isolate overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="ky-grid-bg absolute inset-0" />
        <div className="absolute left-1/2 top-10 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-ky-primary-subtle blur-3xl" />
      </div>
      <div className="ky-container text-center">
        <Reveal>
          <p className="ky-text-gradient font-ky-heading text-8xl font-semibold tracking-tight sm:text-9xl">404</p>
          <h1 className="mt-4 font-ky-heading text-2xl font-semibold text-ky-text sm:text-3xl">This page doesn&apos;t exist</h1>
          <p className="mx-auto mt-3 max-w-md text-ky-text-secondary">It may have moved, or the link might be wrong. These might help:</p>
        </Reveal>
        <Reveal delay={0.1} className="mx-auto mt-10 grid max-w-2xl gap-3 sm:grid-cols-2">
          {popular.map(({ icon: Icon, title, href }) => (
            <Link key={href} href={href} className="group flex items-center gap-3 rounded-ky-lg border border-ky-border bg-ky-bg-surface p-4 text-left transition-colors hover:border-ky-primary-subtle-border">
              <span className="flex size-10 items-center justify-center rounded-ky-md bg-ky-primary-subtle text-ky-primary-text"><Icon className="size-5" aria-hidden /></span>
              <span className="flex-1 text-sm font-medium text-ky-text">{title}</span>
              <ArrowRight className="size-4 text-ky-text-secondary transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          ))}
        </Reveal>
        <Reveal delay={0.2} className="mt-10">
          <Button asChild size="lg"><Link href="/"><Home aria-hidden /> Back to home</Link></Button>
        </Reveal>
      </div>
    </section>
  );
}
