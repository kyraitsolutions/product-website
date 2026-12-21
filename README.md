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
| Products `/product/*` | `src/app/product/<product>/data.ts` |
| WhatsApp link & QR tool | `src/app/product/whatsapp-link-qr/data.ts` |
| Pricing `/pricing` | plans: `src/data/pricing.ts`; page text and FAQ: `src/app/pricing/data.ts` |
| About, Contact, Team, Careers, AI Sales Agent | `src/app/<page>/data.ts` |
| Job openings | `src/app/careers/data.ts` (`jobs`); each job gets its own `/careers/<id>` page |
| Privacy, Terms, Cookies, Trust & Security | `src/app/<page>/data.ts` |
| Menu, footer, contact details, social links, product list | `src/data/site.ts` |

Titles use `{ title, highlight }`. The `highlight` words appear in the brand gradient.

**Product steps:** each step has a `description` (2–4 sentences) and up to three `points`
(a short checklist). Keep both true to what the step's screenshot shows.

**Hidden pages:** the Team page (`/team`) is switched off: it returns 404 and is out of the
menu and sitemap. To bring it back, set `TEAM_PAGE_LIVE = true` in `src/app/team/page.tsx`,
restore the link in `companyLinks` (`src/data/site.ts`) and add `/team` back to `src/app/sitemap.ts`.

### Later: careers connected to the dashboard

The Kyra dashboard has no jobs or careers module yet, so open roles live in
`src/app/careers/data.ts` and applicants apply by email. When the dashboard gets one:

- Post and close jobs from the dashboard; the website reads them from the API (rebuild or
  revalidate on change) instead of `jobs` in `data.ts`.
- Replace the email "Apply now" with an application form (name, email, phone, resume upload,
  cover note) that creates an applicant in the dashboard.
- Keep the URL shape `/careers/<id>` so existing links and the sitemap keep working.

**Adding a product:** copy one folder in `src/app/product/` (for example `lead-centre`),
rename it, edit its `data.ts`, and add it to `productGroups` in `src/data/site.ts`. The menu,
footer, related-products strip and sitemap then pick it up.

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

Put images in `public/images/...` at the paths listed in **[IMAGE-PROMPTS.md](IMAGE-PROMPTS.md)**.
That file has a prompt for each image. A missing image shows a placeholder, so pages never break.
Run a new build to pick up added images.

## Environment variables

Copy `.env.example` to `.env.local` for local work. In Vercel, set the same variables under
Project → Settings → Environment Variables. Most have the live values as defaults, but
**`NEXT_PUBLIC_LEAD_WEBHOOK_TOKEN` has no default and must be set**, or the contact and
waitlist forms will show an error.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_APP_URL` | The CRM app. The Log in / Start free buttons go to `/login` and `/register` there |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL (used by the sitemap, OG tags and structured data) |
| `NEXT_PUBLIC_LEAD_WEBHOOK_URL` / `_TOKEN` | Where the contact and waitlist forms send leads (Kyra lead webhook) |
| `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_CLARITY_ID` | Google Analytics and Microsoft Clarity |

Never commit `.env` or `.env.local`.

## Deploying

Vercel builds the site with no extra settings (framework preset: Next.js). The live branch is
`pre-prod`. Do the work on a feature branch and merge it only after a review.
