# Kyra website

The marketing site for Kyra (kyraitsolutions.com). It is built with Next.js 16 (App Router),
React 19, Tailwind CSS 4 and Motion. Every page is pre-rendered as static HTML at build time.
Fonts and colours match the Kyra dashboard: Montserrat for headings, Inter for UI text, and
brand pink `#D6336C`. There is a light, dark and system theme.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build; every route is static
npm run typecheck && npm run lint
```

## Changing content

Each page keeps its text in its own `data.ts`, next to its `page.tsx`. To change wording,
prices, FAQs, links or images, edit only that file. You don't need to touch layout code.

| Page | Edit |
| --- | --- |
| Home `/` | `src/app/(home)/data.ts` |
| All products `/product` | page text: `src/app/(site)/product/data.ts`; cards: `productGroups` in `src/data/site.ts` |
| Products `/product/<slug>` | `src/app/(site)/product/_content/<slug>.ts` |
| WhatsApp link & QR tool | `src/app/product/whatsapp-link-qr/data.ts` |
| Pricing `/pricing` | plans: `src/data/pricing.ts`; page text and FAQ: `src/app/pricing/data.ts` |
| Contact `/contact-us` | `src/app/(site)/contact-us/data.ts` (the old `/contact` redirects here) |
| About, Team, Careers, AI Sales Agent | `src/app/<page>/data.ts` |
| Job openings | The Kyra dashboard, Company › Careers (see below). Without it: `src/app/(site)/careers/data.ts` |
| Privacy, Terms, Cookies, Trust & Security | `src/app/<page>/data.ts` |
| Menu, footer, contact details, social links, product list | `src/data/site.ts` |

Titles use `{ title, highlight }`. The `highlight` words appear in the brand gradient.

**Product steps:** each step has a `description` (2–4 sentences) and up to three `points`
(a short checklist). Keep both true to what the step's screenshot shows.

**Hidden pages:** the Team page (`/team`) is switched off: it returns 404 and is out of the
menu and sitemap. To bring it back, set `TEAM_PAGE_LIVE = true` in `src/app/team/page.tsx`,
restore the link in `companyLinks` (`src/data/site.ts`) and add `/team` back to `src/app/sitemap.ts`.

### Careers: managed in the Kyra dashboard

Jobs and applications live in the Kyra dashboard, **Company › Careers**, in Kyra's own workspace
(`kyraWorkspaceId` in `src/data/site.ts`). There is no setting to switch: the site always asks the
dashboard API first.

- The careers page and each `/careers/<job>` page show the dashboard's **open** jobs. Draft, closed
  and expired jobs aren't shown, and their pages return 404. Pages refresh at most every 5 minutes.
- Each job page ends with an application form (name, email, phone, city, experience, notice period,
  company, LinkedIn, portfolio, resume, a short note, consent). "Don't see the right role?" has the
  same form for general applications. Applications go straight to the dashboard, and the resume is
  emailed to the addresses in the dashboard's Careers › Settings (or the workspace email); it isn't stored. The applicant gets a confirmation email.
- Each job page carries Google "JobPosting" data, so open roles can show in Google's job search.
- If the API can't be reached while building, the build stops rather than publishing an empty
  careers page; an already-published page stays as it was.

While Careers isn't live for the workspace (backend not deployed yet, or switched off by Kyra), the
API answers 404 and the site falls back to the jobs in `src/app/(site)/careers/data.ts` with "apply by
email", so the page is never empty. Once it is live, `jobs` in `data.ts` can be deleted.

**Product pages:** every `/product/<slug>` page is built by one dynamic route,
`src/app/(site)/product/[slug]/page.tsx`, from that product's file in `src/app/(site)/product/_content/`.
Unknown slugs return 404. The WhatsApp Link & QR tool keeps its own folder because it has a generator.

**Adding a product:** copy one file in `src/app/(site)/product/_content/` (for example `lead-centre.ts`),
rename it to the new slug, edit it, add it to `products` in `_content/index.ts`, and add it to
`productGroups` in `src/data/site.ts`. The menu, footer, All products page, related-products strip
and sitemap then pick it up.

**Hiding a product:** add its slug to `hiddenProducts` in `_content/index.ts` and take it out of
`productGroups`. Its page returns 404 and leaves the sitemap; its content file stays. Careers & Hiring
(`/product/careers-hiring`) is hidden this way for now.

## Folder layout

```
src/
  app/                      routes; each page = page.tsx + data.ts (+ _components/ if needed)
    (home)/                 the home page
    product/_components/    the shared product-page template
    <page>/_components/     components only that page uses
  components/               components shared across pages
    layout/                 header, mega menu, mobile menu, footer, theme toggle
    sections/               page sections (hero, FAQ, pricing, contact form, legal doc…)
    ui/                     button, inputs, SelectField dropdown
    motion/                 Reveal / Stagger scroll animations, CountUp
  data/                     content shared across pages (site.ts, pricing.ts, countries.ts)
  lib/                      env, helpers
