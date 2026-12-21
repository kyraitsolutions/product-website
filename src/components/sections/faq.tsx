"use client";

import { Accordion } from "radix-ui";
import { Plus } from "lucide-react";

export type FaqItem = { question: string; answer: string };

/** Accessible FAQ: one open at a time, keyboard friendly, animated height. */
export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <Accordion.Root type="single" collapsible defaultValue="0" className="divide-y divide-ky-border rounded-ky-xl border border-ky-border bg-ky-bg-surface">
      {items.map((item, i) => (
        <Accordion.Item key={item.question} value={String(i)}>
          <Accordion.Header asChild>
            <div>
              <Accordion.Trigger className="group flex w-full items-center justify-between gap-6 px-5 py-5 text-left outline-none focus-visible:bg-ky-bg-surface-sunken sm:px-6">
                <span className="font-ky-heading text-[15px] font-semibold text-ky-text sm:text-base">{item.question}</span>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-ky-border text-ky-text-secondary transition-all duration-300 group-hover:border-ky-primary-subtle-border group-data-[state=open]:rotate-45 group-data-[state=open]:border-ky-primary group-data-[state=open]:bg-ky-primary group-data-[state=open]:text-ky-primary-foreground">
                  <Plus className="size-4" aria-hidden />
                </span>
              </Accordion.Trigger>
            </div>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden data-[state=closed]:animate-[ky-collapse_220ms_ease-out] data-[state=open]:animate-[ky-expand_280ms_ease-out]">
            <p className="px-5 pb-6 text-sm leading-7 text-ky-text-secondary sm:px-6 sm:text-[15px]">{item.answer}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
