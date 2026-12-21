# Image prompts

Every image on the site has a fixed path. Save the file at that path inside `public/`. It
appears on the next build. Until then, the page shows a neat placeholder. You don't need to
change any code.

| Where | Size (px) | Format |
| --- | --- | --- |
| Home showcase tabs | 1600 × 1000 (16:10) | `.webp` |
| Product pages (hero + steps) | 1280 × 960 (4:3) | `.webp` |
| About story | 1280 × 960 (4:3) | `.webp` |
| Team photos | square, at least 600 × 600 | `.webp` |
| Page banners (beside the page title) | 1200 × 900 (4:3) | `.webp` |

Keep each file under about 250 KB (`squoosh.app` or Figma's WebP export works). Next.js resizes
images per device. File names must match exactly, in lower case.

## Make them all in one go

All the AI images are done (21 Dec 2026). If you add new image slots later, paste the list of
missing paths into an AI tool with this rule set: make every image in order without asking
questions; use the prompt and style paragraph from this file; save each as `.webp` under 250 KB
at its exact path, or, if the tool can't save files (Figma), place each on the canvas as its own
frame named with its path; never report an image as done unless it is saved or on the canvas.

Tools often save as PNG and add `.png` to the name (`hero.webp.png`). That's fine: convert to
real WebP before committing (`squoosh.app`, or ask Claude), and never keep two copies.

## House style (add this to every prompt)

> Clean SaaS product illustration in the Kyra brand style. White and very light pink (#FFF0F6)
> background, brand pink #D6336C as the accent, dark slate (#1F2937) text, soft rounded cards
> (12–16 px radius), subtle shadows, plenty of white space, Inter-style sans-serif UI text,
> crisp flat UI, no gradients on text, no stock-photo people unless asked, no green brand
> colour except WhatsApp's own icon. Realistic but simplified dashboard UI, readable labels,
> no lorem ipsum, no watermarks.

**Best source:** real screenshots of the Kyra dashboard (light mode), cropped to the sizes
above and placed on a soft pink backdrop with a rounded window frame. Use the prompts below
for AI tools (Midjourney, Firefly, Figma AI) or as a brief for a designer. Use a demo account
for any screenshots, never real customer names, numbers or emails.

---

## Still missing (as of 21 Dec 2026)

Until a file is added, the page shows a drawn illustration or initials in its place (never an
empty box). Nothing is missing on any live page; the two rows below are optional real photos.

| File in `public/images/` | Page | What it needs |
| --- | --- | --- |
| `about/team.webp` | About (Our story) | Optional. Uses the Careers banner picture until a real team photo exists; then save it here and point `story.image.src` in `src/app/(site)/about/data.ts` back to it |
| `team/<name>.webp` | Team | Only if the Team page is turned on (it is hidden now: it still has placeholder names) |

Done on 21 Dec 2026: the Careers, About, Trust and legal banners; the AI WhatsApp Bot and
WhatsApp Chatbot heroes; WhatsApp Forms hero and steps 1–3. `banners/contact.webp` is a Figma AI
illustration; to use a photo instead, see Page banners below.

## Page banners: `public/images/banners/`

The picture beside the title on inner pages. 1200 × 900, `.webp`, under 250 KB. Keep the main
subject on the right two-thirds; the frame crops a little on phones. These are photos or 3D
scenes, so **don't** add the house-style UI paragraph above; add this instead:

> Bright, airy, premium corporate look. White and very light pink background tones with
> magenta-pink #D6336C accents (one or two objects, not everything). Soft natural light, shallow
> depth of field, true-to-life colours. No text, no logos, no watermark, no distorted hands.

**Which tool:** Figma AI draws people as flat illustrations (it won't make photo-real people), so for
the Contact and Careers photos use ChatGPT (image), Google Gemini / Imagen, Midjourney, or Adobe
Firefly, or buy a stock photo (Unsplash, Pexels, Adobe Stock: search "Indian customer support
headset office", "Indian startup team office"). Objects and 3D scenes (About, Trust, Legal) work in
Figma AI too. A real photo of the Kyra team is always better than an AI one for About and Careers.

| File | Prompt |
| --- | --- |
| `contact.webp` | Photorealistic DSLR photograph, not an illustration. 85mm lens, f/2, natural window light. A friendly Indian woman in her late 20s working in customer support, wearing a slim black headset with a microphone, smiling naturally and looking just past the camera. She sits at a light wooden desk with an open laptop in a bright modern office. Real skin texture, natural hair, light beige blazer over a white top. Blurred background: white walls, green plants, a hint of soft pink. A pink (#D6336C) coffee mug on the desk. Person on the right third, calm empty space on the left. Editorial corporate photography. |
| `careers.webp` | Photorealistic candid photograph of four young Indian professionals (two women, two men, mid-20s to early 30s, business-casual) collaborating around a white table with laptops and sticky notes in a bright modern startup office in Noida. One person is explaining something on a laptop screen while the others smile and listen. Large windows, green plants, a soft pink (#D6336C) accent wall or cushions in the background. Warm, energetic, inclusive mood. 35mm lens, natural light, shallow depth of field. |
| `about.webp` | Photorealistic close-up of a tidy modern desk: an open laptop showing a clean CRM dashboard with a pink (#D6336C) sidebar and colourful pipeline cards (no readable text), beside a smartphone showing a WhatsApp-style chat with green and white bubbles, a notebook, a pen and a small plant. Soft morning light from a window, very light pink and white tones. Product-photography style, slightly elevated three-quarter angle. No people. |
| `trust.webp` | Clean 3D render on a white and very light pink background: a glossy pink (#D6336C) shield with a white padlock symbol floating above an open silver laptop, with soft translucent glass cards around it (a key, a checkmark, a cloud). Soft studio lighting, gentle shadows, premium fintech style, lots of white space. |
| `legal.webp` | Clean 3D render on a white and very light pink background: a neat stack of white paper documents with a pink (#D6336C) wax seal and a fountain pen, a small checkmark badge floating beside them. Soft studio lighting, gentle shadows, minimal premium style, lots of white space. |
## Home page: `public/images/home/`

| File | Prompt |
| --- | --- |
| `showcase-inbox.webp` | Kyra unified inbox dashboard. Left: conversation list with WhatsApp, Instagram and website-chat icons, unread badges. Centre: an open WhatsApp chat between a customer asking about pricing and an agent replying. Right: a contact panel with name, phone, lead stage "Qualified", tags, and a small "AI summary" card. |
| `showcase-leads.webp` | Kyra Lead Centre. A table of leads with columns Name, Source (WhatsApp / Website / Instagram icons), Stage (coloured pills: New, Contacted, Qualified, Won), Owner avatar, Created. A filter bar at the top and a side panel open on one lead showing an AI summary and an activity timeline. |
| `showcase-chatbot.webp` | Kyra visual chatbot flow builder. A canvas with connected node cards: "Start", "Welcome message", "Ask name", "Ask phone", "Condition: interested?", "Assign to sales", joined by curved pink connectors. A block palette on the left and a node settings panel on the right. |
| `showcase-campaigns.webp` | Kyra WhatsApp campaign report. Top: KPI cards for Sent 12,480, Delivered 98%, Read 81%, Replied 14%. Below: a line chart of reads over 7 days and a recipients table with status pills. A WhatsApp template preview card on the right. |

## Product pages: `public/images/products/<product>/`

Each product needs `hero.webp` plus one image for each step. Describe the step in the prompt
and add the house style.

### `ai-chatbot/`
| File | Prompt |
| --- | --- |
| `hero.webp` | A website chat widget open on a business site. The AI bot answers "Do you deliver to Pune?" with a clear reply and a small "Source: Shipping policy.pdf" chip, then asks for the visitor's email. A small floating "New lead captured" card. |
| `step-1.webp` | Kyra dashboard on the AI Agent settings page: agent name, avatar, status toggle, left sidebar navigation. |
| `step-2.webp` | Upload dialog adding PDF, DOCX and website-URL sources to the AI knowledge base, with progress bars. |
| `step-3.webp` | Knowledge base list of indexed documents with "Ready" status pills, page counts and last-updated dates. |
| `step-4.webp` | Settings form for tone of voice (Friendly / Formal), reply length, and a "Hand off to a human when…" rule. |
| `step-5.webp` | Split view: a website with the AI chatbot open on the left, and the Kyra Lead Centre showing the new lead on the right. |

### `ai-whatsapp-bot/`
| File | Prompt |
| --- | --- |
| `hero.webp` | A phone showing a WhatsApp chat where an AI agent answers a product question, shares a price and books a callback. The Kyra inbox sits faintly behind the phone. |
| `step-1.webp` | Kyra screen connecting a WhatsApp Business number: steps "Connect Meta account → Pick number → Verified ✓". |
| `step-2.webp` | Adding FAQs and documents to the AI agent's knowledge. |
| `step-3.webp` | AI Agent profile card with name, role, language and a list of skill toggles (answer FAQs, capture leads, book demo). |
| `step-4.webp` | Test chat panel beside the agent settings, with a "Go live" button. |

### `whatsapp-chatbot/`
| File | Prompt |
| --- | --- |
| `hero.webp` | A phone with a WhatsApp chat showing quick-reply buttons ("Book appointment", "Pricing", "Talk to us") driven by an automated flow. |
| `step-1.webp` | Connecting a WhatsApp Business number in Kyra settings. |
| `step-2.webp` | Chatflow builder with WhatsApp message, buttons and list blocks connected on a canvas. |
| `step-3.webp` | Keyword trigger settings: keywords "hi", "price", "menu" mapped to flows. |
| `step-4.webp` | Kyra inbox showing an automated WhatsApp conversation, with bot messages marked by a small bot icon. |

### `website-chatbot/`
| File | Prompt |
| --- | --- |
| `hero.webp` | A modern business website (a clinic or real-estate site) with the Kyra chat widget open in the bottom-right, collecting name and phone. |
| `step-1.webp` | Kyra dashboard with the Chatbots page open: a list of bots with status toggles. |
| `step-2.webp` | "Create chatbot" dialog with a name field and website/WhatsApp channel choice. |
| `step-3.webp` | Visual flow builder with connected steps: greeting, questions, lead capture. |
| `step-4.webp` | Widget appearance settings: brand colour, avatar, position, welcome message, and a live preview. |
| `step-5.webp` | A website with the chatbot live on the left, and a new lead card appearing in the Kyra CRM on the right. |

### `whatsapp-marketing/`
| File | Prompt |
| --- | --- |
| `hero.webp` | WhatsApp campaign report with Delivered / Read / Replied KPI cards and a phone preview of the promotional template. |
| `step-1.webp` | WhatsApp template builder: header image, body text with {{name}} variables, buttons, and an "Approved" status pill. |
| `step-2.webp` | Choosing campaign recipients by group and tags, with an audience count. |
| `step-3.webp` | Scheduling a campaign: a date and time picker popover (pink selected date) beside the campaign summary. |
| `step-4.webp` | Live campaign report, with customer replies arriving in the Kyra inbox beside it. |

### `email-marketing/`
| File | Prompt |
| --- | --- |
| `hero.webp` | An email campaign editor with a newsletter preview, next to a small report card showing open and click rates. |
| `step-1.webp` | Email template editor with drag-in blocks (heading, image, button) and a preview. |
| `step-2.webp` | Email groups list with contact counts and a CSV import button. |
| `step-3.webp` | Scheduling an email campaign: sender, subject, group, date and time. |
| `step-4.webp` | Email campaign report: sent, delivered, opened, clicked, bounced, plus a chart. |

### `whatsapp-forms/`
| File | Prompt |
| --- | --- |
| `hero.webp` | A phone with a WhatsApp chat asking for details one at a time (name → city → budget), with the customer's answers. |
| `step-1.webp` | Question steps (text, choice, date) arranged in the Kyra chatflow builder. |
| `step-2.webp` | A share card with a WhatsApp form link, a QR code and Copy / Download buttons. |
| `step-3.webp` | A lead record in Kyra showing the collected form answers as labelled fields. |

### `lead-centre/`
| File | Prompt |
| --- | --- |
| `hero.webp` | Lead Centre table with source icons, stage pills, owners and a filter bar. |
| `step-1.webp` | New leads arriving from WhatsApp, website, Instagram and forms (source badges, "just now" times). |
| `step-2.webp` | Filters popover (stage, source, owner, date range) and a bulk "Assign to" menu. |
| `step-3.webp` | Lead detail drawer with contact info, an AI summary card and an activity timeline. |
| `step-4.webp` | Changing a lead's stage from a dropdown, with a toast saying "Stage updated". |

### `unified-inbox/`
| File | Prompt |
| --- | --- |
| `hero.webp` | Unified inbox with mixed WhatsApp, Instagram and Telegram conversations in one list and a chat open. |
| `step-1.webp` | Channel settings with WhatsApp, Instagram, Telegram and website chat cards and "Connected" pills. |
| `step-2.webp` | Composer with a canned-reply menu open ("/pricing", "/address", "/hours"). |
| `step-3.webp` | Assign menu on a chat listing teammates with avatars. |

## About page: `public/images/about/`

| File | Prompt |
| --- | --- |
| `team.webp` | A real photo of the Kyra team in the Noida office: natural light, people around a table with laptops, warm and candid. A real team photo is better than an AI image here. |

## Team page: `public/images/team/`

Use square head-and-shoulders photos on a plain light background, with similar framing for
everyone. The file names come from `photo` in `src/app/team/data.ts` (for example
`john-anderson.webp`). The names there are placeholders from the old site, so update
`data.ts` with the real team first, then name the photos to match. Until a photo is added,
initials are shown.

## Social share image

This one is already done. `src/app/opengraph-image.tsx` builds it from code. To use a designed
version, delete that file and put `opengraph-image.png` (1200 × 630) in `src/app/`.
