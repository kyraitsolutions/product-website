"use client";

import { Accordion, Dialog } from "radix-ui";
import { ArrowRight, ChevronDown, LayoutGrid, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { allProductsLink, companyLinks, freeTools, productGroups, resourceItems, type NavItem } from "@/data/site";
import { appLinks } from "@/lib/env";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";

const sections: { id: string; label: string; items: NavItem[] }[] = [
  ...productGroups.map((g) => ({ id: g.label, label: g.label, items: g.items })),
  { id: "tools", label: "Free tools", items: freeTools },
  { id: "resources", label: "Resources", items: resourceItems },
];

/** Phone and tablet menu: a sheet from the right with folding sections. */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);
  // Close the sheet when the route changes (e.g. after tapping a link).
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
          <Menu className="!size-5" aria-hidden />
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[70] bg-slate-950/40 backdrop-blur-sm data-[state=closed]:animate-[ky-fade-out_200ms] data-[state=open]:animate-[ky-fade-in_200ms]" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-[420px] flex-col bg-ky-bg-surface shadow-ky-xl outline-none data-[state=closed]:animate-[ky-sheet-out_240ms_ease-in] data-[state=open]:animate-[ky-sheet-in_320ms_cubic-bezier(0.22,1,0.36,1)]"
        >
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-ky-border px-5">
            <Dialog.Title asChild>
              <div>
                <Logo />
              </div>
            </Dialog.Title>
            <Dialog.Close asChild>
              <Button variant="ghost" size="icon" aria-label="Close menu">
                <X className="!size-5" aria-hidden />
              </Button>
            </Dialog.Close>
          </div>

          <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-3" aria-label="Main">
            <Link
              href={allProductsLink.href}
              className={cn(
                "mb-1 flex h-12 items-center justify-between rounded-lg px-2 text-[15px] font-semibold text-ky-text transition-colors hover:bg-ky-bg-surface-sunken",
                pathname === allProductsLink.href && "text-ky-primary-text",
              )}
            >
              <span className="inline-flex items-center gap-2"><LayoutGrid className="size-4 text-ky-primary-text" aria-hidden /> {allProductsLink.title}</span>
              <ArrowRight className="size-4 text-ky-text-secondary" aria-hidden />
            </Link>
            <Accordion.Root type="multiple" defaultValue={["Conversations"]}>
              {sections.map((section) => (
                <Accordion.Item key={section.id} value={section.id} className="border-b border-ky-border last:border-0">
                  <Accordion.Header asChild>
                    <div>
                      <Accordion.Trigger className="group flex h-12 w-full items-center justify-between rounded-lg px-2 text-left text-[15px] font-semibold text-ky-text outline-none focus-visible:ring-2 focus-visible:ring-ky-ring">
                        {section.label}
                        <ChevronDown className="size-4 text-ky-text-secondary transition-transform duration-300 group-data-[state=open]:rotate-180" aria-hidden />
                      </Accordion.Trigger>
                    </div>
                  </Accordion.Header>
                  <Accordion.Content className="overflow-hidden data-[state=closed]:animate-[ky-collapse_220ms_ease-out] data-[state=open]:animate-[ky-expand_260ms_ease-out]">
                    <ul className="pb-3">
                      {section.items.map((item) => (
                        <li key={item.href}>
                          <SheetLink item={item} active={pathname === item.href} />
                        </li>
                      ))}
                    </ul>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>

            <ul className="mt-2 grid grid-cols-2 gap-1">
              {[{ title: "Pricing", href: "/pricing" }, ...companyLinks].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "flex h-11 items-center rounded-lg px-2 text-[15px] font-medium text-ky-text transition-colors hover:bg-ky-bg-surface-sunken",
                      pathname === link.href && "text-ky-primary-text",
                    )}
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="shrink-0 space-y-3 border-t border-ky-border p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-ky-text-secondary">Theme</span>
              <ThemeToggle />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Button asChild variant="secondary" size="lg">
                <a href={appLinks.login}>Log in</a>
              </Button>
              <Button asChild size="lg">
                <a href={appLinks.register}>
                  Start free <ArrowRight aria-hidden />
                </a>
              </Button>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function SheetLink({ item, active }: { item: NavItem; active: boolean }) {
  const Icon = item.icon;
  const className = cn(
    "flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-ky-bg-surface-sunken",
    active && "bg-ky-primary-subtle",
  );
  const inner = (
    <>
      <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-ky-primary-subtle text-ky-primary-text">
        <Icon className="size-[18px]" aria-hidden />
      </span>
      <span className="min-w-0">
        <span className="flex items-center gap-2 text-sm font-medium text-ky-text">
          {item.title}
          {item.badge && (
            <span className="rounded-full bg-ky-primary-subtle px-1.5 text-[10px] font-semibold uppercase text-ky-primary-text">{item.badge}</span>
          )}
        </span>
        <span className="block truncate text-xs text-ky-text-secondary">{item.description}</span>
      </span>
    </>
  );
  return item.external ? (
    <a href={item.href} target="_blank" rel="noopener noreferrer" className={className}>{inner}</a>
  ) : (
    <Link href={item.href} className={className}>{inner}</Link>
  );
}
