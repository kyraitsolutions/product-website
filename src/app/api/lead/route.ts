import { NextResponse, type NextRequest } from "next/server";

import { checkLead, leadWebhook, parseLeadInput, underRateLimit, verifyTurnstile, visitorIpOf, webhookBody } from "@/lib/lead-guard";

// POST /api/lead: the contact and waitlist forms send here; this route checks the lead
// (src/lib/lead-guard.ts) and only then forwards it to Kyra's lead webhook with the server-only token.

export const dynamic = "force-dynamic";

const ok = () => NextResponse.json({ ok: true });
const refuse = (status: number, message: string) => NextResponse.json({ ok: false, message }, { status });

export async function POST(request: NextRequest) {
  // Only this site's own pages may post here.
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.nextUrl.host) return refuse(403, "Not allowed.");

  const input = parseLeadInput(await request.json().catch(() => null));
  if (!input) return refuse(400, "Please fill in the form again.");

  const verdict = checkLead(input);
  if (!verdict.ok) {
    if (verdict.silent) return ok();
    return refuse(400, verdict.reason === "expired" ? "The page was open too long. Refresh it and send again." : "Please check your email and phone number.");
  }

  const ip = visitorIpOf(request.headers);
  if (!underRateLimit(ip)) return refuse(429, "Too many messages from this connection. Please try again in a few minutes.");
  if (!(await verifyTurnstile(input.turnstileToken, ip))) return refuse(400, "Please confirm you're not a robot and send again.");

  const { url, token } = leadWebhook();
  if (!token) return refuse(503, "The form isn't set up yet. Please email us instead.");

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        // Starts with "node": Kyra treats it as a server and reads the visitor from the body.
        "User-Agent": "node-kyra-website/1.0",
      },
      body: JSON.stringify(webhookBody(input, ip, request.headers.get("user-agent") ?? "")),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) return refuse(502, "We couldn't send your message. Please try again.");
  } catch {
    return refuse(502, "We couldn't send your message. Please try again.");
  }
  return ok();
}
