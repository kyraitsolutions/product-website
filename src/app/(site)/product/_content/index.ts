/**
 * Every product page's content, by slug: /product/<slug> shows `products[<slug>]`.
 * Menu text (title, one-line description, icon, badge) is in `productGroups` in src/data/site.ts.
 *
 * Adding a product: copy one file here (e.g. lead-centre.ts), edit it, add it below and add a
 * line to `productGroups`. Hiding one: add its slug to `hiddenProducts` and take it out of
 * `productGroups`; the page then returns 404 and leaves the sitemap. Its content stays here.
 */
import type { ProductData } from "../_components/types";
import { data as aiChatbot } from "./ai-chatbot";
import { data as aiWhatsappBot } from "./ai-whatsapp-bot";
import { data as careersHiring } from "./careers-hiring";
import { data as emailMarketing } from "./email-marketing";
import { data as facebookPages } from "./facebook-pages";
import { data as leadCentre } from "./lead-centre";
import { data as metaAds } from "./meta-ads";
import { data as unifiedInbox } from "./unified-inbox";
import { data as websiteChatbot } from "./website-chatbot";
import { data as whatsappChatbot } from "./whatsapp-chatbot";
import { data as whatsappForms } from "./whatsapp-forms";
import { data as whatsappMarketing } from "./whatsapp-marketing";

const products: Record<string, ProductData> = {
  "unified-inbox": unifiedInbox,
  "ai-whatsapp-bot": aiWhatsappBot,
  "whatsapp-chatbot": whatsappChatbot,
  "website-chatbot": websiteChatbot,
  "ai-chatbot": aiChatbot,
  "facebook-pages": facebookPages,
  "lead-centre": leadCentre,
  "whatsapp-marketing": whatsappMarketing,
  "email-marketing": emailMarketing,
  "whatsapp-forms": whatsappForms,
  "meta-ads": metaAds,
  "careers-hiring": careersHiring,
};

/** Switched off for now (404, out of menu and sitemap). Remove a slug here to bring it back. */
const hiddenProducts = new Set<string>(["careers-hiring"]);

/** Slugs that get a page, in menu order. */
export const productSlugs = Object.keys(products).filter((s) => !hiddenProducts.has(s));

export function getProduct(slug: string): ProductData | undefined {
  return hiddenProducts.has(slug) ? undefined : products[slug];
}
