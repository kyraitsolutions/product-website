import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { SocialIcon } from "@/components/brand/social-icon";
import { Button } from "@/components/ui/button";
import { contact, whatsappUrl } from "@/data/site";
import { cn } from "@/lib/utils";

/**
 * "Still have questions?" card for the left column of every FAQ block: an illustrated support
 * agent (inline SVG, so no image request), a short line and two ways to reach the team.
 */
export function FaqSupportCard({ className }: { className?: string }) {
  return (
    <div className={cn("mt-8 max-w-sm rounded-ky-xl border border-ky-border bg-ky-bg-surface p-6 shadow-ky-md", className)}>
      <div className="flex items-center gap-3">
        <span className="relative">
          <SupportAvatar className="size-16" />
          <span aria-hidden className="absolute bottom-0.5 right-0.5 size-3.5 rounded-full border-2 border-ky-bg-surface bg-ky-success" />
        </span>
        <span className="text-xs font-medium text-ky-text-secondary">Real people, not a ticket queue</span>
      </div>
      <p className="mt-5 font-ky-heading text-lg font-semibold text-ky-text">Still have questions?</p>
      <p className="mt-1 text-sm leading-6 text-ky-text-secondary">
        Talk to a Kyra specialist about your business. Or write to{" "}
        <a href={`mailto:${contact.email}`} className="font-medium text-ky-primary-text hover:underline">{contact.email}</a>.
      </p>
      <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
        <Button asChild className="flex-1">
          <Link href="/contact-us">Book a call <ArrowUpRight aria-hidden /></Link>
        </Button>
        <Button asChild variant="secondary" className="flex-1">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"><SocialIcon name="whatsapp" className="size-4 text-[#25D366]" /> WhatsApp</a>
        </Button>
      </div>
    </div>
  );
}

/** A friendly cartoon support agent with a headset. */
export function SupportAvatar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 96" role="img" aria-label="Kyra support specialist" className={className}>
      <defs>
        <linearGradient id="sa-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FDE7F0" />
          <stop offset="1" stopColor="#FBCFE1" />
        </linearGradient>
        <clipPath id="sa-clip"><circle cx="48" cy="48" r="48" /></clipPath>
      </defs>
      <circle cx="48" cy="48" r="48" fill="url(#sa-bg)" />
      <g clipPath="url(#sa-clip)">
        {/* shoulders and shirt */}
        <path d="M12 98c2-17 16-27 36-27s34 10 36 27z" fill="#E11D74" />
        <path d="M40 72l8 9 8-9" fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
        {/* neck */}
        <path d="M41 60h14v12c0 4-3 7-7 7s-7-3-7-7z" fill="#C98B5E" />
        {/* head */}
        <ellipse cx="48" cy="45" rx="17" ry="19" fill="#D9A07A" />
        {/* ears */}
        <ellipse cx="31" cy="47" rx="3.5" ry="5" fill="#C98B5E" />
        <ellipse cx="65" cy="47" rx="3.5" ry="5" fill="#C98B5E" />
        {/* hair */}
        <path d="M30 44c-2-15 7-24 19-24 11 0 20 7 18 22-3-6-8-10-15-11-3 5-10 9-22 13z" fill="#2B1B14" />
        {/* eyes, brows, smile, cheeks */}
        <ellipse cx="41.5" cy="47" rx="2.2" ry="2.6" fill="#2B1B14" />
        <ellipse cx="54.5" cy="47" rx="2.2" ry="2.6" fill="#2B1B14" />
        <path d="M38 41.5q3.5-2 7 0M51 41.5q3.5-2 7 0" stroke="#2B1B14" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <path d="M41.5 54.5q6.5 5.5 13 0" stroke="#7A3B22" strokeWidth="2" fill="none" strokeLinecap="round" />
        <circle cx="37" cy="52.5" r="2.6" fill="#F08A8A" opacity=".45" />
        <circle cx="59" cy="52.5" r="2.6" fill="#F08A8A" opacity=".45" />
        {/* headset */}
        <path d="M29 47c0-14 8.5-23 19-23s19 9 19 23" fill="none" stroke="#1F2937" strokeWidth="3.2" strokeLinecap="round" />
        <rect x="25.5" y="42" width="7" height="12" rx="3.5" fill="#1F2937" />
        <rect x="63.5" y="42" width="7" height="12" rx="3.5" fill="#1F2937" />
        <path d="M29 53c0 7 5 10 12 10" fill="none" stroke="#1F2937" strokeWidth="2.4" strokeLinecap="round" />
        <rect x="40" y="60.5" width="7" height="5" rx="2.5" fill="#1F2937" />
      </g>
    </svg>
  );
}
