"use client";

import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Send } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/field";
import { SelectField } from "@/components/ui/select-field";
import { Turnstile } from "@/components/ui/turnstile";
import { PhoneCountrySelect } from "@/components/ui/phone-country-select";
import { dialFor } from "@/data/countries";
import { contact, services } from "@/data/site";
import { leadSource } from "@/lib/lead-tracking";

type Status = "idle" | "sending" | "sent" | "error";

/** Where a successful send lands: the conversion page (no header, footer or chat buttons). */
const THANK_YOU = "/thank-you";
/** The same enquiry sent again within this window is not sent twice. */
const REPEAT_WINDOW_MS = 10 * 60 * 1000;
const SENT_KEY = "kyra:last-enquiry";

declare global {
  interface Window { gtag?: (...args: unknown[]) => void }
}

/** A fingerprint of one enquiry, so a double click, a back-button resubmit or a refresh doesn't create a second lead. */
const fingerprint = (email: string, phone: string, service: string) => `${email.trim().toLowerCase()}|${phone.replace(/\D/g, "")}|${service}`;

function sentRecently(key: string) {
  try {
    const last = JSON.parse(localStorage.getItem(SENT_KEY) ?? "null") as { key: string; at: number } | null;
    return !!last && last.key === key && Date.now() - last.at < REPEAT_WINDOW_MS;
  } catch {
    return false;
  }
}

/**
 * Sends the enquiry to this site's /api/lead, which checks it (bots, speed, Turnstile, limits) and
 * forwards it to Kyra's own CRM; then opens the thank-you page.
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  // A ref, not state: it blocks a second submit in the same tick, before React re-renders.
  const sending = useRef(false);
  const [country, setCountry] = useState("IN");
  const [service, setService] = useState("");
  const [serviceError, setServiceError] = useState(false);
  const [errorText, setErrorText] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileReset, setTurnstileReset] = useState(0);
  // When the form appeared: bots send in under a second, people take longer.
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;
    if (!service) {
      setServiceError(true);
      return;
    }
    const form = new FormData(e.currentTarget);
    // Honeypot: people never see this field; bots fill it. Pretend it worked.
    if (String(form.get("company_website") ?? "")) {
      window.location.assign(THANK_YOU);
      return;
    }
    const phone = `+${dialFor(country)} ${String(form.get("phone") ?? "").trim()}`;
    const key = fingerprint(String(form.get("email") ?? ""), phone, service);
    if (sentRecently(key)) {
      window.location.assign(THANK_YOU);
      return;
    }
    sending.current = true;
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "contact",
          name: form.get("name"),
          email: form.get("email"),
          phone,
          message: String(form.get("message") ?? "").trim(),
          service,
          company_website: String(form.get("company_website") ?? ""),
          startedAt: startedAt.current,
          turnstileToken,
          // The page and referrer, for the lead's "Where they came from" card (Kyra adds city and device).
          ...leadSource(),
        }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { message?: string };
        throw new Error(data.message || "");
      }
      try {
        localStorage.setItem(SENT_KEY, JSON.stringify({ key, at: Date.now() }));
      } catch {
        /* private mode: the button lock still stops double clicks */
      }
      window.gtag?.("event", "generate_lead", { form: "contact", service });
      setStatus("sent");
      // A full page load (not client routing): the thank-you page has no chatbot, and analytics
      // records a clean page view for the conversion.
      window.location.assign(THANK_YOU);
    } catch (error) {
      sending.current = false;
      setErrorText(error instanceof Error ? error.message : "");
      setTurnstileReset((n) => n + 1);
      setStatus("error");
    }
  }

  return (
    <div className="relative rounded-ky-xl border border-ky-border bg-ky-bg-surface p-6 shadow-ky-md sm:p-8">
      <AnimatePresence mode="wait" initial={false}>
        {status === "sent" ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex min-h-[420px] flex-col items-center justify-center text-center"
          >
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", bounce: 0.5, delay: 0.1 }}
              className="flex size-16 items-center justify-center rounded-full bg-ky-success-bg text-ky-success"
            >
              <CheckCircle2 className="size-8" aria-hidden />
            </motion.span>
            <h3 className="mt-6 font-ky-heading text-xl font-semibold text-ky-text">Thanks, we&apos;ve got it</h3>
            <p className="mt-2 max-w-sm text-sm leading-6 text-ky-text-secondary">{contact.responseTime}</p>
            <Button variant="secondary" className="mt-6" onClick={() => setStatus("idle")}>Send another message</Button>
          </motion.div>
        ) : (
          <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
            <Field id="cf-name" label="Name" required>
              <Input id="cf-name" name="name" autoComplete="name" placeholder="Your full name" required />
            </Field>
            <Field id="cf-email" label="Work email" required>
              <Input id="cf-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required />
            </Field>
            <Field id="cf-phone" label="Phone" required className="sm:col-span-2">
              <div className="flex gap-2">
                <PhoneCountrySelect value={country} onChange={setCountry} />
                <Input id="cf-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel-national" placeholder="98765 43210" pattern="[0-9 ()-]{6,}" required />
              </div>
            </Field>
            <Field id="cf-service" label="Interested in" required error={serviceError ? "Choose what you're interested in" : undefined} className="sm:col-span-2">
              <SelectField
                id="cf-service"
                value={service}
                onChange={(v) => { setService(v); setServiceError(false); }}
                options={services.map((s) => ({ value: s, label: s }))}
                placeholder="Select a service"
                invalid={serviceError}
                required
              />
            </Field>
            <Field id="cf-message" label="Message" className="sm:col-span-2">
              <Textarea id="cf-message" name="message" rows={4} placeholder="Tell us a little about your business and what you need." />
            </Field>
            {/* Honeypot for bots: hidden from people and screen readers. */}
            <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
              <label htmlFor="cf-company-website">Leave this empty</label>
              <input id="cf-company-website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            <Turnstile onToken={setTurnstileToken} resetKey={turnstileReset} className="sm:col-span-2" />
            <div className="sm:col-span-2">
              <Button type="submit" disabled={status === "sending"} size="lg" className="w-full" loading={status === "sending"} loadingText="Sending…">
                <Send aria-hidden /> Send message
              </Button>
              {status === "error" && (
                <p role="alert" className="mt-3 text-center text-sm text-ky-danger">
                  {errorText ? `${errorText} ` : "Couldn't send right now. "}Or email{" "}
                  <a className="underline" href={`mailto:${contact.email}`}>{contact.email}</a> or call {contact.phone}.
                </p>
              )}
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
