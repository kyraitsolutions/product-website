import { ArrowRight } from "lucide-react";

import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { homeData } from "../data";

export function UseCases() {
  return (
    <Stagger className="mt-14 grid gap-5 md:grid-cols-2">
      {homeData.useCases.items.map(({ icon: Icon, title, description, benefits }) => (
        <StaggerItem key={title} className="group relative overflow-hidden rounded-[24px] border border-ky-border bg-ky-bg-surface p-7 transition-all duration-300 hover:border-ky-primary-subtle-border hover:shadow-ky-md sm:p-8">
          <div className="flex items-center gap-4">
            <span className="flex size-12 items-center justify-center rounded-ky-lg bg-ky-primary text-ky-primary-foreground transition-transform duration-300 group-hover:-rotate-6">
              <Icon className="size-5" aria-hidden />
            </span>
            <h3 className="font-ky-heading text-lg font-semibold text-ky-text">{title}</h3>
          </div>
          <p className="mt-5 leading-7 text-ky-text-secondary">{description}</p>
          <ul className="mt-6 space-y-2.5">
            {benefits.map((b) => (
              <li key={b} className="flex items-center gap-2.5 text-sm text-ky-text">
                <ArrowRight className="size-4 text-ky-primary-text" aria-hidden /> {b}
              </li>
            ))}
          </ul>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