```

Rule: a component used by one page goes in that page's `_components/`. A component used by
two or more pages goes in `src/components/`.

Dropdowns always use `components/ui/select-field.tsx`. It supports search and full keyboard
control, and works on phones. Don't use a native `<select>`. Buttons use `components/ui/button.tsx`.

## Images

Put images in `public/images/...` at the paths the pages use (`src/components/sections/image-slot.tsx`).
That file has a prompt for each image. A missing image shows a placeholder, so pages never break.
Run a new build to pick up added images.

## Environment variables

Copy `.env.example` to `.env.local` for local work. In Vercel, set the same variables under
Project → Settings → Environment Variables. Most have the live values as defaults, but
**`LEAD_WEBHOOK_TOKEN` has no default and must be set**, or the contact and waitlist forms will
show an error. It is server-only (no `NEXT_PUBLIC_`): the forms post to `/api/lead` on this site,
which checks the lead and forwards it to Kyra, so the token never reaches the browser.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_APP_URL` | The CRM app. The Log in / Start free buttons go to `/login` and `/register` there |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL, `https://www.kyraitsolutions.com` (the address Vercel redirects to). Used by the sitemap, OG tags and structured data |
| `LEAD_WEBHOOK_URL` / `LEAD_WEBHOOK_TOKEN` | Server only. Where `/api/lead` forwards checked contact and waitlist leads (Kyra lead webhook) |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile bot check on the forms (set both, or neither) |
| `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_CLARITY_ID` | Google Analytics and Microsoft Clarity |
| `NEXT_PUBLIC_API_URL` | The Kyra API (default `https://api.v1.kyraitsolutions.com`), for careers jobs and applications |

Never commit `.env` or `.env.local`.

## Bots and fake leads

- **Crawlers** (`src/proxy.ts` + `src/app/robots.ts`, kept in step): only crawlers that bring
  visitors or ad revenue may read the site. That is Google (search, ads, Merchant), Bing, DuckDuckGo,
  ChatGPT search (`OAI-SearchBot`, `ChatGPT-User`), Perplexity, and Meta / LinkedIn link previews.
  AI training crawlers (GPTBot, ClaudeBot, CCBot, Bytespider, meta-externalagent and others), SEO
  scrapers, headless browsers and scripts get 403.
- **Forms** (`src/app/api/lead/route.ts` + `src/lib/lead-guard.ts`): the contact and waitlist forms
  post to `/api/lead`, never straight to the CRM. It refuses other sites (403), drops bots without
  telling them (hidden honeypot field, sent in under 2.5 s, link spam), limits each visitor to 5
  leads per 10 minutes (429), and checks Cloudflare Turnstile when its keys are set. Only then does
  it forward the lead, with the visitor's IP and browser, to the Kyra lead webhook.
- The careers form still posts to the Kyra API, which has its own honeypot and hourly limit.

## Deploying

`vercel.json` tells Vercel to build this as Next.js. The live branch is
`pre-prod`. Do the work on a feature branch and merge it only after a review.
