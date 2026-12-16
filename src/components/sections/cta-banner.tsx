import { ArrowRight, CalendarCheck } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { appLinks } from "@/lib/env";

export type CtaData = { title: string; description: string; primary?: string; secondary?: string; note?: string };

/** Closing call to action. Primary = sign up in the dashboard, secondary = talk to us. */
export function CtaBanner({
  title,
  description,
  primary = "Start for free",
  secondary = "Book a demo",
  note = "No credit card required · Setup in minutes",
}: CtaData) {
  return (
    <section className="py-20 sm:py-24">
      <div className="ky-container">
        <Reveal className="relative isolate overflow-hidden rounded-[28px] bg-ky-bg-sidebar px-6 py-14 text-center sm:px-12 sm:py-20">
          <div aria-hidden className="absolute inset-0 -z-10">
            <div className="absolute -left-24 -top-24 size-96 rounded-full bg-ky-brand-700/40 blur-3xl" />
            <div className="absolute -bottom-32 -right-16 size-96 rounded-full bg-ky-brand-500/25 blur-3xl" />
            <div className="ky-grid-bg absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
          </div>
          <h2 className="mx-auto max-w-2xl font-ky-heading text-[28px] font-semibold leading-tight text-white sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">{description}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" variant="inverse" className="w-full sm:w-auto">
              <a href={appLinks.register}>
                {primary} <ArrowRight className="transition-transform group-hover/btn:translate-x-0.5" aria-hidden />
              </a>
            </Button>
            <Button asChild size="lg" variant="ghost" className="w-full text-white hover:bg-white/10 sm:w-auto">
              <Link href="/contact">
                <CalendarCheck aria-hidden /> {secondary}
              </Link>
            </Button>
          </div>
          {note && <p className="mt-6 text-xs text-slate-400">{note}</p>}
        </Reveal>
      </div>
    </section>
  );
}
