import { cn } from "@/lib/utils";
import { ImageSlot, type ImageData } from "./image-slot";

/**
 * The picture beside an inner page's title (PageHero `aside`). Framed like the product images.
 * Until the file exists in /public it shows an on-brand illustration, never an empty box.
 * Banner images live in public/images/; each page names its file.
 */
export function HeroImage({ image, className }: { image: ImageData; className?: string }) {
  return (
    <div className={cn("mx-auto w-full max-w-[560px] overflow-hidden rounded-ky-xl border border-ky-border bg-ky-bg-surface p-2 shadow-ky-xl", className)}>
      <ImageSlot image={image} priority sizes="(min-width: 1024px) 560px, 100vw" className="rounded-[16px]" />
    </div>
  );
}
