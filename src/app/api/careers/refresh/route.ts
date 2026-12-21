import { timingSafeEqual } from "node:crypto";
import { revalidatePath } from "next/cache";

// POST /api/careers/refresh with "Authorization: Bearer <CAREERS_REVALIDATE_SECRET>".
// The Kyra backend calls this when a job is added, edited, opened, closed or deleted, so the
// careers pages update at once instead of within 5 minutes. Body (optional): { slugs: string[] }.

export const dynamic = "force-dynamic";

const same = (a: string, b: string) => {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

export async function POST(request: Request) {
  const secret = process.env.CAREERS_REVALIDATE_SECRET ?? "";
  const token = (request.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!secret || !token || !same(token, secret)) {
    return Response.json({ ok: false }, { status: 401 });
  }

  const body = (await request.json().catch(() => ({}))) as { slugs?: unknown };
  const slugs = Array.isArray(body.slugs) ? body.slugs.filter((s): s is string => typeof s === "string" && /^[a-z0-9-]{1,80}$/.test(s)).slice(0, 20) : [];

  revalidatePath("/careers");
  revalidatePath("/sitemap.xml");
  for (const slug of slugs) revalidatePath(`/careers/${slug}`);
  // A job that's new or renamed has no page yet: refresh every job page to be safe.
  if (!slugs.length) revalidatePath("/careers/[jobId]", "page");

  return Response.json({ ok: true, refreshed: ["/careers", ...slugs.map((s) => `/careers/${s}`)] });
}
