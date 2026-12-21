import type { LucideIcon } from "lucide-react";

import type { FaqItem } from "@/components/sections/faq";
import type { FeatureItem } from "@/components/sections/feature-grid";
import type { ImageData } from "@/components/sections/image-slot";
import type { HeadingData } from "@/components/sections/section-heading";

/** Shape of every product page's data.ts. */
export type ProductData = {
  seo: { title: string; description: string };
  hero: {
    badge: string;
    title: string;
    highlight?: string;
    description: string;
    points?: string[];
    primaryCta?: string;
    secondaryCta?: string;
    image: ImageData;
  };
  benefits: { heading: HeadingData; items: FeatureItem[] };
  /** Alternating image + text rows. */
  steps: {
    heading: HeadingData;
    /** description: 2–4 sentences. points: up to 3 short specifics shown as a checklist under it. */
    items: { icon: LucideIcon; title: string; description: string; points?: string[]; image: ImageData; cta?: { label: string; href: string } }[];
  };
  capabilities?: { heading: HeadingData; items: string[] };
  faq?: FaqItem[];
  cta: { title: string; description: string };
};

/** Image path convention for product pages: public/images/products/<slug>/<name>.webp (1280×960). */
export function productImage(slug: string, name: string, alt: string): ImageData {
  return { src: `/images/products/${slug}/${name}.webp`, alt, width: 1280, height: 960 };
}
