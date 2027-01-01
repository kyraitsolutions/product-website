"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/field";
import { Turnstile } from "@/components/ui/turnstile";
import { leadSource } from "@/lib/lead-tracking";
import { cn } from "@/lib/utils";

/** Email-only signup that lands in Kyra's CRM as a lead tagged with `interest`. */
export function WaitlistForm({ interest, placeholder = "Your work email", button = "Notify me", tone = "light" }: { interest: string; placeholder?: string; button?: string; tone?: "light" | "dark" }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileReset, setTurnstileReset] = useState(0);
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "");
    setStatus("sending");
    try {
      // Checked and forwarded to Kyra's CRM by this site's /api/lead (bots, speed, Turnstile, limits).
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "waitlist", email, service: interest, company_website: String(form.get("company_website") ?? ""), startedAt: startedAt.current, turnstileToken, ...leadSource() }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
    } catch {
      setTurnstileReset((n) => n + 1);
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <p role="status" className={cn("inline-flex items-center gap-2 rounded-ky-lg px-4 py-3 text-sm font-medium", tone === "dark" ? "bg-white/10 text-white" : "bg-ky-success-bg text-ky-success")}>
        <CheckCircle2 className="size-5" aria-hidden /> You&apos;re on the list. We&apos;ll email you at launch.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative w-full max-w-md">
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor={`wl-${interest}`} className="sr-only">Email</label>
        <Input id={`wl-${interest}`} name="email" type="email" required autoComplete="email" placeholder={placeholder} className="h-12" />
        <Button type="submit" size="lg" loading={status === "sending"} loadingText="Joining…" className={cn(tone === "dark" && "bg-white text-ky-brand-800 hover:bg-ky-brand-50")}>
          {button} <ArrowRight aria-hidden />
        </Button>
      </div>
      {/* Honeypot for bots: hidden from people and screen readers. */}
      <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
        <input name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <Turnstile onToken={setTurnstileToken} resetKey={turnstileReset} className="mt-2" />
      {status === "error" && <p role="alert" className="mt-2 text-sm text-ky-danger">Couldn&apos;t sign you up. Please try again.</p>}
    </form>
  );
}
