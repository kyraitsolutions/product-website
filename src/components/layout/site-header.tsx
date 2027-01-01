"use client";

import { NavigationMenu } from "radix-ui";
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { allProductsLink, companyLinks, freeToolsGroup, productGroups, resourceItems, type NavItem } from "@/data/site";
import { appLinks } from "@/lib/env";
import { cn } from "@/lib/utils";
import { MobileNav } from "./mobile-nav";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The dropdown panel sits right under the open menu's button (Radix centres nothing for us).
  const rootRef = useRef<HTMLElement>(null);
  const [menu, setMenu] = useState("");
  const [panel, setPanel] = useState({ left: 0, moving: false });
  const onMenuChange = (value: string) => {
    const root = rootRef.current;
    const trigger = root?.querySelector<HTMLElement>(`[data-menu="${value}"]`);
    if (root && trigger) {
      const rootLeft = root.getBoundingClientRect().left;
      let left = trigger.getBoundingClientRect().left - rootLeft;
      // Keep the panel on screen: shift it left if it would run past the right edge.
      const maxLeft = window.innerWidth - 16 - rootLeft - (MENU_WIDTH[value] ?? 0);
      left = Math.max(0, Math.min(left, maxLeft));
      setPanel({ left, moving: menu !== "" });
    }
    setMenu(value);
  };

  const isActive = (prefix: string) => pathname === prefix || pathname.startsWith(`${prefix}/`);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-[background-color,border-color,box-shadow] duration-300",
        scrolled
          ? "border-b border-ky-border bg-ky-bg-surface/80 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.25)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="ky-container flex h-16 items-center gap-6 lg:h-[72px]">
        <Logo />

        <NavigationMenu.Root ref={rootRef} value={menu} onValueChange={onMenuChange} className="relative z-10 hidden flex-1 lg:flex" delayDuration={80}>
          <NavigationMenu.List className="flex items-center gap-1">
            <NavigationMenu.Item value="products">
              {/* "Products" opens the menu on hover and, when clicked, goes to the All products page. */}
              <NavigationMenu.Trigger asChild data-menu="products">
                <Link href={allProductsLink.href} className={triggerClass(isActive("/product") || pathname === "/ai-sales-agent")}>
                  Products
                  <ChevronDown aria-hidden className="size-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                </Link>
              </NavigationMenu.Trigger>
              <NavigationMenu.Content className="ky-nav-content absolute left-0 top-0 w-[800px]">
                <ProductsMenu />
              </NavigationMenu.Content>
            </NavigationMenu.Item>

            <NavigationMenu.Item value="resources">
              <Trigger value="resources">Resources</Trigger>
              <NavigationMenu.Content className="ky-nav-content absolute left-0 top-0 w-[360px] p-3">
                <ul>
                  {resourceItems.map((item) => (
                    <li key={item.href}>
                      <MenuLink item={item} />
                    </li>
                  ))}
                </ul>
              </NavigationMenu.Content>
            </NavigationMenu.Item>

            <NavigationMenu.Item value="company">
              <Trigger value="company" active={companyLinks.some((l) => isActive(l.href))}>Company</Trigger>
              <NavigationMenu.Content className="ky-nav-content absolute left-0 top-0 w-[260px] p-2">
                <ul>
                  {companyLinks.map((link) => (
                    <li key={link.href}>
                      <NavigationMenu.Link asChild active={isActive(link.href)}>
                        <Link
                          href={link.href}
                          className="flex h-10 items-center justify-between rounded-lg px-3 text-sm text-ky-text transition-colors hover:bg-ky-bg-surface-sunken data-[active]:text-ky-primary-text"
                        >
                          {link.title}
                          <ArrowRight className="size-3.5 text-ky-text-secondary" aria-hidden />
                        </Link>
                      </NavigationMenu.Link>
                    </li>
                  ))}
                </ul>
              </NavigationMenu.Content>
            </NavigationMenu.Item>

            <NavigationMenu.Item>
              <NavigationMenu.Link asChild active={isActive("/pricing")}>
                <Link href="/pricing" className={triggerClass(isActive("/pricing"))}>
                  Pricing
                </Link>
              </NavigationMenu.Link>
            </NavigationMenu.Item>
          </NavigationMenu.List>

          <div
            className={cn("absolute top-full flex justify-start pt-2", panel.moving && "transition-[left] duration-300 ease-out")}
            style={{ left: panel.left }}
          >
            <NavigationMenu.Viewport className="ky-nav-viewport relative h-[var(--radix-navigation-menu-viewport-height)] w-[var(--radix-navigation-menu-viewport-width)] origin-top-left overflow-hidden rounded-2xl border border-ky-border bg-ky-bg-surface-raised shadow-ky-xl transition-[width,height] duration-300 ease-out" />
          </div>
        </NavigationMenu.Root>

        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle className="hidden md:inline-flex" />
          <Button asChild variant="ghost" className="hidden sm:inline-flex">
            <a href={appLinks.login}>Log in</a>
          </Button>
          <Button asChild className="hidden sm:inline-flex">
            <a href={appLinks.register}>
              Start for free
              <ArrowRight className="transition-transform group-hover/btn:translate-x-0.5" aria-hidden />
            </a>
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}

/** Panel widths (content width + 2px border), used to keep a panel inside the window. */
const MENU_WIDTH: Record<string, number> = { products: 802, resources: 362, company: 262 };

function triggerClass(active?: boolean) {
  return cn(
    "group inline-flex h-10 items-center gap-1 rounded-xl px-3.5 text-sm font-medium text-ky-text-secondary outline-none transition-colors",
    "hover:bg-ky-bg-surface-sunken hover:text-ky-text focus-visible:ring-2 focus-visible:ring-ky-ring data-[state=open]:bg-ky-bg-surface-sunken data-[state=open]:text-ky-text",
    active && "text-ky-text",
  );
}

