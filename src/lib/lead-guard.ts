// Server only: imported by src/app/api/lead/route.ts, never by a page or component.
//
// Server-side checks for the website's lead forms (contact, waitlist). The forms post to
// /api/lead on this site; only that route knows the Kyra webhook token, so no bot can read it from
// the page and post leads straight to the API. A lead is only forwarded when it passes:
//   1. the hidden "company_website" field is empty (people never see it, bots fill it),
//   2. the form was on screen for at least MIN_FILL_MS (bots submit instantly),
//   3. Cloudflare Turnstile confirms a person (when TURNSTILE_SECRET_KEY is set),
//   4. at most RATE_LIMIT sends per visitor IP in RATE_WINDOW_MS (per server instance),
//   5. the fields look like a real enquiry (valid email / phone, no link spam).

export const MIN_FILL_MS = 2500;
const MAX_FORM_AGE_MS = 24 * 60 * 60 * 1000;
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;

export type TLeadKind = "contact" | "waitlist";

export type TLeadInput = {
  kind: TLeadKind;
  name: string;
  email: string;
  phone: string;
  message: string;
  service: string;
  sourceUrl: string;
  referrer: string;
  /** Honeypot. */
  companyWebsite: string;
  /** When the form appeared (ms since epoch, from the browser). */
  startedAt: number;
  turnstileToken: string;
};

const str = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,24}$/i;
const LINK = /(https?:\/\/|www\.)\S+/gi;

export function parseLeadInput(body: unknown): TLeadInput | null {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const b = body as Record<string, unknown>;
  const kind = b.kind === "waitlist" ? "waitlist" : b.kind === "contact" ? "contact" : null;
  if (!kind) return null;
  return {
    kind,
    name: str(b.name, 120),
    email: str(b.email, 254).toLowerCase(),
    phone: str(b.phone, 40),
    message: str(b.message, 3000),
    service: str(b.service, 120),
    sourceUrl: str(b.source_url, 1000),
    referrer: str(b.referrer, 1000),
    companyWebsite: str(b.company_website, 300),
    startedAt: typeof b.startedAt === "number" && Number.isFinite(b.startedAt) ? b.startedAt : 0,
    turnstileToken: str(b.turnstileToken, 4096),
  };
}

export type TGuardResult = { ok: true } | { ok: false; reason: "honeypot" | "too_fast" | "expired" | "invalid" | "spam"; silent: boolean };

/** Checks 1, 2 and 5. `silent`: tell the browser it worked (a bot learns nothing), but send nothing. */
export function checkLead(input: TLeadInput, now = Date.now()): TGuardResult {
  if (input.companyWebsite) return { ok: false, reason: "honeypot", silent: true };
  const age = now - input.startedAt;
  if (!input.startedAt || age < MIN_FILL_MS) return { ok: false, reason: "too_fast", silent: true };
  if (age > MAX_FORM_AGE_MS) return { ok: false, reason: "expired", silent: false };
  if (!EMAIL.test(input.email)) return { ok: false, reason: "invalid", silent: false };
  if (input.kind === "contact") {
    if (input.name.length < 2 || !input.service) return { ok: false, reason: "invalid", silent: false };
    const digits = input.phone.replace(/\D/g, "");
    if (digits.length < 8 || digits.length > 15) return { ok: false, reason: "invalid", silent: false };
  }
  // Names never hold links; messages with several links are spam.
  if (LINK.test(input.name)) return { ok: false, reason: "spam", silent: true };
  LINK.lastIndex = 0;
  if ((input.message.match(LINK) ?? []).length > 2) return { ok: false, reason: "spam", silent: true };
  return { ok: true };
}

const hits = new Map<string, number[]>();

/** Check 4: true while this IP is under the limit (and counts the send). */
export function underRateLimit(ip: string, now = Date.now()) {
  if (!ip) return true;
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    hits.set(ip, recent);
    return false;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) if (!times.some((t) => now - t < RATE_WINDOW_MS)) hits.delete(key);
  }
  return true;
}

export const turnstileEnabled = () => Boolean(process.env.TURNSTILE_SECRET_KEY);

/** Check 3: Cloudflare says a person solved the (usually invisible) challenge. Skipped when not set up. */
export async function verifyTurnstile(token: string, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token, ...(ip ? { remoteip: ip } : {}) }).toString(),
      signal: AbortSignal.timeout(8000),
    });
    const data = (await res.json().catch(() => ({}))) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

/** The visitor's own address, as Vercel passes it on. */
export function visitorIpOf(headers: Headers) {
  return (headers.get("x-forwarded-for") ?? headers.get("x-real-ip") ?? "").split(",")[0]?.trim() ?? "";
}

/** The Kyra lead webhook body: the same keys the forms always sent, plus who the visitor was. */
export function webhookBody(input: TLeadInput, ip: string, userAgent: string) {
  const contact = input.kind === "contact";
  return {
    name: contact ? input.name : input.email.split("@")[0],
    email: input.email,
    phone: contact ? input.phone : "",
    message: contact ? input.message || "Interested in your service" : `Waitlist: ${input.service}`,
    mobile: "",
    description: "",
    company: "",
    title: "",
    website: "",
    customFields: { service: input.service },
    source_url: input.sourceUrl,
    referrer: input.referrer,
    // Sent by this server: Kyra takes the visitor's place and device from these, not from the request.
    ip,
    user_agent: userAgent,
  };
}

export const leadWebhook = () => ({
  url: process.env.LEAD_WEBHOOK_URL || process.env.NEXT_PUBLIC_LEAD_WEBHOOK_URL || "https://api.v1.kyraitsolutions.com/api/webhook/6a7c854242116e6531df0bcb/lead",
  // LEAD_WEBHOOK_TOKEN is the server-only one; the old NEXT_PUBLIC_ name still works until it is renamed.
  token: process.env.LEAD_WEBHOOK_TOKEN || process.env.NEXT_PUBLIC_LEAD_WEBHOOK_TOKEN || "",
});
