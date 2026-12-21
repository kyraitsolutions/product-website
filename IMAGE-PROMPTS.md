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

## Make them all in one go (paste this into the AI tool)

Copy everything in the box below into the AI tool or agent, along with this whole file. It tells
the tool to make every missing image in order without stopping to ask anything.

```text
You are making the missing images for the Kyra website. Work fully on your own.

Rules:
- Do NOT ask me any questions, offer choices, or ask what to do next. Never stop to wait for me.
- Make ALL the images in the list below, one after another, in this order, without a pause.
- Where something is unclear, choose the sensible option yourself and keep going.
- For each image, use its prompt from this file plus the style paragraph its section names:
  page banners use the "Bright, airy, premium corporate look" paragraph; product images use the
  "House style" paragraph.
- Size: page banners 1200 x 900, product images 1280 x 960. No text you can't read, no logos,
  no watermarks.
- Save each as .webp, under 250 KB, at exactly the path given, inside public/.
- If you can't save files (for example inside Figma), put EACH image on the canvas as its own
  frame of the size above, named with its path (for example "banners/careers.webp"), side by
  side in one row. The images themselves must be on the canvas: a list or table saying "Done"
  is not enough. Never report an image as done unless it is visible on the canvas or saved.
- If an image fails, try once more with a simpler version of its prompt. If it fails again, skip
  it, note why, and go straight on to the next one.
- Don't change any code, and don't touch any other file.
- Only after the last image, give one short table: path, done or skipped, and a note.

Images to make (10):
1.  public/images/banners/careers.webp           (Page banners: careers.webp)
2.  public/images/banners/about.webp             (Page banners: about.webp)
3.  public/images/banners/trust.webp             (Page banners: trust.webp)
4.  public/images/banners/legal.webp             (Page banners: legal.webp)
5.  public/images/products/ai-whatsapp-bot/hero.webp     (Product pages: ai-whatsapp-bot hero)
6.  public/images/products/whatsapp-chatbot/hero.webp    (Product pages: whatsapp-chatbot hero)
7.  public/images/products/whatsapp-forms/hero.webp      (Product pages: whatsapp-forms hero)
8.  public/images/products/whatsapp-forms/step-1.webp    (Product pages: whatsapp-forms step-1)
9.  public/images/products/whatsapp-forms/step-2.webp    (Product pages: whatsapp-forms step-2)
10. public/images/products/whatsapp-forms/step-3.webp    (Product pages: whatsapp-forms step-3)

Skip the About team photo (about/team.webp) and the team page photos: those must be real photos.
Start with image 1 now.
```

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

> The two images left from the old site (`public/product/ai-chatbot-hero.jpg`,
> `public/website-chatbot-hero.jpg`) use the old green style, so the new site doesn't use them.

---

## Still missing (as of 21 Dec 2026)

Until a file is added, the page shows a drawn illustration in its place (never an empty box).

| File in `public/images/` | Page | Prompt |
| --- | --- | --- |
| `banners/careers.webp` | Careers | Page banners below |
| `banners/about.webp` | About (top) | Page banners below |
| `banners/trust.webp` | Trust & Security | Page banners below |
| `banners/legal.webp` | Privacy, Terms, Cookies, Refund, Data deletion | Page banners below |
| `about/team.webp` | About (Our story) | About page below: use a real team photo |
| `products/ai-whatsapp-bot/hero.webp` | AI WhatsApp Bot | Product pages below |
| `products/whatsapp-chatbot/hero.webp` | WhatsApp Chatbot | Product pages below |
| `products/whatsapp-forms/hero.webp`, `step-1.webp` … `step-3.webp` | WhatsApp Forms | Product pages below |
| `banners/contact.webp` | Contact | **Done** (illustration made with Figma AI). To use a photo instead, see below |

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
