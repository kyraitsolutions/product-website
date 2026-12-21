"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, CheckCircle2, FileText, Send, UploadCloud, X } from "lucide-react";
import Link from "next/link";
import { useRef, useState, type DragEvent, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/field";
import { PhoneCountrySelect } from "@/components/ui/phone-country-select";
import { SelectField } from "@/components/ui/select-field";
import { dialFor } from "@/data/countries";
import { contact } from "@/data/site";
import { cn } from "@/lib/utils";

// The job application form. It goes straight to the Kyra dashboard (Company › Careers ›
// Applications); the resume is emailed to HR and not stored.

const MAX_BYTES = 5 * 1024 * 1024;
const TYPES = [".pdf", ".doc", ".docx"];

const EXPERIENCE = ["Fresher", "Less than 1 year", "1–2 years", "2–4 years", "4–7 years", "7+ years"].map((v) => ({ value: v, label: v }));
const NOTICE = ["Can join immediately", "15 days", "30 days", "60 days", "90 days"].map((v) => ({ value: v, label: v }));

type Errors = Partial<Record<"name" | "email" | "phone" | "resume" | "consent" | "linkedinUrl" | "portfolioUrl" | "form", string>>;

declare global {
  interface Window { gtag?: (...args: unknown[]) => void }
}

/** Problems with a chosen file, in the applicant's words. */
export function resumeProblem(file: File | null): string | undefined {
  if (!file) return "Attach your resume.";
  const name = file.name.toLowerCase();
  if (!TYPES.some((t) => name.endsWith(t))) return "Attach a PDF or Word file (.pdf, .doc, .docx).";
  if (file.size > MAX_BYTES) return "Your resume is over 5 MB. Please attach a smaller file.";
  if (file.size === 0) return "This file is empty. Please choose another.";
  return undefined;
}

const sizeLabel = (bytes: number) => (bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`);

export function JobApplicationForm({ applyUrl, jobId, jobTitle }: { applyUrl: string; jobId?: string; jobTitle?: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const sending = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [country, setCountry] = useState("IN");
  const [experience, setExperience] = useState("");
  const [notice, setNotice] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  const clear = (key: keyof Errors) => setErrors((e) => (e[key] || e.form ? { ...e, [key]: undefined, form: undefined } : e));

  const pick = (chosen: File | null | undefined) => {
    if (!chosen) return;
    setFile(chosen);
    setErrors((e) => ({ ...e, resume: resumeProblem(chosen), form: undefined }));
  };

  const onDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setDragging(false);
    pick(event.dataTransfer.files?.[0]);
  };

  const focusFirst = (found: Errors) => {
    const order: (keyof Errors)[] = ["name", "email", "phone", "linkedinUrl", "portfolioUrl", "resume", "consent"];
    const first = order.find((key) => found[key]);
    if (first) document.getElementById(`ja-${first}`)?.focus();
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = new FormData(event.currentTarget);
    const local = String(form.get("phone") ?? "").trim();

    const found: Errors = {};
    if (String(form.get("name") ?? "").trim().length < 2) found.name = "Enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(String(form.get("email") ?? "").trim())) found.email = "Enter a valid email address.";
    if (local.replace(/\D/g, "").length < 6) found.phone = "Enter your phone number.";
    found.resume = resumeProblem(file);
    if (!consent) found.consent = "Please agree so we can process your application.";
    if (Object.values(found).some(Boolean)) {
      setErrors(found);
      focusFirst(found);
      return;
    }

    // Bots fill the hidden field: pretend it worked.
    if (String(form.get("website") ?? "")) {
      setStatus("sent");
      return;
    }

    const body = new FormData();
    body.set("job", jobId ?? "");
    for (const key of ["name", "email", "currentLocation", "currentCompany", "linkedinUrl", "portfolioUrl", "coverNote"]) body.set(key, String(form.get(key) ?? "").trim());
    body.set("phone", `+${dialFor(country)} ${local}`);
    body.set("experience", experience);
    body.set("noticePeriod", notice);
    body.set("consent", "true");
    // Where they came from (job page, campaign links), for HR's report.
    const params = new URLSearchParams(window.location.search);
    body.set("page", window.location.href.split("#")[0]);
    body.set("referrer", document.referrer);
    body.set("utmSource", params.get("utm_source") ?? "");
    body.set("utmMedium", params.get("utm_medium") ?? "");
    body.set("utmCampaign", params.get("utm_campaign") ?? "");
    body.set("resume", file!);

    sending.current = true;
    setStatus("sending");
    setErrors({});
    try {
      const res = await fetch(applyUrl, { method: "POST", body });
      const data = (await res.json().catch(() => ({}))) as { responseMessage?: string; errors?: { fields?: Record<string, string> }[] };
      if (!res.ok) {
        const fields = (data.errors?.[0]?.fields ?? {}) as Errors;
        const message = data.responseMessage || "Something went wrong. Please try again.";
        const next: Errors = { ...fields, form: message };
        setErrors(next);
        focusFirst(next);
        sending.current = false;
        setStatus("idle");
        return;
      }
      window.gtag?.("event", "job_application", { job: jobId || "general" });
      setStatus("sent");
      formRef.current?.closest("section")?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch {
      sending.current = false;
      setStatus("idle");
      setErrors({ form: `You seem to be offline. Check your connection and try again, or email your resume to ${contact.careersEmail}.` });
    }
  }

  return (
    <div className="relative rounded-ky-xl border border-ky-border bg-ky-bg-surface p-6 shadow-ky-md sm:p-8">
      <AnimatePresence mode="wait" initial={false}>
        {status === "sent" ? (
          <motion.div key="sent" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="flex min-h-[360px] flex-col items-center justify-center text-center" role="status">
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.5, delay: 0.1 }} className="flex size-16 items-center justify-center rounded-full bg-ky-success-bg text-ky-success">
              <CheckCircle2 className="size-8" aria-hidden />
            </motion.span>
            <h3 className="mt-6 font-ky-heading text-xl font-semibold text-ky-text">Application sent</h3>
            <p className="mt-2 max-w-md text-sm leading-6 text-ky-text-secondary">
              Thank you for applying{jobTitle ? ` for ${jobTitle}` : ""}. We&apos;ve emailed you a confirmation. Our team reads every application and will contact you if your profile is a match, usually within 7 working days.
            </p>
            <Button asChild variant="secondary" className="mt-6">
              <Link href="/careers#openings">See other openings</Link>
            </Button>
          </motion.div>
        ) : (
          <motion.form key="form" ref={formRef} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
            <Field id="ja-name" label="Full name" required error={errors.name}>
              <Input id="ja-name" name="name" autoComplete="name" placeholder="Your full name" maxLength={100} aria-invalid={!!errors.name} onChange={() => clear("name")} />
            </Field>
            <Field id="ja-email" label="Email" required error={errors.email}>
              <Input id="ja-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={200} aria-invalid={!!errors.email} onChange={() => clear("email")} />
            </Field>
            <Field id="ja-phone" label="Phone" required error={errors.phone}>
              <div className="flex gap-2">
                <PhoneCountrySelect value={country} onChange={setCountry} />
                <Input id="ja-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel-national" placeholder="98765 43210" maxLength={20} aria-invalid={!!errors.phone} onChange={() => clear("phone")} />
              </div>
            </Field>
            <Field id="ja-city" label="Current city">
              <Input id="ja-city" name="currentLocation" autoComplete="address-level2" placeholder="Noida" maxLength={120} />
            </Field>
            <Field id="ja-experience" label="Work experience">
              <SelectField id="ja-experience" value={experience} onChange={setExperience} options={EXPERIENCE} placeholder="Choose" />
            </Field>
            <Field id="ja-notice" label="When can you join?">
              <SelectField id="ja-notice" value={notice} onChange={setNotice} options={NOTICE} placeholder="Choose" />
            </Field>
            <Field id="ja-company" label="Current company" hint="Leave empty if you're not working right now.">
              <Input id="ja-company" name="currentCompany" autoComplete="organization" maxLength={120} />
            </Field>
            <Field id="ja-linkedinUrl" label="LinkedIn profile" error={errors.linkedinUrl}>
              <Input id="ja-linkedinUrl" name="linkedinUrl" type="url" inputMode="url" placeholder="linkedin.com/in/your-name" maxLength={500} aria-invalid={!!errors.linkedinUrl} onChange={() => clear("linkedinUrl")} />
            </Field>
            <Field id="ja-portfolioUrl" label="Portfolio, GitHub or website" error={errors.portfolioUrl} className="sm:col-span-2">
              <Input id="ja-portfolioUrl" name="portfolioUrl" type="url" inputMode="url" placeholder="github.com/your-name" maxLength={500} aria-invalid={!!errors.portfolioUrl} onChange={() => clear("portfolioUrl")} />
            </Field>

            <Field id="ja-resume" label="Resume" required error={errors.resume} hint="PDF or Word, up to 5 MB." className="sm:col-span-2">
              {file && !errors.resume ? (
                <div className="flex items-center gap-3 rounded-[10px] border border-ky-border-strong bg-ky-bg-surface-sunken px-3 py-2.5">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-ky-md bg-ky-primary-subtle text-ky-primary-text">
                    <FileText className="size-4" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-ky-text">{file.name}</span>
                    <span className="text-xs text-ky-text-secondary">{sizeLabel(file.size)}</span>
                  </span>
                  <button
                    type="button"
                    aria-label="Remove resume"
                    onClick={() => {
                      setFile(null);
                      if (fileRef.current) fileRef.current.value = "";
                    }}
                    className="flex size-9 items-center justify-center rounded-ky-md text-ky-text-secondary outline-none hover:bg-ky-bg-surface hover:text-ky-danger focus-visible:ring-[3px] focus-visible:ring-ky-ring"
                  >
                    <X className="size-4" aria-hidden />
                  </button>
                </div>
              ) : (
                <label
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragging(true);
                  }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={onDrop}
                  className={cn(
                    "flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[10px] border-2 border-dashed px-4 py-7 text-center transition-colors focus-within:ring-[3px] focus-within:ring-ky-ring",
                    dragging ? "border-ky-primary bg-ky-primary-subtle" : errors.resume ? "border-ky-danger" : "border-ky-border-strong hover:border-ky-primary",
                  )}
                >
                  <UploadCloud className="size-6 text-ky-primary-text" aria-hidden />
                  <span className="text-sm font-semibold text-ky-text">Choose a file or drop it here</span>
                  <span className="text-xs text-ky-text-secondary">PDF, DOC or DOCX</span>
                  <input
                    ref={fileRef}
                    id="ja-resume"
                    type="file"
                    accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    className="sr-only"
                    aria-invalid={!!errors.resume}
                    onChange={(e) => pick(e.target.files?.[0])}
                  />
                </label>
              )}
            </Field>

            <Field id="ja-cover" label="Why are you a good fit?" hint="Optional. A few lines about you and what you'd like to work on." className="sm:col-span-2">
              <Textarea id="ja-cover" name="coverNote" rows={4} maxLength={3000} />
            </Field>

            <div className="sm:col-span-2">
              <label htmlFor="ja-consent" className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-ky-text-secondary">
                <span className="relative mt-0.5 flex size-[18px] shrink-0">
                  <input
                    id="ja-consent"
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => {
                      setConsent(e.target.checked);
                      clear("consent");
                    }}
                    aria-invalid={!!errors.consent}
                    className={cn(
                      "peer size-[18px] cursor-pointer appearance-none rounded-[5px] border bg-ky-bg-surface outline-none transition-colors checked:border-ky-primary checked:bg-ky-primary focus-visible:ring-[3px] focus-visible:ring-ky-ring",
                      errors.consent ? "border-ky-danger" : "border-ky-border-strong",
                    )}
                  />
                  <Check className="pointer-events-none absolute inset-0 m-auto hidden size-3.5 text-ky-primary-foreground peer-checked:block" aria-hidden />
                </span>
                <span>
                  I agree that Kyra IT Solutions may use these details and my resume to consider me for this and future roles. See our{" "}
                  <Link href="/privacy-policy" className="font-medium text-ky-primary-text underline-offset-4 hover:underline">
                    privacy policy
                  </Link>
                  .
                </span>
              </label>
              {errors.consent && <p className="mt-1 pl-[30px] text-xs text-ky-danger">{errors.consent}</p>}
            </div>

            {/* Honeypot for bots: hidden from people and screen readers. */}
            <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
              <label htmlFor="ja-website">Leave this empty</label>
              <input id="ja-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="sm:col-span-2">
              <Button type="submit" size="lg" className="w-full" loading={status === "sending"} loadingText="Sending your application…">
                <Send aria-hidden /> Send application
              </Button>
              {errors.form && (
                <p role="alert" className="mt-3 text-center text-sm text-ky-danger">
                  {errors.form}
                </p>
              )}
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
