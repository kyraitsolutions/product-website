import { ArrowLeft, CalendarCheck, Check, Mail, MessageSquareText, Phone, UserRound } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { SocialIcon } from "@/components/brand/social-icon";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { contact, whatsappUrl } from "@/data/site";

/**
 * /thank-you: where the contact form lands after a successful send. It sits outside (site), so it
 * has no header, footer, floating buttons or chatbot. Use this URL as the conversion goal in
 * Google Analytics / Ads. Not indexed: it only makes sense after sending the form.
 */
export const metadata: Metadata = {
  title: "Thank you",
  description: "Thanks for contacting Kyra. Our team will get back to you shortly.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/thank-you" },
};

const NEXT_STEPS = [
  { icon: MessageSquareText, title: "We read your message", text: "A real person on our team reviews what you need." },
  { icon: UserRound, title: "A specialist reaches out", text: contact.responseTime },
  { icon: CalendarCheck, title: "We set up a quick demo", text: "See Kyra working on your own use case, at a time that suits you." },
];

export default function ThankYouPage() {
  return (
    <main id="main" className="relative isolate flex min-h-dvh flex-col overflow-hidden bg-ky-bg-canvas">
      <Backdrop />

      <div className="ky-container flex items-center justify-between py-6">
        <Logo />
        <Button asChild variant="ghost" size="sm">
          <Link href="/"><ArrowLeft aria-hidden /> Back to website</Link>
        </Button>
      </div>

      <section className="ky-container flex flex-1 items-center justify-center pb-16 pt-4">
        <div className="w-full max-w-2xl text-center">
          <Reveal>
            <span className="relative mx-auto flex size-20 items-center justify-center">
              <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-ky-success/20 [animation-duration:2.4s] [animation-iteration-count:3]" />
              <span className="relative flex size-20 items-center justify-center rounded-full bg-ky-success-bg text-ky-success ring-8 ring-ky-success-bg/50">
                <Check className="size-10" strokeWidth={2.5} aria-hidden />
              </span>
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-8 font-ky-heading text-3xl font-semibold tracking-tight text-ky-text sm:text-4xl">
              Thank you! We&apos;ve got your message
            </h1>
            <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-ky-text-secondary sm:text-lg">
              Your enquiry is with our team. {contact.responseTime} Need an answer sooner? Reach us directly below.
            </p>
          </Reveal>

          <Reveal delay={0.16} className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="bg-[#25D366] text-white hover:bg-[#1EBE5A]">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"><SocialIcon name="whatsapp" className="size-5" /> Chat on WhatsApp</a>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <a href={contact.phoneHref}><Phone aria-hidden /> Call {contact.phone}</a>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <a href={`mailto:${contact.email}`}><Mail aria-hidden /> Email us</a>
            </Button>
          </Reveal>

          <Reveal delay={0.24} className="mt-12 rounded-ky-xl border border-ky-border bg-ky-bg-surface p-6 text-left shadow-ky-md sm:p-8">
            <h2 className="font-ky-heading text-lg font-semibold text-ky-text">What happens next</h2>
            <ol className="mt-5 grid gap-5 sm:grid-cols-3">
              {NEXT_STEPS.map(({ icon: Icon, title, text }, i) => (
                <li key={title}>
                  <span className="flex items-center gap-2">
                    <span className="flex size-9 items-center justify-center rounded-ky-md bg-ky-primary-subtle text-ky-primary-text"><Icon className="size-4" aria-hidden /></span>
                    <span className="text-xs font-semibold tabular-nums text-ky-text-secondary">Step {i + 1}</span>
                  </span>
                  <p className="mt-3 text-sm font-semibold text-ky-text">{title}</p>
                  <p className="mt-1 text-sm leading-6 text-ky-text-secondary">{text}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          <p className="mt-8 text-sm text-ky-text-secondary">
            Meanwhile, see <Link href="/pricing" className="font-medium text-ky-primary-text hover:underline">plans &amp; pricing</Link> or explore{" "}
            <Link href="/#features" className="font-medium text-ky-primary-text hover:underline">what Kyra can do</Link>.
          </p>
        </div>
      </section>
    </main>
  );
}

/** Soft brand glow and dot grid: pure CSS / inline SVG, no image request. */
function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-ky-primary/10 blur-3xl" />
      <div className="absolute -bottom-40 right-[-10%] h-[420px] w-[520px] rounded-full bg-emerald-400/10 blur-3xl" />
      <svg className="absolute inset-0 size-full text-ky-border [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]">
        <defs>
          <pattern id="ty-dots" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1.5" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#ty-dots)" />
      </svg>
    </div>
  );
}
