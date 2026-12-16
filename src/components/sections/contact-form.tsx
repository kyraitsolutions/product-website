"use client";

import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/field";
import { SelectField } from "@/components/ui/select-field";
import { countryOptions, dialFor } from "@/data/countries";
import { contact, services } from "@/data/site";
import { env } from "@/lib/env";

type Status = "idle" | "sending" | "sent" | "error";

/** Sends the enquiry to Kyra's own CRM through its lead webhook. */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [country, setCountry] = useState("IN");
  const [service, setService] = useState("");
  const [serviceError, setServiceError] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!service) {
      setServiceError(true);
      return;
    }
    const form = new FormData(e.currentTarget);
    const phone = `+${dialFor(country)} ${String(form.get("phone") ?? "").trim()}`;
    setStatus("sending");
    try {
      const res = await fetch(env.leadWebhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${env.leadWebhookToken}` },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          phone,
          message: String(form.get("message") ?? "").trim() || "Interested in your service",
          // Same shape the live site sends; the webhook expects these keys.
          mobile: "",
          description: "",
          company: "",
          title: "",
          website: "",
          customFields: { service },
        }),
      });
      if (!res.ok) throw new Error(`Webhook replied ${res.status}`);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="relative rounded-[24px] border border-ky-border bg-ky-bg-surface p-6 shadow-ky-md sm:p-8">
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
            <h3 className="mt-6 font-ky-heading text-xl font-semibold text-ky-text">Thanks — we&apos;ve got it</h3>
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
                <SelectField
                  value={country}
                  onChange={setCountry}
                  options={countryOptions}
                  searchPlaceholder="Search country"
                  className="w-[112px] shrink-0"
                  renderValue={(o) => <span className="font-medium text-ky-text">{o.hint}</span>}
                />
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
            <div className="sm:col-span-2">
              <Button type="submit" size="lg" className="w-full" loading={status === "sending"} loadingText="Sending…">
                <Send aria-hidden /> Send message
              </Button>
              {status === "error" && (
                <p role="alert" className="mt-3 text-center text-sm text-ky-danger">
                  Couldn&apos;t send right now. Please email{" "}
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