function Trigger({ children, active, value }: { children: ReactNode; active?: boolean; value: string }) {
  return (
    <NavigationMenu.Trigger data-menu={value} className={triggerClass(active)}>
      {children}
      <ChevronDown aria-hidden className="size-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180" />
    </NavigationMenu.Trigger>
  );
}

function MenuLink({ item }: { item: NavItem }) {
  const Icon = item.icon;
  const inner = (
    <>
      <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-ky-primary-subtle text-ky-primary-text transition-colors group-hover:bg-ky-primary group-hover:text-ky-primary-foreground">
        <Icon className="size-[18px]" aria-hidden />
      </span>
      <span className="min-w-0">
        <span className="flex items-center gap-2 text-sm font-medium text-ky-text">
          {item.title}
          {item.badge && <MenuBadge>{item.badge}</MenuBadge>}
          {item.external && <ArrowUpRight className="size-3.5 text-ky-text-secondary" aria-hidden />}
        </span>
        <span className="mt-0.5 block text-xs leading-5 text-ky-text-secondary">{item.description}</span>
      </span>
    </>
  );
  const className = "group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-ky-bg-surface-sunken focus-visible:bg-ky-bg-surface-sunken outline-none";
  return (
    <NavigationMenu.Link asChild>
      {item.external ? (
        <a href={item.href} target="_blank" rel="noopener noreferrer" className={className}>{inner}</a>
      ) : (
        <Link href={item.href} className={className}>{inner}</Link>
      )}
    </NavigationMenu.Link>
  );
}

function MenuBadge({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full bg-ky-primary-subtle px-1.5 py-px text-[10px] font-semibold uppercase tracking-wide text-ky-primary-text">
      {children}
    </span>
  );
}

const menuGroups = [...productGroups, freeToolsGroup];

/**
 * Product menu: a rail of groups on the left; hovering or focusing a group shows its products on
 * the right. Free tools show as one featured card.
 */
function ProductsMenu() {
  const [active, setActive] = useState(0);
  const group = menuGroups[active];
  const isTools = group === freeToolsGroup;
  return (
    <div className="grid grid-cols-[236px_minmax(0,1fr)]">
      <div className="border-r border-ky-border bg-ky-bg-surface-sunken/60 p-3" role="tablist" aria-orientation="vertical" aria-label="Product groups">
        {menuGroups.map((g, i) => {
          const Icon = g.icon;
          const selected = i === active;
          return (
            <button
              key={g.label}
              type="button"
              role="tab"
              id={`ky-pm-tab-${i}`}
              aria-selected={selected}
              aria-controls="ky-pm-panel"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className={cn(
                "group/tab mb-1 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left outline-none transition-colors last:mb-0 focus-visible:ring-2 focus-visible:ring-ky-ring",
                selected ? "bg-ky-bg-surface shadow-ky-xs" : "hover:bg-ky-bg-surface/70",
              )}
            >
              {Icon && (
                <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors", selected ? "bg-ky-primary text-ky-primary-foreground" : "bg-ky-bg-surface text-ky-text-secondary")}>
                  <Icon className="size-4" aria-hidden />
                </span>
              )}
              <span className="min-w-0 flex-1">
                <span className={cn("block text-sm font-semibold", selected ? "text-ky-text" : "text-ky-text-secondary")}>{g.label}</span>
                <span className="text-xs text-ky-text-secondary">{g.items.length} {g.items.length === 1 ? "tool" : "products"}</span>
              </span>
              <ChevronRight className={cn("size-4 shrink-0 transition-all", selected ? "translate-x-0 text-ky-primary-text opacity-100" : "-translate-x-1 opacity-0")} aria-hidden />
            </button>
          );
        })}
      </div>

      {/* Fixed height, so the panel doesn't jump when switching groups. */}
      <div id="ky-pm-panel" role="tabpanel" aria-labelledby={`ky-pm-tab-${active}`} className="flex h-[400px] flex-col p-5">
        <p className="font-ky-heading text-[15px] font-semibold text-ky-text">{group.label}</p>
        {group.description && <p className="mt-1 max-w-md text-xs leading-5 text-ky-text-secondary">{group.description}</p>}
        {isTools ? (
          <div className="mt-5 grid grid-cols-2 items-start gap-3">
            {group.items.map((tool) => <FeaturedTool key={tool.href} tool={tool} />)}
          </div>
        ) : (
          <ul className="mt-4 grid grid-cols-2 gap-x-2 gap-y-1">
            {group.items.map((item) => (
              <li key={item.href}>
                <MenuLink item={item} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function FeaturedTool({ tool }: { tool: NavItem }) {
  const Icon = tool.icon;
  return (
    <NavigationMenu.Link asChild>
      <Link
        href={tool.href}
        className="group relative flex flex-col justify-between overflow-hidden rounded-xl bg-ky-bg-sidebar p-5 text-white outline-none focus-visible:ring-2 focus-visible:ring-ky-ring"
      >
        <span className="relative">
          <span className="inline-flex rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider">Free tool</span>
          <Icon className="mt-4 size-6 text-ky-brand-300" aria-hidden />
          <span className="mt-3 block font-ky-heading text-[15px] font-semibold">{tool.title}</span>
          <span className="mt-1 block text-xs leading-5 text-white/70">{tool.description}</span>
        </span>
        <span className="relative mt-4 inline-flex items-center gap-1 text-xs font-medium text-ky-brand-300">
          Create yours <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden />
        </span>
      </Link>
    </NavigationMenu.Link>
  );
}
