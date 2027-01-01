import { ArrowRight, CalendarCheck } from "lucide-react";
import Link from "next/link";

import { KyraMark } from "@/components/brand/logo";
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
        <Reveal className="relative overflow-hidden rounded-ky-xl bg-ky-bg-sidebar px-6 py-12 sm:px-12 sm:py-14">
          <KyraMark tone="light" className="pointer-events-none absolute -bottom-10 -right-6 h-56 w-auto opacity-[0.07] sm:h-72" />
          <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <h2 className="max-w-xl font-ky-heading text-[26px] font-semibold leading-tight text-white sm:text-[32px]">{title}</h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-300">{description}</p>
            </div>
            <div className="lg:justify-self-end">
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" variant="inverse" className="w-full sm:w-auto">
                  <a href={appLinks.register}>
                    {primary} <ArrowRight className="transition-transform group-hover/btn:translate-x-0.5" aria-hidden />
                  </a>
                </Button>
                <Button asChild size="lg" variant="ghost" className="w-full text-white hover:bg-white/10 sm:w-auto">
                  <Link href="/contact-us">
                    <CalendarCheck aria-hidden /> {secondary}
                  </Link>
                </Button>
              </div>
              {note && <p className="mt-4 text-xs text-slate-400">{note}</p>}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
