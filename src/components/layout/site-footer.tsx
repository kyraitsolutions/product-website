import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { SocialIcon } from "@/components/brand/social-icon";
import { brand, contact, footerColumns, legalLinks, social } from "@/data/site";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-ky-bg-sidebar text-slate-300">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-ky-brand-700/15 blur-3xl" />
      <div className="ky-container relative grid gap-12 py-16 lg:grid-cols-[1.2fr_2fr] lg:py-20">
        <div className="space-y-6">
          <Logo tone="light" />
          <p className="max-w-sm text-sm leading-6 text-slate-400">{brand.tagline}</p>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-3 transition-colors hover:text-white">
                <Mail className="size-4 text-ky-brand-400" aria-hidden /> {contact.email}
              </a>
            </li>
            <li>
              <a href={contact.phoneHref} className="inline-flex items-center gap-3 transition-colors hover:text-white">
                <Phone className="size-4 text-ky-brand-400" aria-hidden /> {contact.phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-ky-brand-400" aria-hidden />
              <span>{contact.address.join(", ")}</span>
            </li>
          </ul>
          <ul className="flex gap-2">
            {social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition-all hover:-translate-y-0.5 hover:border-ky-brand-400/60 hover:bg-ky-brand-700/30 hover:text-white"
                >
                  <SocialIcon name={s.icon} className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-10 sm:grid-cols-3">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h2 className="font-ky-heading text-sm font-semibold text-white">{col.title}</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-slate-400 transition-colors hover:text-white">
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="ky-container flex flex-col gap-3 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {brand.legalName}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.slice(1).map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-white">{l.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
